import { Link, useNavigate } from "react-router-dom";
import "../../style/SellerNavbar.css";

const SellerNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("sellerToken");
    navigate("/seller/login");
  };

  return (
    <nav className="seller-navbar">
      <div className="seller-navbar-left">
        <h2>Seller Dashboard</h2>
      </div>

      <div className="seller-navbar-right">
        <Link to="/">Home</Link>
        <Link to="/seller/dashboard">Products</Link>
        <Link to="/seller/profile">Profile</Link>
        <Link to="/admin/login" className="admin-btn">
          Admin
        </Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default SellerNavbar;
