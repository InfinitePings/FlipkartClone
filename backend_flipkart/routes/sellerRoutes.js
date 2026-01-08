const express = require("express");
const auth = require("../middleware/authMiddleware");
const authorizeSeller = require("../middleware/authorizeSeller");

const {
  getSellerProfile,
  updateSellerProfile,
} = require("../controllers/sellerController");

const {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const router = express.Router();

/* ===== Seller Profile ===== */
router.get("/profile", auth, authorizeSeller, getSellerProfile);
router.put("/profile", auth, authorizeSeller, updateSellerProfile);

/* ===== Seller Products ===== */
router.get("/product", auth, authorizeSeller, getAllProducts);
router.post("/product", auth, authorizeSeller, createProduct);
router.put("/product/:id", auth, authorizeSeller, updateProduct);
router.delete("/product/:id", auth, authorizeSeller, deleteProduct);

module.exports = router;
