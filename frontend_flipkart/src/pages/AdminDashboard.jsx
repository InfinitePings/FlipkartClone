import { useEffect, useState } from "react";
import axios from "axios";
import "../style/AdminDashboard.css"; // <-- add this CSS file
import AdminNavbar from "../components/layout/AdminNavbar";

const AdminDashboard = () => {
  const token = localStorage.getItem("adminToken");

  const axiosAdmin = axios.create({
    baseURL: "http://localhost:5000/api/admin",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const [users, setUsers] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const usersRes = await axiosAdmin.get("/users");
      const sellersRes = await axiosAdmin.get("/sellers");

      setUsers(usersRes.data);
      setSellers(sellersRes.data);
    } catch (err) {
      console.error("Admin access failed");
      setError("Failed to fetch data. Check your token.");
    }
  };

  // const handleLogout = () => {
  //   localStorage.removeItem("adminToken");
  //   window.location.href = "/admin/login"; // redirect to login
  // };

  return (
    <>
    <AdminNavbar />
      <div className="admin-dashboard">
        {/* <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div> */}

        {error && <p className="error">{error}</p>}

        <section className="data-section">
          <h2>Users</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="data-section">
          <h2>Sellers</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Shop Name</th>
                </tr>
              </thead>
              <tbody>
                {sellers.map((s) => (
                  <tr key={s._id}>
                    <td>{s.email}</td>
                    <td>{s.shopName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminDashboard;
