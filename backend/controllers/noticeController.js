const Notice = require('../models/Notice');
const User = require('../models/User');

// ============================================
// 1. CREATE NOTICE (Admin, HOD only)
// ============================================
exports.createNotice = async (req, res) => {
  try {
    const {
      title,
      content,
      category,
      priority,
      targetAudience,
      department,
      expiryDate,
      isPinned
    } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required'
      });
    }

    // Create notice
    const notice = await Notice.create({
      title,
      content,
      category: category || 'general',
      priority: priority || 'medium',
      targetAudience: targetAudience || ['all'],
      department,
      postedBy: req.user._id,
      expiryDate,
      isPinned: isPinned || false
    });

    // Populate the posted by user
    const populatedNotice = await Notice.findById(notice._id)
      .populate('postedBy', 'name email role');

    res.status(201).json({
      success: true,
      message: 'Notice created successfully',
      data: populatedNotice
    });

  } catch (error) {
    console.error('Error in createNotice:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create notice',
      error: error.message
    });
  }
};

// ============================================
// 2. GET ALL NOTICES (With Filters)
// ============================================
exports.getAllNotices = async (req, res) => {
  try {
    const { category, priority, department, search } = req.query;
    const userRole = req.user.role;
    const userDepartment = req.user.department;

    // Build filter
    const filter = { isActive: true };

    // Check if notice expired
    filter.$or = [
      { expiryDate: null },
      { expiryDate: { $gte: new Date() } }
    ];

    // Filter by target audience
    filter.targetAudience = { $in: ['all', userRole] };

    // Filter by category
    if (category) {
      filter.category = category;
    }

    // Filter by priority
    if (priority) {
      filter.priority = priority;
    }

    // Filter by department (for role-specific or user's department)
    if (department) {
      filter.department = department;
    } else if (userDepartment && userRole !== 'admin') {
      // Show user's department notices + all general notices
      filter.$or = [
        { department: userDepartment },
        { department: { $exists: false } },
        { department: null }
      ];
    }

    // Search
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    // Fetch notices
    const notices = await Notice.find(filter)
      .populate('postedBy', 'name role department')
      .sort({ isPinned: -1, createdAt: -1 }); // Pinned first, then newest

    res.status(200).json({
      success: true,
      count: notices.length,
      data: notices
    });

  } catch (error) {
    console.error('Error in getAllNotices:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notices',
      error: error.message
    });
  }
};

// ============================================
// 3. GET SINGLE NOTICE
// ============================================
exports.getNoticeById = async (req, res) => {
  try {
    const { id } = req.params;

    const notice = await Notice.findById(id)
      .populate('postedBy', 'name email role department');

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found'
      });
    }

    // Increment view count
    notice.views += 1;
    await notice.save();

    res.status(200).json({
      success: true,
      data: notice
    });

  } catch (error) {
    console.error('Error in getNoticeById:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notice',
      error: error.message
    });
  }
};

// ============================================
// 4. UPDATE NOTICE (Admin, HOD, Author only)
// ============================================
exports.updateNotice = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const userRole = req.user.role;

    const notice = await Notice.findById(id);

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found'
      });
    }

    // Check authorization (only author, admin, or HOD can update)
    if (
      notice.postedBy.toString() !== userId.toString() &&
      userRole !== 'admin' &&
      userRole !== 'hod'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this notice'
      });
    }

    // Update fields
    const allowedUpdates = [
      'title',
      'content',
      'category',
      'priority',
      'targetAudience',
      'department',
      'expiryDate',
      'isPinned',
      'isActive'
    ];

    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        notice[field] = req.body[field];
      }
    });

    await notice.save();

    const updatedNotice = await Notice.findById(id)
      .populate('postedBy', 'name email role');

    res.status(200).json({
      success: true,
      message: 'Notice updated successfully',
      data: updatedNotice
    });

  } catch (error) {
    console.error('Error in updateNotice:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update notice',
      error: error.message
    });
  }
};

// ============================================
// 5. DELETE NOTICE (Soft delete - set inactive)
// ============================================
exports.deleteNotice = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const userRole = req.user.role;

    const notice = await Notice.findById(id);

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found'
      });
    }

    // Check authorization
    if (
      notice.postedBy.toString() !== userId.toString() &&
      userRole !== 'admin' &&
      userRole !== 'hod'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this notice'
      });
    }

    // Soft delete
    notice.isActive = false;
    await notice.save();

    res.status(200).json({
      success: true,
      message: 'Notice deleted successfully'
    });

  } catch (error) {
    console.error('Error in deleteNotice:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete notice',
      error: error.message
    });
  }
};

// ============================================
// 6. PIN/UNPIN NOTICE (Admin, HOD only)
// ============================================
exports.togglePinNotice = async (req, res) => {
  try {
    const { id } = req.params;

    const notice = await Notice.findById(id);

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: 'Notice not found'
      });
    }

    notice.isPinned = !notice.isPinned;
    await notice.save();

    res.status(200).json({
      success: true,
      message: `Notice ${notice.isPinned ? 'pinned' : 'unpinned'} successfully`,
      data: notice
    });

  } catch (error) {
    console.error('Error in togglePinNotice:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to toggle pin status',
      error: error.message
    });
  }
};

// ============================================
// 7. GET MY POSTED NOTICES
// ============================================
exports.getMyNotices = async (req, res) => {
  try {
    const userId = req.user._id;

    const notices = await Notice.find({ postedBy: userId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notices.length,
      data: notices
    });

  } catch (error) {
    console.error('Error in getMyNotices:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch your notices',
      error: error.message
    });
  }
};