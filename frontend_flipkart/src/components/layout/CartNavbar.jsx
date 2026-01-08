import { useNavigate } from "react-router-dom";
import "../../style/Cart.css";

const CartNavbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="cart-navbar">
      <div className="cart-nav-left">
        <img
          src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png"
          alt="Flipkart"
          onClick={() => navigate("/")}
        />        
      </div>

      <div className="cart-nav-search">
        <input placeholder="Search for products, brands and more" />
      </div>

      <div className="cart-nav-right">{user?.name}</div>
    </nav>
  );
};

export default CartNavbar;
