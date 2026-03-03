import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaWhatsapp, FaPhone, FaUtensils, FaMoon, FaSun, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';
import AuraLogo from '../assets/aura_main.png';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading, logout } = useAuth();
  const [packages, setPackages] = useState([]);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const toggleMenu = () => setMenuOpen(prev => !prev);

  useEffect(() => {
    // Fetch packages for the dropdown
    axios.get("http://localhost:5000/api/users/packages")
      .then(res => setPackages(res.data))
      .catch(err => console.log("Error fetching packages:", err));
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/users/dish-categories');
        setCategories(res.data);
      } catch (err) {
        console.error("Failed to fetch categories", err);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (loading) return null;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo-container">
          <Link to="/home" className="navbar-logo">
            <img src={AuraLogo} alt="Aura Logo" className="aura-logo" style={{ height: '50px' }} />
          </Link>
          <FaUtensils className="restaurant-icon" />
        </div>

        {/* Mobile Toggle Icon */}
        <div className="menu-icon" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <div className="navbar-inner">
          {/* <li className="navbar-item dropdown">
            <Link to="/dishes" className="navbar-link">Dishes</Link>
            <ul className="dropdown-menu">
              <li className="dropdown-item nested-dropdown">
                <Link to="/dishes/breakfast" className="dropdown-link">Breakfast</Link>
                <ul className="nested-menu">
                  <li>
                    <Link to="/dishes/breakfast/continental" className="dropdown-link">Continental</Link>
                  </li>
                  <li>
                    <Link to="/dishes/breakfast/local" className="dropdown-link">Local</Link>
                  </li>
                </ul>
              </li>
              <li className="dropdown-item nested-dropdown">
                <Link to="/dishes/lunch" className="dropdown-link">Lunch</Link>
                <ul className="nested-menu">
                  <li>
                    <Link to="/dishes/lunch/buffet" className="dropdown-link">Buffet</Link>
                  </li>
                  <li>
                    <Link to="/dishes/lunch/a-la-carte" className="dropdown-link">A la Carte</Link>
                  </li>
                </ul>
              </li>
              <li className="dropdown-item nested-dropdown">
                <Link to="/dishes/dinner" className="dropdown-link">Dinner</Link>
                <ul className="nested-menu">
                  <li>
                    <Link to="/dishes/dinner/family-meal" className="dropdown-link">Family Meal</Link>
                  </li>
                  <li>
                    <Link to="/dishes/dinner/specials" className="dropdown-link">Specials</Link>
                  </li>
                </ul>
              </li>
              <li className="dropdown-item nested-dropdown">
                <Link to="/dishes/nigerian" className="dropdown-link">Nigerian Dish</Link>
                <ul className="nested-menu">
                  <li>
                    <Link to="/dishes/nigerian/jollof-rice" className="dropdown-link">Jollof Rice</Link>
                  </li>
                  <li>
                    <Link to="/dishes/nigerian/egusi" className="dropdown-link">Egusi</Link>
                  </li>
                </ul>
              </li>
              <li className="dropdown-item nested-dropdown">
                <Link to="/dishes/asian" className="dropdown-link">Asian Dish</Link>
                <ul className="nested-menu">
                  <li>
                    <Link to="/dishes/asian/sushi" className="dropdown-link">Sushi</Link>
                  </li>
                  <li>
                    <Link to="/dishes/asian/noodles" className="dropdown-link">Noodles</Link>
                  </li>
                </ul>
              </li>
              <li className="dropdown-item nested-dropdown">
                <Link to="/dishes/european" className="dropdown-link">European Dish</Link>
                <ul className="nested-menu">
                  <li>
                    <Link to="/dishes/european/pasta" className="dropdown-link">Pasta</Link>
                  </li>
                  <li>
                    <Link to="/dishes/european/pizza" className="dropdown-link">Pizza</Link>
                  </li>
                </ul>
              </li>
              <li className="dropdown-item nested-dropdown">
                <Link to="/dishes/african" className="dropdown-link">African Dish</Link>
                <ul className="nested-menu">
                  <li>
                    <Link to="/dishes/african/suya" className="dropdown-link">Suya</Link>
                  </li>
                  <li>
                    <Link to="/dishes/african/fufu" className="dropdown-link">Fufu</Link>
                  </li>
                </ul>
              </li>
            </ul>
          </li> */}
          <li className="navbar-item dropdown">
            <span className="navbar-link">Dishes</span>
            <ul className="dropdown-menu">
              {categories.length > 0 ? (
                categories.map((cat, index) => (
                  <li key={index} className="dropdown-item nested-dropdown">
                    <Link
                      to={`/dishes/${encodeURIComponent(cat.category)}`}
                      className="dropdown-link"
                    >
                      {cat.category}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="dropdown-item">
                  <span className="dropdown-link">No categories yet</span>
                </li>
              )}
            </ul>
          </li>


          <li className="navbar-item dropdown">
            <span className="navbar-link">Packages</span>
            <ul className="dropdown-menu">
              {packages.length > 0 ? (
                packages.map(pkg => (
                  <li key={pkg.id} className="dropdown-item nested-dropdown">
                    <Link
                      to={`/package-detail/${pkg.id}`}
                      className="dropdown-link"
                    >
                      {pkg.package_name}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="dropdown-item">
                  <span className="dropdown-link">No packages yet</span>
                </li>
              )}
            </ul>
          </li>
          <li className="navbar-item">
            <Link to="/services" className="navbar-link">Services</Link>
          </li>

          <li className="navbar-item">
            <Link to="/about-us" className="navbar-link">About us</Link>
          </li>
          <li className="navbar-item">
            <Link to="/faq" className="navbar-link">FAQs</Link>
          </li>
          <li className="navbar-item dropdown">
            <Link to="/contact" className="navbar-link">Contact Us</Link>
            <ul className="dropdown-menu">
              <li>
                <Link to="/contact/whatsapp" className="dropdown-link">
                  <FaWhatsapp className="icon" /> WhatsApp
                </Link>
              </li>
              <li>
                <Link to="/contact/call" className="dropdown-link">
                  <FaPhone className="icon" /> Call
                </Link>
              </li>
            </ul>
          </li>

          {/* Show Register/Login if not logged in */}
          {!user && (
            <>
              <li className="navbar-item">
                <Link to="/register" className="navbar-link">Register</Link>
              </li>
              <li className="navbar-item">
                <Link to="/login" className="navbar-link">Login</Link>
              </li>
            </>
          )}

          {/* Show user fullname and dropdown if logged in */}
          {user && (
            <li className="navbar-item dropdown">
              <button className="navbar-profile">
                <FaUser className="profile-icon" />
                {user.fullname}
              </button>
              <ul className="dropdown-menu">
                <li>
                  <Link to="/my-cart" className="dropdown-link">My Cart</Link>
                </li>
                <li>
                  <Link to="/dashboard" className="dropdown-link">My Account</Link>
                </li>
                <li>
                  <Link to="/logout" onClick={handleLogout} className="dropdown-link">Logout</Link>
                </li>
              </ul>
            </li>
          )}

          <li className="navbar-item">
            <button onClick={toggleDarkMode} className="dark-mode-toggle">
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>
          </li>
          </div>
        </ul>
      </div>
    </nav>
  );
}
