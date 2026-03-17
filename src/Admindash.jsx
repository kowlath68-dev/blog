import React from "react";
import { useNavigate } from "react-router-dom";
import "./Admindash.css";

function Admindash() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin");
  }

  return (

    <div className="admin-dashboard">


      <nav className="admin-navbar">

        <h2 className="logo">Admin</h2>

        <div className="nav-links">
          <a href="/adminprofile">Profile</a>
          <a href="/viewblog">View Blog</a>
          <button onClick={handleLogout}>Logout</button>
        </div>

      </nav>

      {/* Dashboard Content */}
      <div className="dashboard-content">

        <h1>Welcome Admin </h1>


      </div>

    </div>

  )
}

export default Admindash;