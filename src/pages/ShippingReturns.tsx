import { Truck, RotateCcw, Clock, ShieldCheck, Check } from 'lucide-react';

const ShippingReturns = () => {
    return (
        <div className="min-h-screen bg-white py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 text-center mb-16">Shipping & Returns</h1>

                {/* Shipping Section */}
                <div className="mb-20">
                    <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-4">
                        <Truck className="w-8 h-8 text-blue-600" />
                        <h2 className="text-2xl font-bold text-gray-900">Shipping Information</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <Clock className="w-8 h-8 text-green-500 mb-4" />
                            <h3 className="font-bold text-gray-900 mb-2">Standard Delivery</h3>
                            <p className="text-sm text-gray-600 mb-2">3-5 Business Days</p>
                            <p className="font-bold text-gray-900">$5.99</p>
                        </div>
                        <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                            <Truck className="w-8 h-8 text-blue-600 mb-4" />
                            <h3 className="font-bold text-gray-900 mb-2">Express Delivery</h3>
                            <p className="text-sm text-gray-600 mb-2">1-2 Business Days</p>
                            <p className="font-bold text-gray-900">$12.99</p>
                        </div>
                        <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
                            <ShieldCheck className="w-8 h-8 text-purple-600 mb-4" />
                            <h3 className="font-bold text-gray-900 mb-2">Free Shipping</h3>
                            <p className="text-sm text-gray-600 mb-2">Orders over $100</p>
                            <p className="font-bold text-green-600">FREE</p>
                        </div>
                    </div>

                    <div className="prose prose-gray max-w-none text-gray-600">
                        <p>
                            All orders are processed within 24 hours. You will receive a shipment confirmation email containing your tracking number(s) once your order has shipped. The tracking number will be active within 24 hours.
                        </p>
                    </div>
                </div>

                {/* Returns Section */}
                <div>
                    <div className="flex items-center gap-4 mb-10 border-b border-gray-100 pb-4">
                        <RotateCcw className="w-8 h-8 text-blue-600" />
                        <h2 className="text-2xl font-bold text-gray-900">Easy Returns Process</h2>
                    </div>

                    <div className="relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-8 left-10 right-10 h-0.5 bg-gray-200 -z-10"></div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {[
                                { title: "Request Return", desc: "Go to your Profile > Orders and select 'Return'." },
                                { title: "Pack Items", desc: "Pack items in original packaging with tags." },
                                { title: "Ship It", desc: "Use the provided prepaid shipping label." },
                                { title: "Get Refunded", desc: "Refund processed within 5-7 business days." }
                            ].map((step, idx) => (
                                <div key={idx} className="relative bg-white pt-4 text-center md:text-center flex flex-col items-center md:block">
                                    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mb-4 shadow-lg shadow-blue-200">
                                        {idx + 1}
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-sm text-gray-500">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 bg-yellow-50 border border-yellow-100 rounded-xl p-6 flex gap-4">
                        <ShieldCheck className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold text-yellow-800 mb-1">Return Policy Highlights</h4>
                            <ul className="text-sm text-yellow-800 space-y-1">
                                <li className="flex items-center gap-2"><Check className="w-3 h-3" /> Items must be returned within 30 days of delivery.</li>
                                <li className="flex items-center gap-2"><Check className="w-3 h-3" /> Items must be unworn, unwashed, and with original tags.</li>
                                <li className="flex items-center gap-2"><Check className="w-3 h-3" /> Final sale items cannot be returned.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShippingReturns;
