export default function ContactForm() {
    return (
        <section className="section px-4 sm:px-6 lg:px-8 bg-legal-50">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-legal-900">Ready to Transform Your Legal Practice?</h2>
                <p className="text-legal-600 mb-12">
                    Get in touch with our team to schedule a personalised demo for your firm or legal department.
                </p>

                <form className="bg-white p-8 rounded-3xl shadow-elegant text-left space-y-6 border border-legal-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-legal-700 mb-2">First Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-legal-200 focus:border-legal-500 focus:ring-2 focus:ring-legal-200 outline-none transition-all bg-legal-50" placeholder="John" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-legal-700 mb-2">Last Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-legal-200 focus:border-legal-500 focus:ring-2 focus:ring-legal-200 outline-none transition-all bg-legal-50" placeholder="Doe" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-legal-700 mb-2">Email Address</label>
                        <input type="email" className="w-full px-4 py-3 rounded-xl border border-legal-200 focus:border-legal-500 focus:ring-2 focus:ring-legal-200 outline-none transition-all bg-legal-50" placeholder="john@company.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-legal-700 mb-2">Message</label>
                        <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-legal-200 focus:border-legal-500 focus:ring-2 focus:ring-legal-200 outline-none transition-all bg-legal-50" placeholder="Tell us about your needs..."></textarea>
                    </div>
                    <button type="submit" className="w-full py-4 bg-legal-600 text-white rounded-xl font-bold text-lg hover:bg-legal-700 hover:shadow-lg transition-all transform hover:-translate-y-1 shadow-elegant">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}
