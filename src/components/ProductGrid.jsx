import { motion } from 'framer-motion';
import { products } from '../data/products';
import { Link } from 'react-router-dom';

const ProductGrid = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="py-24 bg-black text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-demigod-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-display font-bold uppercase mb-4 tracking-tighter">
            Featured <span className="text-demigod-500">Drops</span>
          </h2>
          <div className="w-24 h-1 bg-demigod-500 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group cursor-pointer"
            >
              <Link to={`/product/${product.id}`} className="block">
                <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-gray-900 border border-white/5 group-hover:border-demigod-500/30 transition-colors duration-500">
                    <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110 opacity-90 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                    
                    {/* Quick Add Button */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <button className="w-full py-4 bg-white text-black uppercase tracking-[0.2em] text-xs font-bold hover:bg-demigod-500 hover:text-white transition-all duration-300">
                        View Product
                    </button>
                    </div>
                </div>
                
                <div className="space-y-2 text-center">
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em]">{product.category}</p>
                    <h3 className="text-xl font-display uppercase tracking-wider text-white group-hover:text-demigod-500 transition-colors duration-300">{product.name}</h3>
                    <p className="text-demigod-400 font-medium tracking-widest">₹{product.price.toLocaleString()}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
