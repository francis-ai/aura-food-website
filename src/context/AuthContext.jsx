import React, { useEffect, useState, createContext, useContext } from 'react';
import axios from 'axios';

// Create context
const AuthContext = createContext();

// Custom hook to access context
export const useAuth = () => useContext(AuthContext);

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Logout function
  const logout = async () => {
    try {
      await axios.post('http://localhost:5000/api/users/logout', {}, { withCredentials: true });
    } catch (error) {
      console.error('Logout failed:', error.message);
    } finally {
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  // Check session on mount
  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/users/session', { withCredentials: true });
        setUser(res.data.user);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
