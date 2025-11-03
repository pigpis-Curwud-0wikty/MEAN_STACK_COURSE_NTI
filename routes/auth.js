// routes/auth.js
const express = require("express");
const bcrypt = require("bcrypt");
const { body, validationResult } = require("express-validator");
const User = require("../models/User");

const router = express.Router();

// مساعد لتكبير أول حرف
const capitalizeFirst = (s) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s;

// POST /api/register
router.post(
  "/register",
  [
    // username
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isAlphanumeric()
      .withMessage("Username must be alphanumeric")
      .isLength({ min: 3, max: 15 })
      .withMessage("Username must be 3–15 chars long")
      .customSanitizer((value) => capitalizeFirst(value)),

    // email
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Invalid email address")
      .normalizeEmail(),

    // password
    body("password")
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters")
      .custom((value) => {
        if (!/[!@#$%^&*]/.test(value)) {
          throw new Error(
            "Password must include at least one symbol (!@#$%^&*)"
          );
        }
        return true;
      }),

    // age
    body("age")
      .optional()
      .isInt({ min: 13 })
      .withMessage("Age must be a number >= 13"),
  ],
  async (req, res, next) => {
    try {
      // تجميع أخطاء التحقق
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const formatted = errors
          .array()
          .map((e) => ({ field: e.param, message: e.msg }));
        return res.status(400).json({ errors: formatted });
      }

      const { username, email, password, age } = req.body;

      // تحقق إن الإيميل مش مستخدم
      const existing = await User.findOne({ email });
      if (existing) {
        return res
          .status(400)
          .json({
            errors: [{ field: "email", message: "Email already in use" }],
          });
      }

      // تجزئة كلمة المرور
      const hashed = await bcrypt.hash(password, 10);

      // إنشاء المستخدم وحفظه
      const user = new User({
        username,
        email,
        password: hashed,
        age: age ?? null,
      });
      await user.save();

      // الرد (لا ترسل كلمة المرور)
      return res.status(200).json({
        message: "User registered successfully",
        data: { username: user.username, email: user.email, age: user.age },
      });
    } catch (err) {
      next(err); // يذهب للميدل وير العام
    }
  }
);

module.exports = router;
