const express = require("express");
const { getAllPublicProducts } = require("../controllers/productController");

const router = express.Router();

router.get("/products", getAllPublicProducts);

module.exports = router;
