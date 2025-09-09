import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    //  id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    priceRange: { type: [Number], default: [] },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    rating: { type: Number, default: 0 },
    image: { type: String, required: true }, // store image URL or file path
    category: { type: String, required: true },
    dressStyle: { type: String },
    color: { type: String },
    size: [{ type: String }],
    description: { type: String },
  }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
