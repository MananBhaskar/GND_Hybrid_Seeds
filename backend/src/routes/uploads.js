const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();

const allowedImageTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

router.post("/image", adminAuth, async (req, res, next) => {
  try {
    const { image } = req.body;
    const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(image || "");

    if (!match || !allowedImageTypes.has(match[1])) {
      return res.status(400).json({
        success: false,
        message: "Please upload a JPG, PNG, or WebP image",
      });
    }

    const buffer = Buffer.from(match[2], "base64");
    if (buffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: "Image must be 5MB or smaller",
      });
    }

    const extension = allowedImageTypes.get(match[1]);
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
    const uploadDir = path.join(__dirname, "..", "..", "uploads");
    const uploadPath = path.join(uploadDir, filename);

    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(uploadPath, buffer);

    res.status(201).json({
      success: true,
      url: `${req.protocol}://${req.get("host")}/uploads/${filename}`,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
