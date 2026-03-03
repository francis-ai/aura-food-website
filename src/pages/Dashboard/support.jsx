import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';
import './support.css';
import DashboardSidebar from './DashboardSidebar';

export default function Support() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch session
  useEffect(() => {
    axios.get('http://localhost:5000/api/users/session', { withCredentials: true })
      .then(res => setUser(res.data.user))
      .catch(err => {
        console.error('❌ Session check failed:', err);
        setError('You must be logged in to submit or view support tickets.');
      });
  }, []);

  // Fetch user support tickets
  const fetchTickets = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users/my-support-tickets', {
        withCredentials: true
      });
      setTickets(res.data.tickets);
    } catch (err) {
      console.error('❌ Failed to fetch tickets:', err);
      setFeedback('Failed to load your tickets.');
    }
  };

  useEffect(() => {
    if (user) {
      fetchTickets();
    }
  }, [user]);

  // Fetch messages when a ticket is selected
  useEffect(() => {
    if (selectedTicket) {
      axios.get(`http://localhost:5000/api/users/support-messages/${selectedTicket.id}`, {
        withCredentials: true
      })
        .then(res => setMessages(res.data.messages))
        .catch(err => {
          console.error('❌ Failed to fetch messages:', err);
          setFeedback('Failed to load ticket messages.');
        });
    }
  }, [selectedTicket]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback('');
    setLoading(true);

    try {
      const postRes = await axios.post(
        'http://localhost:5000/api/users/support-ticket',
        { subject, message },
        { withCredentials: true }
      );

      if (postRes.status === 200 && postRes.data?.message) {
        setFeedback(postRes.data.message);
      } else {
        setFeedback('✅ Support ticket submitted.');
      }

      setSubject('');
      setMessage('');
      await fetchTickets(); // Refresh tickets
    } catch (err) {
      console.error('❌ Error submitting ticket:', err);
      setFeedback(err?.response?.data?.error || '❌ Failed to submit ticket.');
    } finally {
      setLoading(false);
    }
  };

  if (error) return <p className="error-msg">{error}</p>;
  if (!user) return <p>Loading user session...</p>;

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

        <div className="support-container card">
          <h2>Submit a Support Ticket</h2>
          {feedback && <p className="feedback">{feedback}</p>}

          <form onSubmit={handleSubmit} className="support-form">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              disabled={loading}
            />
            <textarea
              name="message"
              placeholder="Describe your issue..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="6"
              required
              disabled={loading}
            />
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Submitting...' : 'Send Ticket'}
            </button>
          </form>
        </div>

        <div className="ticket-history card">
          <h2>My Support Tickets</h2>
          <ul className="ticket-list">
            {tickets.length === 0 && <p>No tickets yet.</p>}
            {tickets.map(ticket => (
              <li
                key={ticket.id}
                onClick={() => setSelectedTicket(ticket)}
                className={selectedTicket?.id === ticket.id ? 'active' : ''}
              >
                <strong>{ticket.subject}</strong>
                <br />
                <span>{new Date(ticket.created_at).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>

        {selectedTicket && (
          <div className="ticket-thread card">
            <h3>Ticket: {selectedTicket.subject}</h3>
            <div className="messages">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`message ${msg.sender === 'admin' ? 'admin' : 'user'}`}
                >
                  <p>{msg.message}</p>
                  <span className="timestamp">
                    {new Date(msg.created_at).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
