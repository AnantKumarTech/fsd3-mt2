const Complaint = require("../models/Complaint");

exports.getDashboard = async (_req, res, next) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" })
    ]);
    res.json({ success: true, data: { total, pending, inProgress, resolved } });
  } catch (error) { next(error); }
};
