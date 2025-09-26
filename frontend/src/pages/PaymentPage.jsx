// pages/PaymentPage.jsx
import { useEffect } from "react";

const API = "http://localhost:4000";

export default function PaymentPage({ orderId, onSuccess }) {
  useEffect(() => {
    const load = async () => {
      // 1) create RZP order for this DB order
      const res = await fetch(`${API}/api/payments/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      const { keyId, rzpOrder } = await res.json();

      const options = {
        key: keyId,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        name: "My Shop",
        order_id: rzpOrder.id,
        handler: async (response) => {
          // 2) verify
          const v = await fetch(`${API}/api/payments/verify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              dbOrderId: orderId,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const data = await v.json();
          if (data.success) onSuccess(orderId);
        },
        prefill: { name: "Demo User", email: "demo@example.com", contact: "9999999999" },
        theme: { color: "#3399cc" },
      };

      // load script then open
      if (!window.Razorpay) {
        const s = document.createElement("script");
        s.src = "https://checkout.razorpay.com/v1/checkout.js";
        s.onload = () => new window.Razorpay(options).open();
        document.body.appendChild(s);
      } else {
        new window.Razorpay(options).open();
      }
    };
    load();
  }, [orderId]);

  return null;
}
