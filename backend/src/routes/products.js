const express = require("express");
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

module.exports = router;
