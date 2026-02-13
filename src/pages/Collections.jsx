import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const collections = [
  {
    id: 'winter',
    title: 'Winter Solstice',
    subtitle: 'Conquer the Chill',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop',
    link: '/shop'
  },
  {
    id: 'street',
    title: 'Urban Mythos',
    subtitle: 'Streetwear x Legend',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1000&auto=format&fit=crop',
    link: '/shop'
  },
  {
    id: 'essentials',
    title: 'Divine Basics',
    subtitle: 'Everyday Power',
    image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=1000&auto=format&fit=crop',
    link: '/shop'
  }
];

const Collections = () => {
  return (
    <div className="bg-black text-white pt-24 min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
        >
            <h1 className="text-5xl md:text-8xl font-display uppercase tracking-widest mb-4">
                Collections
            </h1>
            <p className="text-demigod-500 uppercase tracking-[0.4em] text-sm">Curated for the Immortal</p>
        </motion.div>

        <div className="space-y-32">
            {collections.map((collection, index) => (
                <motion.div 
                    key={collection.id}
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex flex-col md:flex-row ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''} gap-12 items-center group`}
                >
                    <div className="w-full md:w-1/2 aspect-[4/5] overflow-hidden relative">
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                         <img 
                            src={collection.image} 
                            alt={collection.title} 
                            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                         />
                    </div>
                    
                    <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
                        <span className="text-demigod-500 uppercase tracking-[0.3em] text-xs font-bold block">0{index + 1} — {collection.subtitle}</span>
                        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-wider leading-none text-white group-hover:text-demigod-100 transition-colors">
                            {collection.title}
                        </h2>
                        <p className="text-white/60 max-w-md leading-relaxed tracking-wide text-sm">
                            Discover the latest drop inspired by the ancient tales. 
                            Forged with premium materials and designed to make a statement.
                        </p>
                        <Link 
                            to={collection.link}
                            className="inline-block border-b border-white/30 text-white/50 pb-1 uppercase tracking-[0.25em] text-xs hover:text-demigod-500 hover:border-demigod-500 transition-all mt-8 group-hover:translate-x-2"
                        >
                            Explore Collection
                        </Link>
                    </div>
                </motion.div>
            ))}
        </div>
        
        {/* Newsletter / Coming Soon */}
        <section className="py-32 mt-32 border-t border-white/5 text-center">
            <h3 className="text-2xl font-display uppercase tracking-widest mb-6">More Myths Unfolding</h3>
            <p className="text-white/40 uppercase tracking-widest text-sm mb-8">Sign up for exclusive access to upcoming drops.</p>
            <div className="max-w-md mx-auto flex">
                <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1 bg-transparent border-b border-white/20 py-3 px-4 text-white outline-none focus:border-demigod-500 transition-colors text-sm tracking-wide"
                />
                <button className="uppercase text-demigod-500 font-bold text-xs tracking-widest hover:text-white transition-colors ml-4">
                    Subscribe
                </button>
            </div>
        </section>
      </div>
    </div>
  );
};

export default Collections;
