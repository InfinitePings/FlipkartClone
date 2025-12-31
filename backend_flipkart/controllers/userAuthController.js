const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      phone: phone || null,
      address: address || null,
      otp,
      otpExpire: Date.now() + 10 * 60 * 1000,
      isVerified: false,
      isActive: true,
    });
    user.save();

    res.status(201).json({
      message: "OTP sent for verification",
      otp,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.verifyUserOtp = async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });
  if (!user || user.otp !== otp || user.otpExpire < Date.now())
    return res.status(400).json({ message: "Invalid OTP" });

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpire = undefined;
  await user.save();

  res.json({ message: "User verified" });
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !user.isVerified)
    return res.status(400).json({ message: "Not verified" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
};
