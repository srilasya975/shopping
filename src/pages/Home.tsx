import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Clock, RotateCcw, PartyPopper } from 'lucide-react';
import canvasConfetti from 'canvas-confetti';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import DealsTicker from '../components/ui/DealsTicker';
import CategoryBar from '../components/ui/CategoryBar';
import Reveal from '../components/ui/Reveal';

const Home = () => {
    // Get top rated products (mock logic: just first 4)
    const featuredProducts = products.slice(0, 4);
    const sankrantiRef = useRef<HTMLDivElement>(null);
    const [hasCelebrated, setHasCelebrated] = useState(false);

    const categories = [
        { name: 'Electronics', id: 'electronics', image: 'https://loremflickr.com/800/600/electronics,gadgets' },
        { name: 'Fashion', id: 'fashion', image: 'https://loremflickr.com/800/600/fashion,clothing' },
        { name: 'Home & Living', id: 'home', image: 'https://loremflickr.com/800/600/furniture,livingroom' },
        { name: 'Beauty', id: 'beauty', image: 'https://loremflickr.com/800/600/makeup,beauty' },
        { name: 'Books', id: 'books', image: 'https://loremflickr.com/800/600/library,book' },
        { name: 'Groceries', id: 'groceries', image: 'https://loremflickr.com/800/600/grocery,fruit' },
        { name: 'Automotive', id: 'automotive', image: 'https://loremflickr.com/800/600/car,repair' },
        { name: 'Pet Supplies', id: 'pets', image: 'https://loremflickr.com/800/600/dog,cat' },
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasCelebrated) {
                    setHasCelebrated(true);

                    // Trigger Confetti
                    const duration = 3000;
                    const end = Date.now() + duration;

                    (function frame() {
                        canvasConfetti({
                            particleCount: 5,
                            angle: 60,
                            spread: 55,
                            origin: { x: 0 },
                            // Rainbow colors
                            colors: ['#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42', '#ffa62d', '#ff36ff']
                        });
                        canvasConfetti({
                            particleCount: 5,
                            angle: 120,
                            spread: 55,
                            origin: { x: 1 },
                            colors: ['#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42', '#ffa62d', '#ff36ff']
                        });

                        if (Date.now() < end) {
                            requestAnimationFrame(frame);
                        }
                    }());
                }
            },
            { threshold: 0.5 } // Trigger when 50% visible
        );

        if (sankrantiRef.current) {
            observer.observe(sankrantiRef.current);
        }

        return () => observer.disconnect();
    }, [hasCelebrated]);

    return (
        <div className="min-h-screen overflow-x-hidden bg-white dark:bg-gray-950">
            {/* Deals Ticker */}
            <DealsTicker />

            {/* Category Bar */}
            <CategoryBar />

            {/* Hero Section */}
            <section className="relative h-[500px] md:h-[600px] flex items-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80"
                        alt="Hero Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gray-900/40" />
                </div>

                <div className="relative z-10 w-full px-4 sm:px-6 lg:px-12 text-center md:text-left">
                    <Reveal>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Discover Style <br />
                            <span className="text-blue-400">That Defines You</span>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.4}>
                        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl mx-auto md:mx-0">
                            Explore our curated collection of premium electronics, fashion, and lifestyle products designed to elevate your everyday.
                        </p>
                    </Reveal>
                    <Reveal delay={0.6}>
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-all transform hover:scale-105"
                        >
                            Shop Now <ArrowRight className="w-5 h-5" />
                        </Link>
                    </Reveal>
                </div>
            </section>

            {/* Sankranti Special Section */}
            <section ref={sankrantiRef} className="py-12 bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-inner">
                <div className="w-full px-4 text-center">
                    <div className="flex justify-center items-center gap-3 mb-4">
                        <PartyPopper className={`w-8 h-8 ${hasCelebrated ? 'animate-bounce' : ''}`} />
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Happy Makar Sankranti!</h2>
                        <PartyPopper className={`w-8 h-8 ${hasCelebrated ? 'animate-bounce' : ''}`} />
                    </div>
                    <p className="text-lg md:text-xl font-medium opacity-90 max-w-2xl mx-auto">
                        Celebrating the festival of harvest with sweet deals! <br />
                        Enjoy <span className="font-bold text-yellow-100 bg-orange-600 px-2 py-0.5 rounded">Flat 20% OFF</span> on specific Ethnic Wear categories.
                    </p>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-12 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
                <div className="w-full px-4 sm:px-6 lg:px-12">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        <Reveal delay={0.2} width="100%">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-50 rounded-full text-blue-600">
                                    <Truck className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Free Shipping</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">On orders over $100</p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.3} width="100%">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-50 rounded-full text-green-600">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Secure Payment</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">100% secure payment</p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.4} width="100%">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-purple-50 rounded-full text-purple-600">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">24/7 Support</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Dedicated support</p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.5} width="100%">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-orange-50 rounded-full text-orange-600">
                                    <RotateCcw className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Easy Returns</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">30-day return policy</p>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-16 bg-gray-50 dark:bg-gray-950">
                <div className="w-full px-4 sm:px-6 lg:px-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Shop by Category</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((cat, index) => (
                            <Reveal key={cat.id} delay={index * 0.1} width="100%">
                                <Link
                                    to={`/products?category=${cat.id}`}
                                    className="group relative h-64 rounded-2xl overflow-hidden shadow-md block"
                                >
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                                        <h3 className="text-xl font-bold text-white mb-1 group-hover:translate-x-2 transition-transform">{cat.name}</h3>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-16 bg-white dark:bg-gray-900">
                <div className="w-full px-4 sm:px-6 lg:px-12">
                    <div className="flex justify-between items-end mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
                        <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 hover:gap-2 transition-all">
                            View All <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product, index) => (
                            <Reveal key={product.id} delay={index * 0.1} width="100%">
                                <ProductCard product={product} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-20 bg-blue-600">
                <div className="w-full px-4 text-center">
                    <Reveal direction="down" width="100%">
                        <h2 className="text-3xl font-bold text-white mb-4">Stay in the Loop</h2>
                    </Reveal>
                    <Reveal delay={0.3} direction="down" width="100%">
                        <p className="text-blue-100 mb-8 text-lg">Subscribe to our newsletter for exclusive offers and updates.</p>
                    </Reveal>
                    <Reveal delay={0.5} direction="down" width="100%">
                        <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-white/10 border border-white/20 text-white placeholder-blue-200 px-6 py-3 rounded-full flex-1 focus:outline-none focus:bg-white/20 focus:border-white transition-colors backdrop-blur-sm"
                            />
                            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-transform active:scale-95">
                                Subscribe
                            </button>
                        </form>
                    </Reveal>
                </div>
            </section>
        </div>
    );
};

export default Home;
