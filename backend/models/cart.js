// models/Cart.js
import mongoose from "mongoose";

const CartSchema = new mongoose.Schema({
    
    items:[
        {
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product", // reference to your Product collection
    required: true,
  },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 1 },
  size: { type: String },
  color: { type: String },
  image: { type: String },
}
],
});


export default mongoose.model("Cart", CartSchema);
