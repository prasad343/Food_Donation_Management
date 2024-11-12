// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';  // Import useAuth for auth state
import './Navbar.css';
import logo from '../food-donation.png'; // Replace with your logo file path
import { useNavigate } from 'react-router-dom'; // Use navigate for redirecting


const Navbar = () => {
  const navigate = useNavigate(); // Initialize useNavigate
  const { isAuthenticated, logout } = useAuth();  // Access authentication state
  console.log(isAuthenticated);

  const handleLogout = () => {
    logout(); // Call logout from context
    navigate('/signin'); // Redirect to sign-in page
  };
  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src={logo} className="navbar-logo" alt="Food Donation Logo" />
        <h1>Food Donation</h1>
      </div>
      <ul>
        

        {isAuthenticated ? (
          // Show logout when authenticated
          <li><a href="#" onClick={handleLogout}>Logout</a></li>
        ) : (
          // Show Sign In and Sign Up when not authenticated
          <>
            <li><Link to="/overview">Overview</Link></li>
            <li><Link to="/signin">Sign In</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
