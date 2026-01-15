import { Link } from 'react-router-dom';
import { products } from '../../data/products';

const CategoryBar = () => {
    // Define base categories with specific images
    const baseCategories = [
        { id: 'electronics', name: 'Electronics', image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=500&q=80' },
        { id: 'fashion', name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80' },
        { id: 'home', name: 'Home', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&q=80' },
        { id: 'beauty', name: 'Beauty', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=500&q=80' },
        { id: 'sports', name: 'Sports', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&q=80' },
        { id: 'toys', name: 'Toys', image: 'https://images.unsplash.com/photo-1558877385-81a1c7e67d9d?w=500&q=80' },
        { id: 'books', name: 'Books', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500&q=80' },
        { id: 'groceries', name: 'Groceries', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80' },
        { id: 'automotive', name: 'Automotive', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&q=80' },
        { id: 'pets', name: 'Pet Supplies', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500&q=80' },
    ];

    // Initialize category stats with base categories and 0 stock
    const initialCategoryStats: Record<string, { name: string; stock: number; image: string; id: string }> =
        baseCategories.reduce((acc, cat) => {
            acc[cat.id] = { ...cat, stock: 0 };
            return acc;
        }, {} as Record<string, { name: string; stock: number; image: string; id: string }>);

    // Calculate stock for each category based on products
    const categoryStats = products.reduce((acc, product) => {
        // Ensure the category exists in our initial stats, or add it if it's a new one
        if (!acc[product.category]) {
            acc[product.category] = {
                name: product.category,
                stock: 0,
                image: product.image, // Use product image if category not in baseCategories
                id: product.category
            };
        }
        acc[product.category].stock += product.stock;
        return acc;
    }, initialCategoryStats); // Start reduction with our predefined categories

    const categories = Object.values(categoryStats);

    // Helper to get sub-categories for a category
    const getSubCategories = (categoryName: string) => {
        return Array.from(new Set(
            products
                .filter(p => p.category === categoryName)
                .map(p => p.subCategory)
        )).filter(Boolean).sort();
    };

    return (
        <div className="bg-gray-50/80 dark:bg-gray-800/80 backdrop-blur-md py-6 border-b border-gray-200 dark:border-gray-700 relative z-40 transition-colors duration-300">
            <div className="w-full px-4 overflow-visible">
                <div className="flex justify-center flex-wrap gap-8 md:gap-12">
                    {categories.map((cat) => {
                        const subCategories = getSubCategories(cat.id);
                        return (
                            <div key={cat.id} className="group relative">
                                <Link
                                    to={`/products?category=${cat.id}`}
                                    className="flex flex-col items-center gap-3 min-w-[100px] cursor-pointer"
                                >
                                    <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-500 transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:scale-105">
                                        <img
                                            src={cat.image}
                                            alt={cat.name}
                                            className="w-full h-full object-cover"
                                        />
                                        {/* Overlay on Hover */}
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-1">
                                            <span className="text-xs font-bold capitalize text-center leading-tight mb-1 truncate w-full">
                                                {cat.name}
                                            </span>
                                            <span className="text-[10px] bg-blue-600 px-1.5 py-0.5 rounded-full whitespace-nowrap">
                                                {cat.stock} Items
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {cat.name}
                                    </span>
                                </Link>

                                {/* Dropdown Menu */}
                                {subCategories.length > 0 && (
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top pt-2">
                                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white dark:bg-gray-800 rotate-45 border-t border-l border-gray-100 dark:border-gray-700"></div>
                                        <div className="relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden py-2">
                                            {subCategories.map((sub) => (
                                                <Link
                                                    key={sub}
                                                    to={`/products?category=${cat.id}&subCategory=${encodeURIComponent(sub)}`}
                                                    className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                                >
                                                    {sub}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CategoryBar;
