import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "../pages/product/Product";

const ProductRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<Product />} />
    </Routes>
  );
};

export default ProductRoutes;
