// routes/auth.js
const express = require("express");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const router = express.Router();
const User = require("../models/User");
const {
  createAccessToken,
  createRefreshToken,
  verifyToken,
} = require("../utils/tokens");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

require("dotenv").config();

const {
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
  JWT_RESET_SECRET,
  ACCESS_TOKEN_EXPIRES = "15m",
  REFRESH_TOKEN_EXPIRES = "7d",
  RESET_TOKEN_EXPIRES = "15m",
  COOKIE_SECURE = "false",
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
} = process.env;

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: COOKIE_SECURE === "true", // set true in production with https
  sameSite: "lax",
  // maxAge set per token
};

// helper to send email (simple)
const sendResetEmail = async (to, resetUrl) => {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn("SMTP not configured. Print reset link to console instead.");
    console.log("Reset link:", resetUrl);
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: false,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transporter.sendMail({
    from: SMTP_USER,
    to,
    subject: "Password reset",
    text: `Reset your password: ${resetUrl}`,
    html: `<p>Reset your password: <a href="${resetUrl}">${resetUrl}</a></p>`,
  });
};



// POST /signup
router.post("/signup", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password)
    return res.status(400).json({ error: "Email and password are required" });

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashed });
    await user.save();

    // create tokens
    const accessToken = createAccessToken(
      { id: user._id, email: user.email },
      JWT_ACCESS_SECRET,
      ACCESS_TOKEN_EXPIRES
    );
    const refreshToken = createRefreshToken(
      { id: user._id },
      JWT_REFRESH_SECRET,
      REFRESH_TOKEN_EXPIRES
    );

    // save refresh token in DB (bonus)
    user.refreshToken = refreshToken;
    await user.save();

    // set cookie
    res.cookie("refreshToken", refreshToken, {
      ...COOKIE_OPTIONS,
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days in ms, align with REFRESH_TOKEN_EXPIRES
    });

    // return access token
    return res
      .status(201)
      .json({ accessToken, user: { id: user._id, email: user.email } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// POST /login
router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password)
    return res.status(400).json({ error: "Email and password are required" });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const accessToken = createAccessToken(
      { id: user._id, email: user.email },
      JWT_ACCESS_SECRET,
      ACCESS_TOKEN_EXPIRES
    );
    const refreshToken = createRefreshToken(
      { id: user._id },
      JWT_REFRESH_SECRET,
      REFRESH_TOKEN_EXPIRES
    );

    // Save refresh token in DB (bonus)
    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("refreshToken", refreshToken, {
      ...COOKIE_OPTIONS,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });

    return res.json({ accessToken, user: { id: user._id, email: user.email } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// POST /logout
router.post("/logout", async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;
    if (token) {
      // try to decode token to find user id
      const payload = verifyToken(token, JWT_REFRESH_SECRET);
      if (payload?.id) {
        // clear saved token in DB (bonus)
        await User.findByIdAndUpdate(payload.id, {
          $unset: { refreshToken: "" },
        });
      }
    }

    // clear cookie
    res.clearCookie("refreshToken", COOKIE_OPTIONS);
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    // still clear cookie
    res.clearCookie("refreshToken", COOKIE_OPTIONS);
    return res.json({ ok: true });
  }
});

// POST /forgot-password
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body ?? {};
  if (!email) return res.status(400).json({ error: "Email required" });

  try {
    const user = await User.findOne({ email });
    if (!user) {
      // do not reveal that user doesn't exist
      return res.json({ ok: true });
    }

    // create reset token (short-lived)
    // include a versioned field to optionally invalidate older tokens
    const resetToken = jwt.sign(
      { id: user._id, v: user.resetTokenVersion ?? 0 },
      JWT_RESET_SECRET,
      { expiresIn: RESET_TOKEN_EXPIRES }
    );

    // create link (frontend should handle route /reset-password/:token)
    // in real apps, use your official frontend origin
    const resetUrl = `${req.protocol}://${req.get("host")}/reset-password/${resetToken}`;

    // send email (or console)
    await sendResetEmail(user.email, resetUrl);

    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// POST /reset-password/:token
router.post("/reset-password/:token", async (req, res) => {
  const { token } = req.params;
  const { password } = req.body ?? {};
  if (!password)
    return res.status(400).json({ error: "New password is required" });

  try {
    const payload = verifyToken(token, JWT_RESET_SECRET);
    if (!payload)
      return res.status(400).json({ error: "Invalid or expired token" });

    const user = await User.findById(payload.id);
    if (!user)
      return res.status(400).json({ error: "Invalid token (user not found)" });

    // optional: check version v to invalidate older tokens
    if (payload.v !== (user.resetTokenVersion ?? 0)) {
      return res
        .status(400)
        .json({ error: "Invalid token (version mismatch)" });
    }

    // update password
    const hashed = await bcrypt.hash(password, 10);
    user.password = hashed;

    // bump resetTokenVersion to invalidate any existing reset tokens
    user.resetTokenVersion = (user.resetTokenVersion ?? 0) + 1;

    // also clear refreshToken to force re-login (optional)
    user.refreshToken = null;

    await user.save();

    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
