const express = require("express");
const {
  registerUser,
  verifyUserOtp,
  loginUser,
} = require("../controllers/userAuthController");

const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-otp", verifyUserOtp);
router.post("/login", loginUser);

module.exports = router;
