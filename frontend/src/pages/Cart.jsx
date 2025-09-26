// // src/pages/Cart.jsx
// import React, { useState } from "react";
// import { useCart } from "../state/CartContext";
// import { useNavigate } from "react-router-dom";

// const API = "http://localhost:4000";

// export default function Cart() {
//   const { items, updateQty, remove, clear } = useCart();
//   const [coupon, setCoupon] = useState("");
//   const [couponMessage, setCouponMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);

//   // Calculate discount dynamically
//   const discount = coupon === "SAVE10" ? Math.floor(subtotal * 0.1)
//                    : coupon === "FLAT50" ? 50
//                    : 0;

//   const finalTotal = Math.max(0, subtotal - discount);

//   const applyCoupon = () => {
//     if (coupon === "SAVE10") {
//       setCouponMessage("Coupon applied! You saved 10%");
//     } else if (coupon === "FLAT50") {
//       setCouponMessage("Coupon applied! You saved ₹50");
//     } else {
//       setCouponMessage("Invalid coupon");
//     }
//   };

//   const handleProceedToPayment = async () => {
//   if (items.length === 0) return alert("Cart is empty");
//   setLoading(true);

//   try {
//     // Map payload for backend
//     const payloadItems = items.map(it => ({
//       product:it.id||it._id,
//       qty:it.qty,
//     }));
   

//     console.log("Checkout payload:", payloadItems);

//     const response = await fetch(`${API}/api/checkout`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         items: payloadItems,
//         couponCode: coupon || "",
//         userId: "demo-user"  // replace with auth user if available
//       }),
//     });

//     const resData = await response.json();

//     if (!response.ok) {
//       alert(resData.error || "Checkout failed");
//       setLoading(false);
//       return;
//     }

//     if (!resData.orderId) {
//       alert("Checkout failed: missing order ID");
//       setLoading(false);
//       return;
//     }

//     clear();
//     navigate(`/order/${resData.orderId}`);

//   } catch (err) {
//     console.error("Checkout error:", err);
//     alert("Checkout error: " + err.message);
//   } finally {
//     setLoading(false);
//   }
// };

//   const handleUpdateQty = (idx, change) => {
//     const newQty = items[idx].qty + change;
//     if (newQty < 1) return; // Prevent negative quantities
//     updateQty(idx, change);
//   };

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-semibold mb-4">Your Cart</h2>

//       {items.length === 0 ? (
//         <p>Your cart is empty</p>
//       ) : (
//         <>
//           {items.map((item, idx) => (
//             <div key={idx} className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow-sm mb-3">
//               <div>
//                 <h3 className="font-semibold">{item.name}</h3>
//                 <p>₹{item.price} × {item.qty}</p>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <button className="px-2 py-1 border rounded" onClick={() => handleUpdateQty(idx, -1)}>-</button>
//                 <span className="px-2">{item.qty}</span>
//                 <button className="px-2 py-1 border rounded" onClick={() => handleUpdateQty(idx, 1)}>+</button>
//                 <button className="ml-2 px-3 py-1 border rounded bg-red-100" onClick={() => remove(idx)}>Remove</button>
//               </div>
//             </div>
//           ))}

//           <div className="bg-gray-100 p-4 rounded-xl shadow-sm mb-3">
//             <h3 className="font-semibold mb-2">Apply Coupon</h3>
//             <div className="flex space-x-2">
//               <input
//                 type="text"
//                 placeholder="Enter coupon code"
//                 value={coupon}
//                 onChange={(e) => setCoupon(e.target.value.toUpperCase())}
//                 className="flex-1 p-2 border rounded"
//               />
//               <button onClick={applyCoupon} className="px-4 py-2 bg-green-500 text-white rounded">Apply</button>
//             </div>
//             {couponMessage && <p className={`mt-2 ${discount > 0 ? "text-green-600" : "text-red-600"}`}>{couponMessage}</p>}
//           </div>

//           <div className="bg-gray-100 p-4 rounded-xl shadow-sm">
//             <p className="text-lg font-medium">Subtotal: ₹{subtotal}</p>
//             {discount > 0 && <p className="text-green-600">Discount: -₹{discount}</p>}
//             <p className="text-xl font-bold mt-2">Total: ₹{finalTotal}</p>
//           </div>

//           <div className="mt-4 flex space-x-3">
//             <button className="px-4 py-2 border rounded" onClick={clear} disabled={loading}>Clear</button>
//             <button
//               className="px-4 py-2 bg-yellow-400 text-black rounded"
//               onClick={handleProceedToPayment}
//               disabled={loading || items.length === 0}
//             >
//               {loading ? "Placing order..." : "Proceed to Payment"}
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }



