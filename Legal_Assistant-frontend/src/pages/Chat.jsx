import MessageBubble from "../components/MessageBubble";
import ChatInput from "../components/ChatInput";
import Topbar from "../components/Topbar";
import { useChat } from "../context/ChatContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SEO from "../components/SEO";

export default function Chat() {
  const { user } = useAuth();
  const nav = useNavigate();
  const { activeChat, activeId, newChat, sendMessage, isLoading } = useChat();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (!user) nav("/login");
    if (!activeId) newChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, activeId]);

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-legal-50 font-sans overflow-hidden">
      <SEO
        title="Chat with AI"
        description="Secure, private legal chat interface. Ask questions and get instant legal guidance."
        canonical="https://legal-bot-ai.com/chat"
        type="article"
      />
      {/* Top Navigation Bar - Fixed */}
      <Topbar />

      {/* Main Content Area - Adjusted for fixed Topbar */}
      <main className="flex-1 flex pt-14">
        {/* Mobile Sidebar Toggle Button */}
        <button
          onClick={toggleMobileSidebar}
          className="fixed top-16 left-4 z-30 p-2 bg-white rounded-lg shadow-md border border-gray-200 md:hidden"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Sidebar Navigation - Fixed */}
        <aside className={`fixed left-0 top-14 w-64 h-[calc(100vh-3.5rem)] bg-legal-900 border-r border-legal-800 flex-shrink-0 overflow-y-auto z-40 transition-transform duration-300 ease-in-out ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } md:translate-x-0 md:block`}>
          <div className="p-4">
            {/* Mobile Close Button */}
            <div className="flex items-center justify-between mb-4 md:hidden">
              <h2 className="text-lg font-semibold text-white font-serif">Legal Bot AI</h2>
              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Desktop Title */}
            <div className="hidden md:block mb-6">
              <h2 className="text-lg font-semibold text-white mb-2 font-serif">Legal Bot AI</h2>
              <p className="text-sm text-legal-400">Your legal assistant</p>
            </div>

            <nav className="space-y-2">
              <button
                onClick={() => {
                  newChat();
                  setIsMobileSidebarOpen(false);
                }}
                className="w-full flex items-center px-3 py-2 text-left text-legal-300 hover:bg-legal-800 hover:text-white rounded-lg transition-colors group"
              >
                <svg className="w-5 h-5 mr-3 text-legal-500 group-hover:text-legal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="font-medium">New Chat</span>
              </button>

              <button className="w-full flex items-center px-3 py-2 text-left text-legal-300 hover:bg-legal-800 hover:text-white rounded-lg transition-colors group">
                <svg className="w-5 h-5 mr-3 text-legal-500 group-hover:text-legal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span className="font-medium">History</span>
              </button>

              <button className="w-full flex items-center px-3 py-2 text-left text-legal-300 hover:bg-legal-800 hover:text-white rounded-lg transition-colors group">
                <svg className="w-5 h-5 mr-3 text-legal-500 group-hover:text-legal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-medium">Settings</span>
              </button>
            </nav>

            <div className="p-4 border-t border-legal-800">
              <button
                onClick={() => window.open('https://calendly.com', '_blank')}
                className="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-white bg-legal-600 rounded-lg hover:bg-legal-700 transition-all shadow-md hover:shadow-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Consultation
              </button>
              <div className="mt-4 flex items-center justify-between text-xs text-legal-500">
                <span>Powered by Legal Bot AI</span>
                <span>v1.0</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-legal-800">
              <div className="text-xs text-legal-500 mb-3">Recent Chats</div>
              <div className="space-y-1">
                <button className="w-full text-left px-3 py-2 text-sm text-legal-300 hover:bg-legal-800 hover:text-white rounded-lg truncate">
                  Contract review
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-legal-300 hover:bg-legal-800 hover:text-white rounded-lg truncate">
                  Divorce proceedings
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-legal-300 hover:bg-legal-800 hover:text-white rounded-lg truncate">
                  IP infringement
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Backdrop */}
        {isMobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-25 z-30 md:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col md:ml-64">
          {/* Welcome Section - ChatGPT Style */}
          {(!activeChat || activeChat.messages.length === 0) ? (
            <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
              {/* Logo and Title */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-dark rounded-full flex items-center justify-center shadow-elegant">
                  <span className="text-3xl">⚖️</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-legal-900 mb-2 font-serif">Legal Bot AI</h1>
                <p className="text-base md:text-lg text-legal-600 max-w-md px-4">
                  Your personal legal assistant powered by AI
                </p>
              </div>

              {/* Feature Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl w-full mb-8 px-4">
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-soft border border-legal-200 hover:shadow-elegant transition-shadow">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-legal-100 rounded-lg flex items-center justify-center mb-3 md:mb-4 text-legal-600">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-legal-900 mb-2 text-sm md:text-base font-serif">Legal Consultation</h3>
                  <p className="text-legal-600 text-xs md:text-sm">Get instant answers to your legal questions</p>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-xl shadow-soft border border-legal-200 hover:shadow-elegant transition-shadow">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-legal-100 rounded-lg flex items-center justify-center mb-3 md:mb-4 text-legal-600">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-legal-900 mb-2 text-sm md:text-base font-serif">Evidence-Based</h3>
                  <p className="text-legal-600 text-xs md:text-sm">Answers backed by legal statutes and case law</p>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-xl shadow-soft border border-legal-200 hover:shadow-elegant transition-shadow">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-legal-100 rounded-lg flex items-center justify-center mb-3 md:mb-4 text-legal-600">
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-legal-900 mb-2 text-sm md:text-base font-serif">Private & Secure</h3>
                  <p className="text-legal-600 text-xs md:text-sm">Your client conversations are confidential</p>
                </div>
              </div>

              {/* Quick Start Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8 px-4">
                <button
                  onClick={() => newChat()}
                  className="px-4 md:px-6 py-3 bg-legal-600 text-white rounded-lg hover:bg-legal-700 transition-colors font-medium flex items-center justify-center text-sm md:text-base shadow-elegant"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Start New Consultation
                </button>
                <button className="px-4 md:px-6 py-3 border border-legal-300 text-legal-700 rounded-lg hover:bg-legal-100 transition-colors font-medium text-sm md:text-base">
                  View History
                </button>
              </div>

              {/* Disclaimer */}
              <p className="text-xs text-legal-500 text-center max-w-2xl px-4">
                This AI assistant provides general legal information and should not replace professional legal advice.
                Always consult with a qualified attorney for legal decisions.
              </p>
            </div>
          ) : (
            /* Chat Messages Display */
            <div className="flex-1 overflow-y-auto px-4 py-6 pb-32">
              <div className="max-w-4xl mx-auto space-y-6">
                {activeChat.messages.map((m, i) => (
                  <MessageBubble key={i} role={m.role} content={m.content} />
                ))}

                {/* Loading Indicator */}
                {isLoading && (
                  <div className="flex items-center space-x-2 text-legal-500">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-legal-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-legal-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-legal-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm">Legal Bot AI is thinking...</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Chat Input - Fixed at Bottom */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-legal-200 px-4 py-4 z-30">
            <div className="max-w-4xl mx-auto md:ml-64">
              <div className="relative">
                <div className="flex items-center bg-white border-2 border-legal-200 rounded-2xl px-4 md:px-6 py-3 md:py-4 focus-within:ring-4 focus-within:ring-legal-100 focus-within:border-legal-500 transition-all duration-200 shadow-soft hover:shadow-elegant">
                  <button
                    disabled={isLoading}
                    className={`mr-3 md:mr-4 p-2 rounded-xl transition-all duration-200 ${isLoading
                      ? 'text-legal-300 cursor-not-allowed'
                      : 'text-legal-400 hover:text-legal-600 hover:bg-legal-50'
                      }`}
                  >
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                  <div className="flex-1">
                    <ChatInput onSend={(t) => sendMessage(t)} disabled={isLoading} />
                  </div>
                  <button
                    disabled={isLoading}
                    onClick={() => {
                      const input = document.querySelector('input[placeholder="Ask a legal question..."]');
                      if (input && input.value.trim()) {
                        sendMessage(input.value.trim());
                        input.value = '';
                      }
                    }}
                    className={`ml-3 md:ml-4 p-2 rounded-xl transition-all duration-200 ${isLoading
                      ? 'text-legal-300 cursor-not-allowed'
                      : 'text-legal-400 hover:text-legal-600 hover:bg-legal-50'
                      }`}
                  >
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
