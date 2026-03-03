import { Link } from 'react-router-dom';
import { 
  // FaWhatsapp,  
  // FaPhone, 
  // FaUtensils, 
  // FaMoon, 
  // FaSun, 
  // FaUser, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn 
} from 'react-icons/fa';
// import { useState, useEffect } from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <h3 className="footer-logo">AURA</h3>
          <p className="footer-tagline">Fast &amp; Reliable Food Delivery</p>
        </div>

        <div className="footer-links">
          <h4 className="footer-title">Quick Links</h4>
          <ul className="footer-list">
            <li>
              <Link to="/landing" className="footer-link">Landing Page</Link>
            </li>
            <li>
              <Link to="/about" className="footer-link">About Us</Link>
            </li>
            <li>
              <Link to="/careers" className="footer-link">Careers</Link>
            </li>
            <li>
              <Link to="/blog" className="footer-link">Blog</Link>
            </li>
          </ul>
        </div>

        <div className="footer-support">
          <h4 className="footer-title">Support</h4>
          <ul className="footer-list">
            <li>
              <Link to="/faq" className="footer-link">FAQ</Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link">Contact</Link>
            </li>
            <li>
              <Link to="/privacy" className="footer-link">Privacy Policy</Link>
            </li>
          </ul>
        </div>

        <div className="footer-areas">
          <h4 className="footer-title">Areas Covered in Lagos</h4>
          <ul className="footer-list">
            <li><Link to="/areas/ikeja" className="footer-link">Ikeja</Link></li>
            <li><Link to="/areas/victoria-island" className="footer-link">Victoria Island</Link></li>
            <li><Link to="/areas/lekki" className="footer-link">Lekki</Link></li>
            <li><Link to="/areas/surulere" className="footer-link">Surulere</Link></li>
            <li><Link to="/areas/yaba" className="footer-link">Yaba</Link></li>
            <li><Link to="/areas/ikoyi" className="footer-link">Ikoyi</Link></li>
            <li><Link to="/areas/oshodi" className="footer-link">Oshodi</Link></li>
          
          </ul>
        </div>

        <div className="footer-social">
          <h4 className="footer-title">Connect With Us</h4>
          <ul className="footer-social-list">
            <li>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-social-link">
                <FaFacebookF /> Facebook
              </a>
            </li>
            <li>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-social-link">
                <FaTwitter /> Twitter
              </a>
            </li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social-link">
                <FaInstagram /> Instagram
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer-social-link">
                <FaLinkedinIn /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} AURA. All rights reserved.</p>
      </div>

      {/* Floating FAQ Bot */}
      <div className="faq-bot" id="faqBot">
        <button
          className="faq-bot-btn"
          onClick={() => {
            const faqChat = document.getElementById('faqChat');
            faqChat.classList.toggle('open');
          }}
        >
          FAQ
        </button>
        <div className="faq-chat" id="faqChat">
          <div className="faq-chat-header">Ask your question</div>
          <div className="faq-chat-body">
            <p className="faq-chat-message">How can we help you?</p>
          </div>
          <div className="faq-chat-footer">
            <input type="text" placeholder="Type your question..." className="faq-chat-input" />
            <button className="faq-chat-send">Send</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
