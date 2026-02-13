import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
  const drawerRef = useRef(null);

  // Close when clicking outside
  const handleBackdropClick = (e) => {
    if (drawerRef.current && !drawerRef.current.contains(e.target)) {
      setIsCartOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleBackdropClick}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] cursor-pointer"
          />

          {/* Drawer */}
          <motion.div 
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0A0A0A] border-l border-white/10 z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="font-display text-xl uppercase tracking-widest text-white">Your Cart</h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-white/50 hover:text-demigod-500 transition-colors"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-white/40 text-sm tracking-wider uppercase">Your cart is empty, Demigod.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="border-b border-demigod-500 text-demigod-500 text-xs tracking-widest uppercase pb-1 hover:text-white hover:border-white transition-all"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div 
                    key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex space-x-4"
                  >
                    <div className="w-20 h-24 bg-white/5 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-display uppercase tracking-wider text-sm text-white">{item.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                            className="text-white/30 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="text-xs text-white/50 mt-1 uppercase tracking-wider">
                          {item.selectedSize} / {item.selectedColor}
                        </p>
                      </div>

                      <div className="flex justify-between items-end">
                        <div className="flex items-center space-x-3 border border-white/10 px-2 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, -1)}
                            className="text-white/50 hover:text-demigod-500 disabled:opacity-30"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, 1)}
                            className="text-white/50 hover:text-demigod-500"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <p className="font-medium text-demigod-400">₹{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0A0A0A]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-white/60 uppercase text-xs tracking-widest">Subtotal</span>
                  <span className="text-xl font-display text-demigod-500">₹{cartTotal.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-white/40 mb-6 text-center uppercase tracking-wider">
                  Shipping & taxes calculated at checkout
                </p>
                <Link 
                  to="/checkout" 
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full bg-demigod-500 text-black text-center py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
