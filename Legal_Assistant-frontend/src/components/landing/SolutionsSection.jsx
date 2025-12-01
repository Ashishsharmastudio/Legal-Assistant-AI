import { motion } from 'framer-motion';
import { solutionsData, fadeInUp, staggerContainer } from './constants';

export default function SolutionsSection() {
    return (
        <motion.section
            id="solutions"
            className="section px-4 sm:px-6 lg:px-8 bg-legal-50"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    variants={fadeInUp}
                    className="font-serif text-3xl md:text-4xl font-bold text-center mb-16 text-legal-900"
                >
                    Discover the Right <span className="text-gradient">AI Solutions</span> for Your Practice
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {solutionsData.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-elegant transition-all flex items-start space-x-4 border border-legal-100 hover:border-legal-200"
                        >
                            <div className="text-4xl">{item.icon}</div>
                            <div>
                                <h3 className="font-serif text-xl font-bold mb-2 text-legal-900">{item.title}</h3>
                                <p className="text-legal-600 mb-4">{item.desc}</p>
                                <a href="#" className="text-legal-600 font-medium text-sm hover:text-legal-800 hover:underline">Learn more →</a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
