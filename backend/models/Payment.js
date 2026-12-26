const mongoose = require("mongoose");
const userRef = { type: mongoose.Schema.Types.ObjectId, ref: "User" };

const schema = new mongoose.Schema({
  student: { ...userRef, required: true },
  amount: { type: Number, required: true, min: 1 },
  mode: { type: String, enum: ["upi", "cash"], required: true },
  refNo: String,
  status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
  handledBy: userRef,
}, { timestamps: true });

// One UPI reference can't be used twice (rejected ones can be resubmitted)
schema.index({ refNo: 1 }, { unique: true, partialFilterExpression: {
  mode: "upi", status: { $in: ["pending", "accepted"] } } });

module.exports = mongoose.model("Payment", schema);