const mongoose = require("mongoose");

module.exports = mongoose.model("FeeStructure", new mongoose.Schema({
  course: { type: String, required: true, unique: true,
    enum: ["B.Tech", "M.Tech", "BCA", "MCA", "BSc", "MSc"] },
  total: { type: Number, required: true, min: 1 },
}));