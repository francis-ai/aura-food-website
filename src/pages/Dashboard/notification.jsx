import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';
import './notification.css';
import DashboardSidebar from './DashboardSidebar';

export default function Notification() {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState(null);
  const [fetchError, setFetchError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Get logged-in user session
  useEffect(() => {
    axios
      .get('http://localhost:5000/api/users/session', { withCredentials: true })
      .then(res => {
        setUser(res.data.user);
      })
      .catch(err => {
        console.error('❌ Session Error:', err);
        setSessionError('You are not logged in.');
      });
  }, []);

  // Fetch paginated broadcast messages
  const fetchMessages = async (pg = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/users/messages?page=${pg}`);
      setMessages(res.data.messages || []);
      setTotalPages(res.data.totalPages || 1);
      setPage(res.data.currentPage || 1);
    } catch (err) {
      console.error('❌ Fetch Error:', err);
      setFetchError('Failed to load messages.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages(page);
  }, [page]);

  const handlePrev = () => {
    if (page > 1) fetchMessages(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) fetchMessages(page + 1);
  };

  return (
    <div className="dashboard">
      <DashboardSidebar />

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

        <div className="notification-container p-4">
          <h2 className="text-xl font-bold mb-4">Notifications</h2>

          {sessionError && <p className="text-red-600">{sessionError}</p>}
          {fetchError && <p className="text-red-600">{fetchError}</p>}
          {loading ? (
            <p>Loading messages...</p>
          ) : messages.length === 0 ? (
            <p>No messages to show.</p>
          ) : (
            <>
              {messages.map((msg) => (
                <div key={msg.id} className="notification-card bg-white shadow-md rounded p-4 mb-4">
                  <h3 className="text-lg font-semibold">{msg.title}</h3>
                  <p className="text-gray-700 mt-2">{msg.message}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Sent on: {new Date(msg.created_at).toLocaleString()}
                  </p>
                </div>
              ))}

              {/* Pagination */}
              <div className="flex gap-2 mt-4">
                <button
                  onClick={handlePrev}
                  disabled={page <= 1}
                  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="px-2 py-1">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={handleNext}
                  disabled={page >= totalPages}
                  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
