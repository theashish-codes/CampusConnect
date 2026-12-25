const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const generateToken = require("../utils/generateToken");
const generateCampusId = require("../utils/generateCampusId");


// REGISTER
exports.registerUser = async (req, res) => {
  const { name, email, password, role, department, year, course, joiningYear  } = req.body;

  try {
    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);


    const userData={
      name,
      email,
      password: hashedPassword,
      role,
      department,
      year,
      course,
      joiningYear
      // campusID
    }

    // Create user
    // const user = await User.create({
    //   name,
    //   email,
    //   password: hashedPassword,
    //   role,
    //   department,
    //   year,
    //   course,
    //   joiningYear
    
    // });



// ✨ AUTO-GENERATE CAMPUS ID FOR STUDENTS
    if (role === 'student') {
      // Validate required fields for students
      if (!course || !joiningYear || !department) {
        return res.status(400).json({
          success: false,
          message: 'Students must provide: course, joiningYear, and department'
        });
      }

      userData.course = course;
      userData.joiningYear = joiningYear;

      // Generate unique campus ID
      const campusId = await generateCampusId(joiningYear, course, department);
      userData.campusId = campusId;
    }


    const user = await User.create(userData);

    res.status(201).json({
      message: "User registered successfully",
      userId: user._id,
      campusId: userData.campusId,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }


      // ✅ role comes from DB, not frontend
    const token = generateToken(user._id);

    res.status(200).json({
      message: "Login successful",

      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
        year: user.year,
        campusId: user.campusId, // Include campus ID in response
        course: user.course, // Include course for frontend use
        joiningYear: user.joiningYear, // Include joining year for frontend use
      },
    });
  }


  //   // Generate JWT
  //   const token = jwt.sign(
  //     { id: user._id, role: user.role },
  //     process.env.JWT_SECRET,
  //     { expiresIn: "1d" }
  //   );

  //   res.json({
  //     token,
  //     user: {
  //       id: user._id,
  //       name: user.name,
  //       role: user.role,
  //     },
  //   });

    
  // } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};
