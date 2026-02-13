import { motion } from 'framer-motion';

const SizeGuide = () => {
    return (
        <div className="pt-32 pb-20 min-h-screen container mx-auto px-6 text-white text-center">
            <h1 className="text-4xl font-display uppercase tracking-widest mb-12">The Fit of Gods</h1>
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="overflow-x-auto border border-white/20 inline-block mx-auto max-w-full"
            >
                <table className="w-full text-xs uppercase tracking-widest text-left">
                    <thead className="bg-demigod-500 text-black font-bold">
                        <tr>
                            <th className="p-4 border-r border-black/20">Size</th>
                            <th className="p-4 border-r border-black/20">Chest (in)</th>
                            <th className="p-4 border-r border-black/20">Length (in)</th>
                            <th className="p-4">Shoulder (in)</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                        {['S', 'M', 'L', 'XL', 'XXL'].map((size, i) => (
                            <tr key={size} className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-bold text-demigod-500 border-r border-white/10">{size}</td>
                                <td className="p-4 border-r border-white/10">{36 + (i * 2)}-{38 + (i * 2)}</td>
                                <td className="p-4 border-r border-white/10">{26 + i}</td>
                                <td className="p-4">{16 + i}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>
            <p className="mt-8 text-white/40 text-sm tracking-wide">All measurements are in inches. Fits true to size for mortals.</p>
        </div>
    );
};
export default SizeGuide;
