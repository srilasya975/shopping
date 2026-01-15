import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown, Sun, Moon, PlusCircle, MapPin, Headphones } from 'lucide-react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { cartCount } = useCart();
    const { theme, toggleTheme } = useTheme();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
            setIsMenuOpen(false);
            setSearchQuery('');
        }
    };

    const categories = [
        { name: 'Electronics', path: '/products?category=electronics' },
        { name: 'Fashion', path: '/products?category=fashion' },
        { name: 'Home', path: '/products?category=home' },
        { name: 'Beauty', path: '/products?category=beauty' },
        { name: 'Books', path: '/products?category=books' },
        { name: 'Groceries', path: '/products?category=groceries' },
        { name: 'Auto', path: '/products?category=automotive' },
        { name: 'Pets', path: '/products?category=pets' },
    ];

    return (
        <nav className="bg-white dark:bg-gray-900 sticky top-0 z-50 shadow-sm border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-blue-600 p-1.5 rounded-lg">
                                <ShoppingBag className="h-6 w-6 text-white" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">ShopVibe</span>
                        </Link>
                    </div>

                    {/* Desktop Search Bar */}
                    <div className="hidden md:flex flex-1 max-w-2xl mx-auto items-center gap-6">
                        {isAuthenticated && (
                            <Link to="/profile" className="flex items-center gap-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 whitespace-nowrap text-sm font-medium transition-colors">
                                <MapPin className="w-4 h-4" />
                                <span className="hidden lg:inline">Update Address</span>
                            </Link>
                        )}
                        <form onSubmit={handleSearch} className="relative w-full">
                            <input
                                type="text"
                                placeholder="Search for products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 focus:border-blue-500 transition-all text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                            />
                            <Search className="absolute left-3.5 top-2.5 h-5 w-5 text-gray-400 dark:text-gray-500" />
                        </form>
                    </div>

                    {/* Desktop Navigation & Icons */}
                    <div className="hidden md:flex items-center space-x-4 lg:space-x-6">

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        </button>

                        {/* Categories Dropdown (Simple Hover) */}
                        <div className="relative group cursor-pointer text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">
                            <span className="flex items-center gap-1">Categories <ChevronDown className="h-4 w-4" /></span>
                            <div className="absolute top-full left-0 w-48 bg-white dark:bg-gray-900 shadow-lg rounded-xl border border-gray-100 dark:border-gray-800 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                                {categories.map((cat) => (
                                    <Link
                                        key={cat.name}
                                        to={cat.path}
                                        className="block px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                                    >
                                        {cat.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link to="/customer-service" className="hidden xl:flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                            <Headphones className="h-5 w-5" />
                            <span className="text-sm font-medium">Support</span>
                        </Link>

                        <Link to="/wishlist" className="text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors">
                            <Heart className="h-6 w-6" />
                        </Link>

                        <Link to="/sell" className="hidden lg:flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                            <PlusCircle className="h-6 w-6" />
                            <span className="text-sm font-medium">Become a Seller</span>
                        </Link>

                        <Link to="/cart" className="relative text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                            <ShoppingBag className="h-6 w-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center ring-2 ring-white dark:ring-gray-900">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {isAuthenticated ? (
                            <Link to="/profile" className="flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                                <User className="h-4 w-4" />
                                <span className="text-sm font-medium">Profile</span>
                            </Link>
                        ) : (
                            <Link to="/login" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors">
                                <User className="h-4 w-4" />
                                <span className="text-sm font-medium">Login</span>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <Link to="/cart" className="relative text-gray-600 mr-4">
                            <ShoppingBag className="h-6 w-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center ring-2 ring-white">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="px-4 py-3 space-y-3">
                        <form onSubmit={handleSearch} className="relative w-full mb-4">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:border-blue-500 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                            />
                            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                        </form>

                        <div className="space-y-1">
                            <div className="font-medium text-gray-900 px-2 pb-1">Categories</div>
                            {categories.map((cat) => (
                                <Link
                                    key={cat.name}
                                    to={cat.path}
                                    className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg hover:text-blue-600"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {cat.name}
                                </Link>
                            ))}
                        </div>

                        <div className="border-t border-gray-100 pt-3 flex flex-col space-y-2">
                            <Link
                                to="/wishlist"
                                className="flex items-center px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Heart className="h-5 w-5 mr-3" />
                                Wishlist
                            </Link>
                            <Link
                                to="/sell"
                                className="flex items-center px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <PlusCircle className="h-5 w-5 mr-3" />
                                Become a Seller
                            </Link>
                            {isAuthenticated ? (
                                <Link
                                    to="/profile"
                                    className="flex items-center px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <User className="h-5 w-5 mr-3" />
                                    Profile
                                </Link>
                            ) : (
                                <Link
                                    to="/login"
                                    className="flex items-center px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <User className="h-5 w-5 mr-3" />
                                    Login / Register
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
