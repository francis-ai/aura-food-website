import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
// import { FaEdit, FaTrash} from 'react-icons/fa';

export default function Packages() {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddDishModal, setShowAddDishModal] = useState(false);
  const [showViewDishesModal, setShowViewDishesModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const packagesPerPage = 10;
  const [dishForm, setDishForm] = useState({
    dishName: '',
    description: '',
    price: '',
    image: null,
  });
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('');
  const [packageDishes, setPackageDishes] = useState([]);



  const fetchPackages = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/admin/packages');
      setPackages(response.data.packages);
    } catch (error) {
      console.error('Error fetching packages:', error);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleAddPackage = () => {
    navigate('/admin/add-package');
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/delete-package/${id}`);
        fetchPackages();
      } catch (error) {
        console.error('Error deleting package:', error);
      }
    }
  };

  const handleAddDish = (pkg) => {
    setSelectedPackage(pkg);
    setShowAddDishModal(true);
  };

  // 👇 Handle "View Dishes" button click
  const handleViewDishes = async (pkg) => {
    setSelectedPackage(pkg);
    await fetchPackageDishes(pkg.id);
    setShowViewDishesModal(true);
  };
  const handleDishInputChange = (e) => {
    const { name, value, files } = e.target;
    setDishForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleAddDishSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPackage) return;

    const formData = new FormData();
    formData.append('package_id', selectedPackage.id);
    formData.append('dish_name', dishForm.dishName);
    formData.append('description', dishForm.description);
    formData.append('price', dishForm.price);
    formData.append('image', dishForm.image);

    try {
      await axios.post('http://localhost:5000/api/admin/add-dish-to-package', formData);

      // ✅ Set success message first, then close modal after short delay
      setMessage('Dish added successfully!');
      setMessageType('success'); // optional if you're using colored messages

      setTimeout(() => {
        setShowAddDishModal(false);
        setMessage(null); // clear message after closing
      }, 1500); // wait 1.5 seconds before closing

      fetchPackages();
    } catch (error) {
      console.error('Error adding dish:', error);
      setMessage('Failed to add dish.');
      setMessageType('error');
    }

    setDishForm({ dishName: '', description: '', price: '', image: null });
  };

  // 👇 Fetch dishes for a given package
  const fetchPackageDishes = async (packageId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/admin/package-dishes/${packageId}`);
      setPackageDishes(res.data);
    } catch (err) {
      console.error('Error fetching dishes:', err);
    }
  };


  const filteredPackages = packages.filter((item) =>
    item.package_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLast = currentPage * packagesPerPage;
  const indexOfFirst = indexOfLast - packagesPerPage;
  const currentPackages = filteredPackages.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredPackages.length / packagesPerPage);

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="main-content">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-800">Package Management</h1>
          <button
            className="bg-blue-600 text-white px-6 py-2 hover:bg-blue-800 transition font-semibold"
            onClick={handleAddPackage}
          >
            + Add New Package
          </button>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search packages..."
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
                <th className="py-2 px-4 border">Package Name</th>
                <th className="py-2 px-4 border">Type</th>
                <th className="py-2 px-4 border">Description</th>
                <th className="py-2 px-4 border">Dishes</th>
                <th className="py-2 px-4 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentPackages.map((pkg, index) => (
                <tr key={pkg.id}>
                  <td className="py-2 px-4 border">{indexOfFirst + index + 1}</td>
                  <td className="py-2 px-4 border">
                    <img
                      src={`http://localhost:5000/uploads/packages/${pkg.image}`}
                      alt={pkg.package_name}
                      className="w-16 h-16 object-cover"
                    />
                  </td>
                  <td className="py-2 px-4 border">{pkg.package_name}</td>
                  <td className="py-2 px-4 border">{pkg.type}</td>
                  <td className="py-2 px-4 border">{pkg.description}</td>
                 
                  <td className="py-2 px-4 border">
                    <button
                      className="text-green-700 hover:text-green-900"
                      onClick={() => handleAddDish(pkg)}
                      title="Add Dish"
                    >
                      Add New Dish to Package
                      {/* <FaPlus /> */}
                    </button>
                    <button
                      className="text-gray-700 hover:text-black"
                      onClick={() => handleViewDishes(pkg)}
                      title="View Dishes"
                    >
                      View Dish in Package
                      {/* <FaEye /> */}
                    </button>
                  </td>
                  <td className="py-2 px-4 border">
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => navigate(`/admin/update-package/${pkg.id}`)}
                      title="Edit"
                    >
                      Edit
                      {/* <FaEdit /> */}
                    </button>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(pkg.id)}
                      title="Delete"
                    >
                      Delete
                      {/* <FaTrash /> */}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredPackages.length === 0 && (
                <tr>
                  <td className="py-4 px-4 border text-center" colSpan="7">
                    No matching packages found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-4 space-x-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`px-3 py-1 rounded border ${
                  currentPage === i + 1
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

        {/* Add Dish Modal */}
        {showAddDishModal && selectedPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-md w-full max-w-md shadow-lg relative">
            <h2 className="text-xl font-semibold mb-4">Add Dish to: {selectedPackage.package_name}</h2>
            {message && (
              <div
                style={{
                  marginTop: '10px',
                  padding: '10px',
                  color: messageType === 'success' ? 'green' : 'red',
                  backgroundColor: messageType === 'success' ? '#e6ffed' : '#ffe6e6',
                  borderRadius: '5px',
                }}
              >
                {message}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleAddDishSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700">Dish Name</label>
                <input
                  type="text"
                  name="dishName"
                  value={dishForm.dishName}
                  onChange={handleDishInputChange}
                  placeholder="Enter dish name"
                  className="w-full mt-1 px-4 py-2 border rounded focus:outline-none focus:ring"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  name="description"
                  value={dishForm.description}
                  onChange={handleDishInputChange}
                  placeholder="Enter dish description"
                  className="w-full mt-1 px-4 py-2 border rounded focus:outline-none focus:ring"
                  rows="3"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Price (₦)</label>
                <input
                  type="number"
                  name="price"
                  value={dishForm.price}
                  onChange={handleDishInputChange}
                  placeholder="e.g. 2500"
                  className="w-full mt-1 px-4 py-2 border rounded focus:outline-none focus:ring"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Dish Image</label>
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleDishInputChange}
                  className="w-full mt-1"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  onClick={() => setShowAddDishModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Add Dish
                </button>
              </div>
            </form>


            <button
              className="absolute top-2 right-3 text-gray-600 hover:text-black"
              onClick={() => setShowAddDishModal(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}


        {/* View Dishes Modal */}
        {showViewDishesModal && selectedPackage && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-full max-w-2xl shadow-lg relative overflow-y-auto max-h-[80vh]">
              <h2 className="text-xl font-semibold mb-4">Dishes in: {selectedPackage.package_name}</h2>

              <button
                className="absolute top-2 right-3 text-gray-600 hover:text-black text-xl"
                onClick={() => setShowViewDishesModal(false)}
              >
                ✕
              </button>

              {packageDishes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {packageDishes.map((dish) => (
                    <div key={dish.id} className="border p-4 rounded shadow-sm">
                      <img
                        src={`http://localhost:5000/uploads/package-dishes/${dish.image}`}
                        alt={dish.dish_name}
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                      <h4 className="font-bold text-lg">{dish.dish_name}</h4>
                      <p className="text-sm text-gray-600 mb-1">{dish.description}</p>
                      <p className="font-semibold text-green-600">₦{dish.price}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center mt-6">No dishes found for this package.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}