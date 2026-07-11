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
      enum: ["local", "cloudinary", "vercel-blob"],
      default: "local",
    },
    blobPathname: {
      type: String,
      trim: true,
    },
    blobContentType: {
      type: String,
      trim: true,
    },
    blobSize: {
      type: Number,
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
