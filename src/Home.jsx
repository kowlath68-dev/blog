import React from "react";
import "./Home.css";



function Home() {
  return (
    <div className="home">

      <div className="navbar">
        <div className="logo">Travel Blog</div>

        <div className="nav-links">
          <a href="/landing">Home</a>
          <a href="/profile">Profile</a>
          <a href="/addblog">Add Blog</a>
          <a href="/viewblog">View Blog</a>
          <a href="/about">About</a>
          <a href="/logout">Logout</a>
        </div>
      </div>

      <section className="hero">
        <h1>Explore The World</h1>
        <p>Discover beautiful places with us</p>
      </section>

     
      <section className="destination">
        <h2>Popular Destinations</h2>

        <div className="card-container">

          <div className="card">
            <img src="src\assets\6.jpg" alt="place" />
            <h3>Paris</h3>
          </div>

          <div className="card">
            <img src="src\assets\5.jpg" alt="place" />
            <h3>Maldives</h3>
          </div>

          <div className="card">
            <img src="src\assets\d.jpg" alt="place" />
            <h3>Dubai</h3>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Travel Blog | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default Home;