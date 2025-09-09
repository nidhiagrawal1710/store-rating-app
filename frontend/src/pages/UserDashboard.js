import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/UserDashboard.css";
import Navbar from "../components/Navbar";


export default function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [myRatings, setMyRatings] = useState({});
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const role = JSON.parse(atob(token.split(".")[1])).role; 

  useEffect(() => {
    fetchStores();
    fetchMyRatings();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await axios.get("http://localhost:4000/stores", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStores(res.data.stores);
    } catch (err) {
      setMessage("Error loading stores");
    }
  };

  const fetchMyRatings = async () => {
    try {
      const res = await axios.get("http://localhost:4000/stores/my-ratings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const ratingsMap = {};
      res.data.ratings.forEach(r => {
        ratingsMap[r.store_id] = r.rating;
      });
      setMyRatings(ratingsMap);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRating = async (storeId, rating) => {
    try {
      await axios.post(
        `http://localhost:4000/stores/${storeId}/rate`,
        { rating },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("Rating submitted!");
      fetchStores();
      fetchMyRatings();
    } catch (err) {
      setMessage("Error: " + err.response?.data?.error);
    }
  };

return (
    <div><Navbar role={role} />
    <div className="dashboard-container">
      <h2>User Dashboard</h2>
      {message && <p className="message">{message}</p>}

      <table className="stores-table">
        <thead>
          <tr>
            <th>Store Name</th>
            <th>Address</th>
            <th>Avg Rating</th>
            <th>My Rating</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id}>
              <td>{store.name}</td>
              <td>{store.address}</td>
              <td>{store.avg_rating ? Number(store.avg_rating).toFixed(2) : "N/A"}</td>
              <td>{myRatings[store.id] || "Not rated"}</td>
              <td>
                {[1, 2, 3, 4, 5].map((r) => (
                  <button
                    key={r}
                    onClick={() => handleRating(store.id, r)}
                    className={`rate-button ${
                      myRatings[store.id] === r ? "active" : ""
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}