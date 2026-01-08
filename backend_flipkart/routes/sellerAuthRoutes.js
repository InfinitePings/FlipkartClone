const express = require("express");
const {
  registerSeller,
  verifySellerOtp,
  loginSeller,
  resendOtp,
} = require("../controllers/sellerAuthController");

const router = express.Router();

router.post("/register", registerSeller);
router.post("/verify-otp", verifySellerOtp);
router.post("/login", loginSeller);
router.post("/resend-otp", resendOtp);

module.exports = router;
