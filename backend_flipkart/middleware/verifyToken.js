const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "SECRET_KEY";

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check token exists
  if (!authHeader) {
    return res.status(401).json({ error: "Access denied. Token missing" });
  }

  // Format: Bearer token
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; // attach user info to request
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

module.exports = verifyToken;
