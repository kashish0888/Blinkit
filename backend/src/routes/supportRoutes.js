import express from "express";
import { createTicket, getTickets } from "../controllers/supportController.js";

const router = express.Router();

router.post("/ticket", createTicket);
router.get("/tickets", getTickets);

export default router;
