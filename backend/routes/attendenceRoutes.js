const express = require("express");
const Router = express.Router();

const {
  markAttendance,
  getStudentAttendance,
  getMyAttendanceSummary,
  // getAttendancePercentage,
  getStudentSummary,
  getSubjectSummary
} = require("../controllers/attendanceController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

// Faculty/Admin marks attendance
router.post(
  "/mark",
  protect,
  authorizeRoles("admin", "faculty"),
  markAttendance
);

// Student views own attendance
router.get(
  "/my-records",
  protect,
  authorizeRoles("student"),
  getStudentAttendance
);

//summary
router.get(
  "/summary/me",
  protect,
  authorizeRoles("student"),
  getMyAttendanceSummary
);

// //percentage
// router.get(
//   "/percentage/:studentId/:subject",
//   getAttendancePercentage
// );

//get summary for any student (admin/faculty)
router.get(
  "/summary/student/:studentId",
  protect,
  authorizeRoles("admin", "faculty","hod"),
  getStudentSummary
);

//get subject-wise summary for any student (admin/faculty)
router.get(
  "/summary/subject/:subjectId",
  protect,
  authorizeRoles("admin", "faculty","hod"),
  getSubjectSummary
);


module.exports = router;
