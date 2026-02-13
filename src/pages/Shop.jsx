import { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { Filter, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Shop = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('default');
    
    // Extract unique categories
    const categories = ['All', ...new Set(products.map(p => p.category))];

    // Filter and Sort Logic
    const filteredProducts = products
        .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
        .sort((a, b) => {
            if (sortOrder === 'low-high') return a.price - b.price;
            if (sortOrder === 'high-low') return b.price - a.price;
            return 0; 
        });

    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-6">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 text-center"
            >
                <h1 className="text-5xl font-display uppercase tracking-widest mb-4">The <span className="text-demigod-500">Armory</span></h1>
                <p className="text-white/50 tracking-wider">Equip yourself with the threads of the gods.</p>
            </motion.div>

            {/* Filters & Sorting */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-white/10 pb-6 gap-6">
                
                {/* Categories */}
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`text-xs uppercase tracking-widest px-4 py-2 border transition-all duration-300 ${
                                selectedCategory === category 
                                ? 'border-demigod-500 text-demigod-500 bg-demigod-500/10' 
                                : 'border-white/20 text-white/60 hover:border-white hover:text-white'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Sort */}
                <div className="relative group">
                    <div className="flex items-center space-x-2 text-xs uppercase tracking-widest cursor-pointer text-white/70 hover:text-demigod-500 transition-colors">
                        <span className="font-bold">Sort By</span>
                        <ChevronDown size={14} />
                    </div>
                    <div className="absolute right-0 mt-2 w-48 bg-[#0A0A0A] border border-white/10 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-20">
                        {[
                            { label: 'Featured', value: 'default' },
                            { label: 'Price: Low to High', value: 'low-high' },
                            { label: 'Price: High to Low', value: 'high-low' },
                        ].map((option) => (
                            <button
                                key={option.value}
                                onClick={() => setSortOrder(option.value)}
                                className="block w-full text-left px-4 py-3 text-xs uppercase tracking-wide hover:bg-white/5 hover:text-demigod-500 transition-colors text-white/70"
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                {filteredProducts.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Link to={`/product/${product.id}`} className="group block">
                            <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-gray-900 border border-white/5 group-hover:border-demigod-500/30 transition-colors duration-500">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110 opacity-90 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                                
                                <div className="absolute top-4 right-4 bg-demigod-500 text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Quick View
                                </div>
                            </div>
                            
                            <div className="space-y-2 text-center">
                                <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em]">{product.category}</p>
                                <h3 className="text-lg font-display uppercase tracking-wider text-white group-hover:text-demigod-500 transition-colors duration-300">
                                    {product.name}
                                </h3>
                                <p className="text-demigod-400 font-medium tracking-widest">₹{product.price.toLocaleString()}</p>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
            
            {filteredProducts.length === 0 && (
                 <div className="text-center py-20">
                     <p className="text-white/40 uppercase tracking-widest">No artifacts found in this category.</p>
                 </div>
            )}
        </div>
    );
};

export default Shop;
