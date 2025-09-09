import React, { useState } from "react";
import axios from "axios";
import "../styles/Login.css";
import { Link } from "react-router-dom";




export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.includes("@")) {
      setMessage("Invalid email format");
      return;
    }
    if (form.password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/auth/login", form, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);

        const role = JSON.parse(atob(res.data.token.split(".")[1])).role;

        if (role === "USER") window.location.href = "/user-dashboard";
        else if (role === "STORE_OWNER") window.location.href = "/owner-dashboard";
        else if (role === "ADMIN") window.location.href = "/admin-dashboard";

        setMessage("Login successful!");
      } else {
        setMessage("Login failed: No token received");
      }
    } catch (err) {
      setMessage("Login failed: " + (err.response?.data?.error || err.message));
    }
  };
return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Login</h2>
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
        <button type="submit">Login</button>
        <p>{message}</p>
        <p className="signup-link">
          Not registered? <Link to="/Signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
}