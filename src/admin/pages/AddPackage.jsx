import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import './css/AddPackage.css';
import axios from 'axios';

export default function AddPackage() {
  const [packageName, setPackageName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!packageName || !description || !type || !image) {
      setMessage('Please fill all fields');
      return;
    }

    const formData = new FormData();
    formData.append('package_name', packageName);
    formData.append('type', type);
    formData.append('description', description);
    formData.append('image', image);

    try {
      const res = await axios.post('http://localhost:5000/api/admin/add-package', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data.success) {
        setMessage('✅ Package added successfully!');
        setPackageName('');
        setDescription('');
        setType('');
        setImage(null);
      } else {
        setMessage(res.data.message || '❌ Failed to add new package');
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Server error. Please try again.');
    }
  };

  return (
    <div className="admin-container">
      <Sidebar />

      <div className="main-content">
        <div className="form-container">
          <h1 className="form-title">Add New Package</h1>

          {message && (
            <div className="form-message">
              <p>{message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="add-package-form">
            <input
              type="text"
              placeholder="Package Name"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />

            <button
              type="submit"
              className="submit-btn"
            >
              Add New Package
            </button>
          </form>

          <div className="back-link">
            <Link to="/admin/packages">← Go Back to Packages</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
