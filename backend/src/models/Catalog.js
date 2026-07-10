const mongoose = require("mongoose");

const catalogSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
      trim: true,
    },
    filename: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    storage: {
      type: String,
      enum: ["local", "cloudinary"],
      default: "local",
    },
    cloudinaryPublicId: {
      type: String,
      trim: true,
    },
    cloudinaryResourceType: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Catalog", catalogSchema);
