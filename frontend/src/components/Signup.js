import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext'; // Import useAuth to access login function
import { useNavigate } from 'react-router-dom'; // Import navigate for redirection
import './signup.css';

const Signup = () => {
  const { login } = useAuth(); // Get login function from AuthContext
  const navigate = useNavigate(); // useNavigate for redirection
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    contact: '',
    gender: '',
    location: '',
    role: '',
  });


  const isSignInPage = window.location.pathname === '/signin'; // Check if on sign-in page

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted'); // To confirm form submission
  
    if (!isSignInPage && formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
  
    const endpoint = isSignInPage ? 'signin' : 'signup';
    try {
      const url = `http://localhost:5000/auth/${endpoint}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
  
      const data = await response.json();
      console.log(`Response from ${endpoint}:`, data); // Check response data
  
      if (response.ok) {
        if (isSignInPage) {
          login(data.user); // Use login from context to set authenticated state
          switch (data.user.role) {
            case 'user':
              navigate('/userDashboard');
              break;
            case 'delivery':
              navigate('/deliveryDashboard');
              break;
            case 'admin':
              navigate('/adminDashboard');
              break;
            default:
              alert('Unknown role, unable to redirect');
          }
          //navigate('/userDashboard'); // Redirect to User Dashboard
        } else {
          alert('Sign Up successful! Please log in.');
          navigate('/signin'); // Redirect to sign-in page after successful signup
        }
      } else {
        alert(data.message || `${endpoint.charAt(0).toUpperCase() + endpoint.slice(1)} failed`);
      }
    } catch (error) {
      console.error('Error during request:', error);
      alert('Something went wrong, please try again');
    }
  };
  
  
  // Reset form based on sign-in or sign-up page
  React.useEffect(() => {
    if (isSignInPage) {
      setFormData({ email: '', password: '', role: '' });
    } else {
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        contact: '',
        gender: '',
        location: '',
        role: '',
      });
    }
  }, [isSignInPage]);

  return (
    <div className="sign-up-form">
      <h2 className="form-headline">{isSignInPage ? 'Sign In' : 'Sign Up'}</h2>
      <form onSubmit={handleSubmit}>
        {!isSignInPage && (
          <>
            <div className="form-field">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Contact</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-field">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}
        <div className="form-field">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        {!isSignInPage && (
          <div className="form-field">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
        )}
        <div className="form-field">
          <label>Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="">Select Role</option>
            {!isSignInPage && (
              <>
                <option value="user">User</option>
                <option value="delivery">Delivery</option>
              </>
            )}
            {isSignInPage && (
              <>
                <option value="user">User</option>
                <option value="delivery">Delivery</option>
                <option value="admin">Admin</option>
              </>
            )}
          </select>
        </div>
        <div>
          <button type="submit" className="submit-btn">
            {isSignInPage ? 'Sign In' : 'Sign Up'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;