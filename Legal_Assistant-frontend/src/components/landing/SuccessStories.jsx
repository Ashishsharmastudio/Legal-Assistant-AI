import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from './constants';

export default function SuccessStories() {
    return (
        <motion.section
            id="stories"
            className="section bg-white"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            <div className="max-w-4xl mx-auto px-4 text-center">
                <motion.div
                    variants={fadeInUp}
                    className="inline-block px-4 py-2 bg-legal-100 text-legal-700 rounded-full text-sm font-semibold mb-6 border border-legal-200"
                >
                    Success Stories
                </motion.div>
                <motion.h2 variants={fadeInUp} className="font-serif text-3xl md:text-4xl font-bold mb-12 text-legal-900">
                    See what others are achieving
                </motion.h2>
                <motion.div
                    variants={fadeInUp}
                    className="bg-gradient-elegant p-10 rounded-3xl shadow-elegant border border-legal-200 relative"
                >
                    <div className="text-4xl text-legal-300 absolute top-8 left-8">"</div>
                    <p className="text-xl text-legal-700 italic mb-8 relative z-10 font-serif">
                        "Legal Bot AI has completely transformed how we handle initial client inquiries across
                        criminal defense, family law, and corporate litigation. Firms report reduced administrative load and improved client experience."
                    </p>
                    <div className="flex items-center justify-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Robert" alt="User" />
                        </div>
                        <div className="text-left">
                            <div className="font-bold text-legal-900">Robert Davis, Esq.</div>
                            <div className="text-sm text-legal-600">Managing Partner, Davis & Associates</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.section>
    );
}
