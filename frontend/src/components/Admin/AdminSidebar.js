import React from 'react';
import { FaUser, FaList, FaBox } from 'react-icons/fa';
import './Styles/sidebar.css';

const AdminSidebar = ({ onClick }) => {

  return (
    <div className="sidebar">
      <ul>
        <li onClick={() => { onClick('AdminProfile'); }}>
          <FaUser /><a href="#">Admin Profile</a>  
        </li>
        <li onClick={() => { onClick('AdminDonations'); }}>
          <FaList /> <a href="#">Donations</a>  
        </li>
        
      </ul>
    </div>
  );
};

export default AdminSidebar;
