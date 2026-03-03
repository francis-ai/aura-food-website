import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import './css/Dashboard.css';

export default function Delivery() {
  const [deliveries, setDeliveries] = useState([]);
  const [filteredDeliveries, setFilteredDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchDeliveries = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/deliveries');
        setDeliveries(res.data);
        setFilteredDeliveries(res.data);
      } catch (err) {
        console.error("Failed to fetch deliveries:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDeliveries();
  }, []);

  // Filter deliveries by Order No
  useEffect(() => {
    const filtered = deliveries.filter(delivery =>
      delivery.order_no.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDeliveries(filtered);
    setCurrentPage(1); // Reset to first page when search changes
  }, [searchTerm, deliveries]);

  // Pagination Logic
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentDeliveries = filteredDeliveries.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredDeliveries.length / itemsPerPage);

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Delivery Management</h1>

          <div className="mb-4 flex justify-between items-center">
            <input
              type="text"
              placeholder="Search by Order No"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md w-full max-w-md"
            />
          </div>

          {loading ? (
            <p>Loading deliveries...</p>
          ) : currentDeliveries.length === 0 ? (
            <p>No deliveries found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table-auto w-full border border-gray-300">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border">#</th>
                    <th className="px-4 py-2 border">Order ID</th>
                    <th className="px-4 py-2 border">Rider</th>
                    <th className="px-4 py-2 border">User</th>
                    <th className="px-4 py-2 border">Status</th>
                    <th className="px-4 py-2 border">Assigned At</th>
                    <th className="px-4 py-2 border">Rider's Feedback</th>
                  </tr>
                </thead>
                <tbody>
                  {currentDeliveries.map((delivery, index) => (
                    <tr key={delivery.id} className="text-center">
                      <td className="px-4 py-2 border">{indexOfFirst + index + 1}</td>
                      <td className="px-4 py-2 border">{delivery.order_no}</td>
                      <td className="px-4 py-2 border">{delivery.rider_name || 'N/A'}</td>
                      <td className="px-4 py-2 border">{delivery.user_name || 'N/A'}</td>
                      <td className="px-4 py-2 border">{delivery.status}</td>
                      <td className="px-4 py-2 border">{new Date(delivery.assigned_at).toLocaleString()}</td>
                      <td className="px-4 py-2 border">{delivery.feedback || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination Controls */}
              <div className="flex justify-center mt-4 space-x-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    className={`px-3 py-1 rounded ${currentPage === i + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
