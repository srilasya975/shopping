const Privacy = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
                <p className="text-gray-500 mb-8">Last updated: January 14, 2026</p>

                <div className="prose prose-blue max-w-none text-gray-600">
                    <p className="text-lg">
                        At ShopModern, your privacy is our priority. This policy outlines how we collect, use, and protect your personal information.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Information We Collect</h3>
                    <p>
                        We collect information you provide directly to us, such as when you create an account, make a purchase, or contact customer support. This may include:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 mt-4 mb-6">
                        <li>Name, email address, and phone number</li>
                        <li>Billing and shipping addresses</li>
                        <li>Payment information (processed securely by third-party providers)</li>
                        <li>Order history and preferences</li>
                    </ul>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. How We Use Your Information</h3>
                    <p>
                        We use details to process orders, send shipping updates, improved our website using analytics, and communicate relevant offers (which you can opt-out of at any time).
                    </p>

                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-8">
                        <h4 className="font-bold text-blue-900 mb-2">Data Security</h4>
                        <p className="text-sm text-blue-800">
                            We implement industry-standard security measures, including SSL encryption, to protect your personal data during transmission and storage.
                        </p>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Cookies & Tracking</h3>
                    <p>
                        We use cookies to personalize your experience, remember your cart items, and analyze site traffic. You can control cookie preferences through your browser settings.
                    </p>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Third-Party Sharing</h3>
                    <p>
                        We do not sell your data. We only share necessary information with trusted partners for:
                    </p>
                    <ul className="list-disc pl-5 space-y-2 mt-4 mb-6">
                        <li>Shipping functionality (e.g., FedEx, UPS)</li>
                        <li>Payment processing (e.g., Stripe, PayPal)</li>
                        <li>Email marketing (only if you opted in)</li>
                    </ul>

                    <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">5. Contact Us</h3>
                    <p>
                        If you have questions about this privacy policy, please contact our Data Protection Officer at privacy@shopmodern.com.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
