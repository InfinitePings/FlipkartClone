const Seller = require("../models/Seller");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerSeller = async (req, res) => {
  const { name, shopName, email, password } = req.body;

  const exists = await Seller.findOne({ email });
  if (exists) return res.status(400).json({ message: "Seller already exists" });

  const otp = Math.floor(100000 + Math.random() * 900000);

  await Seller.create({
    name,
    shopName,
    email,
    password: await bcrypt.hash(password, 10),
    otp,
    otpExpire: Date.now() + 10 * 60 * 1000,
  });

  res.json({ message: "OTP sent to seller", otp });
};

exports.resendOtp = async (req, res)=>{
  const {email} = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000);

  const seller = await Seller.findOne({ email });
  if (!seller) return res.status(400).json({ message: "Seller dosen't exists" });
  seller.otp = otp;
  seller.otpExpire = Date.now() + 10 * 60 * 1000;
  const updatedSeller = await Seller.findByIdAndUpdate(
    seller.id,
    seller,
    {new: true}
  )

  return res.json({message: "OTP regenerated successfully: " + otp})
}

exports.verifySellerOtp = async (req, res) => {
  const { email, otp } = req.body;

  const seller = await Seller.findOne({ email });

  if (!seller) {
    return res.status(400).json({ message: "Seller not found" });
  }

  if (seller.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  if (seller.otpExpire < Date.now()) {
    return res.status(400).json({ message: "OTP expired" });
  }


  seller.isVerified = true;
  seller.otp = undefined;
  seller.otpExpire = undefined;
  await seller.save();

  res.json({ message: "Seller verified successfully" });
};


exports.loginSeller = async (req, res) => {
  const { email, password } = req.body;

  const seller = await Seller.findOne({ email });
  if (!seller || !seller.isVerified)
    return res.status(400).json({ message: "Seller not verified" });

  const match = await bcrypt.compare(password, seller.password);
  if (!match) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: seller._id, role: seller.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
};
