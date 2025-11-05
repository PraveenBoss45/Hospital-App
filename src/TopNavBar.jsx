import React from "react";
import { Link } from "react-router-dom";

const Navigation = () => (
  <nav style={{
    background: "#1976d2",
    color: "white",
    padding: "10px 30px 10px 30px",
    marginBottom: 20,
    position: "fixed", width: "100%", top: 0, zIndex: 10
  }}>
    <Link to="/" style={{ color: 'white', margin: 10, textDecoration: "none" }}>Home</Link>
    <Link to="/patients" style={{ color: 'white', margin: 10, textDecoration: "none" }}>Patients</Link>
    <Link to="/doctors" style={{ color: 'white', margin: 10, textDecoration: "none" }}>Doctors</Link>
    <Link to="/appointments" style={{ color: 'white', margin: 10, textDecoration: "none" }}>Appointments</Link>
    <Link to="/feedback" style={{ color: 'white', margin: 10, textDecoration: "none" }}>Feedback</Link>
    <Link to="/feedback-submissions" style={{ color: 'white', margin: 10, textDecoration: "none" }}>Feedback Submissions</Link>
    <Link to="/login" style={{ color: 'white', margin: 10, textDecoration: "none" }}>Login</Link>
  </nav>
);

export default Navigation;
