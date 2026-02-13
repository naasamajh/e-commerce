import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-6 text-white text-center">
            <h1 className="text-4xl font-display uppercase tracking-widest mb-12">Contact Us</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-4xl mx-auto items-center">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <h3 className="text-2xl font-display uppercase tracking-widest text-demigod-500 mb-6">Reach Out</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-6">
                        Whether you need help with an order, or just want to tell us a myth.
                    </p>
                    <a href="mailto:support@ftdemigods.com" className="text-xs uppercase tracking-[0.2em] border-b border-demigod-500 pb-1 hover:text-demigod-500 transition-colors">support@ftdemigods.com</a>
                </motion.div>
                
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-left bg-white/5 p-8 border border-white/10">
                    <form className="space-y-4">
                        <input type="text" placeholder="Name" className="w-full bg-transparent border-b border-white/20 p-2 text-sm outline-none focus:border-demigod-500 transition-colors"/>
                        <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-white/20 p-2 text-sm outline-none focus:border-demigod-500 transition-colors"/>
                        <textarea placeholder="Message" rows="4" className="w-full bg-transparent border-b border-white/20 p-2 text-sm outline-none focus:border-demigod-500 transition-colors resize-none"></textarea>
                        <button className="w-full bg-demigod-500 text-black py-3 uppercase text-xs font-bold tracking-[0.2em] hover:bg-white transition-colors mt-4">Send Message</button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};
export default Contact;
