import React, { useState } from 'react';
import './Styles/donate.css'; // Import the CSS file for styling
import rawFood from '../../assets/images/rawFood.jpeg';
import cookedFood from '../../assets/images/cookedFood.jpeg';
import packedFood from '../../assets/images/packedFood.jpeg';

const Donate = () => {
    const [formData, setFormData] = useState({
        foodname: '',
        meal: 'veg',
        category: 'cooked-food',
        quantity: '',
        district: 'pune',
        address: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        try {
            // Retrieve userData from sessionStorage
            const storedUserData = JSON.parse(sessionStorage.getItem('user'));
            const userEmail = storedUserData.email;
    
            // Combine form data with email
            const combinedData = { ...formData, email: userEmail };
    
            const response = await fetch('http://localhost:5000/auth/donate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(combinedData)
            });
    
            if (response.ok) {
                const data = await response.json();
                alert(data.message);
                setFormData({
                    foodname: '',
                    meal: 'veg',
                    category: 'cooked-food',
                    quantity: '',
                    district: 'pune',
                    address: ''
                }); 
            } else {
                const errorData = await response.json();
                alert(`Error: ${errorData.error}`);
            }
        } catch (error) {
            alert('Failed to submit form. Please try again.');
        }
    };
    

    return (
        <div className="donate-form-container">
            <form onSubmit={handleSubmit}>
                <p className="logo">Food <b style={{ color: '#06C167' }}>Donate</b></p>

                <div className="input-group">
                    <div className="input">
                        <label htmlFor="foodname">Food Name:</label>
                        <input 
                            type="text" 
                            id="foodname" 
                            name="foodname" 
                            value={formData.foodname} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>

                    <div className="input">
                        <label htmlFor="quantity">Quantity (Food in kg/Ltr):</label>
                        <input 
                            type="text" 
                            id="quantity" 
                            name="quantity" 
                            value={formData.quantity} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                </div>

                <div className="input-group">
                            <div className="radio">
                    <label>Meal type:</label>
                    <div className="meal-type-options">
                        <input 
                            type="radio" 
                            name="meal" 
                            id="veg" 
                            value="veg" 
                            checked={formData.meal === 'veg'} 
                            onChange={handleChange} 
                            required
                        />
                        <label htmlFor="veg">Veg</label>

                        <input 
                            type="radio" 
                            name="meal" 
                            id="Non-veg" 
                            value="Non-veg" 
                            checked={formData.meal === 'Non-veg'} 
                            onChange={handleChange} 
                        />
                        <label htmlFor="Non-veg">Non-veg</label>
                    </div>
                    </div>

                    
                </div>

                <div className="input-group">
                        <label>Select the Category:</label>
                        <div className="image-radio-group">
                            <input 
                                type="radio" 
                                id="raw-food" 
                                name="category" 
                                value="raw-food" 
                                checked={formData.category === 'raw-food'} 
                                onChange={handleChange}
                            />
                            <label htmlFor="raw-food">
                                <img src={rawFood} alt="raw-food" />
                            </label>

                            <input 
                                type="radio" 
                                id="cooked-food" 
                                name="category" 
                                value="cooked-food" 
                                checked={formData.category === 'cooked-food'} 
                                onChange={handleChange}
                            />
                            <label htmlFor="cooked-food">
                                <img src={cookedFood} alt="cooked-food" />
                            </label>

                            <input 
                                type="radio" 
                                id="packed-food" 
                                name="category" 
                                value="packed-food" 
                                checked={formData.category === 'packed-food'} 
                                onChange={handleChange}
                            />
                            <label htmlFor="packed-food">
                                <img src={packedFood}  alt="packed-food" />
                            </label>
                        </div>
                    </div>

                <div className="input-group">
                    <div className="input">
                        <label htmlFor="district">District:</label>
                        <select 
                            id="district" 
                            name="district" 
                            value={formData.district} 
                            onChange={handleChange} 
                            required
                        >
                            <option value="ahmednagar">Ahmednagar</option>
                            <option value="akola">Akola</option>
                            <option value="amravati">Amravati</option>
                            <option value="aurangabad">Aurangabad</option>
                            <option value="pune">Pune</option>
                            {/* Add more districts here */}
                        </select>
                    </div>

                    <div className="input">
                        <label htmlFor="address">Address:</label>
                        <input 
                            type="text" 
                            id="address" 
                            name="address" 
                            value={formData.address} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                </div>

                <div className="btn">
                    <button type="submit">Submit</button>
                </div>
            </form>
        </div>
    );
};

export default Donate;
