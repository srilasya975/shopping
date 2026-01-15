import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="w-full px-4 sm:px-6 lg:px-8 py-16 text-center min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
                <div className="flex justify-center mb-6">
                    <div className="bg-blue-50 p-4 rounded-full">
                        <ShoppingBag className="w-12 h-12 text-green-500" />
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                    Looks like you haven't added anything to your cart yet. Browse our products and find something you love!
                </p>
                <Link
                    to="/products"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8 min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Cart Items List */}
                <div className="lg:col-span-8 space-y-6">
                    {cart.map((item) => (
                        <div key={item.id} className="flex gap-6 p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            {/* Product Image */}
                            <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover object-center"
                                />
                            </div>

                            {/* Product Details */}
                            <div className="flex-1 flex flex-col sm:flex-row sm:justify-between">
                                <div className="flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 mb-1">
                                            <Link to={`/products/${item.id}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                                {item.title}
                                            </Link>
                                        </h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{item.category}</p>
                                    </div>
                                    <div className="mt-4 sm:mt-0 font-bold text-xl text-gray-900 sm:hidden">
                                        ${item.price.toFixed(2)}
                                    </div>
                                </div>

                                {/* Controls */}
                                <div className="mt-4 sm:mt-0 flex flex-col items-end justify-between">
                                    <span className="hidden sm:block font-bold text-xl text-gray-900">
                                        ${item.price.toFixed(2)}
                                    </span>

                                    <div className="flex items-center gap-6 mt-4">
                                        {/* Quantity Selector */}
                                        <div className="flex items-center border border-gray-200 rounded-lg">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="p-2 hover:bg-gray-50 text-gray-600 transition-colors disabled:opacity-50"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="p-2 hover:bg-gray-50 text-gray-600 transition-colors disabled:opacity-50"
                                                disabled={item.quantity >= item.stock}
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-red-500 hover:text-red-600 font-medium text-sm flex items-center gap-1 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            <span className="hidden sm:inline">Remove</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    <Link to="/products" className="inline-flex items-center text-gray-600 hover:text-blue-600 font-medium transition-colors mt-6">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Continue Shopping
                    </Link>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-4">
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm sticky top-24">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6 text-gray-600 dark:text-gray-400">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping estimate</span>
                                <span className="text-green-600">Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax estimate</span>
                                <span>${(cartTotal * 0.08).toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-800 pt-4 flex justify-between items-center">
                                <span className="text-lg font-bold text-gray-900 dark:text-white">Order Total</span>
                                <span className="text-2xl font-bold text-blue-600">
                                    ${(cartTotal * 1.08).toFixed(2)}
                                </span>
                            </div>
                        </div>

                        <Link
                            to="/checkout"
                            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center"
                        >
                            Proceed to Checkout
                        </Link>

                        <p className="text-xs text-center text-gray-500 dark:text-gray-500 mt-4">
                            Secure Checkout - SSL Encrypted
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
