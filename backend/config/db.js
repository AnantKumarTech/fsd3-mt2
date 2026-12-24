const mongoose = require("mongoose");

async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing in backend/.env");
  await mongoose.connect(process.env.MONGODB_URI, { dbName: "CampusComplaintDB" });
  console.log("MongoDB connected: CampusComplaintDB");
}
module.exports = connectDB;
