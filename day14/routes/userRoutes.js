const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

const capitalizeFirstLetter = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// POST /register
router.post(
  "/register",
  [
    // Username validation
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isAlphanumeric()
      .withMessage("Username must be alphanumeric")
      .isLength({ min: 3, max: 15 })
      .withMessage("Username must be 3–15 chars long")
      .customSanitizer((value) => capitalizeFirstLetter(value)),

    // Email validation
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Invalid email address")
      .normalizeEmail(),

    // Password validation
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

    // Age validation
    body("age")
      .optional()
      .isInt({ min: 13 })
      .withMessage("Age must be a number >= 13"),
  ],
  (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const formattedErrors = errors.array().map((err) => ({
          field: err.path,
          message: err.msg,
        }));
        return res.status(400).json({ errors: formattedErrors });
      }

      // لو البيانات صحيحة
      const { username, email, age } = req.body;
      return res.status(200).json({
        message: "User registered successfully",
        data: { username, email, age },
      });
    } catch (err) {
      next(err); // يرسل الأخطاء للميدل وير العام
    }
  }
);

module.exports = router;
