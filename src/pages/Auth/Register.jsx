import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import './Register.css';
// import Register from '../../riders/pages/Register'

export default function Register() {
  const navigate = useNavigate();
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(''); // Optional: if you're displaying error messages
  
    if (!fullname || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
  
    try {
      await axios.post('http://localhost:5000/api/users/register', {
        fullname,
        email,
        password
      });
  
      alert('Registration successful! You can now log in.');
      navigate('/login');
    } catch (err) {
      const backendError = err.response?.data?.error;
  
      if (backendError) {
        if (backendError.includes('Duplicate')) {
          setError('Email already exists. Try logging in.');
        } else {
          setError(backendError);
        }
      } else {
        setError('Something went wrong. Please try again later.');
      }
  
      console.error('Registration error:', err);
    }
  };
  
  
  
  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-logo">
          <h1>AURA</h1>
        </div>
        <p className="signup-tagline">
          Experience lightning‑fast delivery of authentic Nigerian cuisine. Enjoy smart, reliable service from your favorite restaurant.
        </p>

        {error && <p className="error-message">{error}</p>}

        <form className="signup-form" onSubmit={handleRegister}>
          <input 
            type="text" 
            placeholder="Full Name" 
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            required 
          />
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          <button type="submit" className="signup-btn">Sign up</button>
        </form>

        <div className="social-signup">
          <button className="google-signup" onClick={() => navigate('/dashboard')}>
            <FaGoogle /> Sign up with Google
          </button>
          <button className="facebook-signup" onClick={() => navigate('/dashboard')}>
            <FaFacebookF /> Sign up with Facebook
          </button>
        </div>
        <p className="signup-footer">
          Already have an account? <a href="/login">Login here</a>
        </p>
        <p className="signup-footer">
          <Link to="../../rider/register">Click Here</Link> To Register as a dispatch rider.
        </p>
      </div>
    </div>
  );
}
