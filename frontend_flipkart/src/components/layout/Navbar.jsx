import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SearchBar from "../common/SearchBar";
import "../../style/Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [showSearch, setShowSearch] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };
  const handleCart = () => {
    navigate("/cart");
  };

  return (
    <nav className="fk-navbar">
      {/* LEFT */}
      <div className="fk-left">
        <Link to="/" className="fk-logo">
          <img
            src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_joinplus-52bb6f.svg"
            alt="Flipkart"
          />
        </Link>
      </div>

      {/* CENTER SEARCH */}
      <div className={`fk-search ${showSearch ? "show" : ""}`}>
        <SearchBar />
      </div>

      {/* RIGHT */}
      <div className="fk-right">
        {/* Mobile Search Icon */}
        <button
          className="fk-search-btn"
          onClick={() => setShowSearch(!showSearch)}
        ></button>

        <div className="fk-user">
          {!user ? (
            <button onClick={() => navigate("/login")} className="fk-login-btn">
              Login
            </button>
          ) : (
            <span className="fk-username">{user.name}</span>
          )}
        </div>

        <button className="fk-seller" onClick={() => navigate("/seller/login")}>
          Become a Seller
        </button>
        {user && <button onClick={handleLogout}>Logout</button>}
        {user && (
          <button
            onClick={handleCart}
            style={{
              background: "transparent",
              border: "none",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            🛒
          </button>
        )}

        <div className="fk-menu">⋮</div>
      </div>
    </nav>
  );
};

export default Navbar;
