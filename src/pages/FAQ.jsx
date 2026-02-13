import { motion } from 'framer-motion';

const FAQ = () => {
    const faqs = [
        { q: "How long does shipping take?", a: "Domestic orders (India) typically arrive within 3-5 business days. International orders can take 7-14 days." },
        { q: "What is your return policy?", a: "We accept returns within 14 days of delivery for unworn items in original condition." },
        { q: "Do you ship internationally?", a: "Yes, we ship to most realms in the known universe (and select celestial bodies)." },
        { q: "How do I track my order?", a: "Once dispatched, you'll receive a prophecy (tracking link) via email." }
    ];

    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-6 text-white">
            <h1 className="text-4xl font-display uppercase tracking-widest mb-12">Frequently Asked Questions</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {faqs.map((faq, i) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i}
                        className="bg-white/5 p-8 border border-white/10"
                    >
                        <h3 className="font-display uppercase tracking-wide mb-4 text-demigod-500">{faq.q}</h3>
                        <p className="text-white/60 text-sm leading-relaxed tracking-wide">{faq.a}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;
