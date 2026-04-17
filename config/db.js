const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      console.error(
        "[ERROR] MONGODB_URI is not defined in environment variables",
      );
      process.exit(1);
    }

    const conn = await mongoose.connect(mongoURI);

    console.log(`[SUCCESS] MongoDB Connected: ${conn.connection.host}`);
    console.log(`[INFO] Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`[ERROR] MongoDB Connection Failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
