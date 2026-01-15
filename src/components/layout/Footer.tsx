import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone, CreditCard } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 text-slate-300">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2">
                            ShopVibe
                        </Link>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            Your one-stop shop for everything you need. Premium quality, best prices, and fast shipping.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-white text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/products" className="text-slate-400 hover:text-white transition-colors">Shop</Link></li>
                            <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-white">Information</h3>
                        <ul className="space-y-2 text-slate-400">
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
                            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div>
                        <h3 className="font-semibold text-white text-lg mb-4">Contact Us</h3>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-start gap-3 text-slate-400">
                                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5 text-slate-500" />
                                <span>123 Shopping Ave, Retail City, RC 10001</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Phone className="h-5 w-5 flex-shrink-0 text-slate-500" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Mail className="h-5 w-5 flex-shrink-0 text-slate-500" />
                                <span>support@shopvibe.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        &copy; {new Date().getFullYear()} ShopVibe. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4 text-slate-500">
                        <CreditCard className="h-6 w-6" />
                        {/* Add more payment icons here usually, keeping it simple with Lucide */}
                        <span className="text-sm">Secure Payment</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
