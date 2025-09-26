// import 'dotenv/config';
// import mongoose from 'mongoose';

// const MONGODB_URI =
//   process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blinkit_mern';

// // ✅ Schemas
// const ProductSchema = new mongoose.Schema({
//   code:String,
//   name: String,
//   price: Number,
//   image: String,
//   stock: Number,
// });

// const CouponSchema = new mongoose.Schema({
//   code: String, // e.g. SAVE10
//   discountType: { type: String, enum: ['PERCENT', 'FLAT'] }, // percent/flat
//   amount: Number, // discount value
//   minOrderValue: Number, // minimum order value for coupon
//   active: Boolean,
// });

// // New: Order schema
// const OrderSchema = new mongoose.Schema({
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
//   status: { type: String, enum: ['PLACED', 'ASSIGNED', 'DELIVERED'], default: 'PLACED' },
//   createdAt: { type: Date, default: Date.now },
// });

// const PartnerSchema = new mongoose.Schema({
//   name: String,
//   busy: { type: Boolean, default: false },
//   currentOrder: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
//   history: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
//   lastAssignedAt: Date,
// });

// // ✅ Models
// const Product = mongoose.model('Product', ProductSchema);
// const Coupon = mongoose.model('Coupon', CouponSchema);
// const Partner = mongoose.model('Partner', PartnerSchema);
// const Order = mongoose.model('Order', OrderSchema);

// // ✅ Connect
// await mongoose.connect(MONGODB_URI);
// console.log('Seeding started...');

// // ✅ Seed Products
// if (await Product.countDocuments() === 0) {
//   await Product.insertMany([
//     { name: 'Amul Milk 1L', price: 60, stock: 100 },
//     { name: 'Bread', price: 40, stock: 100 },
//     { name: 'Eggs (6)', price: 55, stock: 100 },
//     { name: 'Tomatoes 1kg', price: 50, stock: 100 },
//   ]);
//   console.log('Products seeded ✅');
// }

// // ✅ Seed Coupons
// if (await Coupon.countDocuments() === 0) {
//   await Coupon.insertMany([
//     { code: 'SAVE10', discountType: 'PERCENT', amount: 10, minOrderValue: 100, active: true },
//     { code: 'FLAT30', discountType: 'FLAT', amount: 30, minOrderValue: 120, active: true },
//   ]);
//   console.log('Coupons seeded ✅');
// }

// // ✅ Seed Partners
// if (await Partner.countDocuments() === 0) {
//   await Partner.insertMany([
//     { name: 'Ravi', busy: false },
//     { name: 'Amit', busy: false },
//     { name: 'Suresh', busy: false },
//     { name: 'Meena', busy: false },
//     { name: 'Risha',busy:false},
//     { name:'Neha',busy:false},
//     { name:'Parth',busy:false},
//     { name:'Piyush', busy:false},

//   ]);
//   console.log('Partners seeded ✅');
// }

// // ⚡ No orders seeded initially (they will be created when users checkout)

// await mongoose.disconnect();
// console.log('Seeding completed 🚀');



// import 'dotenv/config';
// import mongoose from 'mongoose';

// const MONGODB_URI =
//   process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blinkit_mern';

// // ✅ Schemas
// const ProductSchema = new mongoose.Schema({
//   code: String,   // <-- new field for frontend mapping ("p1", "p2")
//   name: String,
//   price: Number,
//   image: String,
//   stock: Number,
// });

// const CouponSchema = new mongoose.Schema({
//   code: String, // e.g. SAVE10
//   discountType: { type: String, enum: ['PERCENT', 'FLAT'] }, // percent/flat
//   amount: Number, // discount value
//   minOrderValue: Number, // minimum order value for coupon
//   active: Boolean,
// });

// const OrderSchema = new mongoose.Schema({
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
//   status: { type: String, enum: ['PLACED', 'ASSIGNED', 'DELIVERED'], default: 'PLACED' },
//   createdAt: { type: Date, default: Date.now },
// });

// const PartnerSchema = new mongoose.Schema({
//   name: String,
//   busy: { type: Boolean, default: false },
//   currentOrder: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
//   history: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
//   lastAssignedAt: Date,
// });

// // ✅ Models
// const Product = mongoose.model('Product', ProductSchema);
// const Coupon = mongoose.model('Coupon', CouponSchema);
// const Partner = mongoose.model('Partner', PartnerSchema);
// const Order = mongoose.model('Order', OrderSchema);

// // ✅ Connect
// await mongoose.connect(MONGODB_URI);
// console.log('Seeding started...');

