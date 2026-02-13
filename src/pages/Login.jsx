import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, User, Lock, Mail } from 'lucide-react';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await login(formData.email, formData.password);
            navigate('/account');
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80" />
            
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 relative z-10 rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
                <div className="mb-8 text-center">
                    <Link to="/" className="inline-block mb-6 text-white/50 hover:text-demigod-500 transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <h1 className="text-3xl font-display uppercase tracking-widest text-white mb-2">Welcome Back</h1>
                    <p className="text-white/40 text-sm tracking-wide">Sign in to access your demigod profile.</p>
                </div>

                {error && (
                    <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-500 text-xs text-center uppercase tracking-wide">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-demigod-500 transition-colors" size={18} />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            required
                            className="w-full bg-black/40 border border-white/10 pl-12 pr-4 py-4 text-sm tracking-wide outline-none focus:border-demigod-500 transition-colors autofill:bg-black/40"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-demigod-500 transition-colors" size={18} />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            required
                            className="w-full bg-black/40 border border-white/10 pl-12 pr-4 py-4 text-sm tracking-wide outline-none focus:border-demigod-500 transition-colors"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="flex justify-end text-xs">
                        <Link to="#" className="text-white/50 hover:text-white transition-colors">Forgot Password?</Link>
                    </div>

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full bg-demigod-500 text-black font-bold uppercase tracking-[0.2em] py-4 text-xs hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Authenticating...' : 'Access Portal'}
                    </button>
                </form>

                <div className="mt-8 text-center text-xs text-white/40 tracking-wide">
                    Not part of the tribe yet? {' '}
                    <Link to="/register" className="text-demigod-500 border-b border-demigod-500 pb-0.5 hover:text-white hover:border-white transition-all">
                        Join Now
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
