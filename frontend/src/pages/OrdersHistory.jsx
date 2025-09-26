// // src/pages/OrdersHistory.jsx
// import React, { useEffect, useState } from "react";
// const API = "http://localhost:4000";

// export default function OrdersHistory() {
//   const [active, setActive] = useState([]);
//   const [historyByPartner, setHistoryByPartner] = useState({});

//   async function load() {
//     const r = await fetch(`${API}/api/orders`).then(res => res.json());
//     setActive(r.active || []);
//     setHistoryByPartner(r.historyByPartner || {});
//   }

//   useEffect(() => { load(); }, []);

//   return (
//     <div className="p-4">
//       <h2 className="text-xl mb-3">Orders</h2>

//       <section className="mb-6">
//         <h3 className="font-semibold">Active Orders</h3>
//         {active.length === 0 ? <div>No active orders</div> : active.map(o => (
//           <div key={o._id} className="p-2 border rounded my-2">
//             <div>#{o._id} • {o.status}</div>
//             <div>Partner: {o.partner ? o.partner.name : "—"}</div>
//             <div>Total: ₹{o.total}</div>
//           </div>
//         ))}
//       </section>

//       <section>
//         <h3 className="font-semibold">History (by Partner)</h3>
//         {Object.keys(historyByPartner).length === 0 ? <div>No history yet</div> :
//           Object.entries(historyByPartner).map(([partnerName, orders]) => (
//             <div key={partnerName} className="mb-4">
//               <div className="font-medium">{partnerName}</div>
//               {orders.map(o => (
//                 <div key={o.orderId || o._id} className="p-2 border rounded my-1">
//                   <div>#{o.orderId || o._id} • {o.status} • ₹{o.total}</div>
//                 </div>
//               ))}
//             </div>
//           ))
//         }
//       </section>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// const API = "http://localhost:4000";

// export default function OrdersHistory() {
//   const [active, setActive] = useState([]);
//   const [historyByPartner, setHistoryByPartner] = useState({});

//   useEffect(() => {
//     async function load() {
//       const res = await fetch(`${API}/api/orders`).then(r => r.json());
//       setActive(res.active || []);
//       setHistoryByPartner(res.historyByPartner || {});
//     }
//     load();
//   }, []);

//   return (
//     <div className="p-4">
//       <h2 className="text-xl mb-3">Orders</h2>

//       <section className="mb-6">
//         <h3 className="font-semibold">Active Orders</h3>
//         {active.length === 0 ? (
//           <p>No active orders</p>
//         ) : (
//           active.map(o => (
//             <div key={o._id} className="p-2 border rounded my-2">
//               <div>#{o._id} • {o.status}</div>
//               <div>Partner: {o.partner ? o.partner.name : "—"}</div>
//               <div>Total: ₹{o.finalAmount}</div>
//             </div>
//           ))
//         )}
//       </section>

//       <section>
//         <h3 className="font-semibold">History (by Partner)</h3>
//         {Object.keys(historyByPartner).length === 0 ? (
//           <p>No history yet</p>
//         ) : (
//           Object.entries(historyByPartner).map(([partnerName, orders]) => (
//             <div key={partnerName} className="mb-4">
//               <div className="font-medium">{partnerName}</div>
//               {orders.map(o => (
//                 <div key={o._id} className="p-2 border rounded my-1">
//                   <div>#{o._id} • {o.status} • ₹{o.finalAmount}</div>
//                 </div>
//               ))}
//             </div>
//           ))
//         )}
//       </section>
//     </div>
//   );
// }

// pages/OrdersHistory.jsx
import React, { useEffect, useState } from "react";
const API = "http://localhost:4000";

export default function OrdersHistory({ userId = "demo-user" }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(`${API}/api/orders/user/${userId}`)
      .then(res => res.json())
      .then(setOrders);
  }, [userId]);

  const active = orders.filter(o => !["DELIVERED", "CANCELLED"].includes(o.status));
  const past = orders.filter(o => ["DELIVERED", "CANCELLED"].includes(o.status));

  const isNew = (createdAt) => Date.now() - new Date(createdAt).getTime() < 5 * 60 * 1000; // 5 min

  return (
    <div className="p-4 grid md:grid-cols-2 gap-4">
      <div>
        <h3 className="text-lg font-semibold">Active</h3>
        {active.map(o => (
          <div key={o._id} className="mt-2 p-3 border rounded">
            <div className="flex items-center justify-between">
              <p>Order #{o._id.slice(-6)} — {o.status}</p>
              {isNew(o.createdAt) && <span className="text-xs bg-blue-100 px-2 py-0.5 rounded">New</span>}
            </div>
            <p>Items: {o.items.map(i => `${i.qty}x ${i.name ?? i.product}`).join(", ")}</p>
            <p>Total: ₹{o.total}</p>
            <p>Partner: {o.deliveryPartner ? o.deliveryPartner.name ?? "Assigned" : "Pending"}</p>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold">History</h3>
        {past.map(o => (
          <div key={o._id} className="mt-2 p-3 border rounded">
            <p>Order #{o._id.slice(-6)} — {o.status}</p>
            <p>Total: ₹{o.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
