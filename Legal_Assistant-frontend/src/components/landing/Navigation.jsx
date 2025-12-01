import { motion } from 'framer-motion';

export default function Navigation({ navigate }) {
    return (
        <nav className="fixed top-0 w-full glass border-b border-legal-200 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
                    >
                        <div className="w-8 h-8 bg-gradient-dark rounded-lg flex items-center justify-center text-white font-bold relative overflow-hidden group">
                            <span className="text-lg">⚖️</span>
                            <div className="absolute inset-0 bg-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-300 rounded-lg"></div>
                        </div>
                        <span className="text-xl font-serif font-bold text-legal-900">
                            Legal Bot AI
                        </span>
                    </button>
                    <div className="hidden md:flex items-center space-x-6">
                        <a href="#problem" className="text-legal-600 hover:text-legal-700 transition-colors text-sm font-medium">Problem</a>
                        <a href="#features" className="text-legal-600 hover:text-legal-700 transition-colors text-sm font-medium">Features</a>
                        <a href="#pricing" className="text-legal-600 hover:text-legal-700 transition-colors text-sm font-medium">Pricing</a>
                        <a href="#technology" className="text-legal-600 hover:text-legal-700 transition-colors text-sm font-medium">Technology</a>
                        <a href="#security" className="text-legal-600 hover:text-legal-700 transition-colors text-sm font-medium">Security</a>
                        <a href="#roadmap" className="text-legal-600 hover:text-legal-700 transition-colors text-sm font-medium">Roadmap</a>
                        <a href="#faq" className="text-legal-600 hover:text-legal-700 transition-colors text-sm font-medium">FAQ</a>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button onClick={() => navigate('/login')} className="text-legal-600 hover:text-legal-900 font-medium transition-colors">
                            Log in
                        </button>
                        <button
                            onClick={() => navigate('/signup')}
                            className="btn btn-primary px-5 py-2.5 rounded-full"
                        >
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
