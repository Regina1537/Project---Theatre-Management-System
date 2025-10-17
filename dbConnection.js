const mongoose = require('mongoose');

const dbConnection = async () => {
    try {
        const connection = await mongoose.connect("mongodb+srv://Theatre:TheatreManagementSystem@cluster0.10oi4mi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
        console.log("Database Connected");
        
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = dbConnection;

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;