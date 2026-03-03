import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import './css/Reports.css';

export default function Reports() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState('');

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/support-tickets', { withCredentials: true });
      console.log('Tickets:', res.data); // <== check if it's an array
      setTickets(res.data);
    } catch (err) {
      console.error('Error fetching tickets', err);
    }
  };
  

  const viewTicket = async (ticketId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/admin/support-messages/${ticketId}`, { withCredentials: true });
      setSelectedTicket(ticketId);
      setMessages(res.data); // ✅ Fixed: directly use the response array
    } catch (err) {
      console.error('Error loading messages', err);
    }
  };
  
  const closeTicket = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/support-tickets/${selectedTicket}/close`,
        {},
        { withCredentials: true }
      );
      fetchTickets(); // Refresh list
      setSelectedTicket(null); // Deselect the ticket
      setMessages([]);
    } catch (err) {
      console.error('Failed to close ticket', err);
    }
  };
  

  const sendReply = async () => {
    if (!reply.trim()) return;

    try {
      await axios.post(
        `http://localhost:5000/api/admin/support-reply/${selectedTicket}`, // ✅ match backend
        { message: reply },
        { withCredentials: true }
      );

      setReply('');
      viewTicket(selectedTicket); // Refresh messages
    } catch (err) {
      console.error('Failed to send reply', err);
    }
  };

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Support Tickets</h1>

          <div className="support-admin-container">
            <div className="ticket-list">
              <h2>All Tickets</h2>
              <ul>
                {Array.isArray(tickets) && tickets.map((ticket) => (
                  <li key={ticket.id} onClick={() => viewTicket(ticket.id)}>
                    <strong>{ticket.subject}</strong> - Status: {ticket.status}
                  </li>
                ))}
              </ul>
            </div>

            <div className="ticket-details">
              {selectedTicket && (
                <>
                  <h2>Messages</h2>
                  <div className="message-thread">
                    {messages.map((msg, index) => (
                      <div key={index} className={`message ${msg.sender === 'admin' ? 'admin-msg' : 'user-msg'}`}>
                        <strong>{msg.sender}</strong>: {msg.message}
                      </div>
                    ))}
                  </div>
                  <textarea
                    placeholder="Type your reply..."
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    rows={3}
                  />
                  <button onClick={sendReply} className="submit-btn">Send Reply</button>
                  <button onClick={closeTicket} className="submit-btn close-btn">Close Ticket</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
