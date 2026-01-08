import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../../style/Login.css";
import SellerNavbar from "../../components/layout/SellerNavbar";


const SellerLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await axios.post(
      "http://localhost:5000/api/seller/auth/login",
      { email, password }
    );

    localStorage.setItem("sellerToken", res.data.token);

    navigate("/seller/products");
  } catch (err) {
    setError(err.response?.data?.message || "Login failed");
  }
};


  return (
    <>
    <SellerNavbar/>
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Seller Login</h2>

        {error && <p className="login-error">{error}</p>}

        <form onSubmit={handleLogin} className="login-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="login-input"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />

          <button type="submit" className="login-button">
            Login
          </button>
          <p style={{ marginTop: "10px" }}>
          New Seller? <Link to="/seller/register">Register</Link>
        </p>
        </form>
      </div>
    </div>
    </>
  );
};

export default SellerLogin;
