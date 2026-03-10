import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>College Of Applied Science, Karthikapally</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/cs">Computer Science Courses</Link></li>
        <li><Link to="/commerce">Commerce Courses</Link></li>
        <li><Link to="/management">Management Courses</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
