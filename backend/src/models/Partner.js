import mongoose from "mongoose";

const partnerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  address: { type: String },
}, { timestamps: true });

const Partner = mongoose.model("Partner", partnerSchema);

export default Partner;   // ✅ default export
