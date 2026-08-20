const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();

const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const cleanStringArray = (items = []) =>
  items.map((item) => String(item).trim()).filter(Boolean);

const cleanDetailItems = (items = []) =>
  items
    .map((item) => ({
      label: String(item.label || "").trim(),
      value: String(item.value || "").trim(),
    }))
    .filter((item) => item.label || item.value);

const safeText = (value, fallback = "Untitled Crop") => {
  const text = String(value ?? "").trim();
  return text || fallback;
};

const safeImage = (value, fallback = "/no-image.svg") => {
  const image = String(value ?? "").trim();
  return image || fallback;
};

const makeVariety = (variety, fallbackCropName, fallbackImage) => {
  const hasImagesField = Array.isArray(variety.images);
  const images = hasImagesField
    ? variety.images
    : (variety.image ? [variety.image] : (fallbackImage ? [fallbackImage] : []));

  const normalizedImages = images.slice(0, 10);

  return {
    varietyId: variety.varietyId || `v_custom_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    name: variety.name,
    type: variety.type || "",
    cropName: variety.cropName || fallbackCropName,
    // legacy single `image` kept for compatibility; `images` is primary
    images: normalizedImages,
    image: normalizedImages[0] || (hasImagesField ? "" : (variety.image || fallbackImage || "/no-image.svg")),
    benefits: cleanStringArray(variety.benefits),
    Parameters: cleanDetailItems(variety.Parameters),
    ObservableTraits: cleanDetailItems(variety.ObservableTraits),
  };
};

// Update product details
router.put("/:productId", adminAuth, asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { name, category, image, features } = req.body;
  const hasImage = Object.prototype.hasOwnProperty.call(req.body, 'image');

  if (mongoose.Types.ObjectId.isValid(productId)) {
    const updated = await Product.findByIdAndUpdate(productId, {
      ...(name ? { name } : {}),
      ...(category ? { category } : {}),
      ...(hasImage ? { image } : {}),
      ...(features ? { features: cleanStringArray(features) } : {}),
    }, { new: true, runValidators: true });

    return res.json({ success: true, message: 'Product updated', product: updated });
  }

  // update extension product (baseProductId)
  const extensionUpdates = {
    isDeleted: false,
    ...(name ? { name: safeText(name, 'Untitled Crop') } : {}),
    ...(category ? { category: safeText(category, 'Crops') } : {}),
    ...(hasImage ? { image: safeImage(image, '/no-image.svg') } : {}),
    ...(features ? { features: cleanStringArray(features) } : {}),
  };
  const updatedExt = await Product.findOneAndUpdate(
    { baseProductId: String(productId) },
    {
      $setOnInsert: {
        baseProductId: String(productId),
        name: safeText(name, 'Untitled Crop'),
        image: safeImage(image, '/no-image.svg'),
        category: safeText(category, 'Crops'),
      },
      $set: extensionUpdates,
    },
    { new: true, upsert: true, runValidators: true }
  );

  res.json({ success: true, message: 'Product extension updated', product: updatedExt });
}));

// Update a specific variety
router.put('/:productId/varieties/:varietyId', adminAuth, asyncHandler(async (req, res) => {
  const { productId, varietyId } = req.params;
  const { variety, productName, productImage } = req.body;

  if (!variety) {
    return res.status(400).json({ success: false, message: 'Variety payload is required' });
  }

  // The URL identifies the variety being edited. Do not allow an edit to
  // silently acquire a new ID and become a second variety.
  const prepared = makeVariety(
    { ...variety, varietyId: String(varietyId) },
    productName || variety.cropName || '',
    productImage || undefined
  );

  // If productId references an actual product document
  if (mongoose.Types.ObjectId.isValid(productId)) {
    const product = await Product.findById(productId);
    if (product) {
      const idx = (product.varietiesList || []).findIndex((v) => v.varietyId === varietyId);
      if (idx !== -1) {
        product.varietiesList = product.varietiesList.filter((v) => v.varietyId !== varietyId);
        product.varietiesList.splice(idx, 0, prepared);
        await product.save();

        // Remove an old extension copy left by earlier versions of the API.
        await Product.updateOne(
          { baseProductId: String(productId) },
          { $pull: { varietiesList: { varietyId: String(varietyId) } } }
        );
        return res.json({ success: true, message: 'Variety updated' });
      }
    }
  }

  // Built-in products, and older extension-only varieties, are stored in an
  // extension document. An edit must find and replace that entry, never push.
  const ext = await Product.findOne({ baseProductId: String(productId) });
  if (ext) {
    const idx = (ext.varietiesList || []).findIndex((v) => v.varietyId === varietyId);
    if (idx !== -1) {
      ext.varietiesList = ext.varietiesList.filter((v) => v.varietyId !== varietyId);
      ext.varietiesList.splice(idx, 0, prepared);
      await ext.save();
      return res.json({ success: true, message: 'Variety updated' });
    }
  }

  // Built-in products live in the frontend data, so the API has no document
  // until an admin first edits one. Store that edit as an extension/override.
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    const extension = await Product.findOneAndUpdate(
      { baseProductId: String(productId) },
      {
        $setOnInsert: {
          baseProductId: String(productId),
          name: safeText(productName || variety.cropName, 'Untitled Crop'),
          image: safeImage(productImage, '/no-image.svg'),
          category: 'Crops',
        },
        $set: { isDeleted: false },
        $push: { varietiesList: prepared },
      },
      { new: true, upsert: true, runValidators: true }
    );

    return res.json({ success: true, message: 'Variety updated', product: extension });
  }

  res.status(404).json({ success: false, message: 'Variety not found' });
}));

router.get("/", asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });

  res.json({
    success: true,
    products,
  });
}));

router.post("/", adminAuth, asyncHandler(async (req, res) => {
  const { name, category, image, features = [], varietiesList = [] } = req.body;
  const productName = safeText(name, 'Untitled Crop');
  const productImage = safeImage(image, "/no-image.svg");

  const duplicate = await Product.findOne({
    name: { $regex: `^${productName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' },
    isDeleted: false,
  });

  if (duplicate) {
    return res.status(409).json({
      success: false,
      message: `A crop named "${productName}" already exists. Rename it or select the existing crop to add varieties.`,
    });
  }

  const product = await Product.create({
    name: productName,
    category: safeText(category, 'Crops'),
    image: productImage,
    features: cleanStringArray(features),
    varietiesList: varietiesList.map((variety) => makeVariety(variety, productName, productImage)),
  });

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    product,
  });
}));

