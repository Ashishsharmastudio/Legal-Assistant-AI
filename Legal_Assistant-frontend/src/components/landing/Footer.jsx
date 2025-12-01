export default function Footer() {
    return (
        <footer className="bg-gradient-dark text-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-6">
                            <span className="text-2xl">⚖️</span>
                            <span className="text-2xl font-serif font-bold text-white">Legal Bot AI</span>
                        </div>
                        <p className="text-legal-100 opacity-90 max-w-sm">
                            Empowering lawyers, law firms, and legal professionals with intelligent,
                            secure, and accurate legal AI assistance.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6">Platform</h4>
                        <ul className="space-y-4">
                            <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                            <li><a href="#solutions" className="hover:text-white transition-colors">Solutions</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Updates</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#faq" className="hover:text-white transition-colors">Contact</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-legal-700 pt-8 text-center text-sm opacity-90">
                    <p>© 2025 Legal Bot AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
