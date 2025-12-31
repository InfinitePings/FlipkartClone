const authorizeSeller = (req, res, next) => {
  if (req.user.role !== "SELLER") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};
