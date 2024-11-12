import React, { useState, useEffect } from 'react';
import DeliverySidebar from '../components/Delivery/DeliverySidebar'; // Delivery-specific Sidebar
import DeliveryProfile from '../components/Delivery/DeliveryProfile'; // Delivery-specific Profile
import DeliveryOrders from '../components/Delivery/DeliveryOrders'; // Delivery-specific Orders
import { useAuth } from '../context/AuthContext'; // Import useAuth to access auth state
import '../components/Delivery/Styles/dashboard.css'; // Add the corresponding styles
import { useNavigate } from 'react-router-dom';

const DeliveryDashboard = () => {
  const [selected, setSelected] = useState('DeliveryProfile');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedSection, setSelectedSection] = useState('DeliveryProfile');
  const navigate = useNavigate();

  useEffect(() => {
    const storedUserData = sessionStorage.getItem('user');
    console.log(storedUserData)
    if (storedUserData && JSON.parse(storedUserData).role === 'delivery') {
      setIsAuthenticated(true);
    } else {
      navigate('/signin'); // Redirect if not authenticated or not a delivery person
    }
  }, [navigate]);

  const handleSidebarClick = (section) => {
    setSelectedSection(section);
    setSelected(section);
  };

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <DeliverySidebar onClick={handleSidebarClick} /> {/* Use DeliverySidebar here */}

        <div className="dashboard-content">
          {selectedSection === 'DeliveryProfile' && <DeliveryProfile />} {/* Profile Section */}
          {selectedSection === 'DeliveryOrders' && <DeliveryOrders />} {/* Orders Section */}
        </div>
      </div>
    </div>
  );
};

export default DeliveryDashboard;
