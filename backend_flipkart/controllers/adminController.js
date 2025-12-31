const User = require("../models/User");
const Seller = require("../models/Seller");

exports.getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

exports.getAllSellers = async (req, res) => {
  const sellers = await Seller.find().select("-password");
  res.json(sellers);
};
