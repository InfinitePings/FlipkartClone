import { useEffect, useState } from "react";
import axios from "axios";
import "../../style/SellerProducts.css";

const SellerProducts = () => {
  const token = localStorage.getItem("sellerToken");

  const axiosSeller = axios.create({
    baseURL: "http://localhost:5000/api/seller",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    imageUrl: "",
    description: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ================= FETCH PRODUCTS ================= */
  const fetchProducts = async () => {
    try {
      const res = await axiosSeller.get("/product");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products", err);
    }
  };

  /* ================= HANDLE FORM CHANGE ================= */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ================= CREATE / UPDATE PRODUCT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // UPDATE
        await axiosSeller.put(`/product/${editingId}`, formData);
      } else {
        // CREATE
        await axiosSeller.post("/product", formData);
      }

      resetForm();
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  /* ================= EDIT PRODUCT ================= */
  const handleEdit = (product) => {
    setEditingId(product._id);
    setFormData({
      title: product.title,
      price: product.price,
      imageUrl: product.imageUrl,
      description: product.description || "",
    });
  };

  /* ================= DELETE PRODUCT ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axiosSeller.delete(`/product/${id}`);
      fetchProducts();
    } catch (err) {
      alert("Delete failed");
    }
  };

  /* ================= RESET FORM ================= */
  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      price: "",
      imageUrl: "",
      description: "",
    });
  };

  return (
    <div className="seller-container">
      {/* ================= FORM ================= */}
      <div className="seller-form-card">
        <h2>{editingId ? "Update Product" : "Add Product"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Product Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            name="imageUrl"
            placeholder="Image URL"
            value={formData.imageUrl}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />

          <div className="form-actions">
            <button type="submit">
              {editingId ? "Update" : "Create"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ================= PRODUCT LIST ================= */}
      <div className="product-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card">
            <img src={p.imageUrl} alt={p.title} />

            <h3>{p.title}</h3>
            <p className="price">₹{p.price}</p>

            <div className="card-actions">
              <button className="edit" onClick={() => handleEdit(p)}>
                Update
              </button>
              <button
                className="delete"
                onClick={() => handleDelete(p._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerProducts;
