import Coupon from "../models/Coupon.js";

// Get all coupons
export const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find();
    res.json(coupons);
  } catch (err) {
    next(err);
  }
};

// Create a new coupon
export const createCoupon = async (req, res, next) => {
  try {
    const { code, discount, expiry } = req.body;

    const existing = await Coupon.findOne({ code });
    if (existing) {
      return res.status(400).json({ message: "Coupon already exists" });
    }

    const coupon = new Coupon({ code, discount, expiry });
    await coupon.save();

    res.status(201).json(coupon);
  } catch (err) {
    next(err);
  }
};

export const applyCoupon = (req, res) => {
  const { code } = req.params;

  // Example: dummy data
  const coupons = [
    { code: "TEST10", active: true, discountType: "PERCENT", amount: 10, minOrderValue: 100 },
    { code: "FLAT50", active: true, discountType: "FLAT", amount: 50, minOrderValue: 200 },
  ];

  const coupon = coupons.find(c => c.code === code.toUpperCase());

  if (!coupon) {
    return res.status(404).json({ active: false });
  }

  res.json(coupon);
};

// Delete coupon
export const deleteCoupon = async (req, res, next) => {
  try {
    const deleted = await Coupon.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Coupon not found" });
    }
    res.json({ message: "Coupon deleted successfully" });
  } catch (err) {
    next(err);
  }
};
