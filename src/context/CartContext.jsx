// // src/context/CartContext.jsx
// import React, { createContext, useState, useEffect } from "react";
// import axios from "axios";
// export const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);
//   const sessionId="guest123";
//   // ✅ Load cart from localStorage on first render
//   // useEffect(() => {
//   //   const storedCart = localStorage.getItem("cartItems");
//   //   if (storedCart) {
//   //     setCartItems(JSON.parse(storedCart));
//   //   }
//   // }, []);

//    useEffect(() => {
//     axios
//       .get(`http://localhost:5000/api/cart/${sessionId}`)
//       .then((res) => setCartItems(res.data.items || []))
//       .catch((err) => console.error(err));
//   }, []);

//   // // ✅ Save cart to localStorage whenever it changes
//   // useEffect(() => {
//   //   localStorage.setItem("cartItems", JSON.stringify(cartItems));
//   // }, [cartItems]);

//   const addToCart = (product) => {
//     setCartItems((prev) => {
//       const existing = prev.find((item) => item._id === product._id);
//       if (existing) {
//         return prev.map((item) =>
//           item._id === product._id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       } else {
//         return [...prev, { ...product, quantity: 1 }];
//       }
//     });
//   };

//   const removeFromCart = (id) => {
//     setCartItems((prev) => prev.filter((item) => item.id !== id));
//   };

//   const incrementQuantity = (id) => {
//     setCartItems((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, quantity: item.quantity + 1 } : item
//       )
//     );
//   };

//   const decrementQuantity = (id) => {
//     setCartItems((prev) =>
//       prev.map((item) =>
//         item.id === id && item.quantity > 1
//           ? { ...item, quantity: item.quantity - 1 }
//           : item
//       )
//     );
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         removeFromCart,
//         incrementQuantity,
//         decrementQuantity,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };


// import React, { createContext, useState, useEffect } from "react";
// import axios from "axios";

// export const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);
//   const sessionId = "guest123"; // later replace with userId

//   // Fetch cart
//     const getCart = async () => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/cart/${sessionId}`);
//       setCartItems(res.data.items || []);
//     } catch (err) {
//       console.error("Error fetching cart:", err);
//       setCartItems([]); // fallback to empty cart
//     }
//   };

//   useEffect(() => {
//     getCart();
//   }, []);

//   const addToCart = async (product) => {
//     const res = await axios.post("http://localhost:5000/api/cart", {
//       sessionId,
//       ...product,
//     });
//     setCartItems(res.data.items);
//   };

//   const removeFromCart = async (productId) => {
//     const res = await axios.delete("http://localhost:5000/api/cart/remove", {
//       data: { sessionId, productId },
//     });
//     setCartItems(res.data.items);
//   };

//   const incrementQuantity = async (productId) => {
//     const item = cartItems.find((i) => i.productId === productId);
//     if (item) {
//       const res = await axios.put("http://localhost:5000/api/cart/update", {
//         sessionId,
//         productId,
//         quantity: item.quantity + 1,
//       });
//       setCartItems(res.data.items);
//     }
//   };

//   const decrementQuantity = async (productId) => {
//     const item = cartItems.find((i) => i.productId === productId);
//     if (item && item.quantity > 1) {
//       const res = await axios.put("http://localhost:5000/api/cart/update", {
//         sessionId,
//         productId,
//         quantity: item.quantity - 1,
//       });
//       setCartItems(res.data.items);
//     }
//   };

//   return (
//     <CartContext.Provider
//       value={{ cartItems, getCart,addToCart, removeFromCart, incrementQuantity, decrementQuantity }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });

  // Fetch cart items on mount
  const getCart = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/cart`);
       setCart({ items: res.data.items });
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };



  // Add to cart
   const addToCart = async (product) => {
    try {
      const res = await axios.post("http://localhost:5000/api/cart/add", product);
       setCart({ items: res.data.items });
    } catch (err) {
      console.error(err);
    }
  };

  // Remove from cart
  const removeFromCart = async (productId) => {
    try {
      const res = await axios.delete("http://localhost:5000/api/cart/remove",{
        data: { productId },
      });
         setCart({ items: res.data.items });
    } catch (err) {
      console.error(err);
    }
  };

  // Increase quantity
  const incrementQuantity = async (productId) => {
    const item = cart.items.find((i) => i.productId === productId);
    if (!item) return;
      try {
        const res = await axios.put("http://localhost:5000/api/cart/update", {
          productId,
          quantity: item.quantity + 1,
        });
         setCart({ items: res.data.items });
      } catch (err) {
        console.error("Error incrementing quantity:", err);
      }
  };

  // Decrease quantity
  const decrementQuantity = async (productId) => {
    const item = cart.items.find((i) => i.productId === productId);
    if (!item || item.quantity <= 1) return;
      try {
        const res = await axios.put("http://localhost:5000/api/cart/update", {
          productId,
          quantity: item.quantity - 1,
        });
        setCart({ items: res.data.items });
      } catch (err) {
        console.error("Error decrementing quantity:", err);
      }
  };
   useEffect(() => {
    getCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        getCart,
        addToCart,
        removeFromCart,
        incrementQuantity,
        decrementQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
