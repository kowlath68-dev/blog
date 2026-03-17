import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Adminprofile.css";

function Adminprofile() {

  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);

  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/Admin");
  }

  return (

    <div>



      <nav className="admin-navbar">
        <h2 className="logo">Admin Profile</h2>

        <div className="nav-links">
          <Link to="/adminview">View Blog</Link>

          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>


      {/* USERS TABLE */}

      <div className="admin-container">

        <h2>Registered Users</h2>

        {users.length === 0 ? (
          <p>No Users Found</p>
        ) : (

          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Password</th>
              </tr>
            </thead>

            <tbody>

              {users.map((user, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{user.username}</td>
                  <td>{user.password}</td>
                </tr>
              ))}

            </tbody>

          </table>

        )}

      </div>

    </div>
  )
}

export default Adminprofile;