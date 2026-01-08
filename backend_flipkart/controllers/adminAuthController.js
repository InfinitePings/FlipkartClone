const jwt = require("jsonwebtoken");

exports.adminLogin = (req, res) => {
  const { email, password } = req.body;
  
  // Get credentials from environment variables
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
  
  // Validate credentials from env vars
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    
    const token = jwt.sign(
      {
        email: email,
        role: "ADMIN"
      },
      process.env.JWT_SECRET, 
      { expiresIn: "1h" }
    );

    return res.json({
      message: "Admin logged in successfully",
      token
    });
  }

  return res.status(401).json({ message: "Invalid admin credentials" });
};
