import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import './Styles/profile.css';

const Profile = () => {
  const { user } = useAuth(); // Get user data from AuthContext
  const [userInfo, setUserInfo] = useState(null);
  const [isEditable, setIsEditable] = useState(false); // State to toggle edit mode

  useEffect(() => {
   

    if (!user) {
      const storedUserData = sessionStorage.getItem('user');
      if (storedUserData) {
        setUserInfo(JSON.parse(storedUserData)); // Set user data from sessionStorage
      }
    } else {
      setUserInfo(user); // Use context data if available
    }
  }, [user]);

  if (!userInfo) {
    return <p>Loading...</p>; // Show loading message if user info is not available yet
  }

  // Toggle editable mode on Edit button click
  const handleEditClick = () => {
    setIsEditable(!isEditable);
  };

  // Handle saving the profile to the backend using Fetch API
  const handleSaveClick = async () => {
    try {
      
      const response = await fetch('http://localhost:5000/auth/updateProfile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userInfo.email,  // Send email to identify the user
          name: userInfo.name,
          contact: userInfo.contact,
          location: userInfo.location,
          gender: userInfo.gender,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = await response.json();

      // On successful update, update sessionStorage and toggle edit mode
      setUserInfo(updatedUser);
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
      <h2>Your Profile</h2>
      <form className="profile-details">
        {/* Name Field (Editable) */}
        <div className="form-field">
          <label>Name:</label>
          <input
            type="text"
            value={userInfo.name}
            onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
            className={isEditable ? 'editable' : ''}
            readOnly={!isEditable}
          />
        </div>

        {/* Email Field (Non-editable) */}
        <div className="form-field">
          <label>Email:</label>
          <input type="email" value={userInfo.email} readOnly />
        </div>

        {/* Contact Field (Editable) */}
        <div className="form-field">
          <label>Contact:</label>
          <input
            type="text"
            value={userInfo.contact}
            onChange={(e) => setUserInfo({ ...userInfo, contact: e.target.value })}
            className={isEditable ? 'editable' : ''}
            readOnly={!isEditable}
          />
        </div>

        {/* Location Field (Editable) */}
        <div className="form-field">
          <label>Location:</label>
          <input
            type="text"
            value={userInfo.location}
            onChange={(e) => setUserInfo({ ...userInfo, location: e.target.value })}
            className={isEditable ? 'editable' : ''}
            readOnly={!isEditable}
          />
        </div>

        {/* Gender Field (Editable) */}
        <div className="form-field">
          <label>Gender:</label>
          <input
            type="text"
            value={userInfo.gender}
            onChange={(e) => setUserInfo({ ...userInfo, gender: e.target.value })}
            className={isEditable ? 'editable' : ''}
            readOnly={!isEditable}
          />
        </div>

        {/* Role Field (Non-editable) */}
        <div className="form-field">
          <label>Role:</label>
          <input type="text" value={userInfo.role} readOnly />
        </div>
      </form>

      <button className="edit-btn" onClick={isEditable ? handleSaveClick : handleEditClick}>
        {isEditable ? 'Save Profile' : 'Edit Profile'}
      </button>
    </div>
  );
};

export default Profile;
