import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminDashboard.css";
import Navbar from "../components/Navbar";


export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [message, setMessage] = useState("");

  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "USER", address: "" });
  const [newStore, setNewStore] = useState({ name: "", address: "", owner_id: "" });
const [userFilter, setUserFilter] = useState({ name: "", email: "", role: "" });
const [storeFilter, setStoreFilter] = useState({ name: "", address: "" });

  const token = localStorage.getItem("token");
  const role = JSON.parse(atob(token.split(".")[1])).role; 


  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  const refreshData = () => {
  fetchStats();
  fetchUsers();
  fetchStores();
};
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:4000/admin/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data.stats);
    } catch (err) {
      setMessage("Error fetching stats: " + err.response?.data?.error);
    }
  };

const fetchUsers = async () => {
  try {
    const params = new URLSearchParams();
    if (userFilter.name) params.append("name", userFilter.name);
    if (userFilter.email) params.append("email", userFilter.email);
    if (userFilter.role) params.append("role", userFilter.role);

    const res = await axios.get(`http://localhost:4000/admin/users?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(res.data.users);
  } catch (err) {
    setMessage("Error fetching users: " + err.response?.data?.error);
  }
};

const fetchStores = async () => {
  try {
    const params = new URLSearchParams();
    if (storeFilter.name) params.append("name", storeFilter.name);
    if (storeFilter.address) params.append("address", storeFilter.address);

    const res = await axios.get(`http://localhost:4000/admin/stores?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setStores(res.data.stores);
  } catch (err) {
    setMessage("Error fetching stores: " + err.response?.data?.error);
  }
};

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/admin/add-user", newUser, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("User added successfully!");
      fetchUsers();
    } catch (err) {
      setMessage("Error adding user: " + err.response?.data?.error);
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/admin/add-store", newStore, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Store added successfully!");
      fetchStores();
    } catch (err) {
      setMessage("Error adding store: " + err.response?.data?.error);
    }
  };
  



return (
  <div>
      <Navbar role={role} />
  <div className="admin-dashboard">
    <h2>Admin Dashboard</h2>
    {message && <p className="admin-message">{message}</p>}
    <button onClick={refreshData} style={{ float: "right", marginBottom: "10px" }}>
      🔄 Refresh
    </button>

    <h3>Platform Stats</h3>
    <ul className="admin-stats">
      <li className="admin-card">Total Users: {stats.users}</li>
      <li className="admin-card">Total Stores: {stats.stores}</li>
      <li className="admin-card">Total Ratings: {stats.ratings}</li>
    </ul>

    <form onSubmit={handleAddUser}>
      <input
        placeholder="Name"
        value={newUser.name}
        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        required
        minLength={2}
      />
      <input
        placeholder="Email"
        type="email"
        value={newUser.email}
        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={newUser.password}
        onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
        required
        minLength={6}
      />
      <select
        value={newUser.role}
        onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
      >
        <option value="USER">USER</option>
        <option value="ADMIN">ADMIN</option>
        <option value="STORE_OWNER">STORE_OWNER</option>
      </select>
      <button type="submit" className="admin-button">Add User</button>
    </form>

    <h3>Add Store</h3>
    <form onSubmit={handleAddStore}>
      <input placeholder="Store Name" value={newStore.name} onChange={e => setNewStore({ ...newStore, name: e.target.value })} />
      <input placeholder="Address" value={newStore.address} onChange={e => setNewStore({ ...newStore, address: e.target.value })} />
      <input placeholder="Owner ID" value={newStore.owner_id} onChange={e => setNewStore({ ...newStore, owner_id: e.target.value })} />
      <button type="submit" className="admin-button">Add Store</button>
    </form>

    <h3>Filter Users</h3>
    <input
      placeholder="Name"
      value={userFilter.name}
      onChange={(e) => setUserFilter({ ...userFilter, name: e.target.value })}
    />
    <input
      placeholder="Email"
      value={userFilter.email}
      onChange={(e) => setUserFilter({ ...userFilter, email: e.target.value })}
    />
    <select
      value={userFilter.role}
      onChange={(e) => setUserFilter({ ...userFilter, role: e.target.value })}
    >
      <option value="">All Roles</option>
      <option value="USER">USER</option>
      <option value="STORE_OWNER">STORE_OWNER</option>
      <option value="ADMIN">ADMIN</option>
    </select>
    <button onClick={fetchUsers} className="admin-button">Search</button>

    
    <h3>Users</h3>
    <table className="admin-table">
      <thead>
        <tr>
          <th>Name</th><th>Email</th><th>Role</th><th>Address</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.role}</td>
            <td>{u.address}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <h3>Filter Stores</h3>
    <input
      placeholder="Store Name"
      value={storeFilter.name}
      onChange={(e) => setStoreFilter({ ...storeFilter, name: e.target.value })}
    />
    <input
      placeholder="Address"
      value={storeFilter.address}
      onChange={(e) => setStoreFilter({ ...storeFilter, address: e.target.value })}
    />
    <button onClick={fetchStores} className="admin-button">Search</button>


    <h3>Stores</h3>
    <table className="admin-table">
      <thead>
        <tr>
          
          <th>Name</th><th>Address</th><th>Owner</th><th onClick={() => setStores([...stores].sort((a,b) => b.avg_rating - a.avg_rating))}>
            Avg Rating ⬍
          </th><th>Rating Count</th>
        </tr>
      </thead>
      <tbody>
        {stores.map(s => (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.address}</td>
            <td>{s.owner}</td>
            <td>{s.avg_rating}</td>
            <td>{s.rating_count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  </div>
);
}