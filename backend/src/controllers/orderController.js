// import Order from "../models/Order.js";

// // @desc    Create new order
// // @route   POST /api/orders
// export const createOrder = async (req, res, next) => {
//   try {
//     const order = new Order(req.body);
//     const savedOrder = await order.save();
//     res.status(201).json(savedOrder);
//   } catch (err) {
//     next(err);
//   }
// };

// // @desc    Get all orders
// // @route   GET /api/orders
// export const getOrders = async (req, res, next) => {
//   try {
//     const orders = await Order.find();
//     res.json(orders);
//   } catch (err) {
//     next(err);
//   }
// };

// // @desc    Get order by ID
// // @route   GET /api/orders/:id
// export const getOrderById = async (req, res, next) => {
//   try {
//     const order = await Order.findById(req.params.id);
//     if (!order) return res.status(404).json({ message: "Order not found" });
//     res.json(order);
//   } catch (err) {
//     next(err);
//   }
// };

// // @desc    Update order status
// // @route   PUT /api/orders/:id
// export const updateOrderStatus = async (req, res, next) => {
//   try {
//     const order = await Order.findById(req.params.id);
//     if (!order) return res.status(404).json({ message: "Order not found" });

//     order.status = req.body.status || order.status;
//     const updatedOrder = await order.save();
//     res.json(updatedOrder);
//   } catch (err) {
//     next(err);
//   }
// };
// src/controllers/orderController.js
// const orders = {}; // simple in-memory storage (replace with DB later)

// export const createOrder = (req, res) => {
//   const { items, couponCode, userId } = req.body;

//   if (!items || !Array.isArray(items) || items.length === 0) {
//     return res.status(400).json({ error: "Cart is empty" });
//   }

//   const orderId = "order-" + Date.now();

//   const order = {
//     orderId,
//     userId,
//     items,
//     couponCode: couponCode || null,
//     total: items.reduce((sum, item) => sum + item.qty * 100, 0), // dummy price = 100
//   };

//   orders[orderId] = order;

//   res.status(201).json({ orderId });
// };

// export const getOrder = (req, res) => {
//   const { id } = req.params;
//   const order = orders[id];

//   if (!order) return res.status(404).json({ error: "Order not found" });

//   res.json(order);
// };
// controllers/orderController.js
import Order, { OrderStatus } from "../models/Order.js";

// Create new order
export const createOrder = async (req, res) => {
  try {
    const { userId, items, total } = req.body;

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ error: "userId and items are required" });
    }

    const order = new Order({
      userId,
      items: items.map((it) => ({
        productId: it.productId,   // must match Product schema
        name: it.name,
        price: it.price,
        quantity: it.quantity,
      })),
      total,
      status: OrderStatus.PLACED, // default initial status
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    console.error("Error creating order:", err);
    res.status(500).json({ error: "Failed to create order" });
  }
};

// Get single order
export const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("partnerId");
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (err) {
    console.error("Error fetching order:", err);
    res.status(500).json({ error: "Failed to fetch order" });
  }
};

// Get all orders of a user
export const getUserOrders = async (req, res) => {
  try {
    const list = await Order.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });
    res.json(list);
  } catch (err) {
    console.error("Error fetching user orders:", err);
    res.status(500).json({ error: "Failed to fetch user orders" });
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });

    // Validate status
    if (!Object.values(OrderStatus).includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    order.status = status;
    await order.save();

    // free partner on DELIVERED
    if (status === OrderStatus.DELIVERED && order.partnerId) {
      const DeliveryPartner = (await import("../models/deliveryPartner.js"))
        .default;
      await DeliveryPartner.findByIdAndUpdate(order.partnerId, {
        activeOrderId: null,
      });
    }

    res.json(order);
  } catch (err) {
    console.error("Error updating order status:", err);
    res.status(500).json({ error: "Failed to update order" });
  }
};
