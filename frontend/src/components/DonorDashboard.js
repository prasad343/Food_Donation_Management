import React, { useState, useEffect } from 'react';
import Sidebar from '../components/User/Sidebar';
import Donations from '../components/User/Donations';
import Profile from '../components/User/Profile';
import Donate from '../components/User/Donate';
import { useAuth } from '../context/AuthContext'; // Import useAuth to access auth state
import './Delivery/Styles/dashboard.css';  // Adjust path if necessary
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const { isAuthenticated, userData } = useAuth(); // Get isAuthenticated and userData from context
  const [selectedSection, setSelectedSection] = useState('profile');
  const navigate = useNavigate();

  // If user is not authenticated, redirect to sign-in page
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/signin');
    }
  }, [isAuthenticated, navigate]);

  const handleSidebarClick = (section) => {
    setSelectedSection(section);
  };

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <Sidebar onClick={handleSidebarClick} />
        <div className="dashboard-content">
          {selectedSection === 'donations' && <Donations />}
          {selectedSection === 'profile' && <Profile />}
          {selectedSection === 'donate' && <Donate />}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
