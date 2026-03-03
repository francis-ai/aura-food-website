import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/aura_main.png';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/home'), 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-screen bg-gradient-to-br from-[#0a192f] via-[#0a2342] to-[#1a365d] h-screen flex flex-col items-center justify-center overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 bg-gold/10 rounded-full blur-xl"
            initial={{
              scale: 0,
              opacity: 0,
              x: Math.random() * 100 - 50,
              y: Math.random() * 100 - 50
            }}
            animate={{
              scale: 1,
              opacity: 0.1,
              rotate: 360
            }}
            transition={{
              duration: 40 + i * 5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-20 flex flex-col items-center"
      >
        {/* Animated Logo Orb */}
        <motion.div
          className="relative mb-12"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
        >
          <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-full animate-pulse" />
          <motion.div
            className="w-64 h-64 rounded-full bg-gradient-to-br from-gold via-amber-400 to-gold flex items-center justify-center shadow-2xl"
            animate={{
              rotate: [0, 15, -15, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <motion.img
              src={logo}
              alt="Aura Logo"
              className="w-3/4 h-3/4"
              animate={{
                rotate: [0, -15, 15, 0],
                scale: [1, 0.95, 1]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </motion.div>

        {/* Dynamic Tagline */}
        <motion.div
          className="text-center mb-16 space-y-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.h1
            className="text-6xl font-playfair font-bold text-gold mb-4 tracking-tighter"
            animate={{ letterSpacing: ['-0.05em', '0em', '-0.05em'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            
          </motion.h1>
          
          <motion.div
            className="flex items-center justify-center space-x-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="h-px bg-gold/50 w-24" />
            <p className="text-2xl text-white font-light italic">
              Culinary Excellence Delivered
            </p>
            <div className="h-px bg-gold/50 w-24" />
          </motion.div>
        </motion.div>

        {/* Premium Progress Indicator */}
        <motion.div
          className="w-96 bg-gray-800/50 rounded-full h-4 mb-12 overflow-hidden backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-gold via-amber-400 to-gold relative"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 4, ease: 'linear' }}
          >
            <div className="absolute inset-0 bg-white/10 animate-shimmer" />
          </motion.div>
        </motion.div>

        {/* Animated Loading State */}
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.p
            className="text-gold font-semibold text-xl tracking-wider"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Crafting Your Experience
          </motion.p>
          
          <div className="flex justify-center space-x-3">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-3 h-3 bg-gold rounded-full"
                animate={{
                  y: [0, -15, 0],
                  scale: [1, 1.4, 1],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.2,
                  repeat: Infinity
                }}
              />
            ))}
          </div>
          
          <motion.p
            className="text-white/80 text-sm font-light max-w-md"
            animate={{ x: [-5, 5, -5] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            Connecting you with the finest culinary experiences in your city
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Animated Footer Badges */}
      <motion.div
        className="absolute bottom-8 left-8 right-8 flex justify-between text-white/40 text-sm"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="flex items-center space-x-2"
          animate={{ x: [-5, 5, -5] }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          <span className="text-gold">✦</span>
          <span>Timely Delivery Guaranteed</span>
        </motion.div>
        
        <motion.div
          className="flex items-center space-x-2"
          animate={{ x: [5, -5, 5] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        >
          <span className="text-gold">★★★★★</span>
          <span>5-Star Rated Service</span>
        </motion.div>
      </motion.div>
    </div>
  );
}