const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const {
  createAccessToken,
  createRefreshToken,
  verifyToken,
} = require("../utils/tokens");
const { verifyToken } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");
require("dotenv").config();

const router = express.Router();

const {
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
  ACCESS_TOKEN_EXPIRES = "15m",
  REFRESH_TOKEN_EXPIRES = "7d",
} = process.env;

// ✅ تسجيل مستخدم جديد
router.post("/signup", async (req, res) => {
  const { email, password, role = "user" } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashed, role });

    const accessToken = createAccessToken(
      { id: user._id, email: user.email, role: user.role },
      JWT_ACCESS_SECRET,
      ACCESS_TOKEN_EXPIRES
    );

    const refreshToken = createRefreshToken(
      { id: user._id },
      JWT_REFRESH_SECRET,
      REFRESH_TOKEN_EXPIRES
    );

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      accessToken,
      user: { id: user._id, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// ✅ تسجيل الدخول
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });

  const accessToken = createAccessToken(
    { id: user._id, email: user.email, role: user.role },
    JWT_ACCESS_SECRET,
    ACCESS_TOKEN_EXPIRES
  );

  const refreshToken = createRefreshToken(
    { id: user._id },
    JWT_REFRESH_SECRET,
    REFRESH_TOKEN_EXPIRES
  );

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    maxAge: 7 * 86400000,
  });
  return res.json({
    accessToken,
    user: { id: user._id, email: user.email, role: user.role },
  });
});

// The New Routes
router.get("/profile", protect, (req, res) => {
  res.json({ user: req.user });
});

router.get("/admin/dashboard", protect, isAdmin, (req, res) => {
  res.json({ message: "Welcome Admin" });
});

router.get("/users", protect , async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

module.exports = router;
