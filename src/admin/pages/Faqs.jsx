import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';

export default function Faqs() {
  const [faqs, setFaqs] = useState([]);
  const [formData, setFormData] = useState({ question: '', answer: '' });
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = () => {
    axios.get('http://localhost:5000/api/admin/get-faqs')
      .then(res => setFaqs(res.data))
      .catch(err => console.error(err));
  };

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    const url = editingId
      ? `http://localhost:5000/api/admin/faq/update/${editingId}`
      : 'http://localhost:5000/api/admin/faq/add';

    axios[editingId ? 'put' : 'post'](url, formData)
      .then(() => {
        fetchFaqs();
        setShowModal(false);
        setFormData({ question: '', answer: '' });
        setEditingId(null);
      })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      axios.delete(`http://localhost:5000/api/admin/faq/delete/${id}`)
        .then(() => fetchFaqs())
        .catch(err => console.error(err));
    }
  };

  return (
    <div className="admin-container flex">
      <Sidebar />
      <div className="main-content p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">FAQs Management</h1>
          <button
            onClick={() => {
              setShowModal(true);
              setFormData({ question: '', answer: '' });
              setEditingId(null);
            }}
            className="bg-[#1a365d] hover:bg-[#0a192f] text-white px-5 py-2 rounded-md transition duration-300"
          >
            + Add FAQ
          </button>
        </div>

        <div className="space-y-4">
          {faqs.map(faq => (
            <div key={faq.id} className="bg-white p-5 rounded-lg shadow-md border border-gray-100">
              <h2 className="text-lg font-semibold text-[#1a365d]">{faq.question}</h2>
              <p className="text-gray-600 mt-1">{faq.answer}</p>
              <div className="mt-4 flex gap-4">
                <button
                  onClick={() => {
                    setEditingId(faq.id);
                    setFormData({ question: faq.question, answer: faq.answer });
                    setShowModal(true);
                  }}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(faq.id)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {editingId ? 'Edit FAQ' : 'Add New FAQ'}
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  name="question"
                  placeholder="Enter question"
                  value={formData.question}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1a365d]"
                />
                <textarea
                  name="answer"
                  placeholder="Enter answer"
                  value={formData.answer}
                  onChange={handleChange}
                  rows={5}
                  className="w-full p-3 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-[#1a365d]"
                />
              </div>
              <div className="flex justify-end mt-6 space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="border border-gray-400 px-4 py-2 rounded hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="bg-[#1a365d] text-white px-5 py-2 rounded hover:bg-[#0a192f] transition"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
