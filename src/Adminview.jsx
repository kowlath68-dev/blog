import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Adminview.css";

function Adminview() {

  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(storedBlogs);

  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/admin");
  }

  return (

    <div>

      {/* NAVBAR */}

      <nav className="admin-navbar">
        <h2 className="logo">Admin Panel</h2>

        <div className="nav-links">
          <Link to="/adminview">View Blog</Link>
          <Link to="/adminprofile">Profile</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>


      {/* BLOG LIST */}

      <div className="admin-container">

        <h2>All Blogs</h2>

        {blogs.length === 0 ? (
          <p>No Blogs Available</p>
        ) : (

          blogs.map((blog, index) => (
            <div className="blog-card" key={index}>

              {/* BLOG IMAGE */}
              {blog.image && (
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="blog-image"
                />
              )}

              {/* BLOG DETAILS */}

              <h3>{blog.title}</h3>

              <p className="blog-desc">{blog.description}</p>

              <p><b>Author:</b> {blog.username}</p>

              <p><b>Date:</b> {blog.date}</p>

            </div>
          ))

        )}

      </div>

    </div>
  )
}

export default Adminview;