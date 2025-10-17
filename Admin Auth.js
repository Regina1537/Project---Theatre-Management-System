// backend/middleware/Auth.js

import jwt from "jsonwebtoken";

// Middleware to protect admin routes
export const verifyAdminToken = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Access denied. No token provided." });
    }

    // Verify token using secret key
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = verified;
    next();
  } catch (err) {
    return res.status(400).json({ message: "Invalid or expired token." });
  }
};
