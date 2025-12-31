const express = require("express");
const auth = require("../middleware/authMiddleware");
const authorizeSeller = require("../middleware/roleMiddleware");

const {
  getSellerProfile,
  updateSellerProfile,
} = require("../controllers/sellerController");

const {
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const router = express.Router();

router.get("/profile", auth, authorizeSeller, getSellerProfile);
router.put("/profile", auth, authorizeSeller, updateSellerProfile);

router.post("/product", auth, authorizeSeller, createProduct);
router.put("/product/:id", auth, authorizeSeller, updateProduct);
router.delete("/product/:id", auth, authorizeSeller, deleteProduct);

module.exports = router;
