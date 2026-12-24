const Attendance = require("../models/Attendance");
const User = require("../models/User");
const Subject = require("../models/Subjects");

// ============================================
// 1. MARK ATTENDANCE (Admin / Faculty)
// ============================================
exports.markAttendance = async (req, res) => {
  const { studentId, subject, date, status } = req.body;

  try {
    // Validation
    if (!studentId || !subject || !date || !status) {
      return res.status(400).json({
        success: false,
        message: "All fields are required: studentId, subject, date, status"
      });
    }

    // Validate status
    if (!['present', 'absent'].includes(status.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either "present" or "absent"'
      });
    }

    // Check if student exists
    const student = await User.findById(studentId);
    if (!student || student.role !== 'student') {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    // Check if subject exists
    const subjectExists = await Subject.findById(subject);
    if (!subjectExists) {
      return res.status(404).json({
        success: false,
        message: 'Subject not found'
      });
    }

    // Check for duplicate attendance on same date
    const existingAttendance = await Attendance.findOne({
      student: studentId,
      subject: subject,
      date: new Date(date)
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: 'Attendance already marked for this student on this date'
      });
    }

    // Create attendance
    const attendance = await Attendance.create({
      student: studentId,
      subject,
      date: new Date(date),
      status: status.toLowerCase(),
      markedBy: req.user._id,
    });

    // Populate the response
    const populatedAttendance = await Attendance.findById(attendance._id)
      .populate('student', 'name email')
      .populate('subject', 'name code')
      .populate('markedBy', 'name');

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      data: populatedAttendance
    });

  } catch (error) {
    console.error('Error in markAttendance:', error);
    res.status(500).json({
      success: false,
      message: "Failed to mark attendance",
      error: error.message
    });
  }
};

// ============================================
// 2. GET STUDENT ATTENDANCE (All Records)
// ============================================
exports.getStudentAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({
      student: req.user._id,
    })
    .populate('subject', 'name code')
    .populate('markedBy', 'name')
    .sort({ date: -1 }); // Most recent first

    if (records.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No attendance records found",
        data: []
      });
    }

    res.status(200).json({
      success: true,
      data: records
    });

  } catch (error) {
    console.error('Error in getStudentAttendance:', error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch attendance",
      error: error.message
    });
  }
};

// ============================================
// 3. GET MY ATTENDANCE SUMMARY (Logged-in Student)
// ============================================
exports.getMyAttendanceSummary = async (req, res) => {
  try {
    const studentId = req.user._id;

    // Verify user is a student
    if (req.user.role !== 'student') {
      return res.status(403).json({
        success: false,
        message: 'This endpoint is only for students'
      });
    }

    const records = await Attendance.find({ student: studentId })
      .populate("subject", "name code");

    if (records.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No attendance records found",
        data: {
          student: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
          },
          subjects: [],
          overallAttendance: {
            totalClasses: 0,
            present: 0,
            absent: 0,
            percentage: 0,
            status: 'No Data'
          }
        }
      });
    }

    // Group by subject
    const summaryMap = {};

    records.forEach((rec) => {
      const subjectId = rec.subject._id.toString();

      if (!summaryMap[subjectId]) {
        summaryMap[subjectId] = {
          subject: {
            id: rec.subject._id,
            name: rec.subject.name,
            code: rec.subject.code
          },
          totalClasses: 0,
          present: 0,
          absent: 0
        };
      }

      summaryMap[subjectId].totalClasses += 1;

      if (rec.status === "present") {
        summaryMap[subjectId].present += 1;
      } else {
        summaryMap[subjectId].absent += 1;
      }
    });

    // Calculate percentages
    const subjects = Object.values(summaryMap).map(item => {
      const percentage = Math.round(
        (item.present / item.totalClasses) * 100
      );

      return {
        subject: item.subject,
        totalClasses: item.totalClasses,
        present: item.present,
        absent: item.absent,
        percentage: percentage,
        eligibleForExam: percentage >= 75,
        status: percentage >= 75 ? 'Good' : 'Below Requirement'
      };
    }).sort((a, b) => a.percentage - b.percentage); // Sort by lowest first

    // Overall calculation
    const totalClasses = records.length;
    const totalPresent = records.filter(r => r.status === 'present').length;
    const totalAbsent = totalClasses - totalPresent;
    const overallPercentage = Math.round((totalPresent / totalClasses) * 100);

    res.status(200).json({
      success: true,
      data: {
        student: {
          id: req.user._id,
          name: req.user.name,
          email: req.user.email
        },
        subjects: subjects,
        overallAttendance: {
          totalClasses: totalClasses,
          present: totalPresent,
          absent: totalAbsent,
          percentage: overallPercentage,
          status: overallPercentage >= 75 ? 'Good' : 'Below Requirement'
        }
      }
    });

  } catch (error) {
    console.error('Error in getMyAttendanceSummary:', error);
    res.status(500).json({
      success: false,
      message: "Failed to get attendance summary",
      error: error.message
    });
  }
};

