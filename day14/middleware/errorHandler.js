const errorHandler = (err, req, res, next) => {
  console.error("Global Error:", err.message);
  res.status(500).json({
    error: "Internal Server Error. Please try again later.",
  });
};

module.exports = errorHandler;
