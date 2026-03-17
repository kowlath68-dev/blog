import React, { useState } from "react";
import "./Login.css";

function Forgot() {

  const [username, setUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");

 const handleReset = (e) => {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const userIndex = users.findIndex((u) => u.username === username);

  if (userIndex !== -1) {
    users[userIndex].password = newPassword;

    localStorage.setItem("users", JSON.stringify(users));

    alert("Password Reset Successful");
  } else {
    alert("Username not found");
  }
};

  return (

    <div className="login-container">

      <form className="login-box" onSubmit={handleReset}>

        <h2>Forgot Password</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />

        <button type="submit">Reset Password</button>

      </form>

    </div>

  );
}

export default Forgot;