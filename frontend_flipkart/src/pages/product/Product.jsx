import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ProductNavbar from "../../components/layout/ProductNavbar";
import "../../style/Product.css";

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, [id]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");

      setAllProducts(res.data);
      const selected = res.data.find((p) => p._id === id);
      setProduct(selected);
    } catch (err) {
      console.error(err);
    }
  };

  if (!product) return <div>Loading...</div>;

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      navigate("/");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/user/cart",
        { productId: product._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product added to cart successfully");
    } catch (error) {
      alert("Failed to add product to cart");
    }
  };

  return (
    <>
      <ProductNavbar />
      <div className="product-page">
        {/* MAIN SECTION */}
        <div className="product-container">
          {/* LEFT (STICKY IMAGE + BUTTONS) */}
          <div className="product-left">
            <img src={product.imageUrl} alt={product.title} />

            <div className="product-actions">
              <button className="add-cart-btn" onClick={handleAddToCart}>
                Add to Cart
              </button>

              <button className="buy-now">BUY NOW</button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="product-right">
            <h1>{product.title}</h1>

            <div className="rating">
              ⭐ 4/5 <span>5643 Ratings & 2153 Reviews</span>
            </div>

            <div className="offer-text">Extra ₹50 off</div>

            <div className="price">
              ₹{product.price}
              <span> Or Pay ₹100 + 10 coins</span>
            </div>

            {/* OFFERS */}
            <div className="offers">
              <h3>Available offers</h3>

              <p>
                <b>Bank Offer</b> 5% cashback on Axis Bank Flipkart Debit Card
                up to ₹750 T&C
              </p>
              <p>
                <b>Bank Offer</b> 5% cashback on Flipkart Axis Bank Credit Card
                upto ₹4,000 per statement quarter T&C
              </p>
              <p>
                <b>Bank Offer</b> 5% cashback on Flipkart SBI Credit Card upto
                ₹4,000 per calendar quarter T&C
              </p>
              <p>
                <b>Special Price</b> Get extra ₹25,000 off T&C
              </p>

              <a href="#">View 5 more offers</a>
            </div>

            {/* DESCRIPTION */}
            <div className="description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            {/* SPECIFICATIONS */}
            <div className="specs">
              <h3>Specifications</h3>

              <div className="spec-row">
                <span>Warranty Summary</span>
                <span>
                  1 Year Manufacturer Warranty for Device and 6 Months for
                  In-Box Accessories
                </span>
              </div>

              <div className="spec-row">
                <span>Covered in Warranty</span>
                <span>Manufacturing Defects Only</span>
              </div>

              <div className="spec-row">
                <span>Domestic Warranty</span>
                <span>1 Year</span>
              </div>

              <div className="spec-row">
                <span>Warranty Period</span>
                <span>1 Year</span>
              </div>
            </div>

            {/* Q & A */}
            <div className="qa">
              <h3>Questions and Answers</h3>

              <div className="qa-item">
                <p>
                  <b>Q:</b> Which phone are best in camera s24 or one plus 12r
                </p>
                <p>
                  <b>A:</b> S24 best camera
                </p>
                <small>Anonymous | Certified Buyer | 254</small>
              </div>

              <div className="qa-item">
                <p>
                  <b>Q:</b> Where is fingerprint in this product
                </p>
                <p>
                  <b>A:</b> Bottom center
                </p>
                <small>Anonymous | Certified Buyer | 111</small>
              </div>

              <div className="qa-item">
                <p>
                  <b>Q:</b> Who is better iPhone 16 or s24+
                </p>
                <p>
                  <b>A:</b> Hi, this is a very subjective question as both of
                  the devices are value purchase at its own.
                </p>
                <small>Vidit Ruhela | Certified Buyer | 146</small>
              </div>
            </div>
          </div>
        </div>

        {/* SUGGESTED PRODUCTS */}
        <div className="suggested">
          <h2>You might be interested in</h2>

          <div className="suggested-grid">
            {allProducts
              .filter((p) => p._id !== product._id)
              .map((item) => (
                <div
                  key={item._id}
                  className="suggested-card"
                  onClick={() => navigate(`/product/${item._id}`)}
                >
                  <img src={item.imageUrl} alt={item.title} />
                  <p>{item.title}</p>
                  <strong>₹{item.price}</strong>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
