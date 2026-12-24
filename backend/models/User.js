const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "faculty", "hod", "admin"],
      default: "student",
    },

    department: String,


    year: String,

    // ✨ NEW: Auto-generated Campus ID
    campusId: {
      type: String,
      unique: true,
      sparse: true, // Only unique for students who have it
    },

    // ✨ NEW: Joining year for ID generation
    joiningYear: {
      type: Number,
    },

    // ✨ NEW: Course type for students
    course: {
      type: String,
      enum: ["B.Tech", "M.Tech", "BCA", "MCA", "BSc", "MSc"],
    },

  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
