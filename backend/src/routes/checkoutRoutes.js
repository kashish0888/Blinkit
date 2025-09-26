// import express from "express";
// import { checkout } from "../controllers/checkoutController.js";

// const router = express.Router();

// router.post("/", checkout); // POST /api/checkout

// export default router;
// // src/routes/checkoutRoutes.js

// import express from "express";
// import { createOrder } from "../controllers/orderController.js";

// const router = express.Router();
// router.post("/", createOrder);

// export default router;
import express from "express";
import Order from "../models/Order.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create new order
router.post("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId; // authMiddleware sets this

    const { items, total, couponCode } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    const newOrder = new Order({
      userId,
      items,
      totalPrice: total,
      couponCode: couponCode || "",
      status: "pending",
    });

    await newOrder.save();

    res.status(201).json({ message: "Order placed successfully", _id: newOrder._id });
  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
});

export default router;
