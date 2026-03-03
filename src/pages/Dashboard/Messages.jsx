import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';
import DashboardSidebar from './DashboardSidebar';
import { useNavigate } from 'react-router-dom';
import './Messages.css';

export default function Messages() {
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  // Get session and user info
  useEffect(() => {
    axios.get('http://localhost:5000/api/users/session', { withCredentials: true })
      .then(res => {
        setUser(res.data.user);
      })
      .catch(err => {
        console.error('Session error:', err);
        navigate('/login');
      });
  }, [navigate]);

  // Fetch paginated notifications
  useEffect(() => {
    if (!user) return;

    setLoading(true);
    axios.get(`http://localhost:5000/api/users/notifications?page=${page}`, { withCredentials: true })
      .then(res => {
        setNotifications(res.data.notifications || []);
        setTotalPages(res.data.totalPages || 1);
      })
      .catch(err => {
        console.error('Notifications fetch failed:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user, page]);

  const handlePrev = () => {
    if (page > 1) setPage(prev => prev - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(prev => prev + 1);
  };

  if (loading) return <p className="dashboard-status">⏳ Loading messages...</p>;

  return (
    <div className="dashboard">
      <DashboardSidebar />
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1>Messages & Support</h1>
          <div className="user-info">
            <FaUser className="user-icon" />
            <span>Welcome, {user?.fullname}!</span>
          </div>
        </header>

        <section className="messages-section">
          {notifications.length === 0 ? (
            <p className="no-messages">📭 No messages available.</p>
          ) : (
            <>
              {notifications.map(note => (
                <div className="message-card" key={note.id}>
                  <div className="message-top">
                    <span className="message-type">{note.type?.toUpperCase() || 'INFO'}</span>
                    <span className="message-timestamp">{new Date(note.timestamp).toLocaleString()}</span>
                  </div>
                  <div className="message-content">
                    <p>{note.message}</p>
                    {note.order_no && <p className="order-ref">Order No: {note.order_no}</p>}
                  </div>
                </div>
              ))}

              {/* Pagination */}
              <div className="pagination-controls mt-4 flex gap-3 items-center">
                <button onClick={handlePrev} disabled={page <= 1} className="pagination-button">
                  ◀ Previous
                </button>
                <span>Page {page} of {totalPages}</span>
                <button onClick={handleNext} disabled={page >= totalPages} className="pagination-button">
                  Next ▶
                </button>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
