const mongoose = require("mongoose");

const connectDB = async (mongoUri) => {
  try {
    await mongoose.connect(mongoUri);
    console.log("database connected");
  } catch (error) {
    console.error("mongoose connection error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