// import React, { useState } from "react";
// import { useCart } from "../state/CartContext";
// import { useNavigate } from "react-router-dom";

// const API = "http://localhost:4000";

// export default function Cart() {
//   const { items, updateQty, remove, clear } = useCart();
//   const [coupon, setCoupon] = useState("");
//   const [couponMessage, setCouponMessage] = useState("");
//   const [discount, setDiscount] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const safeItems = Array.isArray(items) ? items : [];


//   const subtotal = Array.isArray(items) 
//   ? items.reduce((acc, item) => acc + item.price * item.qty, 0) 
//   : 0;
//   const finalTotal = Math.max(0, subtotal - discount);

//   const applyCoupon = async () => {
//     if (!coupon) return;
//     try {
//       const res = await fetch(`${API}/api/coupons/${coupon}`);
//       const data = await res.json();

//       if (!res.ok || !data.active) {
//         setCouponMessage("Invalid or inactive coupon");
//         setDiscount(0);
//         return;
//       }

//       if (subtotal < data.minOrderValue) {
//         setCouponMessage(`Min order ₹${data.minOrderValue} required`);
//         setDiscount(0);
//         return;
//       }

//       let d = 0;
//       if (data.discountType === "PERCENT") {
//         d = Math.floor((subtotal * data.amount) / 100);
//       } else if (data.discountType === "FLAT") {
//         d = data.amount;
//       }

//       setDiscount(d);
//       setCouponMessage(`Coupon applied! You saved ₹${d}`);
//     } catch (err) {
//       console.error("Coupon error:", err);
//       setCouponMessage("Error applying coupon");
//     }
//   };

//   const handleProceedToPayment = async () => {
//     if (items.length === 0) return alert("Cart is empty");
//     setLoading(true);

//     try {
//       const payloadItems = items.map(it => ({
//         product: it._id,
//         qty: it.qty,
//       }));

//       const response = await fetch(`${API}/api/checkout`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           items: payloadItems,
//           couponCode: coupon || "",
//           userId: "demo-user",
//         }),
//       });

//       const resData = await response.json();
//       if (!response.ok) throw new Error(resData.error || "Checkout failed");

//       clear();
//       navigate(`/order/${resData.orderId}`);
//     } catch (err) {
//       console.error("Checkout error:", err);
//       alert(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-semibold mb-4">Your Cart</h2>

//       {items.length === 0 ? (
//         <p>Your cart is empty</p>
//       ) : (
//         <>
//           {items.map((item, idx) => (
//             <div key={idx} className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow-sm mb-3">
//               <div>
//                 <h3 className="font-semibold">{item.name}</h3>
//                 <p>₹{item.price} × {item.qty}</p>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <button onClick={() => updateQty(idx, -1)} className="px-2 py-1 border rounded">-</button>
//                 <span className="px-2">{item.qty}</span>
//                 <button onClick={() => updateQty(idx, 1)} className="px-2 py-1 border rounded">+</button>
//                 <button onClick={() => remove(idx)} className="ml-2 px-3 py-1 border rounded bg-red-100">Remove</button>
//               </div>
//             </div>
//           ))}

//           <div className="bg-gray-100 p-4 rounded-xl shadow-sm mb-3">
//             <h3 className="font-semibold mb-2">Apply Coupon</h3>
//             <div className="flex space-x-2">
//               <input
//                 type="text"
//                 value={coupon}
//                 onChange={(e) => setCoupon(e.target.value.toUpperCase())}
//                 placeholder="Enter coupon code"
//                 className="flex-1 p-2 border rounded"
//               />
//               <button onClick={applyCoupon} className="px-4 py-2 bg-green-500 text-white rounded">
//                 Apply
//               </button>
//             </div>
//             {couponMessage && <p className="mt-2 text-sm text-green-600">{couponMessage}</p>}
//           </div>

//           <div className="bg-gray-100 p-4 rounded-xl shadow-sm">
//             <p>Subtotal: ₹{subtotal}</p>
//             {discount > 0 && <p className="text-green-600">Discount: -₹{discount}</p>}
//             <p className="text-xl font-bold">Total: ₹{finalTotal}</p>
//           </div>

