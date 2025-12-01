import { motion } from 'framer-motion';

const fadeInUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
};

const fadeInLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 },
};

const fadeInRight = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0 },
};

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
        }
    },
};

export default function ProblemSolutionSection() {
    return (
        <motion.section
            id="problem"
            className="section bg-gradient-elegant relative overflow-hidden"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
        >
            {/* Decorative background elements */}
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-legal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-legal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Heading */}
                <motion.div
                    variants={fadeInUp}
                    className="text-center mb-16"
                >
                    <motion.div
                        className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium rounded-full bg-red-50 text-red-700 border border-red-100 shadow-soft"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <span className="mr-2">⚠️</span>
                        <span>Current Legal Challenges</span>
                    </motion.div>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-legal-900 mb-4">
                        The Problem for Modern Law Firms
                    </h2>
                    <p className="mt-4 text-xl text-legal-700 max-w-3xl mx-auto leading-relaxed">
                        Lawyers, paralegals, and legal teams aren't short of expertise.
                        They're short of <span className="font-semibold text-legal-900">time</span> — drowning in non-billable admin, manual intake,
                        and scattered case details.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {/* The Problem */}
                    <motion.div
                        variants={fadeInLeft}
                        className="relative group"
                    >
                        <motion.div
                            className="bg-white/50 border border-red-100 rounded-3xl p-8 h-full shadow-soft hover:shadow-elegant transition-all duration-300"
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                                😰
                            </div>

                            <h3 className="font-serif text-2xl font-bold text-legal-900 mb-6 mt-4">
                                What Firms Are Dealing With
                            </h3>

                            <motion.ul
                                className="space-y-4"
                                variants={staggerContainer}
                            >
                                {[
                                    {
                                        icon: "📱",
                                        title: "Unstructured intake:",
                                        desc: "leads arrive as voicemails, emails, and vague web forms, requiring hours of manual follow-up to qualify."
                                    },
                                    {
                                        icon: "🤔",
                                        title: "Manual screening:",
                                        desc: "associates spend valuable time filtering out bad leads instead of focusing on billable work."
                                    },
                                    {
                                        icon: "🔄",
                                        title: "Repetitive questions:",
                                        desc: "staff answer the same basic legal questions over and over, leading to burnout and inefficiency."
                                    },
                                    {
                                        icon: "📂",
                                        title: "Scattered case files:",
                                        desc: "client details are split across emails, sticky notes, and spreadsheets — making conflict checks a nightmare."
                                    },
                                    {
                                        icon: "📊",
                                        title: "No visibility:",
                                        desc: "partners lack a real-time view of lead volume, conversion rates, and associate workload."
                                    }
                                ].map((item, i) => (
                                    <motion.li
                                        key={i}
                                        variants={fadeInUp}
                                        className="flex items-start space-x-3 bg-white/60 p-4 rounded-xl backdrop-blur-sm border border-red-100 hover:border-red-200 transition-all"
                                        whileHover={{ x: 5 }}
                                    >
                                        <span className="text-2xl flex-shrink-0">{item.icon}</span>
                                        <div className="text-sm text-legal-700">
                                            <span className="font-semibold text-legal-900">{item.title}</span>{' '}
                                            {item.desc}
                                        </div>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </motion.div>
                    </motion.div>

                    {/* The Solution */}
                    <motion.div
                        variants={fadeInRight}
                        className="relative group"
                    >
                        <motion.div
                            className="bg-white border border-legal-200 rounded-3xl p-8 h-full shadow-elegant hover:shadow-strong transition-all duration-300"
                            whileHover={{ y: -5 }}
                        >
                            <div className="absolute -top-4 -right-4 w-12 h-12 bg-legal-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                                ✨
                            </div>

                            <h3 className="font-serif text-2xl font-bold text-legal-900 mb-4 mt-4">
                                How Legal Bot AI Helps
                            </h3>

                            <motion.p
                                className="text-sm text-legal-700 mb-6 bg-legal-50 p-4 rounded-xl border border-legal-200"
                                variants={scaleIn}
                            >
                                Legal Bot AI sits where the chaos starts — <span className="font-semibold text-legal-900">at the first point of contact</span> — and turns it into
                                structured, billable workflows your firm can rely on.
                            </motion.p>

                            <motion.ul
                                className="space-y-4 mb-6"
                                variants={staggerContainer}
                            >
                                {[
                                    {
                                        icon: "✅",
                                        title: "Structured legal intake:",
                                        desc: "the assistant asks consistent, practice-specific questions to qualify leads and gather case facts automatically."
                                    },
                                    {
                                        icon: "🔒",
                                        title: "Privilege-ready logs:",
                                        desc: "every interaction is securely logged with timestamps, creating a defensible audit trail for compliance."
                                    },
                                    {
                                        icon: "📚",
                                        title: "Citation-backed research:",
                                        desc: "answers are grounded in specific statutes and case law, so you know exactly where the information comes from."
                                    },
                                    {
                                        icon: "🗓️",
                                        title: "Automated booking:",
                                        desc: "turn qualified leads into confirmed consultations directly from the chat interface."
                                    },
                                    {
                                        icon: "📈",
                                        title: "Practice analytics:",
                                        desc: "give partners a single pane of glass to monitor lead quality, intake volume, and firm performance."
                                    }
                                ].map((item, i) => (
                                    <motion.li
                                        key={i}
                                        variants={fadeInUp}
                                        className="flex items-start space-x-3 bg-legal-50 p-4 rounded-xl border border-legal-100 hover:border-legal-300 transition-all"
                                        whileHover={{ x: 5 }}
                                    >
                                        <span className="text-xl flex-shrink-0">{item.icon}</span>
                                        <div className="text-sm text-legal-700">
                                            <span className="font-semibold text-legal-900">{item.title}</span>{' '}
                                            {item.desc}
                                        </div>
                                    </motion.li>
                                ))}
                            </motion.ul>

                            <motion.div
                                className="flex flex-wrap gap-3"
                                variants={scaleIn}
                            >
                                <motion.span
                                    className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-white text-legal-700 border border-legal-200 shadow-sm"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                                    Today: intake & research
                                </motion.span>
                                <motion.span
                                    className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-legal-600 text-white shadow-md"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <span className="mr-2">🚀</span>
                                    Roadmap: court docket sync
                                </motion.span>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
