import React, { useEffect, useState } from "react";
import "./Profile.css";

function Profile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

    if (loggedUser) {
      setUser(loggedUser);
    }

  }, []);

  return (

    <div className="profile-page">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Travel Blog</h2>

        <div className="nav-links">
          <a href="/landing">Home</a>
          <a href="/profile">Profile</a>
          <a href="/addblog">Add Blog</a>
          <a href="/viewblog">View Blog</a>
          <a href="/about">About</a>
          <a href="/logout">Logout</a>
        </div>
      </nav>


      <div className="profile-container">

        <h1>My Profile</h1>

        {user && (

          <div className="profile-card">

            <img src="/src/assets/9.jpg" alt="profile" />

            <h3>Name: {user.username}</h3>
            <p>Password: {user.password}</p>
            <p>Travel lover  | Blogger </p>
          </div>

        )}

      </div>

    </div>

  )
}

export default Profile;