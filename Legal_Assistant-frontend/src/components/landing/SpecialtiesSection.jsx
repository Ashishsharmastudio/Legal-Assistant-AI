import { motion } from 'framer-motion';
import { specialtiesData, fadeInUp, staggerContainer } from './constants';

export default function SpecialtiesSection() {
    return (
        <motion.section
            id="specialties"
            className="section bg-white"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div variants={fadeInUp} className="text-center mb-16">
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-legal-900">
                        One AI Layer for Every Practice Area
                    </h2>
                    <p className="mt-4 text-legal-700 max-w-2xl mx-auto text-lg">
                        From the courtroom to the boardroom, Legal Bot AI adapts to how your
                        firm already works — not the other way around.
                    </p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {specialtiesData.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeInUp}
                            className="bg-legal-50 border border-legal-100 rounded-2xl p-6 hover:shadow-elegant transition-all flex flex-col group"
                        >
                            <div className="text-3xl mb-4">{item.icon}</div>
                            <h3 className="font-serif text-lg font-bold mb-2 text-legal-900">{item.title}</h3>
                            <p className="text-legal-600 text-sm flex-1 group-hover:text-legal-700 transition-colors">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
