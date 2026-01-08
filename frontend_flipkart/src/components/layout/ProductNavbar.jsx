import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SearchBar from "../common/SearchBar";
import "../../style/ProductNavbar.css";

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
    <nav className="fkp-navbar">
      {/* LEFT */}
      <div className="fkp-left">
        <Link to="/" className="fkp-logo">
          <img
            src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_joinplus-52bb6f.svg"
            alt="Flipkart"
          />
        </Link>
      </div>

      {/* CENTER SEARCH */}
      <div className={`fkp-search ${showSearch ? "show" : ""}`}>
        <SearchBar />
      </div>

      {/* RIGHT */}
      <div className="fkp-right">
        {/* Mobile Search Icon */}
        <button
          className="fkp-search-btn"
          onClick={() => setShowSearch(!showSearch)}
        ></button>

        <div className="fkp-user">
          {!user ? (
            <button onClick={() => navigate("/login")} className="fkp-login-btn">
              Login
            </button>
          ) : (
            <span className="fkp-username">{user.name}</span>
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

        <div className="fkp-menu">⋮</div>
      </div>
    </nav>
  );
};

export default Navbar;
