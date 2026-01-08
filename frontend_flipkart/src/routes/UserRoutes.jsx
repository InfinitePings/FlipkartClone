import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/user/Login";
import Register from "../pages/user/Register";
import Cart from "../pages/user/Cart";

const UserRoutes = () => {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default UserRoutes;
