export interface OrderItem {
    id: number;
    title: string;
    price: number;
    image: string;
    quantity: number;
}

export interface Order {
    id: string;
    date: string;
    total: number;
    status: 'Delivered' | 'Pending' | 'Cancelled' | 'Processing';
    itemsCount: number;
    items: OrderItem[];
    currentStep?: number; // 0: Placed, 1: Packed, 2: Picked, 3: Shipped, 4: In Transit, 5: Out for Delivery, 6: Delivered
}

export const orders: Order[] = [
    {
        id: "ORD-2024-001",
        date: "2024-01-10",
        total: 299.99,
        status: "Delivered",
        itemsCount: 1,
        items: [
            {
                id: 1,
                title: "Wireless Noise Cancelling Headphones",
                price: 299.99,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80",
                quantity: 1
            }
        ],
        currentStep: 6
    },
    {
        id: "ORD-2024-002",
        date: "2024-01-12",
        total: 129.50,
        status: "Processing",
        itemsCount: 1,
        items: [
            {
                id: 6,
                title: "Running Sneakers",
                price: 89.95,
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80",
                quantity: 1
            }
        ],
        currentStep: 2
    },
    {
        id: "ORD-2023-089",
        date: "2023-12-25",
        total: 450.00,
        status: "Delivered",
        itemsCount: 2,
        items: [
            {
                id: 2,
                title: "Smart Watch Series 7",
                price: 399.00,
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80",
                quantity: 1
            },
            {
                id: 5,
                title: "Denim Jeans Slim Fit",
                price: 49.99,
                image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=200&q=80",
                quantity: 1
            }
        ],
        currentStep: 6
    },
    {
        id: "ORD-2023-075",
        date: "2023-11-30",
        total: 55.00,
        status: "Cancelled",
        itemsCount: 1,
        items: [
            {
                id: 8,
                title: "Ceramic Coffee Set",
                price: 55.00,
                image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=200&q=80",
                quantity: 1
            }
        ]
    }
];
