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

const ensureDB = async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
};

app.get("/", (_req, res) => res.json({ success: true, message: "Campus Complaint API is running" }));
app.get("/api/health", async (_req, res) => {
  try {
    await connectDB();
    return res.json({
      success: true,
      message: "Healthy",
      database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
    });
  } catch (error) {
    return res.status(503).json({
      success: false,
      message: `Database unavailable: ${error.message}`,
      database: "disconnected"
    });
  }
});
app.use("/api/complaints", ensureDB, complaintRoutes);
app.use("/api/dashboard", ensureDB, dashboardRoutes);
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

if (require.main === module && !process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => app.listen(PORT, () => console.log(`API listening on port ${PORT}`)))
    .catch(error => {
      console.error("Database connection failed:", error.message);
      process.exit(1);
    });
}

module.exports = app;
