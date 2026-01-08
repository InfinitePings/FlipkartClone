import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../../style/Login.css";
import Navbar from "../../components/layout/Navbar";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/auth/login",
        {
          email,
          password,
        }
      );
      localStorage.setItem("token", res.data.token);
      alert("Login Successfully!");
      const profileRes = await axios.get(
        "http://localhost:5000/api/user/profile",
        {
          headers: {
            Authorization: `Bearer ${res.data.token}`,
          },
        }
      );

      localStorage.setItem("user", JSON.stringify(profileRes.data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <>
    <Navbar/>
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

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
          New User? <Link to="/register">Register</Link>
        </p>
        </form>
      </div>
    </div>
    </>
  );
};

export default Login;
