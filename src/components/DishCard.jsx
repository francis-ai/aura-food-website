import React, { useEffect, useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';
import axios from 'axios';
import './DishCard.css';
import { useAuth } from '../context/AuthContext'; // Adjust path if needed

export default function DishCard({ dish, onAdd }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/users/favorites', { withCredentials: true })
      .then((res) => {
        const found = res.data.find(
          (item) => item.product_id === dish.id && item.product_type === 'dish'
        );
        setIsFavorite(!!found);
      })
      .catch((err) => console.error('Error loading favorites:', err));
  }, [dish.id]);

  const toggleFavorite = async () => {
    if (!user) {
      setSuccessMessage('Please login to add to favorites.');
      setTimeout(() => setSuccessMessage(''), 3000);
      return;
    }

    try {
      if (isFavorite) {
        await axios.post(
          'http://localhost:5000/api/users/remove-favorite',
          {
            product_id: dish.id,
            product_type: 'dish',
          },
          { withCredentials: true }
        );
        setSuccessMessage('Removed from favorites.');
        setIsFavorite(false);
      } else {
        await axios.post(
          'http://localhost:5000/api/users/add-favorite',
          {
            product_id: dish.id,
            product_name: dish.dish_name,
            description: dish.description,
            image: dish.image,
            price: dish.price,
            product_type: 'dish',
          },
          { withCredentials: true }
        );
        setSuccessMessage('Added to favorites!');
        setIsFavorite(true);
      }
    } catch (err) {
      console.error('Favorite toggle error:', err);
      setSuccessMessage('Something went wrong.');
    }

    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <motion.div whileHover={{ scale: 1.05 }} className="dish-card">
      <div className="dish-card__image-container">
        <img
          src={`http://localhost:5000/uploads/dishes/${dish.image}`}
          alt={dish.dish_name}
          className="dish-card__image"
        />
      </div>

      <div className="dish-card__content">
        <h3 className="dish-card__title">
          {dish.dish_name}
          <button className="favorite-btn ml-2" onClick={toggleFavorite}>
            {isFavorite ? <FaHeart color="gold" /> : <FaRegHeart color="gold" />}
          </button>
        </h3>

        <p className="dish-card__description">{dish.description}</p>

        <div className="dish-card__footer">
          <span className="dish-card__price">₦{dish.price}</span>
          <button className="dish-card__add-btn" onClick={onAdd}>
            Add to cart
          </button>
        </div>

        {successMessage && (
          <p className="mt-2 text-sm text-green-600 font-medium">{successMessage}</p>
        )}
      </div>
    </motion.div>
  );
}
