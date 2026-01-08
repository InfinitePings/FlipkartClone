import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../../style/Register.css";
import Navbar from "../../components/layout/Navbar";


const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [otpSent, setOtpSent] = useState(false); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* ================= REGISTER ================= */
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/auth/register",
        formData
      );
      setMessage(res.data.message);
      setOtpSent(true); // 👈 show OTP section
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  /* ================= VERIFY OTP ================= */
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000//api/user/auth/verify-otp",
        {
          email: formData.email,
          otp,
        }
      );

      setMessage(res.data.message);
      alert("Email verified successfully. Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "OTP verification failed");
    }
  };

  return (
    <>
    <Navbar/>
    <div className="register-container">
      <h2>Register</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* ===== REGISTER FORM ===== */}
      {!otpSent && (
        <form onSubmit={handleRegister}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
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

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Name"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <button type="submit">Register</button>
          <p style={{ marginTop: "10px" }}>
          Already have account? <Link to="/user/login">Login</Link>
        </p>
        </form>
      )}

      {/* ===== OTP VERIFICATION ===== */}
      {otpSent && (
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

export default Register;
