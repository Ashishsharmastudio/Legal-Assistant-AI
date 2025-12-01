import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from './constants';
import { Check } from './Icons';

export default function WhyWorkWithUs() {
    return (
        <motion.section
            className="section px-4 sm:px-6 lg:px-8 bg-gradient-warm"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="max-w-7xl mx-auto">
                <motion.h2 variants={fadeInUp} className="font-serif text-3xl md:text-4xl font-bold text-center mb-16 text-legal-900">
                    Why Work With Us
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <motion.div
                        variants={fadeInUp}
                        className="bg-white p-10 rounded-3xl border border-legal-200 shadow-soft"
                    >
                        <div className="w-12 h-12 bg-legal-100 rounded-full flex items-center justify-center mb-6 text-2xl">🛡️</div>
                        <h3 className="font-serif text-2xl font-bold mb-4 text-legal-900">Trusted by Professionals</h3>
                        <p className="text-legal-700 mb-6">
                            Built in collaboration with leading lawyers, partners, and legal scholars
                            to ensure accuracy and reliability in every interaction.
                        </p>
                        <ul className="space-y-3">
                            {['Legally verified', 'Privilege-ready security', '24/7 availability'].map((item, i) => (
                                <li key={i} className="flex items-center text-legal-700">
                                    <Check /> <span className="ml-2">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div
                        variants={fadeInUp}
                        className="bg-white p-10 rounded-3xl border border-legal-200 shadow-soft"
                    >
                        <div className="w-12 h-12 bg-legal-100 rounded-full flex items-center justify-center mb-6 text-2xl">⚡</div>
                        <h3 className="font-serif text-2xl font-bold mb-4 text-legal-900">Built for Speed</h3>
                        <p className="text-legal-700 mb-6">
                            Optimised for rapid response times, so your paralegals, associates, and partners never wait on the AI.
                        </p>
                        <ul className="space-y-3">
                            {['< 1s response time', 'Real-time updates', 'Instant access across devices'].map((item, i) => (
                                <li key={i} className="flex items-center text-legal-700">
                                    <Check /> <span className="ml-2">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
