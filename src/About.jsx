import React from "react";
import "./About.css";

function About() {

  return (

    <>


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

      {/* About Section */}
      <div className="about-page">

        <h1>About Our Travel Blog</h1>

        <p>
          Inspiring wanderlust and connecting travelers around the globe.
        </p>

      </div>

      {/* Who We Are Section */}

      <div className="who-section">

        <div className="who-image"></div>

        <div className="who-text">

          <h2>Who We Are</h2>

          <p>
            We are passionate travelers who love exploring new places
            and sharing our experiences with others. Our travel blog
            helps people discover amazing destinations, plan trips,
            and capture unforgettable memories.
          </p>

          <p>
            Through this platform, users can write travel stories,
            upload pictures, and inspire other travelers around
            the world.
          </p>

        </div>

      </div>
      {/* Get In Touch Section */}

      <div className="contact-section">

        <h2>Get In Touch</h2>

        <p>If you have any questions or travel suggestions, feel free to contact us.</p>

        <div className="contact-info">

          <div className="contact-box">
            <h3>Email</h3>
            <p>travelblog@gmail.com</p>
          </div>

          <div className="contact-box">
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-box">
            <h3>Follow Us</h3>
            <p>Instagram | Facebook | Twitter</p>
          </div>

        </div>

      </div>
    </>

  );
}

export default About;