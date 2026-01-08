import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../../style/Register.css";
import SellerNavbar from "../../components/layout/SellerNavbar";

const SellerRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    shopName: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  /* ===== REGISTER SELLER ===== */
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/seller/auth/register",
        formData
      );
      setMessage(res.data.message);
      setOtpSent(true);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  /* ===== VERIFY OTP ===== */
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      await axios.post(
        "http://localhost:5000/api/seller/auth/verify-otp",
        {
          email: formData.email,
          otp,
        }
      );

      alert("Seller verified successfully. Please login.");
      navigate("/seller/login");
    } catch (err) {
      setError(err.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <>
    <SellerNavbar/>
    <div className="register-container">
      <h2>Seller Registration</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      {!otpSent ? (
        <form onSubmit={handleRegister}>
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="shopName"
            placeholder="Shop Name"
            value={formData.shopName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>
          <p style={{ marginTop: "10px" }}>
          Already have account? <Link to="/seller/login">Login</Link>
        </p>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <h3>Verify OTP</h3>

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />

          <button type="submit">Verify OTP</button>
        </form>
      )}
    </div>
    </>
  );
};

export default SellerRegister;
