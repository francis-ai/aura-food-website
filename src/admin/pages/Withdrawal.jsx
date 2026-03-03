import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from '../components/Sidebar';

export default function WithdrawalRequests() {
  const [requests, setRequests] = useState([]);

  // ✅ Define the fetch function once, outside of useEffect
  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/withdrawals");
      setRequests(res.data);
    } catch (err) {
      console.error("❌ Error fetching withdrawals:", err);
    }
  };

  useEffect(() => {
    fetchRequests(); // 👈 Call on component mount
  }, []);

  const updateStatus = async (id, action) => {
    try {
      await axios.post(`http://localhost:5000/api/admin/withdrawals/${id}/${action}`);
      fetchRequests(); // 👈 Refresh list after update
    } catch (err) {
      console.error("❌ Failed to update status:", err);
    }
  };

  return (
     <div className="admin-container">
        <Sidebar />
            <div className="main-content">
                <div>
                <h2>Withdrawal Requests</h2>
                <table>
                    <thead>
                    <tr>
                        <th>#</th>
                        <th>Rider</th>
                        <th>Amount</th>
                        <th>Bank Details</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {requests.map((req, index) => (
                        <tr key={req.id}>
                        <td>{index + 1}</td>
                        <td>{req.rider_id}</td>
                        <td>₦{req.amount}</td>
                        <td>
                            {req.account_name}<br />
                            {req.account_number}<br />
                            {req.bank_name}
                        </td>
                        <td>{req.status}</td>
                        <td>{new Date(req.created_at).toLocaleString()}</td>
                        <td>
                            {req.status === "pending" && (
                            <>
                                <button onClick={() => updateStatus(req.id, "approve")}>Approve</button>
                                <button onClick={() => updateStatus(req.id, "decline")}>Decline</button>
                            </>
                            )}
                            {req.status !== "pending" && <span>✓ Processed</span>}
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
}
