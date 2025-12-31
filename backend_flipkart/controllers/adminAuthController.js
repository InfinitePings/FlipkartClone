exports.adminLogin = (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@flipkart.com" && password === "admin123") {
    return res.json({ message: "Admin logged in" });
  }

  return res.status(401).json({ message: "Invalid admin credentials" });
};
