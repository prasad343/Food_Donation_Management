import React, { useState, useEffect } from 'react';
import './Styles/orders.css'
const DeliveryOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    // Get email from sessionStorage
    const userData = JSON.parse(sessionStorage.getItem('user')); // Assuming the session storage is stored as an object

    if (userData && userData.email) {
      setUserEmail(userData.email);
    } else {
      alert('No user email found in sessionStorage');
      setLoading(false);
      return;
    }

    // Fetch orders assigned to the delivery user
    const fetchOrders = async () => {
      try {
        const response = await fetch(`http://localhost:5000/auth/deliveryOrders?email=${userEmail}`);
        if (response.ok) {
          const donations = await response.json();
          setOrders(donations);
        } else {
          alert('Failed to fetch orders');
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
        alert('Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    if (userEmail) {
      fetchOrders();
    }
  }, [userEmail]); // The effect will run whenever the userEmail changes

  if (loading) {
    return <div>Loading orders...</div>;
  }

  return (
    <div className="orders-section">
      <h2>Delivery Orders</h2>
      {orders.length === 0 ? (
        <p>No orders assigned.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Food Name</th>
              <th>Quantity</th>
              <th>Address</th>
              <th>District</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order.foodname}</td>
                <td>{order.quantity}</td>
                <td>{order.address}</td>
                <td>{order.district}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DeliveryOrders;
