const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const Catalog = require("../models/Catalog");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();
const maxCatalogSize = 75 * 1024 * 1024;
const staticCatalogPath = path.join(__dirname, "..", "..", "..", "public", "catalog.pdf");

const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const getLatestCatalog = () => Catalog.findOne().sort({ updatedAt: -1 });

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
    return res.status(404).json({
      success: false,
      message: "Catalog is not available yet.",
    });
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

router.post("/", adminAuth, asyncHandler(async (req, res) => {
  const { file, originalName = "GND-Hybrid-Seeds-Catalog.pdf" } = req.body;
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
  const filename = `catalog-${Date.now()}.pdf`;
  const uploadPath = path.join(uploadDir, filename);
  const previousCatalog = await getLatestCatalog();

  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(uploadPath, buffer);

  if (previousCatalog?.filename) {
    const previousPath = path.join(uploadDir, previousCatalog.filename);
    await fs.unlink(previousPath).catch(() => {});
  }

  const catalog = await Catalog.findOneAndUpdate(
    {},
    {
      originalName,
      filename,
      url: `${req.protocol}://${req.get("host")}/api/catalog/download`,
    },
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
