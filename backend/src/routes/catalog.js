const express = require("express");
const crypto = require("crypto");
const fs = require("fs/promises");
const path = require("path");
const Catalog = require("../models/Catalog");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();
const maxCatalogSize = 75 * 1024 * 1024;
const staticCatalogPath = path.join(__dirname, "..", "..", "..", "public", "catalog.pdf");
const cloudinaryFolder = process.env.CLOUDINARY_CATALOG_FOLDER || "gnd-hybrid-seeds/catalog";

const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const getLatestCatalog = () => Catalog.findOne().sort({ updatedAt: -1 });

const getCloudinaryConfig = () => {
  if (process.env.CLOUDINARY_URL) {
    const url = new URL(process.env.CLOUDINARY_URL);

    return {
      cloudName: url.hostname,
      apiKey: decodeURIComponent(url.username),
      apiSecret: decodeURIComponent(url.password),
    };
  }

  return {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  };
};

const hasCloudinaryConfig = () => {
  const config = getCloudinaryConfig();
  return Boolean(config.cloudName && config.apiKey && config.apiSecret);
};

const signCloudinaryParams = (params, apiSecret) => {
  const payload = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return crypto.createHash("sha1").update(`${payload}${apiSecret}`).digest("hex");
};

const uploadCatalogToCloudinary = async ({ file, originalName }) => {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary environment variables are missing.");
  }

  const formData = new FormData();
  const publicId = `${cloudinaryFolder}/catalog-${Date.now()}`;

  formData.append("file", file);
  formData.append("public_id", publicId);
  formData.append("resource_type", "raw");
  formData.append("overwrite", "true");
  formData.append("use_filename", "false");
  formData.append("filename_override", originalName);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`,
    },
    body: formData,
  });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error?.message || "Could not upload catalog to Cloudinary.");
  }

  return {
    url: result.secure_url,
    publicId: result.public_id,
    resourceType: result.resource_type,
  };
};

router.get("/", asyncHandler(async (req, res) => {
  const catalog = await getLatestCatalog();

  res.json({
    success: true,
    catalog,
  });
}));

router.get("/download", asyncHandler(async (req, res) => {
  const catalog = await getLatestCatalog();

  if (!catalog) {
    try {
      await fs.access(staticCatalogPath);
      return res.download(staticCatalogPath, "GND-Hybrid-Seeds-Catalog.pdf");
    } catch {
      return res.status(404).json({
        success: false,
        message: "Catalog is not available yet.",
      });
    }
  }

  if (catalog.storage === "cloudinary" && catalog.url) {
    return res.redirect(catalog.url);
  }

  if (catalog.storage === "vercel-blob" && catalog.url) {
    // Vercel Blob serves PDFs inline by default. Its download query parameter
    // changes the response to Content-Disposition: attachment.
    const downloadUrl = new URL(catalog.url);
    downloadUrl.searchParams.set("download", "1");
    downloadUrl.searchParams.set("v", new Date(catalog.updatedAt).getTime().toString());
    return res.redirect(downloadUrl.toString());
  }

  const filePath = path.join(__dirname, "..", "..", "uploads", "catalog", catalog.filename);

  try {
    await fs.access(filePath);
  } catch {
    try {
      await fs.access(staticCatalogPath);
      return res.download(staticCatalogPath, catalog.originalName || "GND-Hybrid-Seeds-Catalog.pdf");
    } catch {
      return res.status(404).json({
        success: false,
        message: "Catalog file is missing on the server. Please upload the catalog again.",
      });
    }
  }

  res.download(filePath, catalog.originalName);
}));

router.post("/blob-upload", adminAuth, asyncHandler(async (req, res) => {
  const { handleUpload } = await import("@vercel/blob/client");

  try {
    const jsonResponse = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        if (!pathname.toLowerCase().endsWith(".pdf")) {
          throw new Error("Only PDF catalog files are allowed.");
        }

        return {
          allowedContentTypes: ["application/pdf"],
          addRandomSuffix: false,
          allowOverwrite: true,
          tokenPayload: JSON.stringify({ type: "catalog" }),
        };
      },
      onUploadCompleted: async () => {},
    });

    res.json(jsonResponse);
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || "Could not upload catalog to Vercel Blob.",
    });
  }
}));

router.post("/upload-signature", adminAuth, asyncHandler(async (req, res) => {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

  if (!cloudName || !apiKey || !apiSecret) {
    return res.status(500).json({
      success: false,
      message: "Cloudinary is not configured on the server.",
    });
  }

  const timestamp = Math.round(Date.now() / 1000);
  const publicId = `${cloudinaryFolder}/catalog-${Date.now()}`;
  const params = {
    public_id: publicId,
    timestamp,
  };

  res.json({
    success: true,
    cloudName,
    apiKey,
    publicId,
    timestamp,
    signature: signCloudinaryParams(params, apiSecret),
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`,
  });
}));

