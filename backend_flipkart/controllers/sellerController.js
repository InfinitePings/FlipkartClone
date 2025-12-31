const Seller = require("../models/Seller");

exports.getSellerProfile = async (req, res) => {
  const seller = await Seller.findById(req.user.id).select("-password");
  res.json(seller);
};

exports.updateSellerProfile = async (req, res) => {
  const seller = await Seller.findByIdAndUpdate(
    req.user.id,
    req.body,
    { new: true }
  ).select("-password");

  res.json(seller);
};
