import React from 'react';

const Sidebar = ({ onClick, selected }) => {
  return (
    <div className="sidebar">
      <ul>
        <li
          className={selected === 'DeliveryProfile' ? 'active' : ''}
          onClick={() => onClick('DeliveryProfile')}
        >
          <a href="#">Profile</a>
        </li>
        <li
          className={selected === 'DeliveryOrders' ? 'active' : ''}
          onClick={() => onClick('DeliveryOrders')}
        >
          <a href="#">Orders</a>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
