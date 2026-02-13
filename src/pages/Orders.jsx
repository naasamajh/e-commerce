import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Package, Clock } from 'lucide-react';

const Orders = () => {
    const { user } = useAuth();
    
    // Mock orders
    const orders = [
        { id: '#DEMI-9921', date: 'Oct 24, 2025', status: 'Delivered', total: 12499, items: 2 },
        { id: '#DEMI-8842', date: 'Sep 12, 2025', status: 'Processing', total: 4999, items: 1 }
    ];

    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-6">
            <h1 className="text-4xl font-display uppercase tracking-widest text-white mb-8">Order History</h1>
            
            <div className="space-y-6">
                {orders.map((order, i) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={order.id}
                        className="bg-white/5 border border-white/10 p-6 flex flex-col md:flex-row justify-between items-center gap-4 hover:border-demigod-500/30 transition-colors"
                    >
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <div className="w-12 h-12 bg-demigod-500/10 flex items-center justify-center text-demigod-500">
                                <Package size={24} />
                            </div>
                            <div>
                                <h3 className="font-display text-white uppercase tracking-wider">{order.id}</h3>
                                <p className="text-xs text-white/40 tracking-wider flex items-center mt-1">
                                    <Clock size={12} className="mr-1" /> {order.date}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-8 text-sm w-full md:w-auto justify-between md:justify-end">
                            <div className="text-center md:text-right">
                                <span className="block text-[10px] text-white/40 uppercase tracking-widest">Total</span>
                                <span className="font-medium text-demigod-400">₹{order.total.toLocaleString()}</span>
                            </div>
                            <div className="text-center md:text-right">
                                <span className="block text-[10px] text-white/40 uppercase tracking-widest">Status</span>
                                <span className={`font-medium uppercase tracking-wider text-xs px-2 py-1 rounded-sm ${order.status === 'Delivered' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
            
            {orders.length === 0 && (
                <div className="text-center py-20 border border-white/10 border-dashed">
                    <p className="text-white/40 uppercase tracking-widest">No past orders found in the archives.</p>
                </div>
            )}
        </div>
    );
};

export default Orders;
