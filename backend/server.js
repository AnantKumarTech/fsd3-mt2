require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const complaintRoutes = require("./routes/complaint.routes");
const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map(value => value.trim().replace(/\/$/, "")).filter(Boolean)
  : [];

app.use(cors({
  origin(origin, callback) {
    if (!origin || !allowedOrigins.length || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
      return callback(null, true);
    }
    return callback(new Error("Origin not allowed"));
  }
}));
app.use(express.json({ limit: "1mb" }));
app.get("/", (_req, res) => res.json({ success: true, message: "Campus Complaint API is running" }));
app.get("/api/health", (_req, res) => res.json({
  success: true,
  message: "Healthy",
  database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
}));
app.use("/api/complaints", complaintRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON payload" });
  }
  if (error.message === "Origin not allowed") {
    return res.status(403).json({ success: false, message: "Origin not allowed" });
  }
  return res.status(500).json({ success: false, message: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`API listening on port ${PORT}`)))
  .catch(error => { console.error("Database connection failed:", error.message); process.exit(1); });
