// import Order from "../models/order.js";

// export const placeOrder = async (req, res) => {
//   try {
//     const { billingDetails, paymentMethod, cartItems } = req.body;

//     const newOrder = new Order({
//       billingDetails,
//       paymentMethod,
//       cartItems,
//       status: "success",
//     });

//     await newOrder.save();

//     res.status(201).json({
//       message: "Order placed successfully",
//       order: newOrder,
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Failed to place order", error: err.message });
//   }
// };

// controllers/orderController.js
import Order from "../models/order.js";

export const placeOrder = async (req, res) => {
  try {
    console.log("Incoming order:", req.body);
    const { billingDetails, paymentMethod, cartItems } = req.body;

    if (!billingDetails || !paymentMethod || !cartItems) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newOrder = new Order({
      billingDetails,
      paymentMethod,
      cartItems,
      status: "success",
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (err) {
     console.error("Order error:", err.message);
    res.status(500).json({ message: "Failed to place order", error: err.message });
  }
};
