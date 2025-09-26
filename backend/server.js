// // // backend/server.js
// import express from 'express';
// import mongoose from 'mongoose';
// import cors from 'cors';
// import 'dotenv/config';

// const app = express();
// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 4000;
// const MONGODB_URI =
//   process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blinkit_mern';

// // ================= Schemas =================
// const ProductSchema = new mongoose.Schema({
//   name: String,
//   price: Number,
//   image: String,
//   stock: Number,
// });

// const CouponSchema = new mongoose.Schema({
//   code: String,
//   discountType: { type: String, enum: ['PERCENT', 'FLAT'] },
//   amount: Number,
//   minOrderValue: Number,
//   active: Boolean,
// });

// const PartnerSchema = new mongoose.Schema({
//   name: String,
//   busy: { type: Boolean, default: false },
//   currentOrder: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
//   history: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
//   lastAssignedAt: Date,
// });

// const OrderSchema = new mongoose.Schema({
//   userId: { type: String, default: 'guest' },
//   items: [
//     {
//       product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
//       qty: Number,
//       price: Number,
//     },
//   ],
//   totalAmount: Number,
//   discount: Number,
//   finalAmount: Number,
//   coupon: { type: mongoose.Schema.Types.ObjectId, ref: 'Coupon' },
//   partner: { type: mongoose.Schema.Types.ObjectId, ref: 'Partner' },
//   status: {
//     type: String,
//     enum: ['PLACED', 'ASSIGNED', 'DELIVERED'],
//     default: 'PLACED',
//   },
//   etaSeconds: Number,
//   createdAt: { type: Date, default: Date.now },
// });

// // ================= Models =================
// const Product = mongoose.model('Product', ProductSchema);
// const Coupon = mongoose.model('Coupon', CouponSchema);
// const Partner = mongoose.model('Partner', PartnerSchema);
// const Order = mongoose.model('Order', OrderSchema);

// // ✅ Connect to DB
// mongoose
//   .connect(MONGODB_URI)
//   .then(() => console.log('MongoDB connected ✅'))
//   .catch((err) => console.error(err));

// // ================= API Routes =================

// // 🛒 Get all products
// app.get('/api/products', async (req, res) => {
//   res.json(await Product.find());
// });

// // 🎟 Validate coupon
// app.post('/api/coupons/validate', async (req, res) => {
//   const { code, subtotal } = req.body;
//   const coupon = await Coupon.findOne({ code, active: true });
//   if (!coupon) return res.status(400).json({ error: 'Invalid coupon' });
//   if (subtotal < coupon.minOrderValue)
//     return res.status(400).json({ error: 'Subtotal too low for this coupon' });

//   let discount =
//     coupon.discountType === 'PERCENT'
//       ? (subtotal * coupon.amount) / 100
//       : coupon.amount;

//   res.json({ valid: true, discount });
// });

// // 🛒 Checkout
// app.post('/api/checkout', async (req, res) => {
//   try {
//     const { items, couponCode, userId = 'guest' } = req.body;

//     if (!items || !Array.isArray(items) || items.length === 0) {
//       res.status(400).json({ error: 'Cart empty' });
//       return;
//     }

//     // Validate items & compute subtotal
//     let subtotal = 0;
//     const persistedItems = [];

//     for (const it of items) {
//       // Validate product ID
//       if (!mongoose.Types.ObjectId.isValid(it.product)) {
//         res.status(400).json({ error: `Invalid product ID: ${it.product}` });
//         return;
//       }

//       const p = await Product.findById(it.product);
//       if (!p) {
//         res.status(400).json({ error: `Product not found: ${it.product}` });
//         return;
//       }

//       if (p.stock < it.qty) {
//         res.status(400).json({ error: `Out of stock: ${p.name}` });
//         return;
//       }

//       subtotal += p.price * it.qty;
//       persistedItems.push({ product: p._id, qty: it.qty, price: p.price });
//     }

//     // Apply coupon
//     let discount = 0;
//     let coupon = null;
//     if (couponCode) {
//       coupon = await Coupon.findOne({ code: couponCode, active: true });
//       if (coupon && subtotal >= coupon.minOrderValue) {
//         discount =
//           coupon.discountType === 'PERCENT'
//             ? (subtotal * coupon.amount) / 100
//             : coupon.amount;
//       }
//     }

//     const finalAmount = subtotal - discount;

//     // Create order
//     const order = await Order.create({
//       userId,
//       items: persistedItems,
//       totalAmount: subtotal,
//       discount,
//       finalAmount,
//       coupon: coupon ? coupon._id : null,
//       status: 'PLACED',
//       etaSeconds: 60,
//     });

