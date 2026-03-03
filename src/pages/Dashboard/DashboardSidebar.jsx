import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUtensils,
  FaBoxOpen,
  FaConciergeBell,
  FaStar,
  FaUser,
  FaBars,
  FaTimes,
  FaEnvelope,
  FaMapMarkerAlt,
  FaBell,
  FaHeadset,
} from 'react-icons/fa';
import './DashboardSidebar.css';

export default function DashboardSidebar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="dashboard">
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        {isSidebarOpen ? <FaTimes /> : <FaBars />}
      </button>

      <aside className={`dashboard-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <h2>AURA</h2>
        </div>
        <ul className="sidebar-menu">
          <li>
            <Link to="/dashboard" onClick={toggleSidebar}>
              <FaTachometerAlt className="sidebar-icon" /> Dashboard
            </Link>
          </li>
          <li>
            <Link to="/dashboard/my-dish-orders" onClick={toggleSidebar}>
              <FaUtensils className="sidebar-icon" /> My Dish Orders
            </Link>
          </li>
          <li>
            <Link to="/dashboard/my-orders" onClick={toggleSidebar}>
              <FaBoxOpen className="sidebar-icon" /> My Package Orders
            </Link>
          </li>
          <li>
            <Link to="/dashboard/service-bookings" onClick={toggleSidebar}>
              <FaConciergeBell className="sidebar-icon" /> Services Bookings
            </Link>
          </li>
          <li>
            <Link to="/dashboard/favorites" onClick={toggleSidebar}>
              <FaStar className="sidebar-icon" /> Favorites
            </Link>
          </li>
          <li>
            <Link to="/dashboard/my-account" onClick={toggleSidebar}>
              <FaUser className="sidebar-icon" /> Account
            </Link>
          </li>
          <li>
            <Link to="/dashboard/messages" onClick={toggleSidebar}>
              <FaEnvelope className="sidebar-icon" /> Messages
            </Link>
          </li>
          <li>
            <Link to="/dashboard/shipping-address" onClick={toggleSidebar}>
              <FaMapMarkerAlt className="sidebar-icon" /> Shipping Address
            </Link>
          </li>
          <li>
            <Link to="/dashboard/notification" onClick={toggleSidebar}>
              <FaBell className="sidebar-icon" /> Notification
            </Link>
          </li>
          <li>
            <Link to="/dashboard/support" onClick={toggleSidebar}>
              <FaHeadset className="sidebar-icon" /> Support
            </Link>
          </li>
        </ul>
      </aside>

      {isSidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}
    </div>
  );
}
