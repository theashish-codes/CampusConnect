const express = require("express");
const router = express.Router();
const c = require("../controllers/complaintController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Student
router.post("/", protect, authorizeRoles("student"), c.raiseComplaint);
router.get("/my", protect, authorizeRoles("student"), c.getMyComplaints);

// HOD and admin
router.get("/", protect, authorizeRoles("hod", "admin"), c.getAllComplaints);
router.patch("/:id/resolve", protect, authorizeRoles("hod", "admin"), c.resolveComplaint);
router.patch("/:id/priority", protect, authorizeRoles("hod", "admin"), c.setPriority);

module.exports = router;