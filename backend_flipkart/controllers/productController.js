const Product = require("../models/Product");

exports.getAllProducts = async (req, res) => {
  const products = await Product.find({ seller: req.user.id });
  res.status(200).json(products); // always array
};

exports.getAllPublicProducts = async (req, res) => {
  const products = await Product.find().populate("seller", "shopName");
  res.status(200).json(products);
};


exports.createProduct = async (req, res) => {
  const product = await Product.create({
    ...req.body,
    seller: req.user.id,
  });
  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, seller: req.user.id },
    req.body,
    { new: true }
  );
  if (!product) return res.status(403).json({ message: "Not allowed" });
  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  await Product.findOneAndDelete({
    _id: req.params.id,
    seller: req.user.id,
  });
  res.json({ message: "Deleted" });
};
