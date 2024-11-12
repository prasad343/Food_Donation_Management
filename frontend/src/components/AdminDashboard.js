import React, { useState, useEffect } from 'react';
import AdminSidebar from '../components/Admin/AdminSidebar';
import AdminProfile from '../components/Admin/AdminProfile';
import AdminDonations from '../components/Admin/AdminDonations';
import { useAuth } from '../context/AuthContext'; // Import useAuth to access auth state
import '../components/Admin/Styles/dashboard.css';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedSection, setSelectedSection] = useState('AdminProfile');
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUserData = sessionStorage.getItem('user');
      console.log("Stored user data:", storedUserData);
  
      // Check if user data exists and has 'admin' role
      if (storedUserData) {
        const parsedUserData = JSON.parse(storedUserData);
        if (parsedUserData.role === 'admin') {
          setIsAuthenticated(true);
        } else {
          navigate('/signin'); // Redirect if role is not 'admin'
        }
      } else {
        navigate('/signin'); // Redirect if no user data
      }
    } catch (error) {
      console.error("Error parsing user data:", error);
      navigate('/signin'); // Redirect on error
    }
  }, [navigate]);
  

  const handleSidebarClick = (section) => {
    setSelectedSection(section);
  };

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <AdminSidebar onClick={handleSidebarClick} />

        <div className="dashboard-content">
          {selectedSection === 'AdminProfile' && <AdminProfile />}
          {selectedSection === 'AdminDonations' && <AdminDonations />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
