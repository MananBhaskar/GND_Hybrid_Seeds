const express = require("express");
const Inquiry = require("../models/Inquiry");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();
const allowedStatuses = ["pending", "ongoing", "resolved"];
const inquiryRetentionMs = 30 * 24 * 60 * 60 * 1000;

const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

router.post("/", async (req, res) => {
  try {
    const { fullName, phone, email, state, message } = req.body;

    const inquiry = await Inquiry.create({
      fullName,
      phone,
      email: email || undefined,
      state,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      inquiry,
    });
  } catch (error) {
    const message =
      error.name === "ValidationError"
        ? Object.values(error.errors)[0].message
        : "Could not submit inquiry";

    res.status(400).json({
      success: false,
      message,
    });
  }
});

router.get("/", adminAuth, asyncHandler(async (req, res) => {
  const retentionCutoff = new Date(Date.now() - inquiryRetentionMs);
  await Inquiry.deleteMany({ createdAt: { $lt: retentionCutoff } });

  const inquiries = await Inquiry.find().sort({ createdAt: -1 });

  res.json({
    success: true,
    inquiries,
  });
}));

router.patch("/:id/status", adminAuth, asyncHandler(async (req, res) => {
  if (!allowedStatuses.includes(req.body.status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be pending, ongoing, or resolved",
    });
  }

  const inquiry = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );

  if (!inquiry) {
    return res.status(404).json({
      success: false,
      message: "Inquiry not found",
    });
  }

  res.json({
    success: true,
    inquiry,
  });
}));

router.delete("/:id", adminAuth, asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findByIdAndDelete(req.params.id);

  if (!inquiry) {
    return res.status(404).json({
      success: false,
      message: "Inquiry not found",
    });
  }

  res.json({
    success: true,
    message: "Inquiry deleted",
  });
}));

module.exports = router;
