import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <Hero />
      
      {/* Marquee Text */}
      <div className="bg-demigod-500 overflow-hidden py-3">
        <motion.div 
          className="whitespace-nowrap flex space-x-12"
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...Array(10)].map((_, i) => (
             <span key={i} className="text-black font-display font-bold uppercase tracking-widest text-lg">
                Wear Your Myth — Be A Demigod — New Collection Live —
             </span>
          ))}
        </motion.div>
      </div>

      <ProductGrid />
      
      {/* Manifesto Section */}
      <section className="py-32 bg-gradient-to-b from-black to-demigod-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-10" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1 }}
               viewport={{ once: true }}
            >
                <span className="text-demigod-500 tracking-[0.4em] uppercase text-xs mb-4 block">Our Philosophy</span>
                <h2 className="text-4xl md:text-7xl font-display uppercase tracking-widest mb-10 leading-tight">
                    Be Bold. Be Myth.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-demigod-400 to-demigod-600">Be Demigod.</span>
                </h2>
                <p className="max-w-3xl mx-auto text-gray-400 text-sm md:text-lg leading-relaxed tracking-wider mb-16 font-light">
                    We aim to create bold, myth-inspired apparel that empowers individuals to embody their inner greatness. 
                    Merging ancient aesthetics with modern streetwear silhouette. Every piece is a statement. Every stitch is a legend.
                </p>
                <Link 
                    to="/register"
                    className="inline-block border border-demigod-500 text-demigod-500 px-16 py-5 uppercase tracking-[0.25em] text-xs font-bold hover:bg-demigod-500 hover:text-black hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300"
                >
                    Join the Tribe
                </Link>
            </motion.div>
        </div>
      </section>
    </>
  );
};
export default Home;
