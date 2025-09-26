// backend/routes/authRoutes.js
// backend/routes/authRoutes.js
import express from "express";

const router = express.Router();

// Example routes
router.post("/register", (req, res) => {
  res.json({ message: "Register route working" });
});

router.post("/login", (req, res) => {
  res.json({ message: "Login route working" });
});

export default router;