router.post("/", adminAuth, asyncHandler(async (req, res) => {
  const { file, originalName = "GND-Hybrid-Seeds-Catalog.pdf", blob, cloudinary } = req.body;
  const filename = `catalog-${Date.now()}.pdf`;

  if (blob?.url && blob?.pathname) {
    const catalog = await Catalog.findOneAndUpdate(
      {},
      {
        originalName,
        filename,
        url: blob.url,
        storage: "vercel-blob",
        blobPathname: blob.pathname,
        blobContentType: blob.contentType || "application/pdf",
        blobSize: blob.size,
        cloudinaryPublicId: undefined,
        cloudinaryResourceType: undefined,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Catalog updated successfully.",
      catalog,
    });
  }

  if (cloudinary?.url && cloudinary?.publicId) {
    const catalog = await Catalog.findOneAndUpdate(
      {},
      {
        originalName,
        filename,
        url: cloudinary.url,
        storage: "cloudinary",
        cloudinaryPublicId: cloudinary.publicId,
        cloudinaryResourceType: cloudinary.resourceType || "raw",
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Catalog updated successfully.",
      catalog,
    });
  }

  const match = /^data:application\/pdf;base64,(.+)$/.exec(file || "");

  if (!match) {
    return res.status(400).json({
      success: false,
      message: "Please upload a PDF catalog.",
    });
  }

  const buffer = Buffer.from(match[1], "base64");
  if (buffer.length > maxCatalogSize) {
    return res.status(400).json({
      success: false,
      message: "Catalog PDF must be 75MB or smaller.",
    });
  }

  const uploadDir = path.join(__dirname, "..", "..", "uploads", "catalog");
  const previousCatalog = await getLatestCatalog();
  let catalogPayload;

  if (hasCloudinaryConfig()) {
    const cloudinaryCatalog = await uploadCatalogToCloudinary({ file, originalName });

    catalogPayload = {
      originalName,
      filename,
      url: cloudinaryCatalog.url,
      storage: "cloudinary",
      cloudinaryPublicId: cloudinaryCatalog.publicId,
      cloudinaryResourceType: cloudinaryCatalog.resourceType,
    };
  } else {
    const uploadPath = path.join(uploadDir, filename);

    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(uploadPath, buffer);

    if (previousCatalog?.filename) {
      const previousPath = path.join(uploadDir, previousCatalog.filename);
      await fs.unlink(previousPath).catch(() => {});
    }

    catalogPayload = {
      originalName,
      filename,
      url: `${req.protocol}://${req.get("host")}/api/catalog/download`,
      storage: "local",
      cloudinaryPublicId: undefined,
      cloudinaryResourceType: undefined,
    };
  }

  const catalog = await Catalog.findOneAndUpdate(
    {},
    catalogPayload,
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }
  );

  res.status(201).json({
    success: true,
    message: "Catalog updated successfully.",
    catalog,
  });
}));

module.exports = router;
