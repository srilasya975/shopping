const Terms = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms & Conditions</h1>
                <p className="text-gray-500 mb-8">Last updated: January 14, 2026</p>

                <div className="prose prose-blue max-w-none text-gray-600">
                    <p className="text-lg">
                        Welcome to ShopModern. By accessing our website and placing orders, you agree to constitute a binding agreement with these terms.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Use of Service</h3>
                    <p>
                        You must be at least 18 years old to use this service. You agree not to use our products for any illegal or unauthorized purpose.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. Products & Pricing</h3>
                    <p>
                        We strive to display product colors and images accurately, but cannot guarantee your monitor's display will be exact. Prices are subject to change without notice. We reserve the right to modify or discontinue any product at any time.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Order Acceptance</h3>
                    <p>
                        We reserve the right to refuse any order you place with us. In the event that we make a change to or cancel an order, we may attempt to notify you via the email provided.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Intellectual Property</h3>
                    <p>
                        All content on this site, including text, graphics, logos, and images, is the property of ShopModern and protected by international copyright laws.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">5. Limitation of Liability</h3>
                    <p>
                        ShopModern shall not be liable for any indirect, incidental, special, consequential or punitive damages resulting from your use of or inability to use the service.
                    </p>

                    <div className="mt-12 pt-8 border-t border-gray-100">
                        <p className="text-sm text-gray-500">
                            Refusal to accept these terms prohibits use of this website.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Terms;
