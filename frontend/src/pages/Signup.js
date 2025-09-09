
import React, { useState } from "react";
import axios from "axios";
import "../styles/Signup.css";


export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.name.trim().length < 2) {
      setMessage("Name must be at least 2 characters");
      return;
    }
    if (!form.email.includes("@")) {
      setMessage("Invalid email format");
      return;
    }
    if (form.password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:4000/auth/signup", form, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.data.success) {
        setMessage("Signup successful! You can now login.");
        setForm({ name: "", email: "", password: "" });
        window.location.href = "/login";
      } else {
        setMessage("Signup failed: " + (res.data.error || "Unknown error"));
      }
    } catch (err) {
      setMessage("Signup failed: " + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };


return (
    <div className="signup-container">
      <form onSubmit={handleSubmit} className="signup-form">
        <h2>Signup</h2>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Signing up..." : "Signup"}
        </button>

        <p>{message}</p>
      </form>
    </div>
  );
}