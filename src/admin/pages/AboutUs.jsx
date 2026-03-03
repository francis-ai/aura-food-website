import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import axios from 'axios';

export default function AboutUs() {
  const [aboutData, setAboutData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', image: null });
  const [previewImage, setPreviewImage] = useState('');
  const [message, setMessage] = useState('');

  // Fetch About data
  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/get-about')
      .then(res => {
        if (res.data) {
          setAboutData(res.data);
          setFormData({
            title: res.data.title,
            description: res.data.description,
            image: null, // Don't refetch file
          });
          setPreviewImage(`http://localhost:5000/uploads/about/${res.data.image}`);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    const form = new FormData();
    form.append('title', formData.title);
    form.append('description', formData.description);
    if (formData.image) {
      form.append('image', formData.image);
    }

    const url = aboutData
      ? 'http://localhost:5000/api/admin/about/update'
      : 'http://localhost:5000/api/admin/about/add';

    const method = aboutData ? axios.put : axios.post;

    method(url, form)
      .then(res => {
        setMessage(res.data.message);
        setShowModal(false);
        setAboutData({ ...aboutData, title: formData.title, description: formData.description, image: formData.image ? formData.image.name : aboutData?.image });
      })
      .catch(() => setMessage('Failed to update About Us content'));
  };

  return (
    <div className="admin-container flex">
      <Sidebar />
      <div className="main-content p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">About Us</h1>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800"
            onClick={() => setShowModal(true)}
          >
            Edit Content
          </button>
        </div>

        {message && <p className="mb-4 text-green-600">{message}</p>}

        {aboutData ? (
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold mb-2">{aboutData.title}</h2>
            <p className="text-gray-700 mb-4 whitespace-pre-line">{aboutData.description}</p>
            {aboutData.image && (
              <img
                src={previewImage}
                alt="About"
                className="w-64 rounded"
              />
            )}
          </div>
        ) : (
          <p>Loading About Us content...</p>
        )}

        {/* MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded w-full max-w-xl">
              <h2 className="text-xl font-bold mb-4">Edit About Us</h2>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Title"
                className="w-full border border-gray-300 p-2 mb-4 rounded"
              />
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Description"
                rows="6"
                className="w-full border border-gray-300 p-2 mb-4 rounded"
              ></textarea>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full border border-gray-300 p-2 mb-4 rounded"
              />
              {previewImage && (
                <img src={previewImage} alt="Preview" className="w-40 mb-4 rounded" />
              )}

              <div className="flex justify-end">
                <button
                  onClick={() => setShowModal(false)}
                  className="mr-3 px-4 py-2 border rounded hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
