import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { FaTrash } from 'react-icons/fa';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newStatus, setNewStatus] = useState('');
  const [riders, setRiders] = useState([]);
  const [selectedRiders, setSelectedRiders] = useState({});
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const ordersPerPage = 5;

  const fetchOrders = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/orders');
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const handleStatusChange = async (order_id, newStatus) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/admin/orders/${order_id}/status`,
        { status: newStatus }
      );

      setStatusMessage({ type: 'success', text: response.data.message });
      fetchOrders(); // Refresh the list
    } catch (error) {
      console.error('❌ Status update failed:', error.response?.data || error.message);
      setStatusMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to update order status.',
      });
    }

    setTimeout(() => {
      setStatusMessage({ type: '', text: '' });
    }, 3000);
  };

  
  const handleDelete = async (order_id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/orders/${order_id}`);
        fetchOrders();
      } catch (error) {
        console.error('Error deleting order:', error);
      }
    }
  };
  
  const openMessageModal = async (orderNo) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/admin/order/${orderNo}/messages`);
      setMessages(res.data.messages);
      setSelectedOrderId(orderNo);
      setShowModal(true);
    } catch (error) {
      console.error("Failed to fetch messages:", error);
    }
  };

  const openDetailsModal = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };
  
  const submitNewStatus = async () => {
    if (!newStatus) return alert("Please select a status.");
  
    // Find user_id from the selected order
    const selectedOrder = orders.find(order => order.order_no === selectedOrderId);
    const userId = selectedOrder?.user_id;
  
    try {
      await axios.post(`http://localhost:5000/api/admin/order/${selectedOrderId}/messages`, {
        status: newStatus,
        user_id: userId, // send user_id with the request
      });
      setNewStatus('');
      openMessageModal(selectedOrderId); // refresh messages
    } catch (error) {
      console.error("Failed to submit status:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
      const fetchAvailableRiders = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/admin/available-riders`);
          setRiders(res.data.riders);
        } catch (err) {
          console.error('Failed to fetch riders');
        }
      };
  
      fetchAvailableRiders();
    }, []);
  
    const handleAssign = async (orderNo) => {
    const riderId = selectedRiders[orderNo];
    if (!riderId) return alert('Select a rider first.');
  
    try {
      const res = await axios.post('http://localhost:5000/api/admin/assign-rider', {
        order_no: orderNo,
        rider_id: riderId,
      });
  
      // Set success message for just this order
      setMessages((prev) => ({
        ...prev,
        [orderNo]: res.data.message,
      }));
    } catch (err) {
      // Set error message for just this order
      setMessages((prev) => ({
        ...prev,
        [orderNo]: err.response?.data?.message || 'Error assigning rider',
      }));
    }
  };

  const filteredOrders = orders.filter((order) =>
    order.order_no?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.order_status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.payment_status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.delivery_state?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.delivery_city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLast = currentPage * ordersPerPage;
  const indexOfFirst = indexOfLast - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-800">Package Orders</h1>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search orders..."
            className="w-full md:w-1/3 border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {statusMessage.text && (
          <div
            className={`p-2 rounded mb-4 text-center ${
              statusMessage.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="py-2 px-4 border">#</th>
                <th className="py-2 px-4 border">Order No</th>
                <th className="py-2 px-4 border">User ID</th>
                <th className="py-2 px-4 border">Payment Status</th>
                <th className="py-2 px-4 border">Order Status</th>
                <th className="py-2 px-4 border">Assign Rider</th>
                <th className="py-2 px-4 border">View Details</th>
                <th className="py-2 px-4 border">Send Message</th>
                <th className="py-2 px-4 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.map((order, index) => (
                <tr key={order.order_id}>
                  <td className="py-2 px-4 border">{indexOfFirst + index + 1}</td>
                  <td className="py-2 px-4 border">{order.order_no}</td>
                  <td className="py-2 px-4 border">{order.user_id}</td>
                  <td className="py-2 px-4 border">{order.payment_status}</td>
                  <td>
                    <select
                      value={order.order_status}
                      onChange={(e) => handleStatusChange(order.order_id, e.target.value)} // <-- MUST be order.order_id
                      className="border rounded px-2 py-1"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <select
                      className="border p-2 w-full mb-3"
                      value={selectedRiders[order.order_no] || ''}
                      onChange={(e) =>
                        setSelectedRiders({ ...selectedRiders, [order.order_no]: e.target.value })
                      }
                    >
                      <option value="">Select Rider</option>
                      {riders.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name} ({r.phone})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleAssign(order.order_no)}
                      className="ml-2 bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      Assign
                    </button>
                    {messages[order.order_no] && (
                      <p className="mt-2 text-sm text-green-600">{messages[order.order_no]}</p>
                    )}
                  </td>
                  <td className="py-2 px-4 border">
                    <button
                      className="text-blue-600 hover:underline ml-2"
                      onClick={() => openDetailsModal(order)}
                    >
                      View Details
                    </button>
                  </td>
                  <td className="py-2 px-4 border">
                    <button
                      className="text-purple-600 hover:underline ml-2"
                      onClick={() => openMessageModal(order.order_no)}
                    >
                      Send Message 
                    </button>
                  </td>
                  <td className="py-2 px-4 border">
                    <button
                        className="text-red-600 hover:underline ml-2"
                        onClick={() => handleDelete(order.order_id)}
                        >
                        <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td className="py-4 px-4 border text-center" colSpan="9">
                    No matching orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
              <h2 className="text-xl font-semibold mb-4">Messages for Order #{selectedOrderId}</h2>
              <ul className="space-y-2 max-h-48 overflow-y-auto">
                {messages.length === 0 ? (
                  <li className="text-gray-500">No messages yet.</li>
                ) : (
                  messages.map((msg) => (
                    <li key={msg.id} className="text-sm border-b pb-2">
                      <strong>{msg.status}</strong> – {new Date(msg.timestamp).toLocaleString()}
                    </li>
                  ))
                )}
              </ul>
              <div className="mt-4 flex items-center space-x-2">
                <select
                  className="border px-2 py-1 rounded w-full"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option value="">Select status...</option>
                  <option value="Order Confirmed">Order Confirmed</option>
                  <option value="Sent out">Sent out</option>
                  <option value="Delivered">Delivered</option>
                </select>
                <button onClick={submitNewStatus} className="bg-green-600 text-white px-3 py-1 rounded">
                  Send
                </button>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-2 right-3 text-gray-500 hover:text-black"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {isModalOpen && selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-xl p-6 relative">
              <h2 className="text-2xl font-semibold mb-4">
                Order #{selectedOrder.order_no} Details
              </h2>

              <div className="text-sm space-y-1">
                <p><strong>Package Name:</strong>{selectedOrder.package_name}</p>
                <p><strong>Dish Name:</strong>{selectedOrder.dish_name}</p>
                <p><strong>Quantity:</strong>{selectedOrder.quantity}</p>
                <p><strong>Address:</strong>{selectedOrder.delivery_address}, {selectedOrder.delivery_city}, {selectedOrder.delivery_state}</p>
                <p><strong>Date Needed:</strong>{selectedOrder.date_needed}</p>
                <p><strong>Note:</strong>{selectedOrder.note}</p>
                <p><strong>Total:</strong> ₦{selectedOrder.total_amount}</p>
                <p><strong>Payment Reference:</strong>{selectedOrder.reference}</p>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-2 right-2 text-gray-600 hover:text-black"
              >
                ✕
              </button>
            </div>
          </div>
        )}


        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-4 space-x-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`px-3 py-1 rounded border ${
                  currentPage === i + 1
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
