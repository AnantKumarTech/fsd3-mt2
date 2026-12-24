const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  studentName: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  rollNumber: { type: String, required: true, trim: true, maxlength: 30, index: true },
  email: { type: String, required: true, trim: true, lowercase: true, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  category: { type: String, required: true, enum: ["Classroom", "Laboratory", "Library", "Washroom", "Electricity", "Internet", "Other"] },
  location: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, minlength: 10, maxlength: 2000 },
  status: { type: String, enum: ["Pending", "In Progress", "Resolved"], default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("Complaint", complaintSchema);
