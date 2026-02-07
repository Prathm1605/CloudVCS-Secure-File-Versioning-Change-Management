const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      dbName: "githubClone",   // 🔥 FORCE DB NAME
    });

    console.log("MongoDB connected successfully → githubClone");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // stop app if DB fails
  }
}

module.exports = connectDB;
