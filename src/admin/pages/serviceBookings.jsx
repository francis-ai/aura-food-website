import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';

export default function ServiceBookings() {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const bookingsPerPage = 10;
  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');


  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/service-bookings', {
        withCredentials: true,
      });
      setBookings(res.data);
    } catch (err) {
      console.error('Error fetching service bookings:', err);
    }
  };

  const openStatusModal = (booking) => {
    setSelectedBooking(booking);
    setNewStatus(booking.status);
    setShowModal(true);
  };

  const updateBookingStatus = async () => {
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await axios.put(
        `http://localhost:5000/api/admin/update-service-booking-status/${selectedBooking.id}`,
        { status: newStatus },
        { withCredentials: true }
      );

      if (res.data.success) {
        setBookings(prev =>
          prev.map(b => b.id === selectedBooking.id ? { ...b, status: newStatus } : b)
        );
        setShowModal(false);
        setSuccessMsg("Status updated successfully.");
      } else {
        setErrorMsg(res.data.message || "Update failed.");
      }
    } catch (error) {
      console.error("Update error:", error);
      setErrorMsg("An error occurred while updating.");
    }
  };



  const filteredBookings = bookings.filter(
    (booking) =>
      booking.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.order_no?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLast = currentPage * bookingsPerPage;
  const indexOfFirst = indexOfLast - bookingsPerPage;
  const currentBookings = filteredBookings.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredBookings.length / bookingsPerPage);

  return (
    <div className="admin-container flex">
      <Sidebar />
      <div className="main-content p-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Service Bookings</h1>
          {successMsg && (
            <div className="bg-green-100 text-green-800 p-3 rounded-md mb-4">
              {successMsg}
            </div>
          )}

          {errorMsg && (
            <div className="bg-red-100 text-red-800 p-3 rounded-md mb-4">
              {errorMsg}
            </div>
          )}
          <input
            type="text"
            placeholder="Search by name or order no."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border px-4 py-2 rounded w-64"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="py-2 px-4 border">#</th>
                <th className="py-2 px-4 border">User ID</th>
                <th className="py-2 px-4 border">Full Name</th>
                <th className="py-2 px-4 border">Service</th>
                <th className="py-2 px-4 border">Event Date</th>
                <th className="py-2 px-4 border">Location</th>
                <th className="py-2 px-4 border">Status</th>
                <th className="py-2 px-4 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {currentBookings.length > 0 ? (
                currentBookings.map((booking, index) => (
                  <tr key={booking._id}>
                    <td className="py-2 px-4 border">{indexOfFirst + index + 1}</td>
                    <td className="py-2 px-4 border">{booking.user_id}</td>
                    <td className="py-2 px-4 border">{booking.full_name}</td>
                    <td className="py-2 px-4 border">{booking.service_name}</td>
                    <td className="py-2 px-4 border">{booking.event_date}</td>
                    <td className="py-2 px-4 border">{booking.location}</td>
                    <td className="py-2 px-4 border capitalize">{booking.status}</td>
                    <td className="py-2 px-4 border">
                      <button
                        onClick={() => openStatusModal(booking)}
                        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center py-4">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-end mt-4 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`px-3 py-1 border rounded ${
                currentPage === i + 1 ? 'bg-blue-600 text-white' : 'bg-white text-gray-800'
              }`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
      
      

      {/* Modal */}
      {showModal && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded p-6 w-[90%] max-w-md">
            <h2 className="text-xl font-bold mb-4">Update Booking Status</h2>
            <p className="mb-2"><strong>Name:</strong> {selectedBooking.full_name}</p>
            <p className="mb-2"><strong>Order No:</strong> {selectedBooking.order_no}</p>

            <label className="block mb-2">Select New Status:</label>
            <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} 
              className="w-full border px-4 py-2 rounded mb-4">
              <option value="">Select Status</option>
              <option value="Pending">Pending</option>
              <option value="Contacted">Contacted</option>
              <option value="Completed">Completed</option>
            </select>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>
              <button
                onClick={updateBookingStatus}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
