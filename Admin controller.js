// backend/controllers/adminController.js

import jwt from "jsonwebtoken";

export const adminLogin = (req, res) => {
  const { username, password } = req.body;

  // Example: Simple hardcoded admin credentials
  const ADMIN_USER = "admin";
  const ADMIN_PASS = "12345";

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    // Generate token
    const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: "2h" });
    res.json({ message: "Login successful", token });
  } else {
    res.status(401).json({ message: "Invalid username or password" });
  }
};
