module.exports = (req, res, next) => {
  if (req.user.role !== "SELLER") {
    return res.status(403).json({ message: "Seller access only" });
  }
  next();
};
