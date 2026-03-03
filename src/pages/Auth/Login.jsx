import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaGoogle, FaFacebookF } from 'react-icons/fa';
import './Login.css';
import { useAuth } from '../../context/AuthContext'; // 1. import

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setUser } = useAuth(); // 2. get setUser


  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post(
        'http://localhost:5000/api/users/login',
        { email, password },
        { withCredentials: true }
      );

      console.log('✅ Login success:', res.data);

      setUser(res.data.user); // ✅ 3. update auth context
      localStorage.setItem('user', JSON.stringify(res.data.user)); // ✅ Save to localStorage


      navigate('/dashboard');
    } catch (err) {
      console.error('❌ Login error:', err);
      setError(err.response?.data?.error || 'Login failed. Please try again.');
    }
  };
  
  const handleGoogleLogin = () => {
    // TODO: Integrate Google login
    navigate('/dashboard');
  };

  const handleFacebookLogin = () => {
    // TODO: Integrate Facebook login
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-logo">
          <h1>AURA</h1>
        </div>
        <p className="login-tagline">
          Experience lightning‑fast delivery of authentic Nigerian cuisine. Enjoy smart, reliable service from your favorite restaurant.
        </p>
        <form className="login-form" onSubmit={handleLogin}>
          {error && <p className="error-message">{error}</p>}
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
          <button type="submit" className="login-btn">Login</button>
        </form>
        <div className="social-login">
          <button className="google-login" onClick={handleGoogleLogin}>
            <FaGoogle /> Login with Google
          </button>
          <button className="facebook-login" onClick={handleFacebookLogin}>
            <FaFacebookF /> Login with Facebook
          </button>
        </div>
        <p className="login-footer">
          Don't have an account? <a href="/register">Register here</a>
        </p>
      </div>
    </div>
  );
}
