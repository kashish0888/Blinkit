// // src/pages/Order.jsx
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// const API = "http://localhost:4000";

// export default function OrderPage() {
//   const { id } = useParams();
//   const [order, setOrder] = useState(null);

//   useEffect(() => {
//     const fetchOrder = async () => {
//       const res = await fetch(`${API}/api/orders/${id}`).then(r => r.json());
//       setOrder(res);
//     };
//     fetchOrder();
//     const interval = setInterval(fetchOrder, 3000); // poll every 3s
//     return () => clearInterval(interval);
//   }, [id]);

//   if (!order) return <p>Loading...</p>;

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-3">Order #{order._id}</h2>
//       <p>Status: <span className="font-semibold">{order.status}</span></p>
//       {order.partner && <p>Delivery Partner: {order.partner.name}</p>}
//       {order.remainingEtaSeconds !== null &&
//         <p>ETA: {order.remainingEtaSeconds} sec</p>}
//       <h3 className="mt-3 font-semibold">Items</h3>
//       <ul>
//         {order.items.map((it, idx) => (
//           <li key={idx}>{it.product.name} × {it.qty}</li>
//         ))}
//       </ul>
//       <p className="mt-2">Total: ₹{order.total}</p>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// const API = "http://localhost:4000";

// export default function Order() {
//   const { orderId } = useParams();
//   const [order, setOrder] = useState(null);

//   useEffect(() => {
//     const fetchOrder = async () => {
//       const res = await fetch(`${API}/api/orders/${orderId}`).then(r => r.json());
//       setOrder(res);
//     };
//     fetchOrder();
//     const interval = setInterval(fetchOrder, 3000);
//     return () => clearInterval(interval);
//   }, [orderId]);

//   if (!order) return <p>Loading...</p>;

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-3">Order #{order._id}</h2>
//       <p>Status: <span className="font-semibold">{order.status}</span></p>
//       {order.partner && <p>Delivery Partner: {order.partner.name}</p>}
//       {order.remainingEtaSeconds != null && <p>ETA: {order.remainingEtaSeconds} sec</p>}
//       <h3 className="mt-3 font-semibold">Items</h3>
//       <ul>
//         {order.items.map((it, idx) => (
//           <li key={idx}>{it.product.name} × {it.qty}</li>
//         ))}
//       </ul>
//       <p className="mt-2">Total: ₹{order.finalAmount}</p>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// export default function OrderPage() {
//   const { id } = useParams();
//   const [order, setOrder] = useState(null);

//   useEffect(() => {
//     const fetchOrder = async () => {
//       try {
//         const res = await fetch(`http://localhost:4000/api/orders/${id}`);
//         const data = await res.json();
//         setOrder(data);
//       } catch (err) {
//         console.error("Failed to fetch order:", err);
//       }
//     };
//     if (id) fetchOrder();
//   }, [id]);

//   if (!order) return <p>Loading order...</p>;

//   return (
//     <div>
//       <h2>Order {order.orderId}</h2>
//       <p>User: {order.userId}</p>
//       <p>Total: {order.total}</p>
//       <h3>Items:</h3>
//       <ul>
//         {order.items.map((item, idx) => (
//           <li key={idx}>
//             {item.product} × {item.qty}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }


// pages/OrderPlaced.jsx
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

const API = "http://localhost:4000";

export default function OrderPlaced() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [seconds, setSeconds] = useState(15);
  const timerRef = useRef(null);
  const pollRef = useRef(null);

  // countdown
  useEffect(() => {
    timerRef.current = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // poll for assignment every 2s
  useEffect(() => {
    const fetchOrder = async () => {
      const res = await fetch(`${API}/api/orders/${orderId}`);
      const data = await res.json();
      setOrder(data);
    };
    fetchOrder();
    pollRef.current = setInterval(fetchOrder, 2000);
    return () => clearInterval(pollRef.current);
  }, [orderId]);

  const partner = order?.deliveryPartner;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold">Order Placed</h2>
      <p className="mt-1">Order ID: {orderId}</p>

      {!partner ? (
        <div className="mt-3">
          <p>Assigning a delivery partner…</p>
          <p className="text-sm text-gray-600">Estimated in ~{seconds}s</p>
        </div>
      ) : (
        <div className="mt-4 bg-green-50 p-3 rounded">
          <p className="font-medium">Partner Assigned</p>
          <p>{partner.name} — {partner.phone}</p>
        </div>
      )}

      <div className="mt-4">
        <p className="font-medium">Status: {order?.status || "..."}</p>
        <p>Total: ₹{order?.total ?? "..."}</p>
      </div>
    </div>
  );
}
