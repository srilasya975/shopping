export interface Rating {
    rate: number;
    count: number;
}

export interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    subCategory: string; // New field
    image: string;
    description: string;
    stock: number;
    rating: Rating;
    discount?: number;
    flashSale?: boolean;
    brand: string;
}

export const products: Product[] = [
    // Electronics
    {
        id: 1,
        title: "Wireless Noise Cancelling Headphones",
        price: 299.99,
        category: "electronics",
        subCategory: "Audio",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        rating: { rate: 4.8, count: 120 },
        description: "Premium wireless headphones with industry-leading noise cancellation, 30-hour battery life, and superior sound quality.",
        stock: 50,
        discount: 20,
        flashSale: true,
        brand: "Sony"
    },
    {
        id: 2,
        title: "Smart Watch Series 7",
        price: 399.00,
        category: "electronics",
        subCategory: "Wearables",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
        rating: { rate: 4.6, count: 85 },
        description: "Advanced smartwatch with health monitoring, ECG app, and always-on retina display.",
        stock: 30,
        brand: "Apple"
    },
    {
        id: 3,
        title: "Professional Camera Lens",
        price: 899.50,
        category: "electronics",
        subCategory: "Cameras",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
        rating: { rate: 4.9, count: 45 },
        description: "High-performance lens for capturing stunning portraits and landscapes with exceptional clarity.",
        stock: 15,
        brand: "Canon"
    },
    {
        id: 13,
        title: "Ultra-Slim 4K Monitor",
        price: 349.99,
        category: "electronics",
        subCategory: "Computers",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
        rating: { rate: 4.7, count: 65 },
        description: "27-inch 4K UHD IPS monitor with ultra-thin bezels and HDR10 support.",
        stock: 25,
        brand: "Dell"
    },
    {
        id: 14,
        title: "Pro 14 Laptop",
        price: 1299.00,
        category: "electronics",
        subCategory: "Computers",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
        rating: { rate: 4.9, count: 210 },
        description: "Powerful laptop for creators with M1 Pro chip, XDR display, and all-day battery life.",
        stock: 10,
        brand: "Apple"
    },
    {
        id: 15,
        title: "Portable Bluetooth Speaker",
        price: 59.99,
        category: "electronics",
        subCategory: "Audio",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
        rating: { rate: 4.5, count: 320 },
        description: "Waterproof portable speaker with 360-degree sound and 12-hour playtime.",
        stock: 100,
        brand: "JBL"
    },

    // Fashion
    {
        id: 4,
        title: "Classic Leather Jacket",
        price: 199.99,
        category: "fashion",
        subCategory: "Men's Wear",
        image: "https://images.unsplash.com/photo-1551028919-ac7bcb7d715a?w=800&q=80",
        rating: { rate: 4.7, count: 90 },
        description: "Timeless genuine leather jacket with a modern fit. Perfect for any season and occasion.",
        stock: 25,
        discount: 25,
        flashSale: true,
        brand: "Levi's"
    },
    {
        id: 5,
        title: "Denim Jeans Slim Fit",
        price: 49.99,
        category: "fashion",
        subCategory: "Men's Wear",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",
        rating: { rate: 4.4, count: 200 },
        description: "Comfortable slim-fit jeans made from stretch denim with a classic 5-pocket design.",
        stock: 100,
        brand: "Diesel"
    },
    {
        id: 6,
        title: "Running Sneakers",
        price: 89.95,
        category: "fashion",
        subCategory: "Footwear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
        rating: { rate: 4.5, count: 150 },
        description: "Iconic red sneakers for everyday style and comfort.",
        stock: 8,
        discount: 15,
        flashSale: true,
        brand: "Nike"
    },
    {
        id: 16,
        title: "Aviator Sunglasses",
        price: 145.00,
        category: "fashion",
        subCategory: "Accessories",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
        rating: { rate: 4.8, count: 180 },
        description: "Classic aviator sunglasses with polarized lenses and gold-tone metal frames.",
        stock: 40,
        brand: "Ray-Ban"
    },
    {
        id: 17,
        title: "Minimalist Leather Watch",
        price: 129.00,
        category: "fashion",
        subCategory: "Accessories",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
        rating: { rate: 4.6, count: 95 },
        description: "Elegant minimalist watch with a genuine leather strap and sapphire crystal glass.",
        stock: 35,
        brand: "Fossil"
    },
    {
        id: 18,
        title: "Cotton Graphic T-Shirt",
        price: 29.50,
        category: "fashion",
        subCategory: "Women's Wear",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        rating: { rate: 4.3, count: 450 },
        description: "Soft cotton t-shirt featuring a modern abstract graphic print.",
        stock: 150,
        brand: "Adidas"
    },

    // Home & Living
    {
        id: 7,
        title: "Modern Sofa",
        price: 499.00,
        category: "home",
        subCategory: "Furniture",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
        rating: { rate: 4.5, count: 35 },
        description: "Comfortable 3-seater sofa with premium upholstery and solid wood legs.",
        stock: 10,
        brand: "IKEA"
    },
    {
        id: 8,
        title: "Ceramic Coffee Set",
        price: 55.00,
        category: "home",
        subCategory: "Kitchen",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
        rating: { rate: 4.2, count: 65 },
        description: "Handcrafted 12-piece ceramic coffee set, microwave and dishwasher safe.",
        stock: 45,
        brand: "Pottery Barn"
    },
    {
        id: 9,
        title: "Minimalist Desk Lamp",
        price: 35.99,
        category: "home",
        subCategory: "Decor",
        image: "https://images.unsplash.com/photo-1583847668170-eb40722863f8?w=800&q=80",
        rating: { rate: 4.6, count: 110 },
        description: "Modern minimalist lamp perfect for reading and ambient lighting.",
        stock: 12,
        discount: 25,
        flashSale: true,
        brand: "Philips"
    },
    {
        id: 19,
        title: "Ergonomic Office Chair",
        price: 299.00,
        category: "home",
        subCategory: "Furniture",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&q=80",
        rating: { rate: 4.8, count: 125 },
        description: "High-back ergonomic office chair with lumbar support and breathable mesh.",
        stock: 15,
        brand: "Herman Miller"
    },
    {
        id: 20,
        title: "Smart Air Purifier",
        price: 149.99,
        category: "home",
        subCategory: "Appliances",
        image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80",
        rating: { rate: 4.7, count: 88 },
        description: "HEPA air purifier with smart sensor technology and quiet sleep mode.",
        stock: 22,
        brand: "Dyson"
    },
    {
        id: 21,
        title: "Premium Blender",
        price: 89.99,
        category: "home",
        subCategory: "Kitchen",
        image: "https://images.unsplash.com/photo-1570222094114-28a9d88a2b64?w=800&q=80",
        rating: { rate: 4.4, count: 155 },
        description: "High-speed blender perfect for smoothies, soups, and shakes.",
        stock: 35,
        brand: "Ninja"
    },

    // Beauty
    {
        id: 10,
        title: "Luxury Skincare Set",
        price: 129.99,
        category: "beauty",
        subCategory: "Skincare",
        image: "https://images.unsplash.com/photo-1556228720-1917387cc86c?w=800&q=80",
        rating: { rate: 4.9, count: 180 },
        description: "Complete anti-aging skincare set with serum, moisturizer, and eye cream.",
        stock: 40,
        brand: "Estée Lauder"
    },
    {
        id: 11,
        title: "Matte Lipstick Trio",
        price: 34.50,
        category: "beauty",
        subCategory: "Makeup",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
        rating: { rate: 4.5, count: 300 },
        description: "Long-lasting matte liquid lipstick set in three flattering nude shades.",
        stock: 75,
        brand: "MAC"
    },
    {
        id: 12,
        title: "Hydrating Face Serum",
        price: 45.00,
        category: "beauty",
        subCategory: "Skincare",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=800&q=80",
        rating: { rate: 4.8, count: 215 },
        description: "Organic hydrating face serum with vitamin C and hyaluronic acid.",
        stock: 20,
        discount: 10,
        flashSale: true,
        brand: "Dr. Jart+"
    },
    {
        id: 22,
        title: "Signature Perfume",
        price: 95.00,
        category: "beauty",
        subCategory: "Fragrance",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80",
        rating: { rate: 4.7, count: 140 },
        description: "Elegant floral fragrance with notes of jasmine, rose, and vanilla.",
        stock: 60,
        brand: "Chanel"
    },
    {
        id: 23,
        title: "Daily Sunscreen SPF 50",
        price: 22.00,
        category: "beauty",
        subCategory: "Skincare",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
        rating: { rate: 4.6, count: 520 },
        description: "Lightweight, non-greasy sunscreen with broad-spectrum protection.",
        stock: 200,
        brand: "Neutrogena"
    },
    {
        id: 24,
        title: "Volumizing Mascara",
        price: 18.00,
        category: "beauty",
        subCategory: "Makeup",
        image: "https://images.unsplash.com/photo-1631730486784-5456119f69ae?w=800&q=80",
        rating: { rate: 4.4, count: 380 },
        description: "Smudge-proof mascara for dramatic volume and length.",
        stock: 120,
        brand: "Maybelline"
    },

    // Sports (NEW)
    {
        id: 25,
        title: "Pro Tennis Racket",
        price: 189.99,
        category: "sports",
        subCategory: "Equipment",
        image: "https://images.unsplash.com/photo-1617083934555-563404543165?w=800&q=80",
        rating: { rate: 4.9, count: 42 },
        description: "Lightweight graphite tennis racket for professional performance.",
        stock: 20,
        brand: "Wilson"
    },
    {
        id: 26,
        title: "Yoga Mat Extra Thick",
        price: 35.00,
        category: "sports",
        subCategory: "Equipment",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
        rating: { rate: 4.6, count: 300 },
        description: "Non-slip, extra thick yoga mat with carrying strap.",
        stock: 100,
        brand: "Manduka"
    },
    {
        id: 27,
        title: "Adjustable Dumbbell Set",
        price: 249.99,
        category: "sports",
        subCategory: "Equipment",
        image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=800&q=80",
        rating: { rate: 4.8, count: 75 },
        description: "Space-saving adjustable dumbbells ranging from 5 to 52.5 lbs.",
        stock: 15,
        discount: 10,
        flashSale: true,
        brand: "Bowflex"
    },
    {
        id: 28,
        title: "Performance Hiking Backpack",
        price: 120.00,
        category: "sports",
        subCategory: "Outdoor",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
        rating: { rate: 4.7, count: 130 },
        description: "Water-resistant 40L hiking backpack with ergonomic support.",
        stock: 45,
        brand: "Osprey"
    },
    {
        id: 29,
        title: "Compression Running Leggings",
        price: 55.00,
        category: "sports",
        subCategory: "Apparel",
        image: "https://images.unsplash.com/photo-1594957657924-f7a9446f9038?w=800&q=80",
        rating: { rate: 4.5, count: 220 },
        description: "High-waisted compression leggings for running and training.",
        stock: 80,
        brand: "Under Armour"
    },
    {
        id: 30,
        title: "Smart Swim Goggles",
        price: 199.00,
        category: "sports",
        subCategory: "Swimming",
        image: "https://images.unsplash.com/photo-1565574044122-446755498801?w=800&q=80",
        rating: { rate: 4.3, count: 30 },
        description: "Augmented reality swim goggles with real-time metrics display.",
        stock: 12,
        brand: "Form"
    },

    // Toys (NEW)
    {
        id: 31,
        title: "Classic Building Bricks Set",
        price: 59.99,
        category: "toys",
        subCategory: "Building",
        image: "https://images.unsplash.com/photo-1587654780291-39c940483713?w=800&q=80",
        rating: { rate: 4.9, count: 500 },
        description: "1500-piece creative building box with various colors and shapes.",
        stock: 150,
        brand: "LEGO"
    },
    {
        id: 32,
        title: "Remote Control Car",
        price: 45.00,
        category: "toys",
        subCategory: "Vehicles",
        image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=800&q=80",
        rating: { rate: 4.4, count: 180 },
        description: "High-speed off-road RC car with rechargeable battery.",
        stock: 60,
        brand: "Hot Wheels"
    },
    {
        id: 33,
        title: "Plush Teddy Bear",
        price: 25.00,
        category: "toys",
        subCategory: "Plush",
        image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&q=80",
        rating: { rate: 4.8, count: 350 },
        description: "Ultra-soft 12-inch teddy bear, perfect for cuddling.",
        stock: 200,
        brand: "Gund"
    },
    {
        id: 34,
        title: "Educational Science Kit",
        price: 39.99,
        category: "toys",
        subCategory: "Educational",
        image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80",
        rating: { rate: 4.7, count: 120 },
        description: "Complete chemistry set with 20 safe and fun experiments.",
        stock: 40,
        brand: "National Geographic"
    },
    {
        id: 35,
        title: "Superhero Action Figure",
        price: 19.99,
        category: "toys",
        subCategory: "Action Figures",
        image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=800&q=80",
        rating: { rate: 4.5, count: 250 },
        description: "Poseable action figure with detailed costume and accessories.",
        stock: 90,
        brand: "Marvel"
    },
    {
        id: 36,
        title: "Wooden Puzzle Board",
        price: 15.00,
        category: "toys",
        subCategory: "Puzzles",
        image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?w=800&q=80",
        rating: { rate: 4.6, count: 140 },
        description: "Eco-friendly wooden alphabet puzzle for toddlers.",
        stock: 80,
        discount: 20,
        flashSale: true,
        brand: "Melissa & Doug"
    },

    // Books (NEW)
    {
        id: 37,
        title: "The Great Gatsby",
        price: 12.99,
        category: "books",
        subCategory: "Fiction",
        image: "https://loremflickr.com/800/600/book,novel",
        rating: { rate: 4.5, count: 200 },
        description: "A classic novel of the Jazz Age.",
        stock: 40,
        brand: "Penguin Classics"
    },
    {
        id: 38,
        title: "Sapiens: A Brief History of Humankind",
        price: 18.50,
        category: "books",
        subCategory: "Non-Fiction",
        image: "https://loremflickr.com/800/600/book,history",
        rating: { rate: 4.8, count: 500 },
        description: "A thought-provoking exploration of human history.",
        stock: 60,
        brand: "Harper"
    },
    {
        id: 39,
        title: "Learn React in 30 Days",
        price: 29.99,
        category: "books",
        subCategory: "Educational",
        image: "https://loremflickr.com/800/600/book,coding",
        rating: { rate: 4.7, count: 100 },
        description: "Comprehensive guide to mastering React.js.",
        stock: 25,
        brand: "O'Reilly"
    },

    // Groceries (NEW)
    {
        id: 40,
        title: "Organic Almonds",
        price: 15.99,
        category: "groceries",
        subCategory: "Pantry",
        image: "https://loremflickr.com/800/600/almonds,food",
        rating: { rate: 4.9, count: 300 },
        description: "Premium raw organic almonds, rich in protein.",
        stock: 100,
        brand: "Whole Foods"
    },
    {
        id: 41,
        title: "Dark Chocolate Bar",
        price: 4.99,
        category: "groceries",
        subCategory: "Snacks",
        image: "https://loremflickr.com/800/600/chocolate,dark",
        rating: { rate: 4.8, count: 450 },
        description: "70% Cocoa dark chocolate bar.",
        stock: 200,
        brand: "Lindt"
    },
    {
        id: 42,
        title: "Green Tea Pack",
        price: 8.50,
        category: "groceries",
        subCategory: "Beverages",
        image: "https://loremflickr.com/800/600/tea,green",
        rating: { rate: 4.6, count: 180 },
        description: "Refreshing organic green tea bags.",
        stock: 150,
        brand: "Lipton"
    },

    // Automotive (NEW)
    {
        id: 43,
        title: "Car Vacuum Cleaner",
        price: 35.00,
        category: "automotive",
        subCategory: "Car Accessories",
        image: "https://loremflickr.com/800/600/vacuum,car",
        rating: { rate: 4.5, count: 120 },
        description: "Portable high-power handheld vacuum for cars.",
        stock: 30,
        brand: "ThisWorx"
    },
    {
        id: 44,
        title: "Motor Oil 5W-30",
        price: 24.99,
        category: "automotive",
        subCategory: "Maintenance",
        image: "https://loremflickr.com/800/600/oil,car",
        rating: { rate: 4.8, count: 200 },
        description: "Advanced full synthetic motor oil.",
        stock: 50,
        brand: "Mobil 1"
    },
    {
        id: 45,
        title: "Tool Kit Set",
        price: 89.99,
        category: "automotive",
        subCategory: "Tools",
        image: "https://loremflickr.com/800/600/tools,mechanic",
        rating: { rate: 4.7, count: 90 },
        description: "Complete mechanics tool set with case.",
        stock: 15,
        brand: "Craftsman"
    },

    // Pet Supplies (NEW)
    {
        id: 46,
        title: "Premium Dog Food",
        price: 45.00,
        category: "pets",
        subCategory: "Dog Food",
        image: "https://loremflickr.com/800/600/dogfood,bag",
        rating: { rate: 4.7, count: 350 },
        description: "Grain-free dry dog food for all breeds.",
        stock: 60,
        brand: "Blue Buffalo"
    },
    {
        id: 47,
        title: "Cat Scratching Post",
        price: 29.99,
        category: "pets",
        subCategory: "Accessories",
        image: "https://loremflickr.com/800/600/cat,toy",
        rating: { rate: 4.6, count: 180 },
        description: "Durable sisal scratching post with toy.",
        stock: 40,
        brand: "PetFusion"
    },
    {
        id: 48,
        title: "Chew Toy for Dogs",
        price: 12.50,
        category: "pets",
        subCategory: "Toys",
        image: "https://loremflickr.com/800/600/dog,toy",
        rating: { rate: 4.8, count: 220 },
        description: "Indestructible rubber chew toy for aggressive chewers.",
        stock: 100,
        brand: "Kong"
    }
];
