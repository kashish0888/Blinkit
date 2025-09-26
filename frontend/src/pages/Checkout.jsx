// import React, { useState } from "react";

// export default function Checkout() {
//   const [response, setResponse] = useState(null);

//   const handleCheckout = async () => {
//     const payload = {
//       items: [
//         { product: "68af5c009304689fedf3dd22", qty: 2 }, // ✅ valid 24-char ObjectId
//         { product: "68af5c009304689fedf3dd23", qty: 1 }, // ✅ valid 24-char ObjectId
//       ],
//       couponCode: "SAVE10",
//       userId: "demo-user",
//     };

//     console.log("Sending payload:", payload);

//     const res = await fetch("http://localhost:4000/api/checkout", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(payload),
//     });

//     const data = await res.json();
//     setResponse(data);
//   };

//   return (
//     <div>
//       <h2>Checkout Test</h2>
//       <button onClick={handleCheckout}>Place Order</button>
//       {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [response, setResponse] = useState(null);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    const payload = {
      items: [
        { product: "68af5c009304689fedf3dd22", qty: 2 },
        { product: "68af5c009304689fedf3dd23", qty: 1 },
      ],
      couponCode: "SAVE10",
      userId: "demo-user",
    };

    const res = await fetch("http://localhost:4000/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setResponse(data);

    if (data.orderId) {
      navigate(`/orders/${data.orderId}`);
    }
  };

  return (
    <div>
      <h2>Checkout Test</h2>
      <button onClick={handleCheckout}>Place Order</button>
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
}
