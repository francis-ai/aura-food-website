import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    description: '',
    price: '',
    benefits: ['', '', '', '', ''],
  });
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/get-offers');
      setOffers(res.data);
    } catch (error) {
      console.error('Error fetching offers:', error);
    }
  };

  const handleAddOffer = async () => {
    try {
        if (editingId) {
        // Update
        const res = await axios.put(
            `http://localhost:5000/api/admin/update-offer/${editingId}`,
            formData,
            { withCredentials: true }
        );

        if (res.data.success) {
            setMessage(res.data.message);
            resetForm();
            fetchOffers();
        }
        } else {
        // Add new
        const res = await axios.post(
            'http://localhost:5000/api/admin/add-offer',
            formData,
            { withCredentials: true }
        );

        if (res.data.success) {
            setMessage(res.data.message);
            resetForm();
            fetchOffers();
        }
        }
    } catch (err) {
        console.error('Error saving offer:', err);
    }
    };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete-offer/${id}`);
      fetchOffers();
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const handleEdit = (offer) => {
    setFormData({
        name: offer.name,
        type: offer.type,
        description: offer.description,
        price: offer.price,
        benefits: JSON.parse(offer.benefits || '[]'),
    });
    setEditingId(offer.id);
    setShowModal(true);
    };


  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBenefitChange = (index, value) => {
    const updatedBenefits = [...formData.benefits];
    updatedBenefits[index] = value;
    setFormData((prev) => ({ ...prev, benefits: updatedBenefits }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: '',
      description: '',
      price: '',
      benefits: ['', '', '', '', ''],
    });
    setShowModal(false);
    setEditingId(null);
  };

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Manage Offers</h2>

          {message && (
            <div className="mb-4 p-2 bg-green-100 text-green-700 rounded">
              {message}
            </div>
          )}

          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Add Offer
          </button>

          {showModal && (
            <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-40 z-50">
              <div className="bg-white p-6 rounded w-full max-w-lg">
                <h3 className="text-lg font-bold mb-4">
                  {editingId ? 'Edit Offer' : 'Add Offer'}
                </h3>

                <input
                  type="text"
                  name="name"
                  placeholder="Offer Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-2 mb-3 border rounded"
                />
                <input
                  type="text"
                  name="type"
                  placeholder="Offer Type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full p-2 mb-3 border rounded"
                />
                <textarea
                  name="description"
                  placeholder="Offer Description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full p-2 mb-3 border rounded"
                />
                <input
                  type="number"
                  name="price"
                  placeholder="Offer Price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full p-2 mb-3 border rounded"
                />

                <h4 className="font-medium mb-2">Benefits:</h4>
                {formData.benefits.map((benefit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    value={benefit}
                    placeholder={`Benefit ${idx + 1}`}
                    onChange={(e) => handleBenefitChange(idx, e.target.value)}
                    className="w-full p-2 mb-2 border rounded"
                  />
                ))}

                <div className="flex justify-end gap-4 mt-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-gray-300 text-black rounded"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddOffer}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    {editingId ? 'Update Offer' : 'Add Offer'}
                  </button>
                </div>
              </div>
            </div>
          )}

          <table className="offers-table">
            <thead>
            <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Price</th>
                <th>Description</th>
                <th>Benefits</th>
                <th>Action</th>
            </tr>
            </thead>
            <tbody>
            {offers.map((offer) => (
                <tr key={offer.id}>
                    <td>{offer.name}</td>
                    <td>{offer.type}</td>
                    <td>{offer.price}</td>
                    <td>{offer.description}</td>
                    <td>
                        <ul>
                        {JSON.parse(offer.benefits || '[]').map((benefit, index) => (
                            <li key={index}>{benefit}</li>
                        ))}
                        </ul>
                    </td>
                    <td>
                        <button
                            onClick={() => handleEdit(offer)}
                            className="text-blue-600 hover:underline"
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => handleDelete(offer.id)}
                            style={{ marginLeft: '10px', color: 'red' }}
                        >
                            Delete
                        </button>
                    </td>
                </tr>
            ))}
            {offers.length === 0 && (
                <tr>
                <td colSpan="5">No offers found.</td>
                </tr>
            )}
            </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};

export default Offers;
