import express from "express";
import { getPartners, createPartner } from "../controllers/partnerController.js";

const router = express.Router();

// Routes
router.get("/", getPartners);        // GET /api/partners
router.post("/", createPartner);     // POST /api/partners

export default router;
