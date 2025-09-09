import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h3>Store Rating App</h3>
      </div>
      <div className="navbar-right">
        {role === "USER" && <button onClick={() => navigate("/user-dashboard")}>Dashboard</button>}
        {role === "STORE_OWNER" && <button onClick={() => navigate("/owner-dashboard")}>My Store</button>}
        {role === "ADMIN" && <button onClick={() => navigate("/admin-dashboard")}>Admin</button>}

        <button onClick={() => navigate("/update-password")}>Update Password</button>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
