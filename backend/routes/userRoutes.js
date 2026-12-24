const express = require('express');
const router = express.Router();
const { getMyProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Get logged-in user's profile
router.get('/me', protect, getMyProfile);

// Update profile
router.put('/me', protect, updateProfile);

module.exports = router;