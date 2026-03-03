import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './PackageDetail.css';
import { useAuth } from '../context/AuthContext'; 

const PackageDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const [dishes, setDishes] = useState([]);
  const [pkg, setPkg] = useState(null);
  const [total, setTotal] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedDish, setSelectedDish] = useState(null);
  const [dishQuantity, setDishQuantity] = useState(1);
  const [shippingAddress, setShippingAddress] = useState(null);
  // const [quantity, setQuantity] = useState(1);
  const [newAddress, setNewAddress] = useState({
    address: '',
    state: '',
    city: '',
    phone: ''
  });
  const [selectedAddressMethod, setSelectedAddressMethod] = useState(null);
  const [proceedCheckout, setProceedCheckout] = useState(false);
  const [note, setNote] = useState('');
  const [dateNeeded, setDateNeeded] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [deliveryFee, setDeliveryFee] = useState(0);
  // const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const itemsPerPage = 4;

  
  // Inside your component:
  useEffect(() => {
    setTotalAmount(Number(total) + Number(deliveryFee));
  }, [total, deliveryFee]);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/get-delivery-fee');
        setLocations(res.data);
      } catch (error) {
        console.error('Failed to load locations', error);
      }
    };

    fetchLocations();
  }, []);

  useEffect(() => {
  const fetchPackage = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/users/packages/${id}`);
      setPkg(res.data.package);
      setDishes(res.data.dishes);
      setTotal(res.data.package.price); // set initial total
      setLoading(false);
    } catch (err) {
      console.error('Error fetching package:', err);
      setLoading(false);
    }
  };

  fetchPackage();
}, [id]);


  useEffect(() => {
    if (!user || !user.id) return;

    axios.get(`http://localhost:5000/api/users/shipping-address/${user.id}`, {
      withCredentials: true,
    })
      .then(res => {
        setShippingAddress(res.data.shipping || res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching shipping address:', err.response?.data || err.message);
        setShippingAddress(null);
        setLoading(false);
      });
  }, [user]);

  useEffect(() => {
    if (selectedDish && dishQuantity) {
      setTotal(selectedDish.price * dishQuantity);
    }
  }, [selectedDish, dishQuantity]);

  const handlePayment = () => {
    if (!user) {
      navigate('/login');
    } else {
      handleOrderAndPayment();
    }
  };

  const handleOrderAndPayment = () => {
    const orderData = {
      package_id: pkg?.id || pkg?.package_id,
      package_name: pkg?.package_name,

      // Selected dish info
      dish_id: selectedDish?.id,
      dish_name: selectedDish?.dish_name,
      dish_price: selectedDish?.price,
      quantity: dishQuantity, // renamed to match backend requirement
      selected_location: selectedLocation,
      delivery_fee: deliveryFee,
      total_amount: totalAmount,

      use_saved_address: selectedAddressMethod === 'shipping',
      delivery_address: selectedAddressMethod === 'new' ? newAddress.address : shippingAddress?.user_s_address || '',
      delivery_state: selectedAddressMethod === 'new' ? newAddress.state : shippingAddress?.user_s_state || '',
      delivery_city: selectedAddressMethod === 'new' ? newAddress.city : shippingAddress?.user_s_city || '',
      delivery_phone: selectedAddressMethod === 'new' ? newAddress.phone : shippingAddress?.user_s_phone || '',
      note,
      date_needed: dateNeeded,
    };

    const paystackHandler = window.PaystackPop.setup({
      key: 'pk_test_5624a1b37a80ce2f38d7d2da8e5d02a2a405d8de',
      email: user?.email || "guest@example.com",
      amount: total * 100,
      currency: "NGN",
      ref: '' + Math.floor(Math.random() * 1000000000 + 1),

      callback: function (response) {
        const finalOrder = {
          ...orderData,
          reference: response.reference,
          payment_status: 'paid'
        };

        // Debug log (optional, can keep or remove)
        console.log("📦 Final Order Data:", finalOrder);

        fetch('http://localhost:5000/api/users/order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(finalOrder)
        })
          .then(res => res.json())
          .then(data => {
            console.log("📥 Response from backend:", data);

            if (data.order_no) {
              setSuccessMessage(`🎉 Payment successful! Your Order No is ${data.order_no}`);
              setErrorMessage('');

              setTimeout(() => {
                window.location.href = '/dashboard/my-orders';
              }, 3000);
            } else {
              setSuccessMessage('');
              setErrorMessage('✅ Payment was successful, but order confirmation failed. Please contact support.');
              console.warn("⚠️ Backend response missing order_no:", data);
            }

            setNote('');
            setDateNeeded('');
          })
          .catch(async err => {
            const message = await err?.response?.text?.();
            setSuccessMessage('');
            setErrorMessage(`✅ Payment succeeded, but there was a problem placing your order. ${message || err.message}`);
            console.error("❌ Order submission error:", err);
          });
      },

      onClose: function () {
        setErrorMessage('❌ Payment was cancelled. Please try again if you wish to proceed.');
      }

    });

    paystackHandler.openIframe();
  };


  return (
   <div className="product-detail-wrapper">
      {pkg && (
        <div>
          <div className="package-banner bg-[#f0f4f8] border border-gray-200 rounded-lg p-6 mb-8 shadow-sm text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-[#1a365d] mb-2">
              {pkg.package_name}
            </h1>
            <p className="type text-sm uppercase tracking-wide text-[#1a365d] font-semibold mb-1">
              {pkg.type}
            </p>
            <p className="description text-gray-700 text-base leading-relaxed max-w-2xl mx-auto">
              {pkg.description}
            </p>
          </div>

          {successMessage && (
            <div className="bg-green-100 text-green-800 px-4 py-3 rounded mb-4 text-sm">
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="bg-red-100 text-red-800 px-4 py-3 rounded mb-4 text-sm">
              {errorMessage}
            </div>
          )}


          <div className="pkg-dishes-section mt-8">
            <h2 className="text-2xl font-semibold text-[#1a365d] mb-4 border-b pb-2">
              🍽️ Select a Dish to Order
            </h2>

            {dishes.length === 0 ? (
              <p className="text-gray-600 italic">No dishes yet in this package category.</p>
            ) : (
              <>
                <div className="pkg-dish-cards grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dishes.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((dish, index) => (
                    <div
                      key={index}
                      className={`pkg-dish-card border p-4 rounded shadow-sm cursor-pointer hover:shadow-md transition-all duration-200 ${
                        selectedDish?.dish_id === dish.dish_id ? 'ring-2 ring-[#1a365d]' : ''
                      }`}
                      onClick={() => {
                        setSelectedDish(dish);
                        setDishQuantity(1);
                        setTotal(dish.price);
                      }}
                    >
                      {dish.image && (
                        <img
                          src={dish.image}
                          alt={dish.dish_name}
                          className="dish-card-img w-full h-32 object-cover rounded mb-2"
                        />
                      )}
                      <div className="dish-info">
                        <h4 className="font-bold text-lg">{dish.dish_name}</h4>
                        <p className="dish-price text-[#1a365d] font-semibold">₦{dish.price.toLocaleString()}</p>
                        <p className="dish-snippet text-sm text-gray-600">
                          {dish.description?.substring(0, 60)}...
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination Controls */}
                <div className="pagination-controls flex justify-between items-center mt-4">
                  <button
                    className="px-4 py-2 bg-gray-200 text-sm rounded disabled:opacity-50"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    ← Previous
                  </button>

                  <p className="text-sm text-gray-700">
                    Page {currentPage} of {Math.ceil(dishes.length / itemsPerPage)}
                  </p>

                  <button
                    className="px-4 py-2 bg-gray-200 text-sm rounded disabled:opacity-50"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, Math.ceil(dishes.length / itemsPerPage)))}
                    disabled={currentPage === Math.ceil(dishes.length / itemsPerPage)}
                  >
                    Next →
                  </button>
                </div>
              </>
            )}
          </div>

          {selectedDish && (
            <div className="pkg-dish-details-section mt-8 bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h3 className="text-xl font-semibold text-[#1a365d] mb-2">
                🥘 {selectedDish.dish_name}
              </h3>
              <p className="text-gray-700 mb-2">{selectedDish.description}</p>
              <p className="text-lg text-[#1a365d] font-medium mb-4">
                Unit Price: ₦{selectedDish.price.toLocaleString()}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                <div className="flex flex-col">
                  <label className="font-medium text-sm text-gray-600 mb-1">Quantity</label>
                  <input
                    type="number"
                    min={1}
                    className="border px-3 py-2 rounded w-24"
                    value={dishQuantity}
                    onChange={(e) => {
                      const qty = parseInt(e.target.value);
                      setDishQuantity(qty);
                      const newTotal = qty * Number(selectedDish.price);
                      setTotal(newTotal);
                      // No need to setTotalAmount here — handled by useEffect
                    }}
                  />
                </div>

                {/* Delivery Section */}
                <div className="mt-4">
                  <select
                    value={selectedLocation}
                    onChange={(e) => {
                      const loc = e.target.value;
                      setSelectedLocation(loc);
                      const feeObj = locations.find((l) => l.location === loc);
                      setDeliveryFee(Number(feeObj ? feeObj.amount : 0));
                      // No need to setTotalAmount here — handled by useEffect
                    }}
                    className="w-full mr-3 border rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Select Location --</option>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.location}>
                        {loc.location}
                      </option>
                    ))}
                  </select>

                  <div className="flex justify-between items-center">
                    <p className="text-lg font-bold text-gray-900">₦{Number(deliveryFee).toLocaleString()}</p>
                  </div>
                </div>

                <p className="text-md text-gray-800 mt-2 sm:mt-0">
                  <strong>Total:</strong> ₦{Number(totalAmount).toLocaleString()}
                </p>
              </div>


              {!proceedCheckout && (
                <button
                  className="primary-btn bg-[#1a365d] hover:bg-[#0a192f] text-white px-6 py-2 rounded shadow transition-all"
                  onClick={() => {
                    if (!user) {
                      alert("🚫 Please register or log in to proceed to checkout.");
                      navigate('/login');
                    } else {
                      setProceedCheckout(true);
                    }
                  }}
                >
                  Proceed to Checkout
                </button>
              )}
            </div>
          )}

          {successMessage && (
            <p className="bg-green-100 p-4 rounded shadow mt-4 text-green-800 font-medium">
              {successMessage}
            </p>
          )}

          <div className="checkout-section bg-white p-6 rounded-lg shadow-md mt-6">
            {proceedCheckout && (
              <div className="delivery-section">
                <h3 className="text-xl font-semibold text-[#1a365d] mb-4">Choose Address</h3>

                {loading ? (
                  <p className="text-gray-600">Loading...</p>
                ) : shippingAddress && shippingAddress.user_s_address ? (
                  <div className="shipping-info border p-4 rounded-md bg-[#f9fafb] mb-4">
                    <p><strong>Address:</strong> {shippingAddress.user_s_address}</p>
                    <p><strong>City:</strong> {shippingAddress.user_s_city}</p>
                    <p><strong>State:</strong> {shippingAddress.user_s_state}</p>
                    <p><strong>Phone:</strong> {shippingAddress.user_s_phone}</p>
                    <button
                      className="primary-btn mt-4"
                      onClick={() => setSelectedAddressMethod('shipping')}
                    >
                      Use This Shipping Address
                    </button>
                  </div>
                ) : (
                  <p className="text-gray-600">
                    No shipping address found.{' '}
                    <a href="/dashboard/my-account" className="text-[#648E87] underline">Add one here</a>.
                  </p>
                )}

                <hr className="my-6" />

                <button
                  className="primary-btn mb-4"
                  onClick={() => setSelectedAddressMethod('new')}
                >
                  Use New Address
                </button>

                {selectedAddressMethod === 'new' && (
                  <div className="new-address-form grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <input
                      type="text"
                      placeholder="Address"
                      value={newAddress.address}
                      onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                      className="border p-3 rounded"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="border p-3 rounded"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="border p-3 rounded"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={newAddress.phone}
                      onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                      className="border p-3 rounded"
                    />
                  </div>
                )}

                {selectedAddressMethod && (
                  <div className="final-step mt-4">
                    <textarea
                      placeholder="Leave a note (optional)"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full border p-3 rounded mb-4"
                    ></textarea>
                    
                    <label className="block mb-1 font-medium">Date Needed:</label>
                    <input
                      type="date"
                      className="border p-3 rounded mb-4 w-full"
                      value={dateNeeded}
                      onChange={(e) => setDateNeeded(e.target.value)}
                    />

                    <button className="primary-btn w-full" onClick={handlePayment}>
                      Proceed to Payment
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>

  );
};

export default PackageDetail;