import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './Offers.css';

export default function Offers() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users/offers'); // ✅ Use userController route
      const sortedOffers = res.data.sort((a, b) => a.id - b.id);
      setOffers(sortedOffers);
    } catch (err) {
      console.error('Error fetching offers:', err);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center text-[#1a365d]">Choose Your Plan</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2 text-[#1a365d]">{offer.name}</h3>
            <p className="text-sm text-gray-500 italic mb-2 capitalize">{offer.type}</p>
            <p className="text-2xl font-bold text-[#1a365d] mb-3">₦{offer.price}</p>
            <p className="text-gray-700 text-sm mb-4">{offer.description}</p>

            <ul className="text-sm space-y-2 mb-5">
              {JSON.parse(offer.benefits || '[]').map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700">
                  <FaCheckCircle className="text-green-500 mt-1" /> {benefit}
                </li>
              ))}
            </ul>

            <Link to={`/subscribe/${offer.id}`}>
              <button className="w-full bg-[#1a365d] hover:bg-[#0a192f] text-white py-2 rounded-xl transition">
                Choose Offer
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
