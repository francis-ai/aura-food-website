import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Checkout() {
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlePayment = async () => {
    // Simulate payment processing
    setTimeout(() => {
      setPaymentSuccess(true);
    }, 1000); // Fake delay
  };

  useEffect(() => {
    let interval;
    if (paymentSuccess && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 5;
        });
      }, 200);
    }
    return () => clearInterval(interval);
  }, [paymentSuccess, progress]);

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center items-center">
      {!paymentSuccess ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white p-6 rounded-lg shadow-md w-full max-w-md text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Checkout</h2>
          <button
            onClick={handlePayment}
            className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
          >
            Pay Now
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center bg-white p-6 rounded-lg shadow-md w-full max-w-md"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold mb-4">Payment Successful!</h2>
          <div className="animate-pulse mb-4">
            <p className="text-lg">Your food is being prepared!</p>
          </div>
          <div className="flex justify-center items-center">
            <div className="w-32 h-2 bg-gray-300 rounded-full overflow-hidden">
              <div
                className="h-full bg-yellow-500 transition-all duration-200"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
