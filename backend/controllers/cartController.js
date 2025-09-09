import Cart from "../models/cart.js";
import Order from "../models/order.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, name, price, size, color, image, quantity } = req.body;

    if (!productId) return res.status(400).json({ message: "ProductId required" });

    let cart = await Cart.findOne(); // common cart

    if (!cart) {
      cart = new Cart({ items: [] });
    }

    // Check if product already exists in cart
    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity; // increment quantity
    } else {
      cart.items.push({ productId, name, price, size, color, image, quantity });
    }

    await cart.save();
    res.status(200).json({ items: cart.items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all cart items
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne();
    res.status(200).json({ items: cart?.items || [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Remove product from cart
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const cart = await Cart.findOne();
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((item) => item.productId.toString() !== productId);
    await cart.save();
    res.status(200).json({ items: cart.items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Update quantity
export const updateQuantity = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const cart = await Cart.findOne();
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.productId.toString() === productId);
    if (item) {
      item.quantity = quantity;
      await cart.save();
    }

    res.status(200).json({ items: cart.items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// export const checkoutCart = async (req, res) => {
//   try {
//     const cart = await Cart.findOne();
//     if (!cart || cart.items.length === 0) {
//       return res.status(400).json({ message: "Cart is empty" });
//     }

//     const order = new Order({ items: cart.items });
//     await order.save();

//     // clear cart
//     cart.items = [];
//     await cart.save();

//     res.json({ message: "Order placed successfully", order });
//   } catch (error) {
//     res.status(500).json({ message: "Checkout failed", error: error.message });
//   }
// };
// // controllers/cartController.js
// export const paymentCart = async (req, res) => {
//   try {
//     const { orderId } = req.params;
//     const { method } = req.body;

//     // fake payment confirmation
//     res.json({
//       message: "Payment successful",
//       orderId,
//       method,
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Payment failed" });
//   }
// };

