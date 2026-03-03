import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import './css/Dashboard.css';

export default function Settings() {
  const [siteName, setSiteName] = useState('');
  const [location, setLocation] = useState('');
  const [amount, setAmount] = useState('');
  const [bannerImage, setBannerImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState('');
  const [settings, setSettings] = useState(null);
  const [deliveryFee, setDeliveryFee] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);

  const fetchSettings = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/get-settings');
      setSettings(res.data);
      if (res.data) {
        setSiteName(res.data.site_name || '');
        setPreview(`http://localhost:5000/uploads/banner/${res.data.banner_image}`);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

 const fetchDeliveryFee = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/get-delivery-fee');
      setDeliveryFee(res.data); // this is an array now
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  useEffect(() => {
    fetchSettings();
    fetchDeliveryFee();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setBannerImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmitNewDelivery = async (e) => {
    e.preventDefault();
    if (!location || !amount) {
      setMessage('❌ Location and amount are both required.');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/admin/add-delivery-fee', {
        location,
        amount,
      });

      if (res.data.success) {
        setMessage('✅ Delivery location & Fee added successfully!');
        setShowModal2(false);
        setLocation('');
        setAmount('');
        fetchDeliveryFee();
      } else {
        setMessage('⚠️ Failed to add Delivery location & Fee.');
      }
    } catch (error) {
      console.error('Save setting error:', error);
      setMessage('❌ An error occurred while saving delivery fee.');
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!siteName) {
      setMessage('❌ Site name is required.');
      return;
    }

    const formData = new FormData();
    formData.append('site_name', siteName);
    if (bannerImage) {
      formData.append('image', bannerImage);
    }

    try {
      const res = await axios.post('http://localhost:5000/api/admin/save-settings', formData);
      if (res.data.success) {
        setMessage('✅ Settings saved successfully!');
        setShowModal(false);
        setBannerImage(null);
        setPreview(null);
        fetchSettings();
      } else {
        setMessage('⚠️ Failed to save settings.');
      }
    } catch (error) {
      console.error('Save setting error:', error);
      setMessage('❌ An error occurred while saving settings.');
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete('http://localhost:5000/api/admin/delete-settings');
      setMessage('✅ Settings deleted successfully!');
      setSettings(null);
      setSiteName('');
      setPreview(null);
    } catch (error) {
      console.error('Delete setting error:', error);
      setMessage('❌ Failed to delete settings.');
    }
  };

  const handleDeleteDeliveryFee = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/admin/delete-delivery-fee/${id}`);
      if (res.data.success) {
        setMessage('✅ Delivery location & Fee Deleted successfully!');
        fetchDeliveryFee();
      } else {
        setMessage('❌ Failed to delete delivery fee.');
      }
    } catch (error) {
      console.error('Delete setting error:', error);
      setMessage('❌ Error occurred while deleting.');
    }
  };



  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Website Settings</h1>

          {message && (
            <p style={{ color: message.includes('✅') ? 'green' : 'red', marginBottom: '15px' }}>
              {message}
            </p>
          )}

          <button className="btn-primary mb-4" onClick={() => { setShowModal(true); setMessage(''); }}>
            {settings ? 'Edit Settings' : 'Add Settings'}
          </button>

          {settings && (
            <div className="bg-white rounded shadow overflow-x-auto">
              <table className="w-full table-auto text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Banner Image</th>
                    <th className="px-4 py-2 text-left">Site Name</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="px-4 py-2">
                      <img
                        src={`http://localhost:5000/uploads/banner/${settings.banner_image}`}
                        alt="Banner"
                        className="h-16 w-24 object-cover rounded"
                      />
                    </td>
                    <td className="px-4 py-2">{settings.site_name}</td>
                    <td className="px-4 py-2 text-center">
                      <button className="text-blue-500 mr-4" onClick={() => setShowModal(true)}>
                        Edit
                      </button>
                      <button className="text-red-500" onClick={handleDelete}>
                        Delete
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          <h1 className="text-3xl font-bold mt-6 mb-4 text-gray-600">Delivery Location and Prices</h1>

          <button className="btn-primary mb-4 ml-4" onClick={() => { setShowModal2(true); setMessage(''); }}>
            Add new Delivery Location & Fee
          </button>

          {deliveryFee && deliveryFee.length > 0 && (
            <div className="bg-white rounded shadow overflow-x-auto mt-6">
              <table className="w-full table-auto text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Location</th>
                    <th className="px-4 py-2 text-left">Amount</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveryFee.map((fee) => (
                    <tr key={fee.id} className="border-t">
                      <td className="px-4 py-2">{fee.location}</td>
                      <td className="px-4 py-2">{fee.amount}</td>
                      <td className="px-4 py-2 text-center">
                        <button className="text-blue-500 mr-4" onClick={() => {
                          setLocation(fee.location);
                          setAmount(fee.amount);
                          setShowModal2(true);
                        }}>
                          Edit
                        </button>
                        <button className="text-red-500" onClick={() => handleDeleteDeliveryFee(fee.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}


          {/* Modal for Delivery Fee */}
          {showModal2 && (
            <div className="modal-overlay">
              <div className="modal-content">
                <h2>Add New Delivery Location & Fee</h2>
                <form onSubmit={handleSubmitNewDelivery} className="form">
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Amount</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      required
                    />
                  </div>
                  <div className="flex justify-end mt-4">
                    <button
                      type="button"
                      className="btn-secondary mr-2"
                      onClick={() => setShowModal2(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Modal for Settings */}
          {showModal && (
            <div className="modal-overlay">
              <div className="modal-content">
                <h2 className="text-xl font-semibold mb-4">{settings ? 'Edit' : 'Add'} Settings</h2>
                <form onSubmit={handleSubmit} encType="multipart/form-data" className="settings-form">
                  <div className="form-group">
                    <label>Site Name</label>
                    <input
                      type="text"
                      value={siteName}
                      onChange={(e) => setSiteName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Banner Image</label>
                    <input type="file" accept="image/*" onChange={handleImageChange} />
                  </div>

                  {preview && (
                    <div className="form-group">
                      <p>Image Preview:</p>
                      <img
                        src={preview}
                        alt="Preview"
                        style={{ width: '300px', marginTop: '10px', borderRadius: '10px' }}
                      />
                    </div>
                  )}

                  <div className="flex justify-end mt-4">
                    <button
                      type="button"
                      className="btn-secondary mr-2"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
