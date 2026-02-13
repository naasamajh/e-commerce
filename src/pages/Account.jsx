import { useAuth } from '../context/AuthContext';
import { User, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const Account = () => {
    const { user, logout } = useAuth();

    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-6">
            <h1 className="text-4xl font-display uppercase tracking-widest text-white mb-8">My Account</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Profile Info */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-8 border border-white/10 relative overflow-hidden bg-white/5"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-50 text-white/10">
                         <User size={120} strokeWidth={0.5} />
                    </div>
                    
                    <h2 className="text-xl font-display uppercase tracking-wider mb-6 pb-4 border-b border-white/10">
                        Demigod Profile
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-[10px] uppercase text-white/40 tracking-widest mb-1">Name</label>
                            <p className="text-lg font-medium text-white tracking-wide">{user?.name || 'Unknown'}</p>
                        </div>
                        <div>
                            <label className="block text-[10px] uppercase text-white/40 tracking-widest mb-1">Email</label>
                            <p className="text-lg font-medium text-white tracking-wide">{user?.email || 'Unknown'}</p>
                        </div>
                        <div>
                            <label className="block text-[10px] uppercase text-white/40 tracking-widest mb-1">Status</label>
                            <span className="inline-block px-3 py-1 bg-demigod-500/20 text-demigod-500 text-xs uppercase font-bold tracking-wider border border-demigod-500/30">
                                {user?.role || 'Mortal'}
                            </span>
                        </div>
                    </div>
                    
                    <button 
                        onClick={logout}
                        className="mt-8 flex items-center justify-center w-full py-4 border border-red-500/30 text-red-500 uppercase text-xs font-bold tracking-[0.2em] hover:bg-red-500 hover:text-white transition-all"
                    >
                        <LogOut size={16} className="mr-2" /> Sign Out
                    </button>
                </motion.div>

                {/* Empty State / Future Use */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-8 border border-white/10 flex items-center justify-center text-center bg-black/50"
                >
                    <div>
                        <h3 className="text-lg font-display uppercase tracking-widest text-white/60 mb-2">My Wishlist</h3>
                        <p className="text-white/30 text-xs tracking-wider uppercase mb-6">No artifacts saved yet.</p>
                        <button className="text-demigod-500 border-b border-demigod-500 pb-0.5 text-xs uppercase tracking-widest hover:text-white hover:border-white transition-all">
                            Browse Collection
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Account;
