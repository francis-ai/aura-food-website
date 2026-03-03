import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Faqs() {
  const [faqs, setFaqs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/get-faqs')
      .then(res => {
        setFaqs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch FAQs:', err);
        setError('Failed to load FAQs. Please try again later.');
        setLoading(false);
      });
  }, []);

  const toggleFAQ = index => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8 text-[#1a365d]">Frequently Asked Questions</h1>

      {loading && <p className="text-center">Loading FAQs...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={faq.id}
            className="border border-gray-300 rounded-md bg-white shadow-sm transition duration-300"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left p-4 font-medium text-lg text-[#1a365d] flex justify-between items-center"
            >
              {faq.question}
              <span className="text-xl">
                {activeIndex === index ? '−' : '+'}
              </span>
            </button>
            {activeIndex === index && (
              <div className="px-4 pb-4 text-gray-700">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
