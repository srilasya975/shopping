import { Award, Globe, Heart } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative bg-blue-900 text-white py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="relative w-full mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Story</h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
                        We believe in bringing the best of the world's products directly to your doorstep, with a commitment to quality, sustainability, and exceptional service.
                    </p>
                </div>
            </div>

            {/* Stats Section */}
            <div className="py-16 bg-gray-50">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
                            <div className="text-gray-600 font-medium">Years Active</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-blue-600 mb-2">50k+</div>
                            <div className="text-gray-600 font-medium">Happy Customers</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-blue-600 mb-2">24h</div>
                            <div className="text-gray-600 font-medium">Support Time</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-blue-600 mb-2">100+</div>
                            <div className="text-gray-600 font-medium">Brands Partnered</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mission Section */}
            <div className="py-20 w-full px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">We're more than just a store. We're a community dedicated to better living.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="text-center p-6 border border-gray-100 rounded-2xl hover:shadow-xl transition-shadow">
                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Award className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
                        <p className="text-gray-600">We handpick every item to ensure it meets our rigorous standards for durability and design.</p>
                    </div>
                    <div className="text-center p-6 border border-gray-100 rounded-2xl hover:shadow-xl transition-shadow">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Globe className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Sustainability First</h3>
                        <p className="text-gray-600">We partner with eco-conscious brands to minimize our environmental footprint.</p>
                    </div>
                    <div className="text-center p-6 border border-gray-100 rounded-2xl hover:shadow-xl transition-shadow">
                        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Heart className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Customer Love</h3>
                        <p className="text-gray-600">Our support team is always here for you, ensuring a seamless shopping experience.</p>
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="bg-gray-50 py-20">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Meet Our Leadership</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: 'Sarah Johnson', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80' },
                            { name: 'Michael Chen', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
                            { name: 'Emily Davis', role: 'Operations Director', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80' },
                            { name: 'David Wilson', role: 'Tech Lead', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' }
                        ].map((member, idx) => (
                            <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                <img src={member.img} alt={member.name} className="w-full h-64 object-cover" />
                                <div className="p-6 text-center">
                                    <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                                    <p className="text-blue-600 font-medium">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
