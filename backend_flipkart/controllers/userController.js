const User = require("../models/User");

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

// Placeholder (cart schema later)
exports.getCartItems = async (req, res) => {
  res.json({ message: "Cart items feature pending" });
};

exports.getCartTotal = async (req, res) => {
  res.json({ total: 0 });
};
