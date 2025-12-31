const express = require("express");
const {
  registerSeller,
  verifySellerOtp,
  loginSeller,
} = require("../controllers/sellerAuthController");

const router = express.Router();

router.post("/register", registerSeller);
router.post("/verify-otp", verifySellerOtp);
router.post("/login", loginSeller);

module.exports = router;
