const express = require('express');
const router = express.Router();
const { getMyProfile, updateProfile, getFaculty, getStudents } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require("../middleware/roleMiddleware");



// Get logged-in user's profile
router.get('/me', protect, getMyProfile);

// Update profile
router.put('/me', protect, updateProfile);

// Get faculty members
router.get('/faculty', protect, authorizeRoles('admin'), getFaculty);

// router.get('/students', protect, authorizeRoles('faculty'), getStudents);

router.get("/students", protect, authorizeRoles("faculty", "admin", "hod"), getStudents);
module.exports = router;