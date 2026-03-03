import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser, FaHeart } from 'react-icons/fa';
import './favorites.css';
import DashboardSidebar from './DashboardSidebar';
import { Link } from 'react-router-dom';

export default function Favorities() {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState('');

  // Get logged-in user session and favorites
  useEffect(() => {
    axios
      .get('http://localhost:5000/api/users/session', { withCredentials: true })
      .then(res => {
        setUser(res.data.user);
        return axios.get('http://localhost:5000/api/users/favorites', { withCredentials: true });
      })
      .then(res => {
        setFavorites(res.data);
      })
      .catch(err => {
        console.error('❌ Error:', err);
        setError('You are not logged in or failed to fetch favorites.');
      });
  }, []);

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1>Customer Dashboard</h1>
          <div className="header-right">
            <div className="user-info">
              <FaUser className="user-icon" />
              <span>Welcome, {user?.fullname || 'Guest'}!</span>
            </div>
          </div>
        </header>

        <section className="favorites-section">
          <h2><FaHeart className="heart-icon" /> Your Favorites</h2>

          {/* Show error if exists */}
          {error && <p className="error-message">{error}</p>}

          <div className="favorites-grid">
            {!error && favorites.length > 0 ? (
              favorites.map((item, index) => (
                <Link to="/home" key={index} className="favorite-card-link">
                  <div className="favorite-card">
                    {/* <img src={`http://localhost:5000/uploads/dishes/${item.image}`} alt={item.product_name} className="favorite-image" /> */}
                    <div className="favorite-details">
                      <h3>{item.product_name}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              !error && <p className="no-favorites">You haven’t added any favorites yet.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