//           <div className="mt-4 flex space-x-3">
//             <button onClick={clear} className="px-4 py-2 border rounded" disabled={loading}>Clear</button>
//             <button
//               onClick={handleProceedToPayment}
//               className="px-4 py-2 bg-yellow-400 text-black rounded"
//               disabled={loading}
//             >
//               {loading ? "Placing order..." : "Proceed to Payment"}
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }


import React, { useState } from "react";
import { useCart } from "../state/CartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const API = "http://localhost:4000";

export default function Cart() {
  const { items, updateQty, remove, clear } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState({ text: "", type: "" }); // type = "success" | "error"
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const safeItems = Array.isArray(items) ? items : [];
  const subtotal = safeItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const finalTotal = Math.max(0, subtotal - discount);

  // ---------- APPLY COUPON ----------
  const applyCoupon = async () => {
    if (!coupon) return;

    try {
      const res = await fetch(`${API}/api/coupons/${coupon}`);
      const data = await res.json();

      if (!res.ok || !data.active) {
        setCouponMessage({ text: "Invalid or inactive coupon", type: "error" });
        setDiscount(0);
        return;
      }

      if (subtotal < data.minOrderValue) {
        setCouponMessage({
          text: `Min order ₹${data.minOrderValue} required`,
          type: "error",
        });
        setDiscount(0);
        return;
      }

      let d = 0;
      if (data.discountType === "PERCENT") {
        d = Math.floor((subtotal * data.amount) / 100);
      } else if (data.discountType === "FLAT") {
        d = data.amount;
      }

      setDiscount(d);
      setCouponMessage({ text: `Coupon applied! You saved ₹${d}`, type: "success" });
    } catch (err) {
      console.error("Coupon error:", err);
      setCouponMessage({ text: "Error applying coupon", type: "error" });
    }
  };

  // ---------- PROCEED TO PAYMENT ----------
  const handleProceedToPayment = async () => {
  if (safeItems.length === 0) return alert("Cart is empty");
  setLoading(true);

  try {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login before placing an order");
      setLoading(false);
      return;
    }

    // Prepare payload
    const payloadItems = safeItems.map((it) => ({
      product: it._id,
      qty: it.qty,
    }));

    const response = await axios.post(
      `${API}/api/checkout`,
      {
        items: payloadItems,
        total: finalTotal,
        couponCode: coupon || "",
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Assuming response.data contains order info
    clear();
    navigate(`/order/${response.data._id}`);
  } catch (err) {
    console.error("Checkout error:", err);
    alert(err.response?.data?.error || err.message || "Checkout failed");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Your Cart</h2>

      {safeItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {safeItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between bg-gray-50 p-4 rounded-xl shadow-sm mb-3"
            >
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>₹{item.price} × {item.qty}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => item.qty > 1 && updateQty(idx, -1)} // prevent going below 1
                  className="px-2 py-1 border rounded"
                >
                  -
                </button>
                <span className="px-2">{item.qty}</span>
                <button
                  onClick={() => updateQty(idx, 1)}
                  className="px-2 py-1 border rounded"
                >
                  +
                </button>
                <button
                  onClick={() => remove(idx)}
                  className="ml-2 px-3 py-1 border rounded bg-red-100"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Coupon */}
          <div className="bg-gray-100 p-4 rounded-xl shadow-sm mb-3">
            <h3 className="font-semibold mb-2">Apply Coupon</h3>
            <div className="flex space-x-2">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                placeholder="Enter coupon code"
                className="flex-1 p-2 border rounded"
              />
              <button
                onClick={applyCoupon}
                className="px-4 py-2 bg-green-500 text-white rounded"
              >
                Apply
              </button>
            </div>
            {couponMessage.text && (
              <p
                className={`mt-2 text-sm ${
                  couponMessage.type === "success"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {couponMessage.text}
              </p>
            )}
          </div>

          {/* Totals */}
          <div className="bg-gray-100 p-4 rounded-xl shadow-sm">
            <p>Subtotal: ₹{subtotal}</p>
            {discount > 0 && (
              <p className="text-green-600">Discount: -₹{discount}</p>
            )}
            <p className="text-xl font-bold">Total: ₹{finalTotal}</p>
          </div>

          <div className="mt-4 flex space-x-3">
            <button
              onClick={clear}
              className="px-4 py-2 border rounded"
              disabled={loading}
            >
              Clear
            </button>
            <button
              onClick={handleProceedToPayment}
              className="px-4 py-2 bg-yellow-400 text-black rounded"
              disabled={loading}
            >
              {loading ? "Placing order..." : "Proceed to Payment"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
