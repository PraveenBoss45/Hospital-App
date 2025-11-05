import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navigation() {
  const location = useLocation();

  const navStyle = {
    backgroundColor: '#2c3e50',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  const leftNavStyle = {
    display: 'flex',
    gap: '2rem'
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'background-color 0.3s ease',
    fontSize: '1.1rem',
    fontWeight: '500'
  };

  const activeLinkStyle = {
    ...linkStyle,
    backgroundColor: '#3498db'
  };

  const loginLinkStyle = {
    ...linkStyle,
    backgroundColor: '#e74c3c',
    marginLeft: 'auto'
  };

  const activeLoginLinkStyle = {
    ...loginLinkStyle,
    backgroundColor: '#c0392b'
  };

  return (
    <nav style={navStyle}>
      <div style={leftNavStyle}>
        <Link 
          to="/home" 
          style={location.pathname === '/home' || location.pathname === '/' ? activeLinkStyle : linkStyle}
        >
          HOME
        </Link>
        <Link 
          to="/patients" 
          style={location.pathname === '/patients' ? activeLinkStyle : linkStyle}
        >
          Patients
        </Link>
        <Link 
          to="/doctors" 
          style={location.pathname === '/doctors' ? activeLinkStyle : linkStyle}
        >
          Doctors
        </Link>
        <Link 
          to="/feedback" 
          style={location.pathname === '/feedback' ? activeLinkStyle : linkStyle}
        >
          Feedback
        </Link>
        <Link 
          to="/feedback-submissions" 
          style={location.pathname === '/feedback-submissions' ? activeLinkStyle : linkStyle}
        >
          Submissions
        </Link>
        <Link 
          to="/appointments" 
          style={location.pathname === '/appointments' ? activeLinkStyle : linkStyle}
        >
          Appointments
        </Link>
      </div>
      <Link 
        to="/login" 
        style={location.pathname === '/login' ? activeLoginLinkStyle : loginLinkStyle}
      >
        Login
      </Link>
    </nav>
  );
}

export default Navigation;
