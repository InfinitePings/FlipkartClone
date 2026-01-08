import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../common/ProductCard";
import "../../style/ProductList.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/user/all-products"
      );
      setProducts(res.data);
    } catch (err) {
      setError("Failed to load products");
    }
  };

  return (
    <div className="product-list-container">
      {error && <p className="text-red-500">{error}</p>}

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
