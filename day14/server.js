const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const userRoutes = require("./routes/userRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(express.json());
// security headers
app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    error: "Too many requests from this IP, please try again after 15 minutes",
  },
});
app.use(limiter);

app.use("/api", userRoutes);

// ميدل وير للأخطاء العامة
app.use(errorHandler);

const PORT = 4000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
