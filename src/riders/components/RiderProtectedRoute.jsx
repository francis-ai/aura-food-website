 // components/RiderProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const RiderProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("riderToken");

  if (!token) {
    // Not logged in, redirect to login
    return <Navigate to="/rider/login" replace />;
  }

  // Logged in, allow access
  return children;
};

export default RiderProtectedRoute;
