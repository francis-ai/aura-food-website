import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';
import './my-orders.css';
import DashboardSidebar from './DashboardSidebar';

export default function MyDishOrders() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ✅ Fetch session on mount
  useEffect(() => {
    axios.get('http://localhost:5000/api/users/session', { withCredentials: true })
      .then(res => {
        setUser(res.data.user);
      })
      .catch(err => {
        console.error('❌ Session check failed:', err);
        window.location.href = '/login';
      });
  }, []);

  // ✅ Fetch orders when user is confirmed
  useEffect(() => {
    if (user) {
      const fetchOrders = async () => {
        try {
          const res = await axios.get(
            'http://localhost:5000/api/users/user-dish-orders',
            { withCredentials: true }
          );
          console.log('✅ User orders:', res.data.orders);
          setOrders(res.data.orders);
        } catch (err) {
          console.error('❌ Failed to fetch orders:', err.response?.data || err.message);
          setError('Could not load orders');
        }
      };

      fetchOrders();
    }
  }, [user]);

  if (error) return <p>{error}</p>;
  if (!user) return <p>Loading...</p>;

  return (
    <div className="dashboard">
      <DashboardSidebar />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1>Customer Dashboard</h1>
          <div className="header-right">
            <div className="user-info">
              <FaUser className="user-icon" />
              <span>Welcome, {user.fullname}!</span>
            </div>
          </div>
        </header>

        <div className="recent-orders card">
          <h3>Recent Orders</h3>

          <input
            type="text"
            placeholder="Search by Order No..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <table>
            <thead>
              <tr>
                <th>Order No</th>
                <th>Status</th>
                <th>Total</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders
                .filter(order =>
                  order.order_no.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map(order => (
                  <tr key={order.order_id}>
                    <td>{order.order_no}</td>
                    <td>{order.order_status}</td>
                    <td>₦{parseFloat(order.total).toLocaleString()}</td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="view-btn"
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowModal(true);
                        }}
                      >
                        View Order
                      </button>
                    </td>
                  </tr>
                ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan="5">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {showModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>My Orders</h2>
            <p><strong>Order No:</strong> {selectedOrder.order_no}</p>
            <p><strong>Items:</strong></p>
            <ul className="list-disc ml-5">
              {(() => {
                try {
                  const itemsArray = JSON.parse(selectedOrder.items);

                  if (Array.isArray(itemsArray)) {
                    return itemsArray.map((item, index) => (
                      <li key={index}>
                        {item.dish_name} × {item.quantity}
                      </li>
                    ));
                  } else {
                    return <li>No valid items found</li>;
                  }
                } catch (error) {
                  console.error("Error parsing items:", error);
                  return <li>Invalid items format</li>;
                }
              })()}
            </ul>

            <p><strong>Status:</strong> {selectedOrder.order_status}</p>
            <p><strong>Total:</strong> ₦{parseFloat(selectedOrder.total).toLocaleString()}</p>
            <p><strong>Reference:</strong> {selectedOrder.reference}</p>
            <p><strong>Delivery Address:</strong> {selectedOrder.delivery_location}</p>
            <p><strong>Order Date:</strong> {new Date(selectedOrder.created_at).toLocaleString()}</p>

            <button onClick={() => setShowModal(false)} className="close-btn">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
