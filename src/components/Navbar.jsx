import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const { user, logout } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-8'}`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="text-2xl font-display font-bold tracking-[0.2em] text-white uppercase group">
            F T <span className="text-demigod-500 group-hover:text-glow transition-all duration-300">DEMIGODS</span>
          </Link>

          <div className="hidden md:flex space-x-12 text-sm font-medium tracking-wide">
            {['Home', 'Shop', 'Collections', 'About'].map((item) => (
              <Link key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="hover:text-demigod-500 transition-colors relative group uppercase text-xs tracking-[0.15em]">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-px bg-demigod-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-8">
            <div className="relative">
              <button 
                className="hover:text-demigod-500 transition-colors flex items-center gap-2"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <User size={20} strokeWidth={1.5} className={user ? "text-demigod-500" : ""} />
                {user && <span className="hidden md:inline text-[10px] uppercase tracking-wider">{user.name.split(' ')[0]}</span>}
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-48 bg-[#0A0A0A] border border-white/10 shadow-2xl z-50"
                  >
                    <div className="py-2">
                       {user ? (
                         <>
                            <Link to="/account" onClick={() => setIsProfileOpen(false)} className="block px-6 py-3 text-xs uppercase tracking-widest hover:bg-white/5 hover:text-demigod-500 transition-colors text-white/70">
                               My Account
                            </Link>
                            <Link to="/orders" onClick={() => setIsProfileOpen(false)} className="block px-6 py-3 text-xs uppercase tracking-widest hover:bg-white/5 hover:text-demigod-500 transition-colors text-white/70">
                               Orders
                            </Link>
                            <div className="h-px bg-white/5 my-1" />
                            <button 
                                onClick={() => { logout(); setIsProfileOpen(false); }} 
                                className="block w-full text-left px-6 py-3 text-xs uppercase tracking-widest hover:bg-white/5 hover:text-red-500 transition-colors text-white/70"
                            >
                               Sign Out
                            </button>
                         </>
                       ) : (
                         <>
                            <Link to="/login" onClick={() => setIsProfileOpen(false)} className="block px-6 py-3 text-xs uppercase tracking-widest hover:bg-white/5 hover:text-demigod-500 transition-colors text-white/70">
                               Sign In
                            </Link>
                            <Link to="/register" onClick={() => setIsProfileOpen(false)} className="block px-6 py-3 text-xs uppercase tracking-widest hover:bg-white/5 hover:text-demigod-500 transition-colors text-white/70">
                               Create Account
                            </Link>
                         </>
                       )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button 
              className="hover:text-demigod-500 transition-colors relative group"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className={`absolute -top-1 -right-1 bg-demigod-500 text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold transition-opacity ${cartCount > 0 ? 'opacity-100' : 'opacity-0'}`}>
                {cartCount}
              </span>
            </button>
            <button className="md:hidden hover:text-demigod-500 transition-colors" onClick={() => setIsOpen(true)}>
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[60] flex flex-col items-center justify-center space-y-8"
          >
            <button className="absolute top-8 right-8 text-white/50 hover:text-demigod-500 transition-colors" onClick={() => setIsOpen(false)}>
              <X size={32} strokeWidth={1} />
            </button>
            {['Home', 'Shop', 'Collections', 'About'].map((item, index) => (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                key={item}
              >
                <Link 
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} 
                  className="text-4xl font-display uppercase tracking-[0.2em] hover:text-demigod-500 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
