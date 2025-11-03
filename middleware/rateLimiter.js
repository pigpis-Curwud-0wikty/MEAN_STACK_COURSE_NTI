// middleware/rateLimiter.js
const rateLimit = require("express-rate-limit");

const createLimiter = (windowMs = 60 * 1000, max = 5) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests, please try again later" },
  });

module.exports = createLimiter;
