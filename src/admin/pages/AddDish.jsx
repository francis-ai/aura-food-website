import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import './css/AddDish.css';
import axios from 'axios';

export default function AddDish() {
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');
  const [categories, setCategories] = useState([]);

  // Fetch all available categories (e.g., from tbl_categories)
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/users/dish-categories');
        setCategories(res.data);
      } catch (err) {
        console.error('Failed to fetch categories', err);
      }
    };

    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!dishName || !description || !price || !category || !image) {
      setMessage('Please fill all fields');
      return;
    }

    const formData = new FormData();
    formData.append('dish_name', dishName);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', category);
    formData.append('image', image);

    try {
      const res = await axios.post('http://localhost:5000/api/admin/add-dish', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.success) {
        setMessage('✅ Dish added successfully!');
        setDishName('');
        setDescription('');
        setPrice('');
        setCategory('');
        setImage(null);
      } else {
        setMessage(res.data.message || '❌ Failed to add dish');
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
          <h1 className="form-title">Add New Dish</h1>

          {message && (
            <div className="form-message">
              <p>{message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="add-dish-form">
            <input
              type="text"
              placeholder="Dish Name"
              value={dishName}
              onChange={(e) => setDishName(e.target.value)}
              required
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>

            <input
              type="number"
              step="0.01"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select a Category</option>
              {categories.length > 0 ? (
                categories.map((cat, index) => (
                  <option key={index} value={cat.category}>
                    {cat.category}
                  </option>
                ))
              ) : (
                <option disabled>Loading categories...</option>
              )}
            </select>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />

            <button
              type="submit"
              className="submit-btn"
            >
              Add Dish
            </button>
          </form>

          <div className="back-link">
            <Link to="/admin/dishes">← Go Back to Dishes</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
