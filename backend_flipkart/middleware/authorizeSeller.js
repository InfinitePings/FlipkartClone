const authorizeSeller = (req, res, next) => {
  console.log("ROLE CHECK:", req.user);
  if (!req.user || req.user.role !== "SELLER") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};

module.exports = authorizeSeller;
