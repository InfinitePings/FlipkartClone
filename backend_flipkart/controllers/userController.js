const User = require("../models/User");
const Product = require("../models/Product");
const Cart = require("../models/Cart");

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user.id, req.body, {
    new: true,
  }).select("-password");
  res.json(user);
};

exports.getCartItems = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate("items.product");

    if (!cart) {
      return res.status(200).json({ items: [], totalAmount: 0 });
    }
    console.log(cart);
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch cart" });
  }
};


exports.getCartTotal = async (req, res) => {
  res.json({ total: 0 });
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find(); // fetch all products

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch products",
    });
  }
};


exports.addToCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user.id;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    // 1️⃣ Get product price
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 2️⃣ Find user's cart
    let cart = await Cart.findOne({ user: userId });

    // 3️⃣ If cart does not exist, create one
    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [],
        totalAmount: 0,
      });
    }

    // 4️⃣ Check if product already in cart
    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        product: productId,
        quantity: 1,
        priceAtAddTime: product.price,
      });
    }

    // 5️⃣ Recalculate total amount
    cart.totalAmount = cart.items.reduce(
      (sum, item) => sum + item.quantity * item.priceAtAddTime,
      0
    );

    // 6️⃣ Save cart
    await cart.save();

    res.status(200).json({ message: "Product added to cart successfully" });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({ message: "Failed to add product to cart" });
  }
};
