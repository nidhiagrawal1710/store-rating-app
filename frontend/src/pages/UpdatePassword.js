import React, { useState } from "react";
import axios from "axios";
import "../styles/UpdatePassword.css";
import Navbar from "../components/Navbar";


export default function UpdatePassword() {
  const [form, setForm] = useState({ oldPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const role = JSON.parse(atob(token.split(".")[1])).role; 


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:4000/auth/update-password",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Error: " + err.response?.data?.error);
    }
  };

  return (
    <div>
          <Navbar role={role} />
    <div className="update-password-container">
      <form onSubmit={handleSubmit} className="update-password-form">
        <h2>Update Password</h2>
        <input
          type="password"
          name="oldPassword"
          placeholder="Old Password"
          value={form.oldPassword}
          onChange={handleChange}
        />
        <input
          type="password"
          name="newPassword"
          placeholder="New Password"
          value={form.newPassword}
          onChange={handleChange}
        />
        <button type="submit">Update</button>
        <p>{message}</p>
      </form>
    </div>
    </div>
  );
}
