import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/user/Login";
import Cart from "../pages/user/Cart";
import Register from "../pages/user/Register";
import SellerRoutes from "../routes/SellerRoutes";
import AdminRoutes from "../routes/AdminRoutes";
import Product from "../pages/product/Product";
import UserRoutes from "./UserRoutes";



const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />

        <Route path="/user/*" element={<UserRoutes/>} />

        <Route path="/seller/*" element={<SellerRoutes />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
