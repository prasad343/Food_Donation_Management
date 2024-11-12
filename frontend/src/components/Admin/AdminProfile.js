import React, { useEffect, useState } from 'react';
import './Styles/profile.css';

const AdminProfile = () => {
  const [adminInfo, setAdminInfo] = useState(null);
  const [isEditable, setIsEditable] = useState(false);

  useEffect(() => {
    const storedAdminData = sessionStorage.getItem('user');
    if (storedAdminData) {
      setAdminInfo(JSON.parse(storedAdminData)); // Set admin data from sessionStorage
    }
  }, []);

  if (!adminInfo) {
    return <p>Loading...</p>; // Show loading message if admin info is not available
  }


  return (
    <div className="profile-card">
      <h2>Admin Profile</h2>
      <form >
        <div className="form-field">
          <label>Email:</label>
          <input type="email" value={adminInfo.email} readOnly />
        </div>

        <div className="form-field">
          <label>Role:</label>
          <input
            type="text"
            value={adminInfo.role}
            onChange={(e) => setAdminInfo({ ...adminInfo, role: e.target.value })}
            className={isEditable ? 'editable' : ''} readOnly
          />
        </div>
      </form>

      
    </div>
  );
};

export default AdminProfile;
