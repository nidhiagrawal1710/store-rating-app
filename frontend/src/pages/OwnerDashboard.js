import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/OwnerDashboard.css";
import Navbar from "../components/Navbar";



export default function OwnerDashboard() {
  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
    const role = JSON.parse(atob(token.split(".")[1])).role; 


  useEffect(() => {
    fetchStore();
    fetchRatings();
  }, []);
  const refreshData = () => {
  fetchRatings();
  fetchStore();
};

  const fetchStore = async () => {
    try {
      const res = await axios.get("http://localhost:4000/owner/my-store", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStore(res.data.store);
    } catch (err) {
      setMessage("Error fetching store: " + err.response?.data?.error);
    }
  };

  const fetchRatings = async () => {
    try {
      const res = await axios.get("http://localhost:4000/owner/my-store/ratings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRatings(res.data.ratings);
    } catch (err) {
      setMessage("Error fetching ratings: " + err.response?.data?.error);
    }
  };
return (
  <div>
        <Navbar role={role} />
  <div className="owner-dashboard">
    <h2>Store Owner Dashboard</h2>
    {message && <p className="owner-message">{message}</p>}
    <button onClick={refreshData} style={{ float: "right", marginBottom: "10px" }}>
      🔄 Refresh
    </button>


    {store ? (
      <div className="owner-store">
        <h3>My Store</h3>
        <p><b>Name:</b> {store.name}</p>
        <p><b>Address:</b> {store.address}</p>
        <p><b>Average Rating:</b> {store.avg_rating || "N/A"}</p>
        <p><b>Total Ratings:</b> {store.rating_count}</p>
      </div>
    ) : (
      <p>No store found for this owner.</p>
    )}

    <h3>Users who rated my store</h3>
    {ratings.length > 0 ? (
      <table className="owner-table">
        <thead>
          <tr>
            <th>User Name</th>
            <th>Email</th>
            <th>Rating</th>
            <th>Rated At</th>
          </tr>
        </thead>
        <tbody>
          {ratings.map((r, idx) => (
            <tr key={idx}>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{r.rating}</td>
              <td>{new Date(r.rated_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ) : (
      <p>No ratings yet.</p>
    )}
  </div>
  </div>
);
}