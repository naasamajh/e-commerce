
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Check, Star } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart, isCartOpen } = useCart();

  // State for selections
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [added, setAdded] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="min-h-screen grid place-items-center text-white text-2xl uppercase tracking-widest">Artifact Not Found</div>;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select both a size and a color, Demigod.');
      return;
    }
    addToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen container mx-auto px-6">
      <Link to="/shop" className="inline-flex items-center text-white/50 hover:text-demigod-500 mb-8 transition-colors text-xs uppercase tracking-widest group">
        <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Armory
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Gallery Section */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <div className="aspect-[3/4] bg-gray-900 border border-white/5 overflow-hidden">
             <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out" />
          </div>
          <div className="grid grid-cols-4 gap-4">
             {[...Array(3)].map((_, i) => (
                <div key={i} className="aspect-square bg-white/5 border border-white/10 hover:border-demigod-500/50 transition-colors cursor-pointer">
                   <div className="w-full h-full bg-black/40 flex items-center justify-center">
                      <span className="text-[10px] text-white/20 uppercase">View {i+1}</span>
                   </div>
                </div>
             ))}
          </div>
        </motion.div>

        {/* Info Section */}
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="flex flex-col justify-center"
        >
           <h2 className="text-demigod-500 uppercase tracking-[0.3em] text-xs font-medium mb-4">{product.category} Collection</h2>
           <h1 className="text-4xl md:text-6xl font-display uppercase tracking-widest text-white mb-6">{product.name}</h1>
           <p className="text-3xl font-display text-white mb-8">₹{product.price.toLocaleString()}</p>
           
           <p className="text-white/60 mb-12 leading-relaxed font-light tracking-wide text-justify text-sm">
             {product.description}
           </p>

           <div className="space-y-8 mb-12">
             
             {/* Colors */}
             <div>
                <span className="text-xs uppercase tracking-widest text-white/40 mb-4 block">Select Color</span>
                <div className="flex space-x-4">
                   {product.colors.map(color => (
                     <button
                       key={color}
                       onClick={() => setSelectedColor(color)}
                       className={`px-6 py-3 border text-xs uppercase tracking-wider transition-all duration-300 ${
                         selectedColor === color 
                         ? 'border-demigod-500 bg-demigod-500/10 text-demigod-500' 
                         : 'border-white/20 text-white/60 hover:border-white'
                       }`}
                     >
                       {color}
                     </button>
                   ))}
                </div>
             </div>

             {/* Sizes */}
             <div>
                <span className="text-xs uppercase tracking-widest text-white/40 mb-4 block">Select Size</span>
                <div className="flex flex-wrap gap-4">
                   {product.sizes.map(size => (
                     <button
                       key={size}
                       onClick={() => setSelectedSize(size)}
                       className={`w-12 h-12 border flex items-center justify-center text-xs uppercase font-medium transition-all duration-300 ${
                         selectedSize === size 
                         ? 'border-demigod-500 bg-demigod-500/10 text-demigod-500' 
                         : 'border-white/20 text-white/60 hover:border-white'
                       }`}
                     >
                       {size}
                     </button>
                   ))}
                </div>
             </div>
           </div>

           {/* Action Buttons */}
           <div className="flex gap-4">
              <button 
                 onClick={handleAddToCart}
                 className={`flex-1 py-5 uppercase tracking-[0.25em] text-xs font-bold transition-all duration-300 border border-demigod-500 ${
                    added ? 'bg-green-600 border-green-600 text-white' : 'bg-demigod-500 text-black hover:bg-white hover:border-white'
                 }`}
              >
                 {added ? 'Added to Cart' : 'Add to Cart'}
              </button>
              
              <button className="w-16 flex items-center justify-center border border-white/20 hover:border-demigod-500 text-white hover:text-demigod-500 transition-all duration-300">
                 <Star size={20} />
              </button>
           </div>
           
           <div className="mt-8 flex items-center space-x-2 text-green-400 text-[10px] uppercase tracking-widest">
              <Check size={12} />
              <span>In Stock - Ships Immediately</span>
           </div>

        </motion.div>
      </div>
    </div>
  );
};
export default ProductDetail;
