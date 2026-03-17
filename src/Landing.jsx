import React from "react";
import "./Landing.css";



function Landing() {
  return (
    <div className="home">

      <div className="navbar">
        <div className="logo">Travel Blog</div>

        <div className="nav-links">
          <a href="/home">Home</a>
          <a href="/profile">Profile</a>
          <a href="/addblog">Add Blog</a>
          <a href="/viewblog">View Blog</a>
          <a href="/about">About</a>
          <a href="/logout">Logout</a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <h1>Explore The World</h1>
        <p>Discover beautiful places with us</p>
      </section>



      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Travel Blog | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default Landing;