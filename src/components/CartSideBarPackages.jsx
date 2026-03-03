// components/CartSidebar.js
import React from 'react';
import './CartSideBarPackages.css';

const CartSidebarPackages = ({ isOpen, onClose, cartItems }) => {
  return (
    <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h3>Your Cart</h3>
        <button onClick={onClose}>&times;</button>
      </div>
      <div className="cart-body">
        {cartItems.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} className="cart-item">
              <p>{item.name}</p>
              <p>${item.price}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CartSidebarPackages;
