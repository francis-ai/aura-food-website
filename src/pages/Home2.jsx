import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { FaTimes, FaPlus, FaMinus, FaShoppingCart } from 'react-icons/fa';
import { useNavigate, Link} from 'react-router-dom';
import DishCard from '../components/DishCard';
import './Home.css';
import { useAuth } from '../context/AuthContext'; 

// Re-create simple Button, Input, and Label components.
const Button = ({ children, className, onClick, variant, size, type, ...props }) => (
  <button
    type={type}
    className={`
      ${variant === 'ghost' ? 'text-gray-500 hover:text-gray-900' : ''}
      ${size === 'icon' ? 'p-0 rounded-full' : ''}
      ${className}
    `}
    onClick={onClick}
    {...props}
  >
    {children}
  </button>
);

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // === State Management ===
  const [cart, setCart] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [suggestedDish, setSuggestedDish] = useState(null);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showPayNow, setShowPayNow] = useState(false); 
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [countdown, setCountdown] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const dishesPerPage = 3;



  // === Fetch Dishes ===
  useEffect(() => {
    axios.get('http://localhost:5000/api/users/dishes')
      .then(res => setDishes(res.data.dishes))
      .catch(err => console.error('❌ Failed to fetch dishes:', err));
  }, []);

  // === Suggest a Dish Not in Cart ===
  useEffect(() => {
  const generateSuggestedDish = () => {
    if (dishes.length === 0) return;

    const cartIds = cart.map(item => item.id);
    const available = dishes.filter(d => !cartIds.includes(d.id));

    if (available.length === 0) {
      setSuggestedDish(null);
      return;
    }

    const randomDish = available[Math.floor(Math.random() * available.length)];
    setSuggestedDish(randomDish);
  };

  generateSuggestedDish();
  }, [cart, dishes]);


  // === Handle Countdown Timer ===
  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => setCountdown(prev => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  // === Cart Actions ===
  const handleAddToCart = (dish) => {
    setCart(prev => {
      const found = prev.find(item => item.id === dish.id);
      return found
        ? prev.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...prev, { ...dish, quantity: 1 }];
    });
  };

  const updateCartItemQuantity = (id, quantity) => {
    setCart(prev =>
      prev
        .map(item => item.id === id ? { ...item, quantity } : item)
        .filter(item => item.quantity > 0)
    );
  };

  useEffect(() => {
    if (cart.length > 0) setCheckoutOpen(true);
  }, [cart]);

  const toggleCheckout = () => setCheckoutOpen(prev => !prev);

  // === Checkout and Payment ===
  const calculateSubtotal = () => cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const calculateTotal = () => calculateSubtotal() + 650;

  const handleConfirmDetails = () => {
    if (!user) {
      setCheckoutMessage("🚫 Please login to proceed with payment.");
      navigate('/login');
      return;
    }

    if (!deliveryLocation || !phoneNumber || cart.length === 0) {
      setCheckoutMessage("⚠️ Please complete all required fields before continuing.");
      return;
    }

    setCheckoutMessage('');
    setShowPayNow(true);
  };

  const handleLogAndProceed = () => {
    const paystackHandler = window.PaystackPop.setup({
      key: 'pk_test_5624a1b37a80ce2f38d7d2da8e5d02a2a405d8de',
      email: user.email,
      amount: calculateTotal() * 100,
      currency: "NGN",
      ref: '' + Math.floor(Math.random() * 1000000000 + 1),
      metadata: {
        custom_fields: [
          { display_name: "Phone Number", variable_name: "phone_number", value: phoneNumber },
          { display_name: "Delivery Location", variable_name: "delivery_location", value: deliveryLocation }
        ]
      },
      callback: function (response) {
        const orderData = {
          user_id: user.id,
          reference: response.reference,
          items: cart.map(item => `${item.dish_name} - ${item.quantity}`).join(', '),
          delivery_location: deliveryLocation,
          phone_number: phoneNumber,
          subtotal: calculateSubtotal(),
          delivery_fee: 650,
          total: calculateTotal(),
          payment_status: "paid",
          order_status: "pending"
        };

        fetch('http://localhost:5000/api/users/place-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        })
          .then(res => res.json())
          .then(data => {
            if (data.order_no) {
              setSuccessMessage(`🎉 Order confirmed! Order No: ${data.order_no}`);
            }
          })
          .catch(err => {
            console.error('❌ Failed to save order:', err);
            alert('⚠️ Payment went through but saving your order failed. Please contact support.');
          })
          .finally(() => {
            setCart([]);
            setPhoneNumber('');
            setDeliveryLocation('');
            setCountdown(2700);
            setShowPayNow(false);
          });
      },
      onClose: function () {
        alert('❌ Payment cancelled or failed.');
      }
    });

    paystackHandler.openIframe();
  };

  const filteredDishes = dishes.filter(dish =>
    dish.dish_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const indexOfLastDish = currentPage * dishesPerPage;
  const indexOfFirstDish = indexOfLastDish - dishesPerPage;
  const currentDishes = filteredDishes.slice(indexOfFirstDish, indexOfLastDish);

  const totalPages = Math.ceil(filteredDishes.length / dishesPerPage);




  return (
    <div className="home">
      <section id="dishesSection" className="dishes-section">
        <div className="container">
          <h2 className="section-title">Popular Nigerian Dishes</h2>

          <div className="dishes-grid">
            {currentDishes.map(dish => (
              <motion.div
                key={dish.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <DishCard dish={dish} onAdd={() => handleAddToCart(dish)} />
              </motion.div>
            ))}
          </div>

          <div className="pagination-controls" style={{ textAlign: 'center', marginTop: '20px' }}>
            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1}>
              Previous
            </button>
            <span style={{ margin: '0 10px' }}>Page {currentPage} of {totalPages}</span>
            <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages}>
              Next
            </button>
          </div>
        </div>
      </section>


      <AnimatePresence>
        {isCheckoutOpen && (
          <motion.aside
            className="checkout-sidebar"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5 }}
          >
            <div className="checkout-header">
              <h3 className="text-lg font-semibold">
                <FaShoppingCart className="inline-block mr-2" size={20} />
                Your Cart
              </h3>
              <Button variant="ghost" size="icon" onClick={toggleCheckout} className="close-btn">
                <FaTimes size={20} />
              </Button>
            </div>
            <div className="checkout-content">
              {cart.length === 0 ? (
                <div className="empty-cart flex flex-col items-center justify-center">
                  <FaShoppingCart className="cart-icon text-gray-400" size={48} />
                  <p className="text-gray-500 mt-4">Your cart is empty</p>
                </div>
              ) : (
                <motion.ul
                  className="space-y-4"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.2,
                      },
                    },
                  }}
                >
                  {cart.map((item) => (
                    <motion.li
                      key={item.id}
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      className="flex items-center justify-between border-b pb-4"
                    >
                      <div className="item-info flex-1">
                        <h4 className="item-name font-medium">{item.dish_name}</h4>
                        <p className="text-gray-500 text-sm">₦{item.price}</p>
                        <div className="quantity-controls flex items-center mt-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                            className="h-7 w-7"
                          >
                            <FaMinus size={12} />
                          </Button>
                          <span className="mx-2 text-sm">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                            className="h-7 w-7"
                          >
                            <FaPlus size={12} />
                          </Button>
                        </div>
                      </div>
                      <div className="item-price font-semibold">
                        ₦{item.price * item.quantity}
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              )}
              {/* Suggested Dish Section */}
              {suggestedDish && (
                <div className="suggested-dish bg-yellow-50 p-4 rounded mt-4 shadow">
                  <h4 className="text-sm font-semibold mb-2">You might also like</h4>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{suggestedDish.dish_name}</p>
                      <p className="text-sm text-gray-500">₦{suggestedDish.price}</p>
                    </div>
                    <Button
                      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      onClick={() => handleAddToCart(suggestedDish)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              )}

            </div>
            {successMessage && <p className="bg-green-100 p-4 rounded shadow mt-4 text-green-800 font-medium">{successMessage}</p>}
            {countdown !== null && countdown > 0 && (
              
              <div className="bg-green-100 p-4 rounded shadow mt-4 text-green-800 font-medium">
                🚚 Your order is on the way! Estimated delivery time: <strong>{formatTime(countdown)}</strong>
              </div>
            )}

            {(countdown === null || countdown === 0) && (
              <div className="checkout-footer">
                <div className="subtotal-section border-b pb-2 mb-2">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Subtotal:</span>
                    <span className="font-semibold">₦{calculateSubtotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Delivery Fee:</span>
                    <span className="font-semibold">₦650</span>
                  </div>
                </div>

                <div className="total-section flex justify-between mb-4">
                  <span className="text-lg font-bold">Total:</span>
                  <span className="text-lg font-semibold">₦{calculateTotal()}</span>
                </div>

                <div className="delivery-details">
                  <form>
                    <input
                      type="text"
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      placeholder="Enter delivery location"
                    />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Enter phone number"
                    />
                  </form>
                </div>
                {checkoutMessage && (
                  <p className="checkout-message">{checkoutMessage}</p>
                )}

                <button
                  className="checkout-btn"
                  onClick={handleConfirmDetails}
                >
                  Confirm Order Details
                </button>

                {showPayNow && (
                  <button
                    className="checkout-btn"
                    onClick={handleLogAndProceed}
                  >
                    Pay Now
                  </button>
                )}

                {!user && !showPayNow && (
                  <div className="login-warning">
                    You must <Link to="/login" className="text-blue-600">log in</Link> or <Link to="/register"  className="text-blue-600">create an account</Link> to place an order.
                  </div>
                )}
              </div>
            )}

          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}