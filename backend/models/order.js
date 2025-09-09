// // models/Order.js
import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
   billingDetails: {
    fName: { type: String, required: true },
    lName: { type: String, required: true },
    address1: { type: String, required: true },
    address2: { type: String }, // optional
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    phoneNo: { type: String, required: true },
  },
  paymentMethod: String,
  cartItems: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: Number,
    },
  ],
status: { type: String, default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Order", OrderSchema);

// import mongoose from "mongoose";

// const OrderSchema = new mongoose.Schema({
//   items: [
//     {
//       productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
//       name: String,
//       price: Number,
//       quantity: Number,
//       size: String,
//       color: String,
//       image: String,
//     }
//   ],
//   createdAt: { type: Date, default: Date.now }
// });

// export default mongoose.model("Order", OrderSchema);
