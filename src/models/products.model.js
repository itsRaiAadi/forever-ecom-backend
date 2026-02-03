import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    images: [
      {
        type: String,
        required: true,
      },
    ],

    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },
    sizes: {
      type: [String],
      required: true,
    },

    numberSold: {
      type: Number,
      default: 0,
    },

    category: {
      type: String,
      required: true,
      enum: ["men", "women", "kids"],
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Product", productSchema);
