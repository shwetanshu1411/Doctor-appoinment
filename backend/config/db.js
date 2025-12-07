import mongoose from "mongoose";
import dotenv from "dotenv";
import process from "process";

dotenv.config();

export async function connectDB() {
  try {
    mongoose.set("strictQuery", true);
    const mongoUri = process?.env?.MONGO_URI || "";
    await mongoose.connect(mongoUri, {
      dbName: "doctorappoinment",
    });
    console.log("✅ MongoDB connected to doctorappoinment");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
}
