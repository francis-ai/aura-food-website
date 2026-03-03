import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import './css/AddDish.css';

export default function UpdatePackage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [packageData, setPackageData] = useState({
    package_name: '',
    type: '',
    description: '',
    // price: '',
    image: null,
  });

  const [previewImage, setPreviewImage] = useState('');

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/admin/package/${id}`);
        const pkg = response.data.package;
        setPackageData({
          package_name: pkg.package_name,
          type: pkg.type,
          description: pkg.description,
          // price: pkg.price,
          image: null,
        });
        setPreviewImage(`http://localhost:5000/uploads/packages/${pkg.image}`);
      } catch (error) {
        console.error('Error fetching package:', error);
        setErrorMsg('Failed to fetch package details');
      }
    };

    fetchPackage();
  }, [id]);

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setPackageData({ ...packageData, image: e.target.files[0] });
      setPreviewImage(URL.createObjectURL(e.target.files[0]));
    } else {
      setPackageData({ ...packageData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const formData = new FormData();
    formData.append('package_name', packageData.package_name);
    formData.append('type', packageData.type);
    formData.append('description', packageData.description);
    // formData.append('price', packageData.price);
    if (packageData.image) {
      formData.append('image', packageData.image);
    }
  
    try {
      await axios.put(`http://localhost:5000/api/admin/update-package/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
  
      setSuccessMsg('Package updated successfully, Redirecting...!');
      setErrorMsg(''); // clear any old error
  
      setTimeout(() => {
        setSuccessMsg('');
        navigate('/admin/packages');
      }, 2000); // Redirect after 3s
  
    } catch (error) {
      // Clear previous messages
      setSuccessMsg('');
  
      // Log exact error
      if (error.response) {
        console.error('Backend responded with error:', error.response.data);
      } else if (error.request) {
        console.error('No response received:', error.request);
      } else {
        console.error('Request setup error:', error.message);
      }
  
      setErrorMsg('Failed to update package. Please try again.');
    }
  };

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="form-container">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Update Package</h2>

          {successMsg && (
            <div style={{ backgroundColor: '#d4edda', padding: '10px', color: '#155724', marginBottom: '10px' }}>{successMsg}</div>
          )}

          {errorMsg && (
            <div style={{ backgroundColor: 'red', padding: '10px', color: '#155724', marginBottom: '10px' }}>{errorMsg}</div>
          )}
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="mb-4">
              <label>Package Name</label>
              <input
                type="text"
                name="package_name"
                value={packageData.package_name}
                onChange={handleChange}
                className="border p-2 w-full"
                required
              />
            </div>

            <div className="mb-4">
              <label>Type</label>
              <input
                type="text"
                name="type"
                value={packageData.type}
                onChange={handleChange}
                className="border p-2 w-full"
                required
              />
            </div>

            <div className="mb-4">
              <label>Description</label>
              <textarea
                name="description"
                value={packageData.description}
                onChange={handleChange}
                className="border p-2 w-full"
                required
              ></textarea>
            </div>

            {/* <div className="mb-4">
              <label>Price (₦)</label>
              <input
                type="number"
                name="price"
                value={packageData.price}
                onChange={handleChange}
                className="border p-2 w-full"
                required
              />
            </div> */}

            <div className="mb-4">
              <label>Image</label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="block mt-1"
              />
              {previewImage && (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="mt-2 w-32 h-32 object-cover"
                />
              )}
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-800 transition font-semibold"
            >
              Update Package
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}