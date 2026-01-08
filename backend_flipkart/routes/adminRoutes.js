const express = require("express");
const { getAllUsers, getAllSellers } = require("../controllers/adminController");
const adminAuth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/users", adminAuth, getAllUsers);
router.get("/sellers", adminAuth, getAllSellers);

module.exports = router;
