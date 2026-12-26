const express = require("express");
const {registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();

router.post("/register", protect, authorizeRoles("admin"), registerUser);
router.post("/login", loginUser);

module.exports = router;
