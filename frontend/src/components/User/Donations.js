import React, { useState, useEffect } from 'react';
import './Styles/donations.css';

const Donations = () => {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    // Fetch the donations made by the user from the backend
    const fetchDonations = async () => {
      const storedUserData = JSON.parse(sessionStorage.getItem('user'));

      if (storedUserData) {
        const userEmail = storedUserData.email;
        const response = await fetch(`http://localhost:5000/auth/donations?email=${userEmail}`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });
        
        const data = await response.json();
        if (response.ok) {
          setDonations(data);
        } else {
          console.error('Failed to fetch donations:', data.message);
        }
      } else {
        console.log('No user data found');
      }
    };

    fetchDonations();
  }, []);

  // Function to handle donation deletion
  const handleDelete = async (donationId) => {
    const response = await fetch(`http://localhost:5000/auth/donations/${donationId}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });

    if (response.ok) {
      // Remove the deleted donation from the state
      setDonations(donations.filter((donation) => donation._id !== donationId));
      alert('Donation deleted successfully');
    } else {
      alert('Failed to delete donation');
    }
  };

  return (
    <div className="donations-container">
  <h3>Your Donations</h3>
  <table className="donations-table">
    <thead>
      <tr>
        <th>Food Name</th>
        <th>Meal Type</th>
        <th>Category</th>
        <th>Quantity</th>
        <th>District</th>
        <th>Address</th>
        <th>Actions</th> {/* Added column for Delete action */}
      </tr>
    </thead>
    <tbody>
      {donations.map((donation) => (
        <tr key={donation._id}>
          <td>{donation.foodname}</td>
          <td>{donation.meal}</td>
          <td>{donation.category}</td>
          <td>{donation.quantity}</td>
          <td>{donation.district}</td>
          <td>{donation.address}</td>
          <td>
            <button onClick={() => handleDelete(donation._id)} className="delete-btn">
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
  );
};

export default Donations;
