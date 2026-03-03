import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import './css/Dashboard.css';
import axios from 'axios';

export default function Messages() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');
  const [messages, setMessages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!title || !message) {
      setFeedback('Please fill in both fields');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/admin/send-broadcast', { title, message });
      setFeedback(res.data.message);
      setTitle('');
      setMessage('');
      fetchMessages(page); // Refresh message list
    } catch (err) {
      setFeedback(err.response?.data?.error || 'Something went wrong');
    }
  };

  const fetchMessages = async (pg = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/admin/broadcast-messages?page=${pg}`);
      setMessages(res.data.messages);
      setTotalPages(res.data.totalPages);
      setPage(pg);
    } catch (err) {
      console.error('Error fetching messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages(1);
  }, []);

  // Auto-clear feedback after 3 seconds
  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Broadcast Message</h1>

          <div className="message-form bg-white p-6 rounded shadow-md max-w-xl">
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Title</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-4 py-2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter title"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea
                className="w-full border border-gray-300 rounded px-4 py-2"
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter message to broadcast"
              ></textarea>
            </div>

            {feedback && <p className="text-sm text-green-600 mb-4">{feedback}</p>}

            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Send Message
            </button>
          </div>

          {/* Message List */}
          <div className="mt-10 max-w-3xl">
            <h2 className="text-2xl font-semibold mb-4">Previous Broadcasts</h2>

            {loading && <p className="text-blue-600">Loading messages...</p>}

            {!loading && messages.length === 0 && (
              <p className="text-gray-500">No broadcast messages found.</p>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className="bg-white border p-4 mb-4 rounded shadow">
                <h3 className="text-lg font-bold text-blue-700">{msg.title}</h3>
                <p className="mt-2 text-gray-800">{msg.message}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Sent on: {new Date(msg.created_at).toLocaleString()}
                </p>
              </div>
            ))}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => fetchMessages(page - 1)}
                  disabled={page <= 1}
                  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="px-2 py-1">Page {page} of {totalPages}</span>
                <button
                  onClick={() => fetchMessages(page + 1)}
                  disabled={page >= totalPages}
                  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
