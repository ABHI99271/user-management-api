const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://abhishekrana99271_db_user:abhi%40123@cluster0.wp3cv0n.mongodb.net/?retryWrites=true&w=majority");
    console.log(" MongoDB Connected Successfully");
  } catch (error) {
    console.log(" Connection Error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;