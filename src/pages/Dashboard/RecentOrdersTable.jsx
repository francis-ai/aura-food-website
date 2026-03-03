import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function RecentOrdersTable() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/users/recent-orders', {
      withCredentials: true
    })
      .then(res => setOrders(res.data))
      .catch(err => {
        console.error('❌ Failed to fetch orders:', err);
        setError('Failed to load recent orders.');
      });
  }, []);

  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Recent Orders</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Order No</th>
            <th>Status</th>
            <th>Total</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr><td colSpan="4">No recent orders found.</td></tr>
          ) : (
            orders.map(order => (
              <tr key={order.order_no}>
                <td>{order.order_no}</td>
                <td>{order.order_status}</td>
                <td>₦{Number(order.total_amount).toLocaleString()}</td>
                <td>{new Date(order.created_at).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
