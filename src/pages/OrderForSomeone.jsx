import React, { useReducer, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCrosshairs } from 'react-icons/fa';
import './OrderForSomeone.css';

// Fix for default marker icons
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const PHONE_REGEX = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;

const formReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value };
    case 'SET_ERRORS':
      return { ...state, errors: action.errors };
    case 'SET_LOCATION':
      return { ...state, location: action.location };
    case 'SET_LOADING':
      return { ...state, loading: action.loading };
    case 'SET_SUCCESS':
      return { ...state, success: action.success };
    default:
      return state;
  }
};

const initialState = {
  recipientName: '',
  phone: '',
  address: '',
  location: null,
  errors: {},
  loading: false,
  success: false
};

const LocationPicker = ({ onLocationSelect }) => {
  useMapEvents({
    click: (e) => {
      onLocationSelect({
        latitude: e.latlng.lat,
        longitude: e.latlng.lng
      });
    },
  });

  return null;
};

const OrderForSomeone = () => {
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { recipientName, phone, address, location, errors, loading, success } = state;

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => navigate('/'), 2000);
      return () => clearTimeout(timer);
    }
  }, [success, navigate]);

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'recipientName':
        error = value.trim() ? '' : 'Recipient name is required';
        break;
      case 'phone':
        error = PHONE_REGEX.test(value) ? '' : 'Invalid phone number';
        break;
      case 'address':
        error = value.trim().length > 10 ? '' : 'Address is too short';
        break;
      default:
        break;
    }
    return error;
  };

  const handleLocationUpdate = async () => {
    dispatch({ type: 'SET_LOADING', loading: true });
    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        });
      });

      const { latitude, longitude } = position.coords;
      dispatch({ type: 'SET_LOCATION', location: { latitude, longitude } });
      dispatch({ type: 'SET_ERRORS', errors: { ...errors, location: '' } });
    } catch (error) {
      const errorMessage = error.code === error.TIMEOUT ?
        'Location request timed out' :
        'Unable to retrieve location. Please enable permissions.';
      dispatch({ type: 'SET_ERRORS', errors: { ...errors, location: errorMessage } });
    } finally {
      dispatch({ type: 'SET_LOADING', loading: false });
    }
  };

  const handleMapClick = (coords) => {
    dispatch({ type: 'SET_LOCATION', location: coords });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = {
      recipientName: validateField('recipientName', recipientName),
      phone: validateField('phone', phone),
      address: validateField('address', address)
    };

    if (Object.values(validationErrors).some(error => error)) {
      dispatch({ type: 'SET_ERRORS', errors: validationErrors });
      return;
    }

    if (!location) {
      dispatch({ type: 'SET_ERRORS', errors: { ...validationErrors, location: 'Please select a location on the map' } });
      return;
    }

    try {
      // TODO: Replace with API call
      dispatch({ type: 'SET_SUCCESS', success: true });
    } catch (error) {
      dispatch({ type: 'SET_ERRORS', errors: { form: 'Submission failed. Please try again.' } });
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    dispatch({ type: 'UPDATE_FIELD', field: id, value });
    dispatch({ type: 'SET_ERRORS', errors: { ...errors, [id]: validateField(id, value) } });
  };

  return (
    <div className="order-for-someone-page">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="page-title"
      >
        Order for Someone
      </motion.h1>

      <form onSubmit={handleSubmit} className="order-form">
        <div className="form-grid">
          <div className="form-fields">
            <label htmlFor="recipientName">Recipient Name</label>
            <input
              type="text"
              id="recipientName"
              value={recipientName}
              onChange={handleInputChange}
            />
            {errors.recipientName && <p className="error-message">{errors.recipientName}</p>}

            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={handleInputChange}
            />
            {errors.phone && <p className="error-message">{errors.phone}</p>}

            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              rows="3"
              value={address}
              onChange={handleInputChange}
            />
            {errors.address && <p className="error-message">{errors.address}</p>}
          </div>

          <div className="map-section">
            <div className="map-header">
              <h3>Select Delivery Location</h3>
              <button
                type="button"
                onClick={handleLocationUpdate}
                disabled={loading}
                className="current-location-btn"
              >
                <FaCrosshairs />
                {loading ? 'Locating...' : 'Use Current Location'}
              </button>
            </div>

            {location ? (
              <MapContainer
                center={[location.latitude, location.longitude]}
                zoom={15}
                className="map-container"
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; OpenStreetMap contributors'
                />
                <Marker position={[location.latitude, location.longitude]} />
                <LocationPicker onLocationSelect={handleMapClick} />
              </MapContainer>
            ) : (
              <div className="map-placeholder">
                <p>Click the map below to select a location</p>
                <MapContainer center={[0, 0]} zoom={2} className="map-container">
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                  />
                  <LocationPicker onLocationSelect={handleMapClick} />
                </MapContainer>
              </div>
            )}
            {errors.location && <p className="error-message">{errors.location}</p>}
          </div>
        </div>

        {errors.form && <p className="error-message">{errors.form}</p>}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Order'}
        </button>

        {success && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="success-message"
          >
            Order submitted successfully!
          </motion.p>
        )}
      </form>
    </div>
  );
};

export default OrderForSomeone;
