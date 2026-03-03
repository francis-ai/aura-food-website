import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import './Packages.css';
import { useAuth } from '../context/AuthContext'; // Adjust path if needed

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;


  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const pkgRes = await axios.get('http://localhost:5000/api/users/packages', {
          withCredentials: true,
        });
        setPackages(pkgRes.data);

        if (user) {
          const favRes = await axios.get('http://localhost:5000/api/users/favorites', {
            withCredentials: true,
          });
          setFavorites(favRes.data);
        }
      } catch (error) {
        console.error('Error loading packages or favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [user]);

  const isFavorite = (pkgId) => {
    return favorites.some(
      (fav) => fav.product_id === pkgId && fav.product_type === 'package'
    );
  };

  const toggleFavorite = async (pkg) => {
    if (!user) {
      setMessage('⚠️ Please login to add favorites.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    const favorite = isFavorite(pkg.id);

    try {
      if (favorite) {
        await axios.post(
          'http://localhost:5000/api/users/remove-favorite',
          {
            product_id: pkg.id,
            product_type: 'package',
          },
          { withCredentials: true }
        );

        setFavorites(
          favorites.filter(
            (fav) =>
              !(fav.product_id === pkg.id && fav.product_type === 'package')
          )
        );
        setMessage('💔 Removed from favorites.');
      } else {
        await axios.post(
          'http://localhost:5000/api/users/add-favorite',
          {
            product_id: pkg.id,
            product_name: pkg.package_name,
            description: pkg.description,
            image: pkg.image,
            price: pkg.price,
            product_type: 'package',
          },
          { withCredentials: true }
        );

        setFavorites([
          ...favorites,
          { product_id: pkg.id, product_type: 'package' },
        ]);
        setMessage('💛 Added to favorites!');
      }
    } catch (err) {
      console.error('Error toggling favorite:', err);
      setMessage('❌ Something went wrong.');
    }

    setTimeout(() => setMessage(''), 3000);
  };

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentPackages = packages.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(packages.length / itemsPerPage);


  if (loading) return <p>Loading packages...</p>;

  return (
    <div className="package-container">
      <h2 className="section-title">Our Packages</h2>

      {packages.length === 0 && (
        <p className="text-gray-500">No packages available.</p>
      )}

      {message && (
        <p className="text-green-600 font-medium text-sm mb-3">{message}</p>
      )}
      <div className="package-grid">
          {currentPackages.map((pkg) => (
            <div className="package-card" key={pkg.id}>
              <div
                className="card-image"
                style={{ backgroundImage: `url(${pkg.image})` }}
              >
                {user && (
                  <button
                    className="favorite-icon"
                    onClick={() => toggleFavorite(pkg)}
                  >
                    {isFavorite(pkg.id) ? (
                      <FaHeart color="gold" />
                    ) : (
                      <FaRegHeart color="white" />
                    )}
                  </button>
                )}
                <div className="package-name">{pkg.package_name}</div>
                <div className="card-hover-content">
                  <h5 className="package-name-hover">{pkg.package_name}</h5>
                  <p className="package-type">{pkg.type}</p>
                  <p className="package-description">{pkg.description}</p>
                  <button
                    className="order-button"
                    onClick={() => navigate(`/package-detail/${pkg.id}`)}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {totalPages > 1 && (
          <div className="pagination-controls" style={{ textAlign: 'center', marginTop: '20px' }}>
          <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}>
            Previous
          </button>
          <span style={{ margin: '0 10px' }}>Page {currentPage} of {totalPages}</span>
          <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
        )}
      </div>
  );
}
