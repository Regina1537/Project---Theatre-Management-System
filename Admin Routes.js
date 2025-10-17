import express from "express";
import { adminLogin } from "../controllers/adminController.js";
import { verifyAdminToken } from "../middleware/Auth.js";

const router = express.Router();

// Public route
router.post("/login", adminLogin);

// Example protected route
router.get("/dashboard", verifyAdminToken, (req, res) => {
  res.json({ message: "Welcome, Admin! Protected Dashboard Access Granted." });
});

export default router;