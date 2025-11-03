// middleware/errorHandler.js
module.exports = (err, req, res, next) => {
  console.error("Unhandled Error:", err.stack || err.message || err);

  // لو الرد مُرسل بالفعل، نفشل بهدوء
  if (res.headersSent) return next(err);

  // رد موحد للخطأ الداخلي حسب المطلوب
  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
