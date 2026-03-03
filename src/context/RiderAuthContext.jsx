import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const RiderAuthContext = createContext();

export const RiderAuthProvider = ({ children }) => {
  const [rider, setRider] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Check for active session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/riders/session", {
          withCredentials: true, // ✅ Important to include for cookies
        });
        setRider(res.data.rider);
      } catch (err) {
        setRider(null);
      } finally {
        setLoading(false); // ✅ Prevent infinite loading
      }
    };

    checkSession(); // ✅ This was incorrectly called as fetchSession()
  }, []);

  // ✅ Login handler
  const login = (riderData) => {
    setRider(riderData);
  };

  // ✅ Logout handler
  const logout = async () => {
    try {
      await axios.post("http://localhost:5000/api/riders/logout", {}, { withCredentials: true });
    } catch (err) {
      console.error("Logout failed", err);
    }
    setRider(null);
  };

  return (
    <RiderAuthContext.Provider value={{ rider, login, logout, loading }}>
      {children}
    </RiderAuthContext.Provider>
  );
};
