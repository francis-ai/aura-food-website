import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { FaEdit, FaTrash } from 'react-icons/fa';
import './css/Dishes.css';

export default function Dishes() {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const dishesPerPage = 10;

  const fetchDishes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/dishes');
      setDishes(response.data.dishes);
    } catch (error) {
      console.error('Error fetching dishes:', error);
    }
  };

  useEffect(() => {
    fetchDishes();
  }, []);

  const handleAddDish = () => {
    navigate('/admin/add-dish');
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this dish?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/delete-dish/${id}`);
        fetchDishes(); // Refresh the table after deletion
      } catch (error) {
        console.error('Error deleting dish:', error);
      }
    }
  };

  // Filter dishes by search
  const filteredDishes = dishes.filter((dish) =>
    dish.dish_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dish.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dish.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastDish = currentPage * dishesPerPage;
  const indexOfFirstDish = indexOfLastDish - dishesPerPage;
  const currentDishes = filteredDishes.slice(indexOfFirstDish, indexOfLastDish);
  const totalPages = Math.ceil(filteredDishes.length / dishesPerPage);

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-800">Dish Management</h1>
          <button
            className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-800 transition font-semibold"
            onClick={handleAddDish}
          >
            + Add New Dish
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search dishes..."
            className="w-full md:w-1/3 border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="py-2 px-4 border">#</th>
                <th className="py-2 px-4 border">Image</th>
                <th className="py-2 px-4 border">Name</th>
                <th className="py-2 px-4 border">Description</th>
                <th className="py-2 px-4 border">Price</th>
                <th className="py-2 px-4 border">Category</th>
                <th className="py-2 px-4 border">Created At</th>
                <th className="py-2 px-4 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentDishes.map((dish, index) => (
                <tr key={dish.id}>
                  <td className="py-2 px-4 border">{indexOfFirstDish + index + 1}</td>
                  <td className="py-2 px-4 border">
                    <img
                      src={`http://localhost:5000/uploads/dishes/${dish.image}`}
                      alt={dish.dish_name}
                      className="w-16 h-16 object-cover"
                    />
                  </td>
                  <td className="py-2 px-4 border">{dish.dish_name}</td>
                  <td className="py-2 px-4 border">{dish.description}</td>
                  <td className="py-2 px-4 border">₦{dish.price}</td>
                  <td className="py-2 px-4 border">{dish.category}</td>
                  <td className="py-2 px-4 border">
                    {new Date(dish.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-2 px-4 border">
                    <button
                      className="text-blue-600 hover:underline mr-2"
                      onClick={() => navigate(`/admin/update-dish/${dish.id}`)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(dish.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredDishes.length === 0 && (
                <tr>
                  <td className="py-4 px-4 border text-center" colSpan="8">
                    No matching dishes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-4 space-x-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`px-3 py-1 rounded border ${
                  currentPage === i + 1
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
