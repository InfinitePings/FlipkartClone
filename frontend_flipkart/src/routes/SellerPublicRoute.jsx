import { Navigate } from "react-router-dom";

const SellerPublicRoute = ({ children }) => {
  const token = localStorage.getItem("sellerToken");

  if (token) {
    return <Navigate to="/seller/products" replace />;
  }

  return children;
};

export default SellerPublicRoute;
