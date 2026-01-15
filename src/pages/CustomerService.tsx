import { useState } from 'react';
import { CreditCard, Wrench, RefreshCw, ChevronRight, ShieldCheck, AlertCircle, Phone, Mail, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerService = () => {
    const [activeTab, setActiveTab] = useState<'payments' | 'troubleshoot' | 'returns'>('payments');

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 transition-colors duration-300">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Customer Service</h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        How can we help you today? Manage your settings, troubleshoot issues, or process returns.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 sticky top-24">
                            <nav className="space-y-2">
                                <button
                                    onClick={() => setActiveTab('payments')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'payments'
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    <CreditCard className="w-5 h-5" />
                                    <span className="font-medium">Payment Settings</span>
                                </button>
                                <button
                                    onClick={() => setActiveTab('troubleshoot')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'troubleshoot'
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    <Wrench className="w-5 h-5" />
                                    <span className="font-medium">Troubleshoot</span>
                                </button>
                                <button
                                    onClick={() => setActiveTab('returns')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'returns'
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    <RefreshCw className="w-5 h-5" />
                                    <span className="font-medium">Refunds & Returns</span>
                                </button>
                            </nav>

                            <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800">
                                <h3 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Contact Support</h3>
                                <div className="space-y-4 px-4">
                                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                        <Phone className="w-4 h-4" />
                                        <span>+1 (555) 123-4567</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                                        <Mail className="w-4 h-4" />
                                        <span>support@shopvibe.com</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-3">
                        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 md:p-8 min-h-[500px]">

                            {/* Payment Settings */}
                            {activeTab === 'payments' && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Payment Settings</h2>
                                        <p className="text-gray-500 dark:text-gray-400">Manage your saved payment methods and billing information.</p>
                                    </div>

                                    <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/50 flex items-start gap-4">
                                        <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white mb-1">Secure Encryption</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Your payment information is encrypted and securely stored. We never share your full card details.</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="font-semibold text-gray-900 dark:text-white">Saved Cards</h3>
                                        <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="bg-gray-100 dark:bg-gray-800 w-12 h-8 rounded flex items-center justify-center">
                                                    <span className="font-bold text-xs text-gray-500">VISA</span>
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">Visa ending in 4242</p>
                                                    <p className="text-sm text-gray-500">Expires 12/28</p>
                                                </div>
                                            </div>
                                            <button className="text-red-600 hover:text-red-700 text-sm font-medium">Remove</button>
                                        </div>

                                        <button className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl text-gray-500 dark:text-gray-400 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2">
                                            <CreditCard className="w-5 h-5" /> Add New Payment Method
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Troubleshoot Settings */}
                            {activeTab === 'troubleshoot' && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Troubleshoot</h2>
                                        <p className="text-gray-500 dark:text-gray-400">Quick fixes for common issues and app performance.</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 transition-colors cursor-pointer group">
                                            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
                                                <RefreshCw className="w-6 h-6" />
                                            </div>
                                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Clear App Cache</h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Resolve loading issues by clearing temporary data.</p>
                                            <button className="text-blue-600 font-medium text-sm">Clear Cache &rarr;</button>
                                        </div>

                                        <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 transition-colors cursor-pointer group">
                                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
                                                <Wrench className="w-6 h-6" />
                                            </div>
                                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">System Status</h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Check if our servers are running smoothly.</p>
                                            <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> All Systems Operational
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Common Questions</h3>
                                        <div className="space-y-4">
                                            {[
                                                "Why is my cart empty?",
                                                "How do I reset my password?",
                                                "Where is my order confirmation?"
                                            ].map((q, i) => (
                                                <div key={i} className="flex justify-between items-center bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                                    <span className="text-gray-700 dark:text-gray-300 font-medium">{q}</span>
                                                    <ChevronRight className="w-4 h-4 text-gray-400" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Refunds and Returns */}
                            {activeTab === 'returns' && (
                                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Refunds & Returns</h2>
                                        <p className="text-gray-500 dark:text-gray-400">Manage your returns and track refund status.</p>
                                    </div>

                                    <div className="p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-100 dark:border-yellow-900/50 flex items-start gap-4">
                                        <AlertCircle className="w-6 h-6 text-yellow-600 shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-gray-900 dark:text-white mb-1">Return Policy</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Items can be returned within 30 days of delivery. Products must be in original condition with tags attached.</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-6 rounded-xl text-center">
                                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
                                                <RefreshCw className="w-8 h-8" />
                                            </div>
                                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Start a Return</h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Select an order from your history to initiate a return or exchange.</p>
                                            <Link
                                                to="/profile"
                                                className="inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors w-full"
                                            >
                                                Go to My Orders
                                            </Link>
                                        </div>

                                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-6 rounded-xl text-center">
                                            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-600 mx-auto mb-4">
                                                <HelpCircle className="w-8 h-8" />
                                            </div>
                                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Check Refund Status</h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Enter your Return ID to track the status of your refund.</p>
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    placeholder="Enter ID (e.g. RET-123)"
                                                    className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                                />
                                                <button className="px-4 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap">
                                                    Track
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerService;
