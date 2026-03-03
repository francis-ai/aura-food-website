import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCreditCard, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Checkout() {
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: ''
  });

  useEffect(() => {
    if (paymentSuccess) {
      const timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 100 : prev + 10));
      }, 500);
      return () => clearInterval(timer);
    }
  }, [paymentSuccess]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {!paymentSuccess ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-md mx-auto bg-white rounded-xl p-8 shadow-lg"
        >
          <div className="text-center mb-6">
            <FontAwesomeIcon 
              icon={faCreditCard} 
              className="text-4xl text-dark-blue mb-4"
            />
            <h1 className="text-2xl font-bold text-gray-800">Payment Details</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number
              </label>
              <input
                type="text"
                placeholder="4242 4242 4242 4242"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-dark-blue"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-dark-blue"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  placeholder="123"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-dark-blue"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-dark-blue text-white py-3 rounded-lg hover:bg-opacity-90 transition-all flex items-center justify-center"
            >
              {isProcessing ? (
                <LoadingSpinner />
              ) : (
                'Pay Now'
              )}
            </button>
          </form>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center max-w-md mx-auto"
        >
          <div className="text-6xl mb-4 text-green-500">
            <FontAwesomeIcon icon={faCheckCircle} />
          </div>
          <h2 className="text-2xl font-bold mb-4">Payment Successful!</h2>
          <p className="text-lg text-gray-600 mb-8">
            Your order is being prepared with care!
          </p>

          <div className="animate-pulse">
            <div className="processing-bar mb-4">
              <div 
                className="processing-progress"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500">
              {progress < 100 ? 'Preparing your order...' : 'Order ready for delivery!'}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}