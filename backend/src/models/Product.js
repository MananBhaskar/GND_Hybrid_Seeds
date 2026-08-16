const mongoose = require("mongoose");

const detailItemSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    value: {
      type: String,
      trim: true,
      maxlength: 180,
    },
  },
  { _id: false }
);

const varietySchema = new mongoose.Schema(
  {
    varietyId: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, "Variety name is required"],
      trim: true,
      maxlength: 100,
    },
    type: {
      type: String,
      required: [true, "Type of variety is required"],
      trim: true,
      maxlength: 80,
    },
    cropName: {
      type: String,
      required: [true, "Crop name is required"],
      trim: true,
      maxlength: 100,
    },
    image: {
      type: String,
      trim: true,
    },
    images: {
      type: [String],
      default: [],
    },
    benefits: {
      type: [String],
      default: [],
    },
    Parameters: {
      type: [detailItemSchema],
      default: [],
    },
    ObservableTraits: {
      type: [detailItemSchema],
      default: [],
    },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    baseProductId: {
      type: String,
      trim: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: 100,
    },
    category: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    image: {
      type: String,
      trim: true,
    },
    features: {
      type: [String],
      default: [],
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedVarietyIds: {
      type: [String],
      default: [],
    },
    varietiesList: {
      type: [varietySchema],
      default: [],
    },
  },
  { timestamps: true }
);

productSchema.virtual("id").get(function getId() {
  return this._id.toString();
});

productSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);
