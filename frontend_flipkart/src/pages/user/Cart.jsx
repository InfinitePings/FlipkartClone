import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CartNavbar from "../../components/layout/CartNavbar";
import CartFooter from "../../components/layout/CartFooter";
import "../../style/Cart.css";

const Cart = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCartItems(res.data.items || []);
      setTotalPrice(res.data.totalAmount || 0);
    } catch (error) {
      console.error("Failed to load cart", error);
    }
  };

  const discount = 20;
  const fee = 30;
  const finalAmount = totalPrice - discount + fee;

  return (
    <>
      <CartNavbar />

      <div className="cart-page">
        {cartItems.length === 0 ? (
          /* EMPTY CART */
          <div className="cart-empty">
            <img
              src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90"
              alt="Empty Cart"
            />
            <h2>Your cart is empty</h2>
            <p>Add items to it now</p>
            <button onClick={() => navigate("/")}>Shop now</button>
          </div>
        ) : (
          /* CART WITH ITEMS */
          <div className="cart-container">
            {/* LEFT */}
            <div className="cart-left">
              <div className="cart-address">
                Deliver to: <b>{user?.name}</b>, {user?.address}
              </div>

              {cartItems.map((item) => (
                <div key={item._id} className="cart-item">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.title}
                  />

                  <div className="cart-item-info">
                    <h4>{item.product.title}</h4>
                    <p>{item.product.description}</p>

                    <strong>
                      ₹{item.priceAtAddTime} × {item.quantity}
                    </strong>

                    <div className="cart-actions">
                      <button>SAVE FOR LATER</button>
                      <button className="danger">REMOVE</button>
                    </div>
                  </div>
                </div>
              ))}

              <button className="place-order">PLACE ORDER</button>
            </div>

            {/* RIGHT */}
            <div className="cart-right">
              <h3>PRICE DETAILS</h3>

              <div className="price-row">
                <span>Price ({cartItems.length} items)</span>
                <span>₹{totalPrice}</span>
              </div>

              <div className="price-row">
                <span>Discount</span>
                <span className="green">-₹{discount}</span>
              </div>

              <div className="price-row">
                <span>Protect Promise Fee</span>
                <span>₹{fee}</span>
              </div>

              <hr />

              <div className="price-row total">
                <span>Total Amount</span>
                <span>₹{finalAmount}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <CartFooter />
    </>
  );
};

export default Cart;