// // ✅ Seed Products
// if (await Product.countDocuments() === 0) {
//   await Product.insertMany([
//     { code: 'p1', name: 'Amul Milk 1L', price: 60, stock: 100 },
//     { code: 'p2', name: 'Bread', price: 40, stock: 100 },
//     { code: 'p3', name: 'Eggs (6)', price: 55, stock: 100 },
//     { code: 'p4', name: 'Tomatoes 1kg', price: 50, stock: 100 },
//     { code: 'p5', name: 'Butter 500g', price: 220, stock: 50 },
//     { code: 'p6', name: 'Cheese 200g', price: 120, stock: 60 },
//     { code: 'p7', name: 'Onions 1kg', price: 45, stock: 200 },
//     { code: 'p8', name: 'Potatoes 1kg', price: 35, stock: 200 },
//     { code: 'p9', name: 'Pepsi 1.25L', price: 70, stock: 80 },
//     { code: 'p10', name: 'Coca Cola 1.25L', price: 70, stock: 80 },
//     { code: 'p11', name: 'Maggie Noodles (12 pack)', price: 150, stock: 100 },
//     { code: 'p12', name: 'Rice 5kg', price: 320, stock: 60 },
//     { code: 'p13', name: 'Wheat Flour 5kg', price: 280, stock: 60 },
//     { code: 'p14', name: 'Sugar 1kg', price: 45, stock: 150 },
//     { code: 'p15', name: 'Tea Powder 500g', price: 180, stock: 70 },
//   ]);
//   console.log('Products seeded ✅');
// }

// // ✅ Seed Coupons
// if (await Coupon.countDocuments() === 0) {
//   await Coupon.insertMany([
//     { code: 'SAVE10', discountType: 'PERCENT', amount: 10, minOrderValue: 100, active: true },
//     { code: 'FLAT30', discountType: 'FLAT', amount: 30, minOrderValue: 120, active: true },
//   ]);
//   console.log('Coupons seeded ✅');
// }

// // ✅ Seed Partners
// if (await Partner.countDocuments() === 0) {
//   await Partner.insertMany([
//     { name: 'Ravi', busy: false },
//     { name: 'Amit', busy: false },
//     { name: 'Suresh', busy: false },
//     { name: 'Meena', busy: false },
//     { name: 'Risha', busy: false },
//     { name: 'Neha', busy: false },
//     { name: 'Parth', busy: false },
//     { name: 'Piyush', busy: false },
//   ]);
//   console.log('Partners seeded ✅');
// }

// // ⚡ No orders seeded initially (they will be created when users checkout)

// await mongoose.disconnect();
// console.log('Seeding completed 🚀');
// backend/seed.js
import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import Coupon from './models/Coupon.js';
import Partner from './models/Partner.js';
import Order from './models/Order.js';

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blinkit_mern';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB connected... Seeding started');

    // ================= Products =================
    if (await Product.countDocuments() === 0) {
      await Product.insertMany([
        { code: 'p1', name: 'Amul Milk 1L', price: 60, stock: 100 },
        { code: 'p2', name: 'Bread', price: 40, stock: 100 },
        { code: 'p3', name: 'Eggs (6)', price: 55, stock: 100 },
        { code: 'p4', name: 'Tomatoes 1kg', price: 50, stock: 100 },
        { code: 'p5', name: 'Butter 500g', price: 220, stock: 50 },
        { code: 'p6', name: 'Cheese 200g', price: 120, stock: 60 },
        { code: 'p7', name: 'Onions 1kg', price: 45, stock: 200 },
        { code: 'p8', name: 'Potatoes 1kg', price: 35, stock: 200 },
        { code: 'p9', name: 'Pepsi 1.25L', price: 70, stock: 80 },
        { code: 'p10', name: 'Coca Cola 1.25L', price: 70, stock: 80 },
        { code: 'p11', name: 'Maggie Noodles (12 pack)', price: 150, stock: 100 },
        { code: 'p12', name: 'Rice 5kg', price: 320, stock: 60 },
        { code: 'p13', name: 'Wheat Flour 5kg', price: 280, stock: 60 },
        { code: 'p14', name: 'Sugar 1kg', price: 45, stock: 150 },
        { code: 'p15', name: 'Tea Powder 500g', price: 180, stock: 70 },
      ]);
      console.log('✅ Products seeded');
    }

    // ================= Coupons =================
    if (await Coupon.countDocuments() === 0) {
      await Coupon.insertMany([
        { code: 'SAVE10', discountType: 'PERCENT', amount: 10, minOrderValue: 100, active: true },
        { code: 'FLAT30', discountType: 'FLAT', amount: 30, minOrderValue: 120, active: true },
      ]);
      console.log('✅ Coupons seeded');
    }

    // ================= Partners =================
    if (await Partner.countDocuments() === 0) {
      await Partner.insertMany([
        { name: 'Ravi', busy: false },
        { name: 'Amit', busy: false },
        { name: 'Suresh', busy: false },
        { name: 'Meena', busy: false },
        { name: 'Risha', busy: false },
        { name: 'Neha', busy: false },
        { name: 'Parth', busy: false },
        { name: 'Piyush', busy: false },
      ]);
      console.log('✅ Partners seeded');
    }

    // ⚡ Orders: Not seeding, they will be created on checkout
    console.log('🚀 Seeding completed successfully');

  } catch (err) {
    console.error('❌ Seeding error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 MongoDB disconnected');
  }
}

seedDatabase();
