const router = require("express").Router();
const User = require("../models/User");
const Payment = require("../models/Payment");
const FeeStructure = require("../models/FeeStructure");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles: allow } = require("../middleware/roleMiddleware");

const handle = (fn) => async (req, res) => {
  try {
    res.json({ success: true, data: await fn(req) });
  } catch (e) {
    res.status(400).json({ message: e.code === 11000 ? "Already exists (reference number used?)" : e.message });
  }
};

const summary = async (id) => {
  const student = await User.findOne({ _id: id, role: "student" });
  if (!student) throw new Error("Student not found");
  const fee = await FeeStructure.findOne({ course: student.course });
  if (!fee) throw new Error(`Fee not set for ${student.course}`);
  const payments = await Payment.find({ student: id }).sort({ createdAt: -1 });
  const sum = (status) => payments.filter((p) => p.status === status)
    .reduce((total, p) => total + p.amount, 0);
  const paid = sum("accepted");
  return { total: fee.total, paid, pending: sum("pending"), due: fee.total - paid, payments };
};

const checkAmount = async (id, amount) => {
  const { due, pending } = await summary(id);
  if (!(Number(amount) > 0 && Number(amount) <= due - pending))
    throw new Error(`Amount must be between 1 and ${due - pending}`);
};

router.put("/structure", protect, allow("admin"), handle((req) =>
  FeeStructure.findOneAndUpdate({ course: req.body.course }, { total: req.body.total },
    { upsert: true, new: true, runValidators: true })));

router.get("/my", protect, allow("student"), handle((req) => summary(req.user._id)));

router.post("/upi", protect, allow("student"), handle(async (req) => {
  const { amount, refNo } = req.body;
  if (!/^\d{12}$/.test(refNo)) throw new Error("UPI reference must be 12 digits");
  await checkAmount(req.user._id, amount);
  return Payment.create({ student: req.user._id, amount, refNo, mode: "upi" });
}));

router.post("/cash", protect, allow("admin", "hod"), handle(async (req) => {
  const { student, amount } = req.body;
  await checkAmount(student, amount);
  return Payment.create({ student, amount, mode: "cash", status: "accepted", handledBy: req.user._id });
}));

router.get("/pending", protect, allow("admin"), handle(() =>
  Payment.find({ status: "pending" }).populate("student", "name campusId course")));

router.patch("/:id", protect, allow("admin"), handle(async (req) => {
  const { status } = req.body;
  if (!["accepted", "rejected"].includes(status)) throw new Error("Invalid status");
  const payment = await Payment.findOneAndUpdate(
    { _id: req.params.id, status: "pending" },
    { status, handledBy: req.user._id }, { new: true });
  if (!payment) throw new Error("Pending payment not found");
  return payment;
}));

module.exports = router;