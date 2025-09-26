// models/PartnerCursor.js  (for round-robin & "not previous one")
import mongoose from "mongoose";

const cursorSchema = new mongoose.Schema({
  key: { type: String, unique: true },   // e.g. "global"
  lastPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: "DeliveryPartner", default: null },
});

export default mongoose.model("PartnerCursor", cursorSchema);
