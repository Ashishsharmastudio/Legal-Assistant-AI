import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from './constants';
import { ArrowRight } from './Icons';

export default function HeroSection({ navigate, specialties, currentSpecialtyIndex, fade }) {
    return (
        <motion.section
            className="bg-gradient-radial-light text-center px-4 pb-20 pt-32"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
        >
            <div className="max-w-5xl mx-auto">
                <motion.div
                    variants={fadeInUp}
                    className="inline-flex items-center px-5 py-2 mb-8 text-sm font-medium rounded-full bg-legal-100 text-legal-700 border border-legal-300 shadow-soft"
                >
                    <span className="mr-2 text-base">⚖️</span>
                    <span>Built for Law Firms & Legal Professionals</span>
                </motion.div>

                <motion.h1
                    variants={fadeInUp}
                    className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                >
                    <span className="text-legal-900">AI Legal Assistant for{' '}</span>
                    <span
                        className="text-gradient-warm inline-block min-w-[280px] md:min-w-[400px] transition-opacity duration-500"
                        style={{ opacity: fade ? 1 : 0 }}
                    >
                        {specialties[currentSpecialtyIndex]}
                    </span>
                    <br />
                    <span className="text-gradient text-shadow-elegant">Legal Clarity in Seconds</span>
                </motion.h1>

                <motion.p
                    variants={fadeInUp}
                    className="text-xl text-legal-700 mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                    Legal Bot AI provides structured, citation-backed legal research and document drafting for modern law practices. Designed for teams that need fast, reliable intake, case analysis, and client communication—without replacing professional judgment.
                </motion.p>

                <motion.div
                    variants={fadeInUp}
                    className="flex flex-col sm:flex-row justify-center gap-4"
                >
                    <button
                        onClick={() => navigate('/chat')}
                        className="btn btn-primary px-8 py-4 rounded-full text-lg flex items-center justify-center transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                        Start Chatting <ArrowRight />
                    </button>
                    <button className="btn btn-outline px-8 py-4 rounded-full text-lg flex items-center justify-center">
                        View Demo
                    </button>
                </motion.div>
            </div>
        </motion.section>
    );
}
