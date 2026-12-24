const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");

exports.createComplaint = async (req, res, next) => {
  try {
    const { studentName, rollNumber, email, category, location, description } = req.body;
    const complaint = await Complaint.create({ studentName, rollNumber, email, category, location, description });
    return res.status(201).json({ success: true, message: "Complaint submitted successfully", data: complaint });
  } catch (error) {
    if (error.name === "ValidationError") return res.status(400).json({ success: false, message: error.message });
    next(error);
  }
};

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

exports.getComplaints = async (req, res, next) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};
    if (typeof rollNumber === "string" && rollNumber.trim()) {
      filter.rollNumber = { $regex: escapeRegex(rollNumber.trim()), $options: "i" };
    }
    if (typeof category === "string" && category.trim()) filter.category = category.trim();
    if (typeof status === "string" && status.trim()) filter.status = status.trim();
    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: complaints.length, data: complaints });
  } catch (error) { next(error); }
};

exports.getComplaintById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid complaint ID" });
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: "Complaint not found" });
    res.json({ success: true, data: complaint });
  } catch (error) { next(error); }
};

exports.updateComplaint = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid complaint ID" });
    const allowed = ["studentName", "rollNumber", "email", "category", "location", "description", "status"];
    const updates = Object.fromEntries(Object.entries(req.body || {}).filter(([key]) => allowed.includes(key)));
    if (!Object.keys(updates).length) return res.status(400).json({ success: false, message: "No valid fields supplied" });
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!complaint) return res.status(404).json({ success: false, message: "Complaint not found" });
    res.json({ success: true, message: "Complaint updated successfully", data: complaint });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    next(error);
  }
};

exports.deleteComplaint = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid complaint ID" });
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) return res.status(404).json({ success: false, message: "Complaint not found" });
    res.json({ success: true, message: "Complaint deleted successfully" });
  } catch (error) { next(error); }
};
