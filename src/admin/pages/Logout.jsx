import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear session data
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminInfo');

    // Optional: you could also clear all localStorage if only used for auth
    // localStorage.clear();

    // Redirect to login
    navigate('/admin/login');
  }, [navigate]);

  return null; // Nothing needs to render
}
