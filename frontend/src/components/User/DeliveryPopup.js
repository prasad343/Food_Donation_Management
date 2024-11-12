import React, { useState, useEffect } from 'react';
import './Styles/modal.css';

const DeliveryPersonModal = ({ show, onClose, onAssign }) => {
  const [deliveryPersons, setDeliveryPersons] = useState([]);

  useEffect(() => {
    // Fetch delivery persons data from the backend
    const fetchDeliveryPersons = async () => {
      const response = await fetch('http://localhost:5000/auth/deliveryPersons'); // Adjust URL as needed
      const data = await response.json();
      if (response.ok) {
        setDeliveryPersons(data);
      } else {
        console.error('Failed to fetch delivery persons');
      }
    };

    fetchDeliveryPersons();
  }, []);

  return (
    show && (
      <div className="modal-overlay">
        <div className="modal-content">
          <h3>Select Delivery Person</h3>
          <table className="delivery-persons-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Address</th>
                <th>Contact No</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {deliveryPersons.map((person) => (
                <tr key={person._id}>
                  <td>{person.name}</td>
                  <td>{person.address}</td>
                  <td>{person.contact}</td>
                  <td>{person.email}</td>
                  <td>
                    <button onClick={() => onAssign(person)}>Assign</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="close-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    )
  );
};

export default DeliveryPersonModal;
