import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { RiderAuthProvider } from "../context/RiderAuthContext";
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import KYC from './pages/kyc';
import Deliveries from './pages/Deliveries';
import Profile from './pages/Profile';
import Revenue from './pages/Revenue';


export default function RiderApp() {
  return (
    <RiderAuthProvider>
        <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/kyc" element={<KYC />} />
            <Route path="/deliveries" element={<Deliveries />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/revenue" element={<Revenue />} />
            {/* Auth route */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
        </Routes>
    </RiderAuthProvider>
);
}