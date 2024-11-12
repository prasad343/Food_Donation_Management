import React from 'react';
import './Styles/sidebar.css';

const Sidebar = ({ onClick }) => {
  return (
    <div className="sidebar">
      <ul>
      <li onClick={() => onClick('profile')}>
          <a href="#">Profile</a>
        </li>
        <li onClick={() => onClick('donate')}>
          <a href="#">Donate</a>
        </li>
        <li onClick={() => onClick('donations')}>
          <a href="#">Donations</a>
        </li>
        
       
      </ul>
    </div>
  );
};

export default Sidebar;
