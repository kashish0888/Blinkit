import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  // 1️⃣ Check Authorization header
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1]; // get the token part
  try {
    // 2️⃣ Verify token with the same secret used during login
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.userId; // or whatever you stored in token
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};
