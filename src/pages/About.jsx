import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-black min-h-screen text-white pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative px-6 mb-32">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="text-demigod-500 uppercase tracking-[0.4em] text-xs font-medium mb-6 block">Our Origin</span>
            <h1 className="text-5xl md:text-7xl font-display uppercase tracking-widest mb-8 leading-tight">
              Forging <span className="text-transparent bg-clip-text bg-gradient-to-r from-demigod-400 to-demigod-600">Legends</span>
            </h1>
            <div className="w-24 h-1 bg-demigod-500 mx-auto mb-12" />
            <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light tracking-wide text-justify">
              In a world of mortals, we choose to look up. F T Demigods was born from the belief that every individual carries a spark of the divine within them. We don't just make clothes; we craft armor for the modern-day hero.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Grid */}
      <section className="container mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square md:aspect-[4/5] overflow-hidden"
          >
            <div className="absolute inset-0 bg-demigod-500/10 z-10 mix-blend-overlay" />
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop" 
              alt="Philosophy" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-display uppercase tracking-widest text-demigod-500">The Olympian Standard</h2>
            <p className="text-white/60 leading-relaxed tracking-wide">
              Every garment we produce is a testament to meticulous craftsmanship and durability. Like Hephaestus in his forge, we obsess over every stitch, ensuring that our apparel withstands the trials of your daily odyssey.
            </p>
            <ul className="space-y-4 pt-4">
              {['Premium Materials', 'Ethical Craftsmanship', 'Timeless Design'].map((item) => (
                <li key={item} className="flex items-center text-sm uppercase tracking-widest text-white/80">
                  <span className="w-2 h-2 bg-demigod-500 rounded-full mr-4" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative bg-demigod-900/20 py-32 overflow-hidden mx-6 border-y border-white/5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="container mx-auto px-6 relative z-10 text-center">
            <Quote size={48} className="text-demigod-500 mx-auto mb-8 opacity-50" />
            <blockquote className="text-2xl md:text-4xl font-display uppercase tracking-wider leading-relaxed max-w-5xl mx-auto mb-8">
              "We are what we repeatedly do. Excellence, then, is not an act, but a habit."
            </blockquote>
            <cite className="text-demigod-500 not-italic uppercase tracking-[0.2em] text-sm">— Aristotle</cite>
        </div>
      </section>

      {/* Team/Contact CTA */}
      <section className="container mx-auto px-6 py-32 text-center">
        <h2 className="text-3xl font-display uppercase tracking-widest mb-8">Join The Pantheon</h2>
        <p className="text-white/60 max-w-2xl mx-auto mb-12">
            Have questions about your order or want to collaborate? The gods are listening.
        </p>
        <a 
            href="mailto:support@ftdemigods.com"
            className="inline-block border border-demigod-500 text-demigod-500 px-12 py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-demigod-500 hover:text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300"
        >
            Contact Support
        </a>
      </section>
    </div>
  );
};

export default About;
