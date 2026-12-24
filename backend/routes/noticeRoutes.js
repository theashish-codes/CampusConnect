const express = require('express');
const router = express.Router();
const {
  createNotice,
  getAllNotices,
  getNoticeById,
  updateNotice,
  deleteNotice,
  togglePinNotice,
  getMyNotices
} = require('../controllers/noticeController');
const { protect }= require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

// All routes require authentication
router.use(protect);
// router.use(authorizeRoles('admin', 'hod', 'faculty', 'student'));

// Public routes (all authenticated users)
router.get('/', getAllNotices);
router.get('/my-notices', getMyNotices);
router.get('/:id', getNoticeById);

// Admin and HOD only routes
router.post(
  '/',
  authorizeRoles('admin', 'hod'),
  createNotice
);

router.put(
  '/:id',
  authorizeRoles('admin', 'hod'),
  updateNotice
);

router.delete(
  '/:id',
  authorizeRoles('admin', 'hod'),
  deleteNotice
);

router.patch(
  '/:id/pin',
  authorizeRoles('admin', 'hod'),
  togglePinNotice
);

module.exports = router;