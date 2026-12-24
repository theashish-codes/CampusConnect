const Leave = require("../models/Leave");

const fail = (res, error) =>
  res
    .status(["ValidationError", "CastError"].includes(error.name) ? 400 : 500)
    .json({ success: false, message: error.message });

// Student applies for leave
exports.applyLeave = async (req, res) => {
  try {
    const { type, fromDate, toDate, reason } = req.body || {};

    if (new Date(toDate) < new Date(fromDate)) {
      return res
        .status(400)
        .json({ success: false, message: "toDate cannot be before fromDate" });
    }

    const leave = await Leave.create({
      student: req.user._id,
      type,
      fromDate,
      toDate,
      reason,
    });
    res.status(201).json({ success: true, data: leave });
  } catch (error) {
    fail(res, error);
  }
};

// Student views their own requests
exports.getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ student: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: leaves });
  } catch (error) {
    fail(res, error);
  }
};

// Faculty or HOD views pending requests
exports.getPendingLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ status: "pending" })
      .populate("student", "name campusId department")
      .sort({ createdAt: 1 });
    res.json({ success: true, data: leaves });
  } catch (error) {
    fail(res, error);
  }
};

// Faculty or HOD approves or rejects
exports.reviewLeave = async (req, res) => {
  try {
    const { status } = req.body || {};

    if (!["approved", "rejected"].includes(status)) {
      return res
        .status(400)
        .json({ success: false, message: "status must be approved or rejected" });
    }

    const leave = await Leave.findOneAndUpdate(
      { _id: req.params.id, status: "pending" },
      { status, reviewedBy: req.user._id },
      { new: true }
    );

    if (!leave) {
      return res
        .status(404)
        .json({ success: false, message: "Pending leave request not found" });
    }
    res.json({ success: true, data: leave });
  } catch (error) {
    fail(res, error);
  }
};