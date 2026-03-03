import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import './css/Dashboard.css';

export default function EditProfile() {
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddAdmin = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch('http://localhost:5000/api/admin/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newAdmin),
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(`❌ ${data.message}`);
    } else {
      setMessage(`✅ ${data.message}`);
      setNewAdmin({ name: '', email: '', password: '' });
      setIsModalOpen(false);
    }
  } catch (error) {
    console.error('Error adding admin:', error);
    setMessage('❌ Failed to add admin. Please try again.');
  }
};


  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Profile</h1>

        {message && (
          <div
            className={`mb-4 text-sm font-medium ${
              message.startsWith('✅') ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {message}
          </div>
        )}

        {/* Add New Admin Button */}
        <div className="mt-8">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Add New Admin
          </button>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">Add New Admin</h2>
              <form onSubmit={handleAddAdmin}>
                <div className="mb-3">
                  <label className="block mb-1">Name</label>
                  <input
                    type="text"
                    className="border rounded px-3 py-2 w-full"
                    value={newAdmin.name}
                    onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="block mb-1">Email</label>
                  <input
                    type="email"
                    className="border rounded px-3 py-2 w-full"
                    value={newAdmin.email}
                    onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-1">Password</label>
                  <input
                    type="password"
                    className="border rounded px-3 py-2 w-full"
                    value={newAdmin.password}
                    onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                    required
                  />
                </div>
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Create Admin
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
