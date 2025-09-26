// ./src/controllers/checkoutController.js

// export const checkout = (req, res) => {
//   const { items, couponCode, userId } = req.body;

//   if (!items || !Array.isArray(items) || items.length === 0) {
//     return res.status(400).json({ error: "Cart is empty" });
//   }

//   // TODO: Calculate total, apply coupon, save order in DB
//   const orderId = "demo-order-123";

//   res.status(201).json({ orderId });
// };
// import Order from "../models/Order.js"; // ✅ create this model if not already

// export const checkout = async (req, res) => {
//   try {
//     const { items, couponCode, userId } = req.body;

//     if (!items || !Array.isArray(items) || items.length === 0) {
//       return res.status(400).json({ error: "Cart is empty" });
//     }

//     // calculate total (basic version, you can enhance)
//     let total = items.reduce((sum, it) => sum + (it.price * it.qty), 0);

//     // apply coupon (example)
//     if (couponCode === "DISCOUNT10") {
//       total *= 0.9;
//     }

//     // save order to DB
//     const newOrder = new Order({
//       userId,
//       items,
//       couponCode,
//       total,
//     });

//     await newOrder.save();

//     res.status(201).json({ orderId: newOrder._id }); // ✅ real ID now
//   } catch (err) {
//     console.error("Checkout error:", err);
//     res.status(500).json({ error: "Checkout failed" });
//   }
// };

// controllers/checkoutController.js

// import Order from "../models/Order.js"; // make sure you have an Order model

// export const checkout = async (req, res) => {
//   try {
//     const { items, couponCode, userId } = req.body;

//     if (!items || !Array.isArray(items) || items.length === 0) {
//       return res.status(400).json({ error: "Cart is empty" });
//     }

//     // calculate total
//     let total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

//     // TODO: apply coupon logic here if needed

//     // create order in DB
//     const newOrder = new Order({
//       userId,
//       items,
//       total,
//       status: "PLACED",
//       placedAt: new Date(),
//       partnerId: null,
//     });

//     const savedOrder = await newOrder.save();

//     // return the real MongoDB _id
//     return res.status(201).json({ 
//       orderId: savedOrder._id,
//       status: savedOrder.status,
//       total: savedOrder.total
//     });

//   } catch (error) {
//     console.error("Checkout error:", error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// };


// backend/src/controllers/checkoutController.js
import Order from "../models/Order.js";

export const checkout = async (req, res) => {
  try {
    const { items, couponCode, userId } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "No items in cart" });
    }

    // Calculate total
    const subtotal = items.reduce((acc, it) => acc + (it.qty || 0) * 100, 0); // replace 100 with product price lookup

    // Create order
    const order = new Order({
      user: userId,
      items,
      coupon: couponCode || null,
      total: subtotal,
      status: "PENDING",
    });

    await order.save();

    res.json({ success: true, orderId: order._id });
  } catch (err) {
    console.error("Checkout API error:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
};
