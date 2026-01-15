import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import Skeleton from '../components/ui/Skeleton';

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [isLoading, setIsLoading] = useState(true);

    // Initialize state from URL params or defaults
    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
    const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);
    const [showOffersOnly, setShowOffersOnly] = useState(false);
    const [sortBy, setSortBy] = useState('default');
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    // Simulate loading
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 800);
        return () => clearTimeout(timer);
    }, [selectedCategory, selectedSubCategories, showOffersOnly, sortBy, searchQuery]);

    // Sync state with URL when params change (e.g. from Navbar)
    useEffect(() => {
        const categoryParam = searchParams.get('category');
        const searchParam = searchParams.get('search');
        const subCategoryParam = searchParams.get('subCategory');

        if (categoryParam) {
            setSelectedCategory(categoryParam);
            // If subCategory param exists, set it, otherwise reset only if category changed (this logic might need refinement but simple for now)
            if (subCategoryParam) {
                setSelectedSubCategories([subCategoryParam]);
            } else if (categoryParam !== selectedCategory) {
                setSelectedSubCategories([]);
            }
        }
        if (searchParam) setSearchQuery(searchParam);
    }, [searchParams]);

    // Update URL when filters change
    const updateFilters = (key: string, value: string) => {
        const newParams = new URLSearchParams(searchParams);
        if (value && value !== 'all' && value !== '') {
            newParams.set(key, value);
        } else {
            newParams.delete(key);
        }
        setSearchParams(newParams);
    };

    const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

    // Get available sub-categories for the selected main category
    const availableSubCategories = useMemo(() => {
        if (selectedCategory === 'all') return [];
        const categoryProducts = products.filter(p => p.category === selectedCategory);
        return Array.from(new Set(categoryProducts.map(p => p.subCategory))).filter(Boolean).sort();
    }, [selectedCategory]);

    const handleSubCategoryChange = (subCat: string) => {
        setSelectedSubCategories(prev =>
            prev.includes(subCat)
                ? prev.filter(c => c !== subCat)
                : [...prev, subCat]
        );
    };

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        // 1. Filter by Category
        if (selectedCategory !== 'all') {
            result = result.filter(p => p.category === selectedCategory);
        }

        // 2. Filter by Sub-Category
        if (selectedSubCategories.length > 0) {
            result = result.filter(p => selectedSubCategories.includes(p.subCategory));
        }

        // 3. Filter by "On Offer"
        if (showOffersOnly) {
            result = result.filter(p => (p.discount || 0) > 0);
        }

        // 4. Filter by Search Query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.title.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query) ||
                p.brand.toLowerCase().includes(query)
            );
        }

        // 4. Sort
        if (sortBy === 'price-low-high') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high-low') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating.rate - a.rating.rate);
        }

        return result;
    }, [selectedCategory, selectedSubCategories, showOffersOnly, searchQuery, sortBy]);

    const handleCategoryChange = (category: string) => {
        setSelectedCategory(category);
        setSelectedSubCategories([]); // Clear sub-cats
        updateFilters('category', category);
        setIsMobileFiltersOpen(false);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setSearchQuery(query);
    };

    return (
        <div className="w-full px-4 sm:px-6 lg:px-8 py-8 min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters Sidebar (Desktop) */}
                <div className={`lg:w-64 flex-shrink-0 space-y-8 ${isMobileFiltersOpen ? 'fixed inset-0 z-50 bg-white dark:bg-gray-900 p-6 overflow-y-auto' : 'hidden lg:block'}`}>
                    <div className="flex justify-between items-center lg:hidden mb-6">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Filters</h2>
                        <button onClick={() => setIsMobileFiltersOpen(false)} className="text-gray-500 dark:text-gray-400">
                            Close
                        </button>
                    </div>

                    {/* Offers Toggle */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/50">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <div className="relative flex items-center">
                                <input
                                    type="checkbox"
                                    checked={showOffersOnly}
                                    onChange={(e) => setShowOffersOnly(e.target.checked)}
                                    className="peer w-5 h-5 border-2 border-blue-300 dark:border-blue-700 rounded checked:bg-blue-600 checked:border-blue-600 transition-colors appearance-none"
                                />
                                <svg className="absolute w-3.5 h-3.5 text-white left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                            </div>
                            <span className="font-bold text-blue-800 dark:text-blue-300">Show Offers Only</span>
                        </label>
                    </div>

                    {/* Category Filter */}
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <Filter className="w-4 h-4" /> Categories
                        </h3>
                        <div className="space-y-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => handleCategoryChange(cat)}
                                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors capitalize ${selectedCategory === cat
                                        ? 'bg-blue-50 text-blue-600 font-medium dark:bg-blue-900/20 dark:text-blue-400'
                                        : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Sub-Category Filter (Only if main category selected) */}
                    {availableSubCategories.length > 0 && (
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Sub-Categories</h3>
                            <div className="space-y-2">
                                {availableSubCategories.map(subCat => (
                                    <label key={subCat} className="flex items-center gap-3 cursor-pointer group">
                                        <div className="relative flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={selectedSubCategories.includes(subCat)}
                                                onChange={() => handleSubCategoryChange(subCat)}
                                                className="peer w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded checked:bg-blue-600 checked:border-blue-600 transition-colors appearance-none"
                                            />
                                            <svg className="absolute w-3.5 h-3.5 text-white left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                                                <path d="M20 6L9 17l-5-5" />
                                            </svg>
                                        </div>
                                        <span className={`text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${selectedSubCategories.includes(subCat) ? 'text-gray-900 dark:text-white font-medium' : ''}`}>
                                            {subCat}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Main Content */}
                <div className="flex-1">
                    {/* Header & Controls */}
                    <div className="flex flex-col gap-6 mb-8">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                    {selectedCategory === 'all' ? 'All Products' : <span className="capitalize">{selectedCategory}</span>}
                                </h1>
                                <p className="text-gray-500 dark:text-gray-400">
                                    Showing {filteredAndSortedProducts.length} results
                                </p>
                            </div>

                            <button
                                onClick={() => setIsMobileFiltersOpen(true)}
                                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 font-medium w-full sm:w-auto justify-center"
                            >
                                <SlidersHorizontal className="w-5 h-5" />
                                Filters
                            </button>
                        </div>

                        {/* Toolbar */}
                        <div className="flex flex-col sm:flex-row gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors duration-300">
                            {/* Search */}
                            <div className="relative flex-1">
                                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                />
                            </div>

                            {/* Sort Select */}
                            <div className="sm:min-w-[200px]">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none cursor-pointer transition-all text-gray-900 dark:text-white"
                                >
                                    <option value="default">Sort by: Relevancy</option>
                                    <option value="price-low-high">Price: Low to High</option>
                                    <option value="price-high-low">Price: High to Low</option>
                                    <option value="rating">Top Rated</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {isLoading ? (
                            Array.from({ length: 6 }).map((_, index) => (
                                <div key={index} className="bg-white rounded-xl border border-gray-100 p-4 h-full flex flex-col gap-4">
                                    <Skeleton className="w-full aspect-square rounded-lg" />
                                    <div className="space-y-2">
                                        <Skeleton width="80%" height="20px" />
                                        <Skeleton width="40%" height="16px" />
                                    </div>
                                    <div className="mt-auto flex justify-between items-center pt-4">
                                        <Skeleton width="30%" height="24px" />
                                        <Skeleton width="40px" height="40px" variant="circular" />
                                    </div>
                                </div>
                            ))
                        ) : (
                            filteredAndSortedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        )}
                    </div>

                    {/* Empty State */}
                    {!isLoading && filteredAndSortedProducts.length === 0 && (
                        <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-800">
                            <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                                <SearchIcon className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No products found</h3>
                            <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filters to find what you're looking for.</p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('all');
                                    setSelectedSubCategories([]);
                                    setShowOffersOnly(false);
                                    updateFilters('category', 'all');
                                }}
                                className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