//     // Assign partner
//     const partner = await Partner.findOneAndUpdate(
//       { busy: false },
//       { busy: true, currentOrder: order._id, lastAssignedAt: new Date() },
//       { new: true }
//     );

//     if (partner) {
//       order.partner = partner._id;
//       order.status = 'ASSIGNED';
//       await order.save();

//       partner.history.push(order._id);
//       await partner.save();
//     }

//     res.json({ success: true, orderId: order._id, etaSeconds: order.etaSeconds });
//   } catch (err) {
//     console.error('Checkout error:', err);
//     res.status(500).json({ error: 'Checkout failed', details: err.message });
//   }
// });

// // 📦 User orders
// app.get('/api/users/:userId/orders', async (req, res) => {
//   try {
//     const orders = await Order.find({ userId: req.params.userId })
//       .populate('items.product')
//       .populate('partner')
//       .populate('coupon');
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // 🚚 All partners
// app.get('/api/partners', async (req, res) => {
//   res.json(await Partner.find());
// });

// // ========================================================
// app.listen(PORT, () =>
//   console.log(`Server running at http://localhost:${PORT}`)
// );

//backend/server.js

// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import "dotenv/config";

// const app = express();
// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 4000;
// const MONGODB_URI =
//   process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/blinkit_mern";

// // ================= Schemas =================
// const ProductSchema = new mongoose.Schema({
//   name: String,
//   price: Number,
//   image: String,
//   stock: Number,
// });

// const CouponSchema = new mongoose.Schema({
//   code: String,
//   discountType: { type: String, enum: ["PERCENT", "FLAT"] },
//   amount: Number,
//   minOrderValue: Number,
//   active: Boolean,
// });

// const PartnerSchema = new mongoose.Schema({
//   name: String,
//   busy: { type: Boolean, default: false },
//   currentOrder: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
//   history: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
//   lastAssignedAt: Date,
// });

// const OrderSchema = new mongoose.Schema({
//   userId: { type: String, default: "guest" },
//   items: [
//     {
//       product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
//       qty: Number,
//       price: Number,
//     },
//   ],
//   totalAmount: Number,
//   discount: Number,
//   finalAmount: Number,
//   coupon: { type: mongoose.Schema.Types.ObjectId, ref: "Coupon" },
//   partner: { type: mongoose.Schema.Types.ObjectId, ref: "Partner" },
//   status: {
//     type: String,
//     enum: ["PLACED", "ASSIGNED", "DELIVERED"],
//     default: "PLACED",
//   },
//   etaSeconds: Number,
//   createdAt: { type: Date, default: Date.now },
// });

// // ================= Models =================
// const Product = mongoose.model("Product", ProductSchema);
// const Coupon = mongoose.model("Coupon", CouponSchema);
// const Partner = mongoose.model("Partner", PartnerSchema);
// const Order = mongoose.model("Order", OrderSchema);

// // ✅ Connect to DB
// mongoose
//   .connect(MONGODB_URI)
//   .then(() => console.log("MongoDB connected ✅"))
//   .catch((err) => console.error("MongoDB connection error:", err));

// // ================= API Routes =================

// // 🛒 Get all products
// app.get("/api/products", async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch products" });
//   }
// });

// // 🎟 Validate coupon
// app.post("/api/coupons/validate", async (req, res) => {
//   try {
//     const { code, subtotal } = req.body;
//     const coupon = await Coupon.findOne({ code, active: true });
//     if (!coupon) return res.status(400).json({ error: "Invalid coupon" });
//     if (subtotal < coupon.minOrderValue) {
//       return res.status(400).json({ error: "Subtotal too low for this coupon" });
//     }

//     let discount =
//       coupon.discountType === "PERCENT"
//         ? (subtotal * coupon.amount) / 100
//         : coupon.amount;

//     res.json({ valid: true, discount });
//   } catch (err) {
//     res.status(500).json({ error: "Coupon validation failed" });
//   }
// });

// // 🛒 Checkout
// app.post("/api/checkout", async (req, res) => {
//   try {
//     console.log("REQ BODY:", req.body);
//     const { items, couponCode, userId = "guest" } = req.body;

//     if (!items || !Array.isArray(items) || items.length === 0) {
//       return res.status(400).json({ error: "Cart empty" });
//     }
    

//     // Validate items & compute subtotal
//     let subtotal = 0;
//     const persistedItems = [];

//     for (const it of items) {
//       // Validate product ID
//       const productId=it.product||it._id||it.id;
//       if (!mongoose.Types.ObjectId.isValid(productId)) {
//         return res.status(400).json({ error: `Invalid product ID: ${productId}` });
//       }

