import { motion } from 'framer-motion';
import { faqItems, fadeInUp, staggerContainer } from './constants';

export default function FAQSection({ openFaq, setOpenFaq }) {
    return (
        <motion.section
            id="faq"
            className="section px-4 sm:px-6 lg:px-8 bg-white"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="max-w-4xl mx-auto">
                <motion.h2 variants={fadeInUp} className="font-serif text-3xl md:text-4xl font-bold text-center mb-4 text-legal-900">
                    Frequently Asked Questions
                </motion.h2>
                <motion.p
                    variants={fadeInUp}
                    className="text-legal-600 text-center mb-10 max-w-2xl mx-auto"
                >
                    Straight answers for law firms, solo practitioners, and corporate legal departments evaluating Legal Assistant AI.
                </motion.p>
                <div className="space-y-4">
                    {faqItems.map((item, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp}
                            className="border border-legal-200 rounded-2xl overflow-hidden bg-legal-50"
                        >
                            <button
                                type="button"
                                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                className="w-full flex items-center justify-between px-6 py-4 text-left"
                            >
                                <span className="font-semibold text-legal-900">{item.question}</span>
                                <span className="ml-4 text-xl text-legal-500">
                                    {openFaq === idx ? '−' : '+'}
                                </span>
                            </button>
                            {openFaq === idx && (
                                <div className="px-6 pb-4 text-legal-700 text-sm bg-white border-t border-legal-100">
                                    {item.answer}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
