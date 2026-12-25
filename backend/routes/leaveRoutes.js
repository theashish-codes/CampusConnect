const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getMyLeaves,
  getPendingLeaves,
  reviewLeave,
} = require("../controllers/leaveController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Student
router.post("/", protect, authorizeRoles("student"), applyLeave);
router.get("/my", protect, authorizeRoles("student"), getMyLeaves);

// Faculty / HOD
router.get("/pending", protect, authorizeRoles("hod"), getPendingLeaves);
router.patch("/:id", protect, authorizeRoles("hod"), reviewLeave);

module.exports = router;