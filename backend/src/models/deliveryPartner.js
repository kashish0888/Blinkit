// models/DeliveryPartner.js
import mongoose from "mongoose";

const deliveryPartnerSchema = new mongoose.Schema({
  name: String,
  phone: String,
  activeOrderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", default: null }, // blocks new assigns
  lastAssignedAt: Date,
});

export default mongoose.model("DeliveryPartner", deliveryPartnerSchema);
