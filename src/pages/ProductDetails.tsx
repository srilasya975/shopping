import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingCart, ArrowLeft, Heart, Share2 } from 'lucide-react';
import { products } from '../data/products';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import ShareModal from '../components/ui/ShareModal';

const ProductDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { showToast } = useToast();
    const { isAuthenticated } = useAuth();
    const [product, setProduct] = useState<Product | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState('');
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);

    useEffect(() => {
        const foundProduct = products.find(p => p.id === Number(id));
        if (foundProduct) {
            setProduct(foundProduct);
            setSelectedImage(foundProduct.image);
            // Reset quantity on product change
            setQuantity(1);
        } else {
            // Handle not found
            navigate('/not-found');
        }
    }, [id, navigate]);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    const handleQuantityChange = (type: 'increase' | 'decrease') => {
        if (type === 'decrease' && quantity > 1) {
            setQuantity(prev => prev - 1);
        } else if (type === 'increase' && quantity < product.stock) {
            setQuantity(prev => prev + 1);
        }
    };

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/products" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-8 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Products
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                {/* Image Gallery Section */}
                <div className="space-y-4">
                    <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                        <img
                            src={selectedImage}
                            alt={product.title}
                            className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                    {/* Mock Thumbnails (Using same image for demo since we only have one per product in mock data) */}
                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedImage(product.image)}
                                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImage === product.image ? 'border-blue-600 ring-2 ring-blue-100' : 'border-transparent hover:border-gray-300'
                                    }`}
                            >
                                <img src={product.image} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info Section */}
                <div className="flex flex-col">
                    <div className="mb-2">
                        <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm bg-blue-50 px-3 py-1 rounded-full">
                            {product.category}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                        {product.title}
                    </h1>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex items-center text-yellow-400 gap-1">
                            <Star className="fill-current w-5 h-5" />
                            <span className="text-gray-900 font-bold ml-1">{product.rating.rate}</span>
                        </div>
                        <span className="text-gray-300">|</span>
                        <span className="text-gray-500">{product.rating.count} reviews</span>
                    </div>

                    <div className="text-4xl font-bold text-gray-900 mb-6">
                        ${product.price.toFixed(2)}
                    </div>

                    <div className="prose prose-gray mb-8">
                        <p className="text-gray-600 text-lg leading-relaxed">
                            {product.description}
                        </p>
                    </div>

                    <div className="border-t border-gray-200 my-8"></div>

                    {/* Actions */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-6">
                            <span className="text-gray-700 font-medium">Quantity</span>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                                <button
                                    onClick={() => handleQuantityChange('decrease')}
                                    className="p-3 hover:bg-gray-50 transition-colors disabled:opacity-50"
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="w-4 h-4 text-gray-600" />
                                </button>
                                <span className="w-12 text-center font-semibold text-gray-900">{quantity}</span>
                                <button
                                    onClick={() => handleQuantityChange('increase')}
                                    className="p-3 hover:bg-gray-50 transition-colors disabled:opacity-50"
                                    disabled={quantity >= product.stock}
                                >
                                    <Plus className="w-4 h-4 text-gray-600" />
                                </button>
                            </div>
                            <span className="text-sm text-gray-500">
                                {product.stock} pieces available
                            </span>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    if (!isAuthenticated) {
                                        showToast('Please login to add items to cart', 'info');
                                        navigate('/login');
                                        return;
                                    }
                                    for (let i = 0; i < quantity; i++) {
                                        addToCart(product);
                                    }
                                }}
                                className="flex-1 bg-green-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-200 active:scale-95 cursor-pointer"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </button>
                            <button
                                onClick={() => {
                                    if (isInWishlist(product.id)) {
                                        removeFromWishlist(product.id);
                                        showToast('Removed from wishlist', 'info');
                                    } else {
                                        addToWishlist(product);
                                        showToast('Added to wishlist');
                                    }
                                }}
                                className={`p-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors active:scale-95 cursor-pointer ${isInWishlist(product.id) ? 'text-red-500 border-red-200 bg-red-50' : 'text-gray-400 hover:text-red-500'
                                    }`}
                            >
                                <Heart className={`w-6 h-6 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                            </button>
                            <button
                                onClick={() => setIsShareModalOpen(true)}
                                className="p-4 border border-gray-300 rounded-xl hover:bg-gray-50 text-gray-400 hover:text-blue-600 transition-colors active:scale-95 cursor-pointer"
                            >
                                <Share2 className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    <ShareModal
                        isOpen={isShareModalOpen}
                        onClose={() => setIsShareModalOpen(false)}
                        productUrl={window.location.href}
                        productTitle={product.title}
                    />

                    <div className="mt-8 bg-gray-50 p-6 rounded-xl space-y-3">
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            Free shipping on orders over $100
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            30-day return policy
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
