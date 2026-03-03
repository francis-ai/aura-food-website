import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AboutUs() {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/get-about')
      .then(res => {
        if (res.data) {
          setAboutData(res.data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : aboutData ? (
        <div className="max-w-5xl mx-auto bg-white shadow-md rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image section */}
            {aboutData.image && (
              <div className="h-64 lg:h-auto">
                <img
                  src={`http://localhost:5000/uploads/about/${aboutData.image}`}
                  alt="About Us"
                  className="object-cover h-full w-full"
                />
              </div>
            )}

            {/* Content section */}
            <div className="p-8 flex flex-col justify-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">{aboutData.title}</h1>
              <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                {aboutData.description}
              </p>

              {/* Optional quote/mission block */}
              <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                <p className="italic text-blue-900 text-md">
                  “Our mission is to provide exceptional service that brings real value to families.”
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center text-red-500">Failed to load About Us content.</p>
      )}
    </div>
  );
}
