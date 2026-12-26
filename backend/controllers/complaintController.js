const Complaint = require("../models/Complaint");

// Which category each role is allowed to resolve
const handles = { hod: "departmental", admin: "administrative" };

const fail = (res, error) =>
  res
    .status(["ValidationError", "CastError"].includes(error.name) ? 400 : 500)
    .json({ success: false, message: error.message });

// Student raises a complaint
exports.raiseComplaint = async (req, res) => {
  try {
    const { category, title, description } = req.body || {};
    const complaint = await Complaint.create({
      student: req.user._id,
      category,
      title,
      description,
    });
    res.status(201).json({ success: true, data: complaint });
  } catch (error) {
    fail(res, error);
  }
};

// Student views their own
exports.getMyComplaints = async (req, res) => {
  try {
    const data = await Complaint.find({ student: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (error) {
    fail(res, error);
  }
};

// HOD and admin view both categories
exports.getAllComplaints = async (req, res) => {
  try {
    const data = await Complaint.find()
      .populate("student", "name campusId department")
      .sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (error) {
    fail(res, error);
  }
};

// HOD resolves departmental, admin resolves administrative
exports.resolveComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOneAndUpdate(
      { _id: req.params.id, category: handles[req.user.role], status: "open" },
      { status: "resolved", reply: req.body?.reply },
      { new: true }
    );
    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "No open complaint that you can resolve",
      });
    }
    res.json({ success: true, data: complaint });
  } catch (error) {
    fail(res, error);
  }
};

// HOD and admin can mark priority on either category
exports.setPriority = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { priority: req.body?.priority },
      { new: true, runValidators: true }
    );
    if (!complaint) {
      return res.status(404).json({ success: false, message: "Complaint not found" });
    }
    res.json({ success: true, data: complaint });
  } catch (error) {
    fail(res, error);
  }
};