//       const p = await Product.findById(productId);
//       if (!p) {
//         return res.status(400).json({ error: `Product not found: ${productId}` });
//       }

//       if (p.stock < it.qty) {
//         return res.status(400).json({ error: `Out of stock: ${p.name}` });
//       }

//       subtotal += p.price * it.qty;
//       persistedItems.push({ product: p._id, qty: it.qty, price: p.price });
//     }

//     // Apply coupon if any
//     let discount = 0;
//     let coupon = null;
//     if (couponCode) {
//       coupon = await Coupon.findOne({ code: couponCode, active: true });
//       if (coupon && subtotal >= coupon.minOrderValue) {
//         discount =
//           coupon.discountType === "PERCENT"
//             ? (subtotal * coupon.amount) / 100
//             : coupon.amount;
//       }
//     }

//     const finalAmount = subtotal - discount;

//     // Create order
//     const order = await Order.create({
//       userId,
//       items: persistedItems,
//       totalAmount: subtotal,
//       discount,
//       finalAmount,
//       coupon: coupon ? coupon._id : null,
//       status: "PLACED",
//       etaSeconds: 60,
//     });

//     // Assign partner (first free one)
//     const partner = await Partner.findOneAndUpdate(
//       { busy: false },
//       { busy: true, currentOrder: order._id, lastAssignedAt: new Date() },
//       { new: true }
//     );

//     if (partner) {
//       order.partner = partner._id;
//       order.status = "ASSIGNED";
//       await order.save();

//       partner.history.push(order._id);
//       await partner.save();
//     }

//     res.json({
//       success: true,
//       orderId: order._id,
//       etaSeconds: order.etaSeconds,
//       status: order.status,
//     });
//   } catch (err) {
//     console.error("Checkout error:", err);
//     res.status(500).json({ error: "Checkout failed", details: err.message });
//   }
// });

// // 📦 User orders
// app.get("/api/users/:userId/orders", async (req, res) => {
//   try {
//     const orders = await Order.find({ userId: req.params.userId })
//       .populate("items.product")
//       .populate("partner")
//       .populate("coupon");
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch orders" });
//   }
// });

// // 🚚 All partners
// app.get("/api/partners", async (req, res) => {
//   try {
//     const partners = await Partner.find();
//     res.json(partners);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch partners" });
//   }
// });

// // ========================================================
// app.listen(PORT, () =>
//   console.log(`🚀 Server running at http://localhost:${PORT}`)
// );


// // server.js
// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import "dotenv/config";

// const app = express();
// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 4000;
// const MONGODB_URI =
//   process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/blinkit_mern";

// // ================= Schemas =================
// const ProductSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   price: { type: Number, required: true },
//   image: String,
//   stock: { type: Number, default: 0 },
// });

// const CouponSchema = new mongoose.Schema({
//   code: { type: String, required: true, unique: true },
//   discountType: { type: String, enum: ["PERCENT", "FLAT"], required: true },
//   amount: { type: Number, required: true },
//   minOrderValue: { type: Number, default: 0 },
//   active: { type: Boolean, default: true },
// });

// const PartnerSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   busy: { type: Boolean, default: false },
//   currentOrder: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
//   history: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
//   lastAssignedAt: Date,
// });

// const OrderSchema = new mongoose.Schema({
//   userId: { type: String, default: "guest" },
//   items: [
//     {
//       product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
//       qty: Number,
//       price: Number,
//     },
//   ],
//   totalAmount: Number,
//   discount: Number,
//   finalAmount: Number,
//   coupon: { type: mongoose.Schema.Types.ObjectId, ref: "Coupon" },
//   partner: { type: mongoose.Schema.Types.ObjectId, ref: "Partner" },
//   status: {
//     type: String,
//     enum: ["PLACED", "ASSIGNED", "DELIVERED"],
//     default: "PLACED",
//   },
//   etaSeconds: Number,
//   createdAt: { type: Date, default: Date.now },
// });

// // ================= Models =================
// const Product = mongoose.model("Product", ProductSchema);
// const Coupon = mongoose.model("Coupon", CouponSchema);
// const Partner = mongoose.model("Partner", PartnerSchema);
// const Order = mongoose.model("Order", OrderSchema);

// // ✅ Connect to DB
// mongoose
//   .connect(MONGODB_URI)
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => console.error("❌ MongoDB connection error:", err));

// // ================= API Routes =================

// // 🛒 Get all products
// app.get("/api/products", async (req, res) => {
//   try {
//     const products = await Product.find();
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch products" });
//   }
// });

