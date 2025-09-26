
// // src/state/CartContext.jsx
// import React, { createContext, useContext, useEffect, useState } from "react";

// const CartContext = createContext();

// export function CartProvider({ children }) {
//   // ✅ Load cart from localStorage initially
//   const [items, setItems] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("cart") || "[]");
//     } catch {
//       return [];
//     }
//   });

//   // ✅ Persist cart changes to localStorage
//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(items));
//   }, [items]);

//   // ✅ Add product to cart
//   const add = (p) => {
//     setItems((prev) => {
//       const idx = prev.findIndex(
//         (i) =>
//           i.product === p._id ||
//           i.product === p.id ||
//           i.product === p.productId
//       );

//       if (idx >= 0) {
//         // product already in cart → increase qty
//         const copy = [...prev];
//         copy[idx].qty += 1;
//         return copy;
//       }

//       // product not in cart → add new
//       return [
//         ...prev,
//         {
//           product: p._id || p.id || p.productId, // ✅ always store productId
//           name: p.name,
//           price: p.price,
//           qty: 1,
//         },
//       ];
//     });
//   };

//   // ✅ Update item quantity
//   const updateQty = (index, delta) =>
//     setItems((prev) => {
//       const copy = [...prev];
//       copy[index].qty = Math.max(1, copy[index].qty + delta); // never < 1
//       return copy;
//     });

//   // ✅ Remove item from cart
//   const remove = (index) =>
//     setItems((prev) => prev.filter((_, i) => i !== index));

//   // ✅ Clear entire cart
//   const clear = () => setItems([]);

//   return (
//     <CartContext.Provider value={{ items, add, updateQty, remove, clear }}>
//       {children}
//     </CartContext.Provider>
//   );
// }

// // ✅ Custom hook to use CartContext
// export const useCart = () => useContext(CartContext);
import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // always array

  // Load cart from backend
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/cart")
      .then((res) => {
        // ensure items have qty
        const fixedItems = (Array.isArray(res.data) ? res.data : []).map((it) => ({
          ...it,
          qty: it.qty || 1,
        }));
        setItems(fixedItems);
      })
      .catch((err) => console.error("Failed to fetch cart:", err));
  }, []);

  // Add item
  const add = async (item) => {
    try {
      const res = await axios.post("http://localhost:4000/api/cart", item);
      const newItem = { ...res.data, qty: res.data.qty || 1 };

      setItems((prev) => {
        const existing = prev.find((it) => it._id === newItem._id);
        if (existing) {
          // increase qty if already exists
          return prev.map((it) =>
            it._id === newItem._id ? { ...it, qty: it.qty + 1 } : it
          );
        }
        return [...prev, newItem];
      });
    } catch (err) {
      console.error("Add failed:", err);
    }
  };

  // Update qty (+/-)
  const updateQty = (index, delta) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, qty: Math.max(1, (item.qty || 1) + delta) }
          : item
      )
    );
  };

  // Remove single item
  const remove = async (index) => {
    try {
      const id = items[index]._id;
      await axios.delete(`http://localhost:4000/api/cart/${id}`);
      setItems((prev) => prev.filter((_, i) => i !== index));
    } catch (err) {
      console.error("Remove failed:", err);
    }
  };

  // Clear entire cart
  const clear = async () => {
    try {
      await axios.delete("http://localhost:4000/api/cart/clear");
      setItems([]);
    } catch (err) {
      console.error("Clear failed:", err);
    }
  };

  return (
    <CartContext.Provider value={{ items, add, updateQty, remove, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
