import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';

export default function Services() {
  const [services, setServices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [serviceName, setServiceName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  const fetchServices = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/services');
      setServices(res.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleAddService = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages

    const formData = new FormData();
    formData.append('service_name', serviceName);
    formData.append('description', description);
    formData.append('image', image);

    try {
        const res = await axios.post('http://localhost:5000/api/admin/add-service', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        });

        if (res.data.success) {
        setMessage('Service added!');
        fetchServices();
        setShowModal(false);
        setServiceName('');
        setDescription('');
        setImage(null);
        } else {
        setMessage(res.data.message || 'Failed to add service');
        }
    } catch (err) {
        console.error(err);
        setMessage('Something went wrong');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      await axios.delete(`/api/admin/delete-service/${id}`);
      fetchServices();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <div className="admin-container flex">
      <Sidebar />
      <div className="main-content flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Services</h1>
          <button
            onClick={() => {
                setMessage('');
                setShowModal(true);
                }}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            + Add New
          </button>
        </div>

        {/* Services Table */}
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full table-auto text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Image</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Description</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="border-t">
                  <td className="px-4 py-2">
                    <img
                      src={`http://localhost:5000/uploads/services/${service.image}`}
                      alt={service.service_name}
                      className="h-16 w-24 object-cover rounded"
                    />
                  </td>
                  <td className="px-4 py-2">{service.service_name}</td>
                  <td className="px-4 py-2">{service.description}</td>
                  <td className="px-4 py-2 text-center">
                    {/* Placeholder for Edit */}
                    <button className="text-blue-500 mr-2">Edit</button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      className="text-red-500"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {services.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-500">
                    No services added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">Add New Service</h2>
              {message && <p className="mb-2 text-sm text-red-600">{message}</p>}
              <form onSubmit={handleAddService} className="space-y-3">
                <div>
                  <label className="block mb-1 font-medium">Service Name</label>
                  <input
                    type="text"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full border px-3 py-2 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border px-3 py-2 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    className="w-full"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Save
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
