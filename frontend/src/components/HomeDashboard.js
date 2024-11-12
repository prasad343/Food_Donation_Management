import React, { useState, useEffect } from 'react';

const HomeDashboard = () => {
    const [availableDonations, setAvailableDonations] = useState([]);
    const [error, setError] = useState('');

    const token = sessionStorage.getItem('token'); // Assuming the token is stored in sessionStorage

    // Inline Styles
    const styles = {
        container: {
            padding: '20px',
            fontFamily: 'Arial, sans-serif',
        },
        heading: {
            color: '#333',
            textAlign: 'center',
        },
        section: {
            marginBottom: '20px',
        },
        listItem: {
            padding: '10px',
            border: '1px solid #ccc',
            marginBottom: '10px',
        },
        button: {
            padding: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            width: '100%',
        },
        buttonHover: {
            backgroundColor: '#0056b3',
        },
        list: {
            listStyleType: 'none',
            padding: '0',
        },
        error: {
            color: 'red',
            fontWeight: 'bold',
        },
    };

    // Fetch available donations
    useEffect(() => {
        const fetchAvailableDonations = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/home/available-donations', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });

                const data = await response.json();
                if (response.ok) {
                    setAvailableDonations(data);
                } else {
                    setError(data.message || 'Failed to fetch available donations');
                }
            } catch (err) {
                setError('Error fetching available donations');
            }
        };

        fetchAvailableDonations();
    }, [token]);

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>Available Donations</h2>

            {/* Available Donations Section */}
            <section style={styles.section}>
                <h3 style={styles.heading}>Pending Donations</h3>
                {availableDonations.length === 0 ? (
                    <p>No donations are available at the moment.</p>
                ) : (
                    <ul style={styles.list}>
                        {availableDonations.map((donation) => (
                            <li key={donation._id} style={styles.listItem}>
                                <p><strong>Item:</strong> {donation.itemName}</p>
                                <p><strong>Quantity:</strong> {donation.quantity}</p>
                                <p><strong>Description:</strong> {donation.description}</p>
                                <button
                                    style={styles.button}
                                    onMouseOver={(e) => (e.target.style.backgroundColor = styles.buttonHover.backgroundColor)}
                                    onMouseOut={(e) => (e.target.style.backgroundColor = styles.button.backgroundColor)}
                                >
                                    Take Donation
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {/* Error Display */}
            {error && <p style={styles.error}>{error}</p>}
        </div>
    );
};

export default HomeDashboard;