router.post("/:productId/varieties", adminAuth, asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { productName, productImage, variety } = req.body;

  if (!variety) {
    return res.status(400).json({
      success: false,
      message: "Variety details are required",
    });
  }

  const product = mongoose.Types.ObjectId.isValid(productId)
    ? await Product.findById(productId)
    : null;

  if (product) {
    product.varietiesList.push(makeVariety(variety, product.name, product.image));
    await product.save();
    return res.status(201).json({
      success: true,
      message: "Variety added successfully",
      product,
    });
  }

  const extension = await Product.findOneAndUpdate(
    { baseProductId: String(productId) },
    {
      $setOnInsert: {
        baseProductId: String(productId),
        name: safeText(productName || variety.cropName, "Untitled Crop"),
        image: safeImage(productImage, "/no-image.svg"),
        category: "Crops",
      },
      $set: {
        isDeleted: false,
      },
      $push: {
        varietiesList: makeVariety(variety, safeText(productName || variety.cropName, "Untitled Crop"), safeImage(productImage, "/no-image.svg")),
      },
    },
    { new: true, upsert: true, runValidators: true }
  );

  res.status(201).json({
    success: true,
    message: "Variety added successfully",
    product: extension,
  });
}));

router.delete("/:productId", adminAuth, asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const deletedProduct = mongoose.Types.ObjectId.isValid(productId)
    ? await Product.findByIdAndDelete(productId)
    : null;

  if (!deletedProduct) {
    await Product.findOneAndUpdate(
      { baseProductId: String(productId) },
      {
        $setOnInsert: {
          baseProductId: String(productId),
          name: "Deleted Product",
          image: "/no-image.svg",
          category: "Crops",
        },
        $set: {
          isDeleted: true,
        },
      },
      { new: true, upsert: true, runValidators: true }
    );
  }

  res.json({
    success: true,
    message: "Product deleted successfully",
  });
}));

router.delete("/:productId/varieties/:varietyId", adminAuth, asyncHandler(async (req, res) => {
  const { productId, varietyId } = req.params;
  const product = mongoose.Types.ObjectId.isValid(productId)
    ? await Product.findById(productId)
    : null;

  if (product) {
    const nextVarieties = product.varietiesList.filter((variety) => variety.varietyId !== varietyId);

    if (nextVarieties.length !== product.varietiesList.length) {
      product.varietiesList = nextVarieties;
      await product.save();
    }
  }

  await Product.findOneAndUpdate(
    { baseProductId: String(productId) },
    {
      $setOnInsert: {
        baseProductId: String(productId),
        name: "Deleted Product",
        image: "/no-image.svg",
        category: "Crops",
      },
      $pull: {
        varietiesList: { varietyId },
      },
      $addToSet: {
        deletedVarietyIds: String(varietyId),
      },
    },
    { new: true, upsert: true, runValidators: true }
  );

  res.json({
    success: true,
    message: "Variety deleted successfully",
  });
}));

module.exports = router;
