import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser, FaEdit, FaTrash } from 'react-icons/fa';
import DashboardSidebar from './DashboardSidebar';
import './ServiceBookings.css';

export default function ServiceBookings() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [sessionError, setSessionError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editBooking, setEditBooking] = useState(null);
  const [editForm, setEditForm] = useState({
    full_name: '',
    phone_number: '',
    event_date: '',
    location: '',
  });
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);


  useEffect(() => {
    axios
      .get('http://localhost:5000/api/users/session', { withCredentials: true })
      .then(res => {
        setUser(res.data.user);
      })
      .catch(err => {
        setSessionError('You are not logged in.');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (user) fetchBookings();
  }, [user]);

  const fetchBookings = () => {
    axios
      .get(`http://localhost:5000/api/users/my-service-bookings`, { withCredentials: true })
      .then(res => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('❌ Booking Fetch Error:', err);
        setLoading(false);
      });
  };

  const handleUpdateBooking = async () => {
    if (!editBooking) return;

    setSaving(true);

    try {
      const res = await axios.put(
        `http://localhost:5000/api/users/update-service-booking/${editBooking.id}`,
        editForm,
        { withCredentials: true }
      );
      console.log('✅ Booking Updated:', res.data);
      setSaving(false);
      setShowModal(false);
      setEditBooking(null);
      fetchBookings();
    } catch (err) {
      console.error('❌ Booking Update Error:', err.response?.data || err.message);
      alert('Update failed: ' + (err.response?.data?.message || err.message));
      setSaving(false);
    }
  };


  const handleCancelBooking = async (bookingId) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/users/cancel-service-booking/${bookingId}`,
        { withCredentials: true }
      );
      setConfirmDeleteId(null); // clear confirmation
      fetchBookings(); // refresh bookings after deletion
    } catch (err) {
      console.error('❌ Cancel Error:', err.response?.data || err.message);
      alert('Cancel failed: ' + (err.response?.data?.message || err.message));
    }
  };

  const openEditModal = (booking) => {
    setEditBooking(booking);
    setEditForm({
      full_name: booking.full_name,
      phone_number: booking.phone_number,
      location: booking.location,
      event_date: booking.event_date.split('T')[0], // trim timestamp
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setEditBooking(null);
    setShowModal(false);
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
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

        {sessionError && <p className="text-red-600">{sessionError}</p>}

        <div className="recent-orders card">
          <h3>Service Bookings</h3>

          {loading ? (
            <p>Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Event Date</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.service_name}</td>
                    <td>{new Date(booking.event_date).toLocaleDateString()}</td>
                    <td>{booking.location}</td>
                    <td>{booking.status}</td>
                    <td>
                      <button className="btn edit-btn" onClick={() => openEditModal(booking)}>
                        <FaEdit /> Edit
                      </button>
                      {confirmDeleteId === booking.id ? (
                        <div className="confirm-delete">
                          <p>Confirm cancel?</p>
                          <button className="btn confirm-btn" onClick={() => handleCancelBooking(booking.id)}>Yes</button>
                          <button className="btn cancel-btn" onClick={() => setConfirmDeleteId(null)}>No</button>
                        </div>
                      ) : (
                        <button
                          className="btn cancel-btn"
                          onClick={() => setConfirmDeleteId(booking.id)}
                        >
                          <FaTrash /> Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {editBooking && showModal && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <h3>Edit Booking</h3>

              <label>
                Full Name:
                <input
                  type="text"
                  name="full_name"
                  value={editForm.full_name}
                  onChange={handleEditChange}
                />
              </label>
              <label>
                Phone Number:
                <input
                  type="text"
                  name="phone_number"
                  value={editForm.phone_number}
                  onChange={handleEditChange}
                />
              </label>
              <label>
                Event Date:
                <input
                  type="date"
                  name="event_date"
                  value={editForm.event_date}
                  onChange={handleEditChange}
                />
              </label>
              <label>
                Location:
                <input
                  type="text"
                  name="location"
                  value={editForm.location}
                  onChange={handleEditChange}
                />
              </label>

              <div className="modal-buttons">
                <button
                  className="btn save-btn"
                  style={{ backgroundColor: '#28a745', color: 'white' }}
                  onClick={handleUpdateBooking}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
                <button className="btn cancel-btn" onClick={closeModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
