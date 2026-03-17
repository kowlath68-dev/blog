
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

function Admin() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      alert("Admin Login Successful");
      localStorage.setItem("admin", "true");

      navigate("/admindash");
    } else {
      alert("Invalid Admin Username or Password");
    }
  };

  return (
    <div className="admin-page">
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin} className="admin-form">

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

      </form>
    </div>
  );
}

export default Admin;