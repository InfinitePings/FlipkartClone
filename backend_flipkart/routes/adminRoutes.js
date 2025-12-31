const express = require("express");
const {
  getAllUsers,
  getAllSellers,
} = require("../controllers/adminController");

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/sellers", getAllSellers);

module.exports = router;
