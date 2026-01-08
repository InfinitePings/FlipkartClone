import { Routes, Route } from "react-router-dom";
import AdminNavbar from "../components/layout/AdminNavbar";

import AdminLogin from "../pages/AdminLogin";
import AdminDashboard from "../pages/AdminDashboard";

import AdminProtectedRoute from "./AdminProtectedRoute";
import AdminPublicRoute from "./AdminPublicRoute";

const AdminRoutes = () => {
  return (
    <>
      <Routes>
        <Route
          path="login"
          element={
            <AdminPublicRoute>
              <AdminLogin />
            </AdminPublicRoute>
          }
        />

        <Route
          path="dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default AdminRoutes;
