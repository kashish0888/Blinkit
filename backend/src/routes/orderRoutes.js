// import express from "express";
// import {
//   createOrder,
//   getOrders,
//   getOrderById,
//   updateOrderStatus,
// } from "../controllers/orderController.js";

// const router = express.Router();

// // /api/orders
// router.post("/", createOrder);          // create new order
// router.get("/", getOrders);             // get all orders
// router.get("/:id", getOrderById);       // get order by id
// router.put("/:id", updateOrderStatus);  // update order status

// export default router;  //
// 
 
// import express from "express";
// import Order from "../models/Order.js";

// const router = express.Router();

// // GET /api/orders/:id
// router.get("/:id", async (req, res) => {
//   try {
//     const order = await Order.findById(req.params.id);
//     if (!order) return res.status(404).json({ error: "Order not found" });
//     res.json(order);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch order" });
//   }
// });

// export default router;

// src/routes/orderRoutes.js
// import express from "express";
// import { getOrder } from "../controllers/orderController.js";

// const router = express.Router();
// router.get("/:id", getOrder);

// export default router;


// import express from "express";
// import { createOrder, getOrderById, getAllOrders } from "../controllers/orderController.js";

// const router = express.Router();

// // Create new order
// router.post("/", createOrder);

// // Get a single order by ID
// router.get("/:id", getOrderById);

// // (Optional) Get all orders
// router.get("/", getAllOrders);

// export default router;

// routes/orderRoutes.js
// routes/orderRoutes.js
import express from "express";
import { createOrder, getOrder, getUserOrders, updateOrderStatus } from "../controllers/orderController.js";

const router = express.Router();

router.post("/checkout", createOrder); // <-- checkout route
router.get("/:id", getOrder);
router.get("/user/:userId", getUserOrders);
router.put("/:id/status", updateOrderStatus);

export default router;
