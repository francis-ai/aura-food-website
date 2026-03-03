import { AnimatePresence, motion } from 'framer-motion';

export default function CartSidebar({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          className="fixed top-0 right-0 w-96 h-full bg-white shadow-xl p-6"
        >
          {/* Cart items and checkout button */}
        </motion.div>
      )}
    </AnimatePresence>
  );
}