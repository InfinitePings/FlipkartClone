const express = require("express");
const auth = require("../middleware/authMiddleware");

const {
  getProfile,
  updateProfile,
  getCartItems,
  getCartTotal,
} = require("../controllers/userController");

const router = express.Router();

router.get("/profile", auth, getProfile);
router.put("/profile", auth, updateProfile);
router.get("/cart", auth, getCartItems);
router.get("/cart/total", auth, getCartTotal);

module.exports = router;
