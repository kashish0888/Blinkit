import Partner from "../models/Partner.js";
import Order from "../models/Order.js";

// @desc   Get all partners
// @route  GET /api/partners
// Example controller
export const getPartners = (req, res) => {
  res.json({ message: "All partners fetched successfully" });
};

export const createPartner = (req, res) => {
  res.json({ message: "Partner created successfully" });
};
