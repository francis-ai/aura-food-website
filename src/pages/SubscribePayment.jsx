import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaCheckCircle } from 'react-icons/fa';

export default function Subscribe() {
  const { id } = useParams();
  const { user } = useAuth();

  const [offer, setOffer] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [hasActivePlan, setHasActivePlan] = useState(false);

  useEffect(() => {
    const fetchOfferAndSubscription = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/get-offer/${id}`);
        setOffer(res.data);

        if (user?.id) {
          const subRes = await axios.get(`http://localhost:5000/api/users/subscription/${user.id}`);
          setHasActivePlan(subRes.data.active);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setStatus({ type: 'error', message: 'Failed to load offer or subscription info.' });
      }
    };
    fetchOfferAndSubscription();
  }, [id, user]);

  const handlePaystackRedirect = async () => {
    if (!user) {
      setStatus({ type: 'error', message: 'Please log in to continue.' });
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/users/init-paystack-subscription', {
        email: user.email,
        amount: offer.price,
        plan_name: offer.name,
        user_id: user.id,
        plan_id: offer.id
      });

      if (res.data.success) {
        setStatus({ type: '', message: '' });
        window.location.href = res.data.url;
      } else {
        setStatus({ type: 'error', message: res.data.message || 'Something went wrong. Try again.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', message: 'Failed to connect to Paystack.' });
    }
  };

  if (!offer) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <p className="text-gray-500 text-lg animate-pulse">Loading offer details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 bg-white rounded-2xl shadow-xl mt-10 animate-fadeIn">
      <div className="border-b pb-5 mb-6">
        <h1 className="text-3xl font-extrabold text-[#1a365d] mb-2">{offer.name}</h1>
        <p className="text-gray-600 text-sm italic capitalize">{offer.type}</p>
      </div>

      {status.message && (
        <div
          className={`mb-4 px-4 py-3 rounded-md text-sm ${
            status.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
          }`}
        >
          {status.message}
        </div>
      )}

      <p className="text-gray-700 mb-4 leading-relaxed">{offer.description}</p>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-[#1a365d]">Benefits:</h3>
        <ul className="space-y-3">
          {JSON.parse(offer.benefits || '[]').map((benefit, idx) => (
            <li key={idx} className="flex items-start text-gray-800">
              <FaCheckCircle className="text-green-500 mt-1 mr-2" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between mt-10">
        <p className="text-2xl font-bold text-[#1a365d]">₦{offer.price.toLocaleString()}</p>
        <button
          onClick={handlePaystackRedirect}
          disabled={hasActivePlan}
          className={`px-6 py-3 rounded-xl text-sm font-semibold shadow-lg transition-transform duration-200 hover:scale-105 ${
            hasActivePlan
              ? 'bg-gray-400 cursor-not-allowed text-white'
              : 'bg-[#1a365d] hover:bg-[#0a192f] text-white'
          }`}
        >
          {hasActivePlan ? 'You already have an active plan' : 'Pay Now'}
        </button>
      </div>
    </div>
  );
}
