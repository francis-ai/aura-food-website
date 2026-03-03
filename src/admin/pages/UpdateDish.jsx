import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import './css/AddDish.css';

export default function UpdateDish() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [successMsg, setSuccessMsg] = useState('');
  const [categories, setCategories] = useState([]);
  const [previewImage, setPreviewImage] = useState('');

  const [dishData, setDishData] = useState({
    dish_name: '',
    description: '',
    price: '',
    category: '',
    image: null,
  });

  // Fetch dish data
  useEffect(() => {
    const fetchDish = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/admin/dishes/${id}`);
        const dish = response.data.dish;
        setDishData({
          dish_name: dish.dish_name,
          description: dish.description,
          price: dish.price,
          category: dish.category,
          image: null,
        });
        setPreviewImage(`http://localhost:5000/uploads/dishes/${dish.image}`);
      } catch (error) {
        console.error('Error fetching dish:', error);
      }
    };

    fetchDish();
  }, [id]);

  // Fetch all categories from tbl_categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/users/dish-categories');
        setCategories(res.data);
      } catch (err) {
        console.error("Failed to fetch categories", err);
      }
    };

    fetchCategories();
  }, []);

  // Handle field changes
  const handleChange = (e) => {
    if (e.target.name === 'image') {
      const file = e.target.files[0];
      setDishData({ ...dishData, image: file });
      setPreviewImage(URL.createObjectURL(file));
    } else {
      setDishData({ ...dishData, [e.target.name]: e.target.value });
    }
  };

  // Submit updated dish
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('dish_name', dishData.dish_name);
    formData.append('description', dishData.description);
    formData.append('price', dishData.price);
    formData.append('category', dishData.category);
    if (dishData.image) {
      formData.append('image', dishData.image);
    }

    try {
      await axios.put(`http://localhost:5000/api/admin/update-dish/${id}`, formData);
      setSuccessMsg('Dish updated successfully! Redirecting...');
      setTimeout(() => {
        navigate('/admin/dishes');
      }, 2000);
    } catch (error) {
      console.error('Error updating dish:', error);
    }
  };

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="form-container">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Update Dish</h2>

          {successMsg && (
            <div className="bg-green-100 text-green-800 p-3 mb-4 rounded">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div className="mb-4">
              <label>Dish Name</label>
              <input
                type="text"
                name="dish_name"
                value={dishData.dish_name}
                onChange={handleChange}
                className="border p-2 w-full"
                required
              />
            </div>

            <div className="mb-4">
              <label>Description</label>
              <textarea
                name="description"
                value={dishData.description}
                onChange={handleChange}
                className="border p-2 w-full"
                required
              />
            </div>

            <div className="mb-4">
              <label>Price (₦)</label>
              <input
                type="number"
                name="price"
                value={dishData.price}
                onChange={handleChange}
                className="border p-2 w-full"
                required
              />
            </div>

            <div className="mb-4">
              <label>Category</label>
              <select
                name="category"
                value={dishData.category}
                onChange={handleChange}
                className="border p-2 w-full"
                required
              >
                <option value="">Select a Category</option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat.category}>
                    {cat.category}
                  </option>
                ))}
              </select>
            </div>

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
                  className="mt-2 w-32 h-32 object-cover rounded border"
                />
              )}
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-800 transition font-semibold"
            >
              Update Dish
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
