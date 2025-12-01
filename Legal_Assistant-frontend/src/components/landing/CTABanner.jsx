import { motion } from 'framer-motion';
import { fadeInUp } from './constants';

export default function CTABanner({ navigate }) {
    return (
        <section className="section px-4 sm:px-6 lg:px-8">
            <motion.div
                className="max-w-5xl mx-auto bg-gradient-dark rounded-3xl p-12 text-center text-white shadow-elegant relative overflow-hidden"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <div className="relative z-10">
                    <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">Bring the Future of Law to Life</h2>
                    <p className="text-legal-100 opacity-90 mb-8 max-w-2xl mx-auto text-lg">
                        Join lawyers, firms, and corporate legal departments already experiencing the benefits of AI-driven legal practice.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button
                            onClick={() => navigate('/signup')}
                            className="px-8 py-4 bg-white text-legal-900 rounded-full font-bold hover:bg-legal-50 transition-colors shadow-strong"
                        >
                            Get Started Now
                        </button>
                        <button className="px-8 py-4 bg-legal-700 text-white rounded-full font-bold hover:bg-legal-800 transition-colors border-2 border-legal-600">
                            Contact Sales
                        </button>
                    </div>
                </div>
                <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-legal-600 opacity-20 rounded-full translate-x-1/3 translate-y-1/3"></div>
            </motion.div>
        </section>
    );
}
