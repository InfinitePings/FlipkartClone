import { Link } from "react-router-dom";
import "../../style/ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/product/${product._id}`}
      className="product-card-link"
    >
      <div className="product-card">
        <img src={product.imageUrl} alt={product.title} />
        <h4>{product.title}</h4>
        <p>₹{product.price}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
