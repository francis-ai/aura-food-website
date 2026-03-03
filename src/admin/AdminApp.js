import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Riders from './pages/Riders'
import Login from './pages/AdminLogin';
import Logout from './pages/Logout';
import Dishes from './pages/Dishes';
import AddDish from './pages/AddDish';
import UpdateDish from './pages/UpdateDish';
import Packages from './pages/Packages';
import AddPackage from './pages/AddPackage'
import UpdatePackage from './pages/UpdatePackage';
import Orders from './pages/Orders';
import DishOrders from './pages/DishOrders';
import Reports from './pages/Reports';
import Messages from './pages/Messages';
import Delivery from './pages/Delivery';
import Settings from './pages/Settings';
import EditProfile from './pages/EditProfile';
import Services from './pages/Services';
import AboutUs from './pages/AboutUs';
import Faqs from './pages/Faqs';
import ServiceBookings from './pages/serviceBookings';
import Offer from './pages/Offers';
import Withdrawal from './pages/Withdrawal';

export default function AdminApp() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/users" element={<Users />} />
      <Route path="/riders" element={<Riders />} />
      <Route path="/dishes" element={<Dishes />} />
      <Route path="/add-dish" element={<AddDish />} />
      <Route path="/update-dish/:id" element={<UpdateDish />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/add-package" element={<AddPackage />} />
      <Route path="/update-package/:id" element={<UpdatePackage />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/dish-orders" element={<DishOrders />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/delivery" element={<Delivery />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/edit-profile" element={<EditProfile />} />
      <Route path="/services" element={<Services />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/faqs" element={<Faqs />} />
      <Route path="/service-bookings" element={<ServiceBookings />} />
      <Route path="/offer" element={<Offer />} />
      <Route path="/withdrawal" element={<Withdrawal />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
    </Routes>
  );
}
