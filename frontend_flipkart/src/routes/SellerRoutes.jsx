import { Routes, Route } from "react-router-dom";
import SellerNavbar from "../components/layout/SellerNavbar";

import SellerLogin from "../pages/seller/SellerLogin";
import SellerRegister from "../pages/seller/SellerRegister";
import SellerProducts from "../pages/seller/SellerProducts";

import SellerProtectedRoute from "./SellerProtectedRoute";
import SellerPublicRoute from "./SellerPublicRoute";

const SellerRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC SELLER ROUTES */}
      <Route
        path="login"
        element={
          <SellerPublicRoute>
            <SellerLogin />
          </SellerPublicRoute>
        }
      />

      <Route
        path="register"
        element={
          <SellerPublicRoute>
            <SellerRegister />
          </SellerPublicRoute>
        }
      />

      {/* PROTECTED SELLER ROUTES */}
      <Route
        path="products"
        element={
          <SellerProtectedRoute>
            <>
              <SellerNavbar />
              <SellerProducts />
            </>
          </SellerProtectedRoute>
        }
      />
    </Routes>
  );
};

export default SellerRoutes;
