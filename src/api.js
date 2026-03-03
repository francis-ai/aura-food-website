// src/api.js or utils/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api/users',
  withCredentials: true, // important to send session cookie
});

// 🔐 Automatically redirect to login on 401
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      window.location.href = '/login'; // or use navigate() if in a component
    }
    return Promise.reject(error);
  }
);

export default api;
