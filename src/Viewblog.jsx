import React, { useEffect, useState } from "react";
import "./Viewblog.css";

function Viewblog() {

  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const storedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(storedBlogs);
  }, []);

  // Delete blog function
  const deleteBlog = (index) => {

    const updatedBlogs = [...blogs];
    updatedBlogs.splice(index, 1);

    setBlogs(updatedBlogs);

    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
  };

  return (

    <>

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


      <div className="viewblog-page">

        <h2>My Travel Blogs</h2>

        <div className="blog-container">

          {blogs.map((blog, index) => (

            <div className="blog-card" key={index}>

              <img src={blog.image} alt="blog" className="blog-image" />

              <div className="blog-info">

                <h3>{blog.title}</h3>

                <p className="username">By {blog.username}</p>

                <p className="date">Date:{blog.date}</p>

                <p>Content:{blog.content}</p>

              
                <button
                  className="delete-btn"
                  onClick={() => deleteBlog(index)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </>
  );
}

export default Viewblog;