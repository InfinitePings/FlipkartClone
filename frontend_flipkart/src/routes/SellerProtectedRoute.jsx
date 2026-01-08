import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const SellerProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("sellerToken");

  if (!token) {
    return <Navigate to="/seller/login" />;
  }

  try {
    const decoded = jwtDecode(token);

    if (decoded.role !== "SELLER") {
      return <Navigate to="/seller/login" />;
    }

    return children;
  } catch (error) {
    localStorage.removeItem("sellerToken");
    return <Navigate to="/seller/login" />;
  }
};

export default SellerProtectedRoute;
