import { motion } from 'framer-motion';
import { innovationData, fadeInUp, staggerContainer } from './constants';

export default function InnovationSection() {
    return (
        <motion.section
            className="section bg-white"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div variants={fadeInUp} className="text-center mb-16">
                    <h2 className="font-serif text-3xl font-bold text-legal-900">Access Best in Class Innovation</h2>
                    <p className="mt-4 text-legal-700">Leverage cutting-edge AI technology for better legal outcomes.</p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {innovationData.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="p-6 border border-legal-200 rounded-2xl bg-legal-50 hover:bg-white hover:shadow-soft transition-all"
                        >
                            <h3 className="font-serif text-lg font-bold text-legal-900 mb-2">{item.title}</h3>
                            <p className="text-legal-600 text-sm">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
