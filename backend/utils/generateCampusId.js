const User = require('../models/User');

// Department code mapping
const DEPARTMENT_CODES = {
  'Computer Science': 'CS',
  'Electronics': 'EC',
  'Mechanical': 'ME',
  'Civil': 'CE',
  'Electrical': 'EE',
  'Information Technology': 'IT',
  'Electronics and Communication': 'EC',
  'Computer Science and Engineering': 'CS',
};

// Course code mapping
const COURSE_CODES = {
  'B.Tech': 'B',
  'M.Tech': 'M',
  'BCA': 'B',
  'MCA': 'M',
  'BSc': 'B',
  'MSc': 'M',
};

/**
 * Generate unique campus ID
 * Format: 23BCS12001
 * 23 = Year
 * B = Bachelor/Master
 * CS = Department
 * 12 = Program code
 * 001 = Sequence number
 */
const generateCampusId = async (joiningYear, course, department) => {
  try {
    // Get year (last 2 digits)
    const yearCode = joiningYear.toString().slice(-2);

    // Get course code (B or M)
    const courseCode = COURSE_CODES[course] || 'B';

    // Get department code
    const deptCode = DEPARTMENT_CODES[department] || 'XX';

    // Program code (based on course type)
    let programCode = '12'; // Default for B.Tech CS
    if (course === 'M.Tech' || course === 'MCA' || course === 'MSc') {
      programCode = '13'; // Master's programs
    } else if (course === 'BCA' || course === 'BSc') {
      programCode = '11'; // Other bachelor programs
    }

    // Generate base ID without sequence
    const baseId = `${yearCode}${courseCode}${deptCode}${programCode}`;

    // Find the last student with this base ID to get next sequence
    const lastStudent = await User.findOne({
      campusId: new RegExp(`^${baseId}`),
      role: 'student'
    }).sort({ campusId: -1 });

    let sequenceNumber = 1;

    if (lastStudent && lastStudent.campusId) {
      // Extract last 3 digits and increment
      const lastSequence = parseInt(lastStudent.campusId.slice(-3));
      sequenceNumber = lastSequence + 1;
    }

    // Pad sequence to 3 digits
    const paddedSequence = sequenceNumber.toString().padStart(3, '0');

    // Final campus ID
    const campusId = `${baseId}${paddedSequence}`;

    return campusId;

  } catch (error) {
    console.error('Error generating campus ID:', error);
    throw error;
  }
};

module.exports = generateCampusId;