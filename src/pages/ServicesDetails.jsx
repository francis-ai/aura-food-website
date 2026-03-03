import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Enable this line
import axios from 'axios';

export default function ServicesDetails() {
  const { user } = useAuth(); // 👈 User state
  const { state } = useLocation();
  const navigate = useNavigate();
  const item = state?.item;

  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    event_date: '',
    message: '',
    location: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!item) {
    return <div className="text-center py-10 text-gray-500">No booking information found.</div>;
  }

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!user) {
      setError('Please login or register to confirm booking.');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:5000/api/users/book-service',
        {
          service_id: item.id,
          service_name: item.service_name,
          ...formData,
        },
        {
          withCredentials: true, // Required for cookies
        }
      );

      setMessage(response.data.message);
      setError('');
    } catch (error) {
      console.error('Booking error:', error);
      setMessage('');
      setError(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-[#1a365d] mb-4">Book: {item.service_name}</h2>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <img
          src={`http://localhost:5000/uploads/services/${item.image}`}
          alt={item.service_name}
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <p className="text-gray-700 text-base mb-6">{item.description}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-xl font-semibold text-[#1a365d]">Book This Service</h3>

            <div>
              <label className="block text-sm font-medium">Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Phone Number</label>
              <input
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Event Date</label>
              <input
                type="date"
                name="event_date"
                value={formData.event_date}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Location</label>
              <input
                type="tel"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Message (Optional)</label>
              <textarea
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 border rounded"
              />
            </div>

            {!user && (
              <div className="text-red-600 text-sm font-medium">
                Please <span className="underline cursor-pointer" onClick={() => navigate('/login')}>login</span> or <span className="underline cursor-pointer" onClick={() => navigate('/register')}>register</span> to confirm booking.
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-2 rounded font-semibold text-white ${
                user ? 'bg-[#1a365d] hover:bg-[#0a192f]' : 'bg-gray-400 cursor-not-allowed'
              }`}
              disabled={!user}
            >
              Confirm Booking
            </button>
          </form>

          {/* Success Message */}
          {message && (
            <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded text-center">
              {message}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-center">
              {error}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={() => navigate(-1)}
          className="bg-[#1a365d] text-white px-6 py-2 rounded hover:bg-[#0a192f]"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
