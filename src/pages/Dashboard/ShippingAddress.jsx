import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';
import './ShippingAddress.css';
import DashboardSidebar from './DashboardSidebar';

export default function ShippingAddress() {
  const [formData, setFormData] = useState({
    user_s_name: '',
    user_s_address: '',
    user_s_phone: '',
    user_s_city: '',
    user_s_state: '',
    user_s_country: '',
    user_s_postal_code: '',
  });

  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showForm, setShowForm] = useState(false);



  // Check if user is logged in
  useEffect(() => {
    axios.get('http://localhost:5000/api/users/session', { withCredentials: true })
      .then(res => {
        setUser(res.data.user);
      })
      .catch(err => {
        console.error('❌ Session check failed:', err);
        setError('You are not logged in. Please log in to access your account.');
      });
  }, []);

  // Fetch shipping address once user is confirmed
  useEffect(() => {
    if (user) {
      axios.get('http://localhost:5000/api/users/shipping-address', { withCredentials: true })
        .then(res => {
          if (res.data) {
            setFormData(res.data);
          }
        })
        .catch(err => {
          console.error('❌ Failed to fetch shipping address:', err);
        });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');
  
    axios.put('http://localhost:5000/api/users/shipping-address', formData, {
      withCredentials: true,
    })
      .then(() => {
        setSuccessMessage("✅ Shipping address updated!");
      })
      .catch(err => {
        console.error('❌ Failed to update shipping address:', err);
        setErrorMessage("❌ Failed to update shipping address");
      });
  };
  

  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!user) return <p>Loading...</p>;

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <h1>Customer Dashboard</h1>
          <div className="header-right">
            <div className="user-info">
              <FaUser className="user-icon" />
              <span>Welcome, {user.fullname}!</span>
            </div>
          </div>
        </header>
        <div className="shipping-container">
          <h1 className="shipping-title">My Shipping Details</h1>
          <div className="shipping-view">
            <h3>Shipping Information</h3>
            <p><strong>Name:</strong> {formData.user_s_name}</p>
            <p><strong>Address:</strong> {formData.user_s_address}</p>
            <p><strong>Phone:</strong> {formData.user_s_phone}</p>
            <p><strong>City:</strong> {formData.user_s_city}</p>
            <p><strong>State:</strong> {formData.user_s_state}</p>
            <p><strong>Country:</strong> {formData.user_s_country}</p>
            <p><strong>Postal Code:</strong> {formData.user_s_postal_code}</p>

            {!showForm && (
              <button className="toggle-form-btn" onClick={() => setShowForm(true)}>
                Update Shipping Address
              </button>
            )}
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="shipping-form">
              {successMessage && <p className="success-message">{successMessage}</p>}
              {errorMessage && <p className="error-message">{errorMessage}</p>}
              <input type="text" name="user_s_name" value={formData.user_s_name} onChange={handleChange} placeholder="Shipping Name" required />
              <textarea name="user_s_address" value={formData.user_s_address} onChange={handleChange} placeholder="Shipping Address" required />
              <input type="number" name="user_s_phone" value={formData.user_s_phone} onChange={handleChange} placeholder="Phone Number" required />
              <input type="text" name="user_s_city" value={formData.user_s_city} onChange={handleChange} placeholder="City" required />
              <input type="text" name="user_s_state" value={formData.user_s_state} onChange={handleChange} placeholder="State" required />
              <input type="text" name="user_s_country" value={formData.user_s_country} onChange={handleChange} placeholder="Country" required />
              <input type="number" name="user_s_postal_code" value={formData.user_s_postal_code} onChange={handleChange} placeholder="Postal Code" required />
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit">Save</button>
                <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>

      </main>
    </div>
  );
}
