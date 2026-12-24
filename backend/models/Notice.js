const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  
  content: {
    type: String,
    required: true
  },
  
  category: {
    type: String,
    enum: ['general', 'urgent', 'exam', 'event', 'holiday', 'academic'],
    default: 'general'
  },
  
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  
  targetAudience: {
    type: [String],
    enum: ['all', 'student', 'faculty', 'hod', 'admin'],
    default: ['all']
  },
  
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  department: {
    type: String, // If notice is department-specific
  },
  
  attachments: [{
    fileName: String,
    fileUrl: String
  }],
  
  isActive: {
    type: Boolean,
    default: true
  },
  
  expiryDate: {
    type: Date
  },
  
  views: {
    type: Number,
    default: 0
  },
  
  isPinned: {
    type: Boolean,
    default: false
  }
  
}, { 
  timestamps: true 
});

// Index for faster queries
noticeSchema.index({ targetAudience: 1, isActive: 1, createdAt: -1 });
noticeSchema.index({ department: 1, isActive: 1 });

module.exports = mongoose.model('Notice', noticeSchema);