// // 🎟 Validate coupon
// app.post("/api/coupons/validate", async (req, res) => {
//   try {
//     const { code, subtotal } = req.body;
//     const coupon = await Coupon.findOne({ code, active: true });
//     if (!coupon) return res.status(400).json({ error: "Invalid coupon" });

//     if (subtotal < coupon.minOrderValue) {
//       return res
//         .status(400)
//         .json({ error: "Subtotal too low for this coupon" });
//     }

//     let discount =
//       coupon.discountType === "PERCENT"
//         ? (subtotal * coupon.amount) / 100
//         : coupon.amount;

//     res.json({ valid: true, discount });
//   } catch (err) {
//     res.status(500).json({ error: "Coupon validation failed" });
//   }
// });

// // 🛒 Checkout
// app.post("/api/checkout", async (req, res) => {
//   try {
//     console.log("REQ BODY:", req.body);
//     const { items, couponCode, userId = "guest" } = req.body;

//     if (!items || !Array.isArray(items) || items.length === 0) {
//       return res.status(400).json({ error: "Cart empty" });
//     }

//     // Validate items & compute subtotal
//     let subtotal = 0;
//     const persistedItems = [];

//     for (const it of items) {
//       const productId = it.product || it._id || it.id;
//       if (!mongoose.Types.ObjectId.isValid(productId)) {
//         return res
//           .status(400)
//           .json({ error: `Invalid product ID: ${productId}` });
//       }

//       const p = await Product.findById(productId);
//       if (!p) {
//         return res
//           .status(400)
//           .json({ error: `Product not found: ${productId}` });
//       }

//       if (p.stock < it.qty) {
//         return res.status(400).json({ error: `Out of stock: ${p.name}` });
//       }

//       subtotal += p.price * it.qty;
//       persistedItems.push({ product: p._id, qty: it.qty, price: p.price });
//     }

//     // Apply coupon if any
//     let discount = 0;
//     let coupon = null;
//     if (couponCode) {
//       coupon = await Coupon.findOne({ code: couponCode, active: true });
//       if (coupon && subtotal >= coupon.minOrderValue) {
//         discount =
//           coupon.discountType === "PERCENT"
//             ? (subtotal * coupon.amount) / 100
//             : coupon.amount;
//       }
//     }

//     const finalAmount = subtotal - discount;

//     // Create order
//     const order = await Order.create({
//       userId,
//       items: persistedItems,
//       totalAmount: subtotal,
//       discount,
//       finalAmount,
//       coupon: coupon ? coupon._id : null,
//       status: "PLACED",
//       etaSeconds: 60,
//     });

//     // Assign partner (first free one)
//     const partner = await Partner.findOneAndUpdate(
//       { busy: false },
//       { busy: true, currentOrder: order._id, lastAssignedAt: new Date() },
//       { new: true }
//     );

//     if (partner) {
//       order.partner = partner._id;
//       order.status = "ASSIGNED";
//       await order.save();

//       partner.history.push(order._id);
//       await partner.save();
//     }

//     res.json({
//       success: true,
//       orderId: order._id,
//       etaSeconds: order.etaSeconds,
//       status: order.status,
//     });
//   } catch (err) {
//     console.error("Checkout error:", err);
//     res.status(500).json({ error: "Checkout failed", details: err.message });
//   }
// });

// // 📦 User orders
// app.get("/api/users/:userId/orders", async (req, res) => {
//   try {
//     const orders = await Order.find({ userId: req.params.userId })
//       .populate("items.product")
//       .populate("partner")
//       .populate("coupon");
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch orders" });
//   }
// });

// // 🚚 All partners
// app.get("/api/partners", async (req, res) => {
//   try {
//     const partners = await Partner.find();
//     res.json(partners);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch partners" });
//   }
// });

// // ========================================================
// app.listen(PORT, () =>
//   console.log(`🚀 Server running at http://localhost:${PORT}`)
// );


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

// Routes
import productRoutes from "./src/routes/productRoutes.js";
import couponRoutes from "./src/routes/couponRoutes.js";
import orderRoutes from "./src/routes/orderRoutes.js";
import partnerRoutes from "./src/routes/partnerRoutes.js";
import supportRoutes from "./src/routes/supportRoutes.js";
import cartRoutes from "./src/routes/cartRoutes.js";
import checkoutRoutes from "./src/routes/checkoutRoutes.js";
import errorHandler from "./src/middlewares/errorHandler.js";
import authRoutes from "./src/routes/authRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/api/products", productRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/partners", partnerRoutes);
app.use("/api/support", supportRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/auth", authRoutes);


// Error Handler (should be last)
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
