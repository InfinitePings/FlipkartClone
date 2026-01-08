import { Link, useNavigate } from "react-router-dom";
import "../../style/AdminNavbar.css";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");

  };

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <h2>Admin Dashboard</h2>
      </div>

      <div className="admin-navbar-right">
        <Link to="/">Home</Link>
        <Link to="/seller/products">Seller Dashboard</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default AdminNavbar;