// ============================================
// 4. GET SUMMARY FOR ANY STUDENT (Faculty/HOD/Admin)
// ============================================
exports.getStudentSummary = async (req, res) => {
  try {
    const { studentId } = req.params;

    // Validate student exists
    const student = await User.findById(studentId);
    if (!student || student.role !== 'student') {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    const records = await Attendance.find({ student: studentId })
      .populate("subject", "name code")
      .populate("markedBy", "name");

    if (records.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No attendance records found",
        data: {
          student: {
            id: student._id,
            name: student.name,
            email: student.email
          },
          subjects: [],
          overallAttendance: {
            totalClasses: 0,
            present: 0,
            absent: 0,
            percentage: 0
          }
        }
      });
    }

    // Group by subject
    const summaryMap = {};

    records.forEach((rec) => {
      const subjectId = rec.subject._id.toString();

      if (!summaryMap[subjectId]) {
        summaryMap[subjectId] = {
          subject: {
            id: rec.subject._id,
            name: rec.subject.name,
            code: rec.subject.code
          },
          totalClasses: 0,
          present: 0,
          absent: 0,
          records: []
        };
      }

      summaryMap[subjectId].totalClasses += 1;

      if (rec.status === "present") {
        summaryMap[subjectId].present += 1;
      } else {
        summaryMap[subjectId].absent += 1;
      }

      // Keep detailed records
      summaryMap[subjectId].records.push({
        date: rec.date,
        status: rec.status,
        markedBy: rec.markedBy.name
      });
    });

    // Calculate percentages
    const subjects = Object.values(summaryMap).map(item => {
      const percentage = Math.round(
        (item.present / item.totalClasses) * 100
      );

      return {
        subject: item.subject,
        totalClasses: item.totalClasses,
        present: item.present,
        absent: item.absent,
        percentage: percentage,
        eligibleForExam: percentage >= 75,
        records: item.records
      };
    });

    // Overall calculation
    const totalClasses = records.length;
    const totalPresent = records.filter(r => r.status === 'present').length;
    const overallPercentage = Math.round((totalPresent / totalClasses) * 100);

    res.status(200).json({
      success: true,
      data: {
        student: {
          id: student._id,
          name: student.name,
          email: student.email
        },
        subjects: subjects,
        overallAttendance: {
          totalClasses: totalClasses,
          present: totalPresent,
          absent: totalClasses - totalPresent,
          percentage: overallPercentage
        }
      }
    });

  } catch (error) {
    console.error('Error in getStudentSummary:', error);
    res.status(500).json({
      success: false,
      message: "Failed to get student summary",
      error: error.message
    });
  }
};

// ============================================
// 5. GET SUBJECT SUMMARY (All Students in a Subject)
// ============================================
exports.getSubjectSummary = async (req, res) => {
  try {
    const { subjectId } = req.params;

    // Validate subject exists
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({
        success: false,
        message: 'Subject not found'
      });
    }

    const records = await Attendance.find({ subject: subjectId })
      .populate('student', 'name email')
      .populate('markedBy', 'name');

    if (records.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No attendance records found",
        data: {
          subject: {
            id: subject._id,
            name: subject.name,
            code: subject.code
          },
          students: [],
          classSummary: {
            totalClassesHeld: 0,
            totalStudents: 0,
            averageAttendance: 0
          }
        }
      });
    }

    // Group by student
    const studentMap = {};

    records.forEach((rec) => {
      const studentId = rec.student._id.toString();

      if (!studentMap[studentId]) {
        studentMap[studentId] = {
          student: {
            id: rec.student._id,
            name: rec.student.name,
            email: rec.student.email
          },
          totalClasses: 0,
          present: 0,
          absent: 0
        };
      }

      studentMap[studentId].totalClasses += 1;

      if (rec.status === "present") {
        studentMap[studentId].present += 1;
      } else {
        studentMap[studentId].absent += 1;
      }
    });

    // Calculate percentages
    const students = Object.values(studentMap).map(item => {
      const percentage = Math.round(
        (item.present / item.totalClasses) * 100
      );

      return {
        student: item.student,
        totalClasses: item.totalClasses,
        present: item.present,
        absent: item.absent,
        percentage: percentage,
        eligibleForExam: percentage >= 75
      };
    }).sort((a, b) => b.percentage - a.percentage); // Highest attendance first

    // Get unique dates
    const uniqueDates = [...new Set(records.map(r => 
      r.date.toISOString().split('T')[0]
    ))];

    // Calculate average
    const totalPercentage = students.reduce((sum, s) => sum + s.percentage, 0);
    const averageAttendance = students.length > 0 
      ? Math.round(totalPercentage / students.length) 
      : 0;

    res.status(200).json({
      success: true,
      data: {
        subject: {
          id: subject._id,
          name: subject.name,
          code: subject.code
        },
        students: students,
        classSummary: {
          totalClassesHeld: uniqueDates.length,
          totalStudents: students.length,
          averageAttendance: averageAttendance
        }
      }
    });

  } catch (error) {
    console.error('Error in getSubjectSummary:', error);
    res.status(500).json({
      success: false,
      message: "Failed to get subject summary",
      error: error.message
    });
  }
};