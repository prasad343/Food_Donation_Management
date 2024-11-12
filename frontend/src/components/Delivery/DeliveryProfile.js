import React, { useEffect, useState } from 'react';
import './Styles/profile.css';

const DeliveryProfile = () => {
  const [deliveryInfo, setDeliveryInfo] = useState(null);
  const [isEditable, setIsEditable] = useState(false); // Toggle for edit/save button

  // Load user data from sessionStorage or API
  useEffect(() => {
    const storedDeliveryData = sessionStorage.getItem('user');
    if (storedDeliveryData) {
      setDeliveryInfo(JSON.parse(storedDeliveryData)); // Set delivery data from sessionStorage
    }
  }, []);

  // If delivery info is not loaded, show loading message
  if (!deliveryInfo) {
    return <p>Loading...</p>;
  }

  // Toggle edit mode
  const handleEditClick = () => {
    setIsEditable(!isEditable);
  };

  // Handle input change
  const handleInputChange = (e, field) => {
    setDeliveryInfo({ ...deliveryInfo, [field]: e.target.value }); // Update state
  };

  // Save updated profile to the backend
  const handleSaveClick = async () => {
    try {
      const response = await fetch('http://localhost:5000/auth/updateProfile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: deliveryInfo.email,
          role: deliveryInfo.role,
          contact: deliveryInfo.contact,
          location: deliveryInfo.location,
          gender: deliveryInfo.gender,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = await response.json();
      
      // On success, update sessionStorage and toggle edit mode
      setDeliveryInfo(updatedUser);
      sessionStorage.setItem('user', JSON.stringify(updatedUser)); // Update sessionStorage
      setIsEditable(false); // Disable edit mode
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to update profile.');
    }
  };

  return (
    <div className="profile-card">
      <h2>Delivery Profile</h2>
      <table className="profile-table">
        <tbody>
          <tr>
            <td>Email:</td>
            <td>
              <input
                type="email"
                value={deliveryInfo.email}
                onChange={(e) => handleInputChange(e, 'email')}
                readOnly
              />
            </td>
          </tr>

          <tr>
            <td>Role:</td>
            <td>
              <input
                type="text"
                value={deliveryInfo.role}
                onChange={(e) => handleInputChange(e, 'role')}
                readOnly
                
              />
            </td>
          </tr>

          <tr>
            <td>Contact:</td>
            <td>
              <input
                type="text"
                value={deliveryInfo.contact}
                onChange={(e) => handleInputChange(e, 'contact')}
                readOnly={!isEditable}
                className={isEditable ? 'editable' : ''}
              />
            </td>
          </tr>

          <tr>
            <td>Location:</td>
            <td>
              <input
                type="text"
                value={deliveryInfo.location}
                onChange={(e) => handleInputChange(e, 'location')}
                readOnly={!isEditable}
                className={isEditable ? 'editable' : ''}
              />
            </td>
          </tr>

          <tr>
            <td>Gender:</td>
            <td>
              <input
                type="text"
                value={deliveryInfo.gender}
                onChange={(e) => handleInputChange(e, 'gender')}
                readOnly={!isEditable}
                className={isEditable ? 'editable' : ''}
              />
            </td>
          </tr>
        </tbody>
      </table>

      {/* Button to toggle edit/save */}
      <button className="edit-btn" onClick={isEditable ? handleSaveClick : handleEditClick}>
        {isEditable ? 'Save Profile' : 'Edit Profile'}
      </button>
    </div>
  );
};

export default DeliveryProfile;
