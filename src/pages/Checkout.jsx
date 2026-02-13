import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [orderComplete, setOrderComplete] = useState(false);

    const [form, setForm] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        zip: '',
        country: 'India',
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvc: ''
    });

    const handleInputChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleNext = () => setStep(step + 1);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        setOrderComplete(true);
        clearCart();
    };

    if (orderComplete) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black text-white text-center p-6">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full border border-demigod-500/30 p-12 bg-white/5 backdrop-blur-sm shadow-[0_0_50px_rgba(212,175,55,0.1)] rounded-sm"
                >
                    <div className="flex justify-center mb-6 text-demigod-500 animate-pulse">
                        <CheckCircle size={64} strokeWidth={1} />
                    </div>
                    <h2 className="text-3xl font-display uppercase tracking-widest text-demigod-500 mb-4">Order Confirmed</h2>
                    <p className="text-white/60 text-sm tracking-wide mb-8">
                        Your myth is being forged. Check your email for the prophecy (tracking number).
                    </p>
                    <Link to="/" className="inline-block border-b border-demigod-500 text-demigod-500 pb-1 text-xs uppercase tracking-[0.2em] hover:text-white hover:border-white transition-all">
                        Return to Olympus
                    </Link>
                </motion.div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-white space-y-4">
                <p className="text-xl uppercase tracking-widest text-white/40">Your cart is empty.</p>
                <Link to="/shop" className="text-demigod-500 border-b border-demigod-500 pb-1 text-xs tracking-[0.2em]">Return to Shop</Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 text-white">
            
            {/* Order Summary (Sticky) */}
            <div className="order-2 lg:order-2 bg-white/5 p-8 h-fit border border-white/10 sticky top-32">
                <h3 className="font-display text-lg uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Order Summary</h3>
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                    {cart.map((item, i) => (
                        <div key={i} className="flex gap-4 items-center">
                            <div className="w-16 h-20 bg-gray-900 border border-white/10 flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-display text-sm tracking-wide uppercase">{item.name}</h4>
                                <p className="text-[10px] text-white/40 uppercase tracking-widest">
                                    {item.selectedSize} / {item.selectedColor} / x{item.quantity}
                                </p>
                            </div>
                            <span className="text-sm font-medium text-demigod-400">₹{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                    ))}
                </div>
                
                <div className="space-y-2 border-t border-white/10 pt-4 text-sm tracking-wide">
                    <div className="flex justify-between text-white/60">
                         <span>Subtotal</span>
                         <span>₹{cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-white/60">
                         <span>Shipping</span>
                         <span>Free</span>
                    </div>
                </div>
                
                <div className="flex justify-between items-center border-t border-white/10 pt-6 mt-6">
                    <span className="font-display text-lg uppercase tracking-widest">Total</span>
                    <span className="text-2xl font-display text-demigod-500">₹{cartTotal.toLocaleString()}</span>
                </div>
            </div>

            {/* Checkout Form */}
            <div className="order-1 lg:order-1">
                 <div className="flex items-center mb-8 space-x-4">
                     <span className={`w-8 h-8 flex items-center justify-center rounded-full border text-xs font-bold transition-all ${step === 1 ? 'bg-demigod-500 text-black border-demigod-500' : 'bg-transparent text-white/40 border-white/20'}`}>1</span>
                     <span className="h-px bg-white/10 w-12" />
                     <span className={`w-8 h-8 flex items-center justify-center rounded-full border text-xs font-bold transition-all ${step === 2 ? 'bg-demigod-500 text-black border-demigod-500' : 'bg-transparent text-white/40 border-white/20'}`}>2</span>
                 </div>

                 <motion.form 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                 > 
                    {step === 1 && (
                        <div className="space-y-6">
                            <h2 className="text-2xl font-display uppercase tracking-widest mb-6">Contact & Shipping</h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input 
                                    type="email" placeholder="Email" required 
                                    className="col-span-2 bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                    onChange={handleInputChange}
                                />
                                <input 
                                    type="text" placeholder="First Name" required 
                                    className="bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                    onChange={handleInputChange}
                                />
                                <input 
                                    type="text" placeholder="Last Name" required 
                                    className="bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                    onChange={handleInputChange}
                                />
                                <input 
                                    type="text" placeholder="Address" required 
                                    className="col-span-2 bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                    onChange={handleInputChange}
                                />
                                <input 
                                    type="text" placeholder="City" required 
                                    className="bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                    onChange={handleInputChange}
                                />
                                <input 
                                    type="text" placeholder="Postal Code" required 
                                    className="bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                    onChange={handleInputChange}
                                />
                            </div>

                            <button 
                                type="button"
                                onClick={handleNext}
                                className="w-full bg-white text-black py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-demigod-500 transition-colors mt-8"
                            >
                                Continue to Payment
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                             <h2 className="text-2xl font-display uppercase tracking-widest mb-6">Payment</h2>
                             
                             <div className="p-4 border border-demigod-500/30 bg-demigod-500/5 text-demigod-500 text-xs tracking-wide uppercase text-center mb-6">
                                 Mock Payment Gateway - Secure Transaction
                             </div>

                             <div className="space-y-4">
                                <input 
                                    type="text" placeholder="Card Number" required 
                                    className="w-full bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                    onChange={handleInputChange}
                                />
                                <input 
                                    type="text" placeholder="Name on Card" required 
                                    className="w-full bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                    onChange={handleInputChange}
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <input 
                                        type="text" placeholder="MM / YY" required 
                                        className="bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                        onChange={handleInputChange}
                                    />
                                    <input 
                                        type="text" placeholder="CVC" required 
                                        className="bg-transparent border border-white/20 p-4 text-sm tracking-wide focus:border-demigod-500 outline-none transition-colors"
                                        onChange={handleInputChange}
                                    />
                                </div>
                             </div>

                             <div className="flex gap-4 mt-8">
                                <button 
                                    type="button" 
                                    onClick={() => setStep(1)}
                                    className="flex-1 border border-white/20 py-4 uppercase tracking-[0.2em] text-xs font-bold hover:border-white transition-colors"
                                >
                                    Back
                                </button>
                                <button 
                                    type="submit"
                                    className="flex-[2] bg-demigod-500 text-black py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-white transition-colors"
                                >
                                    Pay ₹{cartTotal.toLocaleString()}
                                </button>
                             </div>
                        </div>
                    )}
                 </motion.form>
            </div>
        </div>
    );
};

export default Checkout;
