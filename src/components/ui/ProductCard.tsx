import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye, Heart } from 'lucide-react';
import type { Product } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { showToast } = useToast();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const inWishlist = isInWishlist(product.id);

    const [timeLeft, setTimeLeft] = useState<number | null>(null);

    useEffect(() => {
        if (product.flashSale) {
            setTimeLeft(60); // 1 minute in seconds
            const timer = setInterval(() => {
                setTimeLeft((prev: number | null) => {
                    if (prev === null || prev <= 0) {
                        clearInterval(timer);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [product.flashSale]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!isAuthenticated) {
            showToast('Please login to add items to cart', 'info');
            navigate('/login');
            return;
        }
        addToCart(product);
        showToast(`Added ${product.title} to cart`);
    };

    const handleWishlistToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        if (inWishlist) {
            removeFromWishlist(product.id);
            showToast(`Removed from wishlist`, 'info');
        } else {
            addToWishlist(product);
            showToast(`Added to wishlist`);
        }
    };

    return (
        <div className="group bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full active:scale-[0.99] cursor-pointer">
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                        onClick={handleAddToCart}
                        className="p-3 bg-white text-gray-900 rounded-full hover:bg-green-600 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 active:scale-90"
                        title="Add to Cart"
                    >
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                    <button
                        onClick={handleWishlistToggle}
                        className={`p-3 bg-white rounded-full hover:bg-red-500 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 active:scale-90 ${inWishlist ? 'text-red-500' : 'text-gray-900'}`}
                        title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                        <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                    </button>
                    <Link
                        to={`/products/${product.id}`}
                        className="p-3 bg-white text-gray-900 rounded-full hover:bg-blue-600 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100 active:scale-90"
                        title="View Details"
                    >
                        <Eye className="w-5 h-5" />
                    </Link>
                </div>

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
                    {product.flashSale && timeLeft !== null && timeLeft > 0 && (
                        <div className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded animate-pulse shadow-sm">
                            Limited Offer: {formatTime(timeLeft)}
                        </div>
                    )}
                    {product.discount && (
                        <div className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                            -{product.discount}% OFF
                        </div>
                    )}
                    {product.stock <= 5 && (
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                            Low Stock
                        </span>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="p-4 bg-white dark:bg-gray-900">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{product.category}</span>
                    <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-gray-600 font-medium">{product.rating.rate}</span>
                        <span className="text-xs text-gray-400">({product.rating.count})</span>
                    </div>
                </div>

                <div className="mb-1">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{product.brand}</span>
                </div>

                <Link to={`/products/${product.id}`}>
                    <h3 className="text-gray-900 dark:text-white font-semibold text-lg mb-2 line-clamp-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        {product.title}
                    </h3>
                </Link>

                <div className="flex items-center justify-between mt-3">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
                    <button
                        onClick={handleAddToCart}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-green-700 transition-all active:scale-95 shadow-sm hover:shadow-md"
                    >
                        <ShoppingCart className="w-4 h-4" />
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
