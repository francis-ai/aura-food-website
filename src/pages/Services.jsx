import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


export default function Services() {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/services');
        setServices(res.data);
      } catch (err) {
        console.error('Error fetching services:', err);
      }
    };

    fetchServices();
  }, []);

  const handleBookNow = (item) => {
    navigate('/services-details', { state: { item } });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8 text-[#1a365d]">Our Services</h1>

      {services.length === 0 ? (
        <p className="text-center text-gray-500">No services available at the moment.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.id} className="bg-white shadow rounded-lg overflow-hidden">
              <img
                src={`http://localhost:5000/uploads/services/${service.image}`}
                alt={service.service_name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-[#1a365d] mb-2">{service.service_name}</h2>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <button
                  className="mt-auto bg-[#1a365d] text-white px-4 py-2 rounded hover:bg-[#0a192f] w-full"
                   onClick={() => handleBookNow(service)} 
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
