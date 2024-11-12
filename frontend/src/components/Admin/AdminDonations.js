import React, { useState, useEffect } from 'react';
import './Styles/donation.css';

const Donations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [deliveryUsers, setDeliveryUsers] = useState([]);
  const [selectedDonationId, setSelectedDonationId] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const response = await fetch('http://localhost:5000/auth/adminDonations');
        if (response.ok) {
          const data = await response.json();
          setDonations(data);
        } else {
          alert('Failed to fetch donations');
        }
      } catch (error) {
        console.error('Error fetching donations:', error);
        alert('Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  const fetchDeliveryUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/auth/deliveryUsers');
      if (response.ok) {
        const data = await response.json();
        setDeliveryUsers(data);
      } else {
        alert('Failed to fetch delivery users');
      }
    } catch (error) {
      console.error('Error fetching delivery users:', error);
      alert('Something went wrong');
    }
  };

  const openModal = (donationId) => {
    setSelectedDonationId(donationId);
    fetchDeliveryUsers();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  const acceptDonation = async (donationId) => {
    try {
      const response = await fetch(`http://localhost:5000/auth/updateDonationStatus`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: donationId, status: 'Accepted' }),
      });

      if (response.ok) {
        alert('Donation accepted successfully!');
        setDonations(donations.map(donation =>
          donation._id === donationId ? { ...donation, status: 'Accepted' } : donation
        ));
      } else {
        alert('Failed to accept donation');
      }
    } catch (error) {
      console.error('Error accepting donation:', error);
      alert('Something went wrong');
    }
  };

  const assignDeliveryUser = async () => {
    if (!selectedUser) {
      alert('Please select a delivery user');
      return;
    }
  
    // Find the selected delivery user's email
    const userEmail = deliveryUsers.find(user => user._id === selectedUser)?.email;
  
    try {
      const response = await fetch(`http://localhost:5000/auth/updateDonationStatus`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedDonationId,
          status: 'Assigned',
          assignedToEmail: userEmail,  // Send the email of the selected delivery user
        }),
      });
  
      if (response.ok) {
        alert('Donation assigned successfully!');
        setDonations(donations.map(donation =>
          donation._id === selectedDonationId
            ? { ...donation, status: 'Assigned', assignedToEmail: userEmail } // Add email to donation
            : donation
        ));
        closeModal();
      } else {
        alert('Failed to assign delivery user');
      }
    } catch (error) {
      console.error('Error assigning delivery user:', error);
      alert('Something went wrong');
    }
  };
  

  if (loading) {
    return <div>Loading donations...</div>;
  }

  return (
    <div className="donations ">
      <h2>Donations List</h2>
      {donations.length === 0 ? (
        <p>No donations available.</p>
      ) : (
        <table className='donations-table-container'>
          <thead>
            <tr>
              <th>Donor Email</th>
              <th>Food Name</th>
              <th>Meal Type</th>
              <th>Quantity</th>
              <th>Address</th>
              <th>District</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation) => (
              <tr key={donation._id}>
                <td>{donation.email}</td>
                <td>{donation.foodname}</td>
                <td>{donation.meal}</td>
                <td>{donation.quantity}</td>
                <td>{donation.address}</td>
                <td>{donation.district}</td>
                <td>{donation.status}</td>
                <td>{donation.assignedToEmail || 'Not Assigned'}</td> 
                <td>
                  {donation.status === 'Pending' && (
                    <button onClick={() => acceptDonation(donation._id)}>
                      Accept Donation
                    </button>
                  )}
                  {donation.status === 'Accepted' && (
                    <button onClick={() => openModal(donation._id)}>
                      Assign
                    </button>
                  )}
                  {donation.status === 'Assigned' && <span>Assigned</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal for assigning delivery user */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Select a Delivery User</h3>
            <ul className="delivery-user-list">
              {deliveryUsers.map(user => (
                <li key={user._id}>
                  <label>
                    <input
                      type="radio"
                      value={user._id}
                      checked={selectedUser === user._id}
                      onChange={() => setSelectedUser(user._id)}
                    />
                    {user.name} - {user.email}
                  </label>
                </li>
              ))}
            </ul>
            <button onClick={assignDeliveryUser}>Assign Selected User</button>
            <button onClick={closeModal}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Donations;
