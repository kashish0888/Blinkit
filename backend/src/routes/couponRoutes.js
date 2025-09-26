import express from "express";
import {
  getCoupons,
  createCoupon,
  applyCoupon,
  deleteCoupon,
} from "../controllers/couponController.js";

const router = express.Router();

// /api/coupons
router.get("/", getCoupons);
router.post("/", createCoupon);
router.post("/apply", applyCoupon); // user applies coupon
router.delete("/:id", deleteCoupon);
router.get("/:code", applyCoupon);

export default router;
