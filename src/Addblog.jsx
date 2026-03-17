import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- import useNavigate
import "./Addblog.css";

function Addblog() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState("");

  const navigate = useNavigate(); // <-- initialize navigate

  const handleSubmit = (e) => {
    e.preventDefault();

    let loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

    const newBlog = {
      title: title,
      content: content,
      location: location,
      image: image,
      username: loggedUser ? loggedUser.username : "Guest",
      date: date
    };

    const existingBlogs = JSON.parse(localStorage.getItem("blogs")) || [];

    existingBlogs.push(newBlog);

    localStorage.setItem("blogs", JSON.stringify(existingBlogs));

    alert("Blog Added Successfully");

    // Clear form
    setTitle("");
    setContent("");
    setLocation("");
    setDate("");
    setImage("");

    // Redirect to viewblog page
    navigate("/viewblog");  // <-- redirect here
  };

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

      <div className="addblog-page">
        <div className="left-image"></div>
        <div className="form-container">
          <form className="blog-form" onSubmit={handleSubmit}>
            <h2>Add New Travel Blog</h2>

            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />

            <label>Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <label>Upload Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setImage(reader.result);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />

            <button type="submit">Add Blog</button>
          </form>
        </div>
        <div className="right-image"></div>
      </div>
    </>
  );
}

export default Addblog;