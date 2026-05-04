const express = require("express");
const { SESSION_MAX_AGE_MS, createAdminSession } = require("../utils/adminSession");

const router = express.Router();

router.post("/login", (req, res) => {
  const configuredEmail = process.env.ADMIN_EMAIL || "admin@gnd.com";
  const configuredPassword = process.env.ADMIN_PASSWORD || "admin123";
  const adminKey = process.env.ADMIN_API_KEY;
  const { email, password } = req.body;

  if (!adminKey) {
    return res.status(500).json({
      success: false,
      message: "Admin API key is not configured",
    });
  }

  if (email !== configuredEmail || password !== configuredPassword) {
    return res.status(401).json({
      success: false,
      message: "Invalid admin credentials",
    });
  }

  const token = createAdminSession(adminKey);

  res.cookie("adminSession", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_MAX_AGE_MS,
  });

  res.json({
    success: true,
    token,
  });
});

router.post("/logout", (req, res) => {
  res.clearCookie("adminSession");
  res.json({ success: true });
});

module.exports = router;
