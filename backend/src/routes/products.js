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

const makeVariety = (variety, fallbackCropName, fallbackImage) => ({
  varietyId: variety.varietyId || `v_custom_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
  name: variety.name,
  type: variety.type || "",
  cropName: variety.cropName || fallbackCropName,
  image: variety.image || fallbackImage || "/seed_bag.png",
  benefits: cleanStringArray(variety.benefits),
  Parameters: cleanDetailItems(variety.Parameters),
  ObservableTraits: cleanDetailItems(variety.ObservableTraits),
});

router.get("/", asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });

  res.json({
    success: true,
    products,
  });
}));

router.post("/", adminAuth, asyncHandler(async (req, res) => {
  const { name, category, image, features = [], varietiesList = [] } = req.body;
  const productImage = image || "/seed_bag.png";

  const product = await Product.create({
    name,
    category,
    image: productImage,
    features: cleanStringArray(features),
    varietiesList: varietiesList.map((variety) => makeVariety(variety, name, productImage)),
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

  const extension = await Product.findOneAndUpdate(
    { baseProductId: String(productId) },
    {
      $setOnInsert: {
        baseProductId: String(productId),
        name: productName || variety.cropName || "Existing Product",
        image: productImage || "/seed_bag.png",
        category: "Existing Product",
      },
      $set: {
        isDeleted: false,
      },
      $push: {
        varietiesList: makeVariety(variety, productName || variety.cropName, productImage),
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
          image: "/seed_bag.png",
          category: "Existing Product",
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
        name: "Existing Product",
        image: "/seed_bag.png",
        category: "Existing Product",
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
