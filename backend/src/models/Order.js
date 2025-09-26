// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema(
//   {
//     items: [
//       {
//         product: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "Product",
//           required: true,
//         },
//         qty: { type: Number, required: true },
//       },
//     ],
//     totalPrice: { type: Number, required: true },
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     status: {
//       type: String,
//       enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
//       default: "Pending",
//     },
//   },
//   { timestamps: true }
// );

// const Order = mongoose.model("Order", orderSchema);

// export default Order;
// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema({
//   userId: { type: String, required: true },
//   items: [
//     {
//       product: String, // or ObjectId if you link to Product model
//       name: String,
//       price: Number,
//       qty: Number,
//     }
//   ],
//   couponCode: String,
//   total: Number,
// }, { timestamps: true });

// export default mongoose.model("Order", orderSchema);


// models/Order.js
// models/Order.js
import mongoose from "mongoose";

// Enum for allowed statuses
export const OrderStatus = {
  CREATED: "CREATED",
  PLACED: "PLACED",
  ASSIGNED: "ASSIGNED",
  PICKED_UP: "PICKED_UP",
  EN_ROUTE: "EN_ROUTE",
  DELIVERED: "DELIVERED",
  COMPLETED: "COMPLETED",
};

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
      },
    ],
    total: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(OrderStatus),
      default: OrderStatus.PLACED, // 👈 default status is PLACED
    },
    partnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DeliveryPartner",
      default: null,
    },
    placedAt: {
      type: Date,
      default: Date.now,
    },
    assignedAt: Date,
    deliveredAt: Date,
  },
  { timestamps: true }
);

// Register the model
const Order = mongoose.model("Order", orderSchema);
export default Order;
