const express = require('express');
const router = express.Router();
const { getMyProfile, updateProfile, getFaculty } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require("../middleware/roleMiddleware");



// Get logged-in user's profile
router.get('/me', protect, getMyProfile);

// Update profile
router.put('/me', protect, updateProfile);

// Get faculty members
router.get('/faculty', protect, authorizeRoles('admin'), getFaculty);

module.exports = router;