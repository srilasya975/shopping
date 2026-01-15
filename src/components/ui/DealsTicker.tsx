import { Tag } from 'lucide-react';

const deals = [
    "🔥 Flat 50% OFF on Electronics",
    "🪁 Happy Sankranti! Extra 10% OFF with code FESTIVE10",
    "⚡ Flash Sale: Buy 1 Get 1 Free on Fashion",
    "💳 5% Cashback on HDFC Credit Cards",
    "🚚 Free Shipping on all orders over $100",
    "🎁 Gift Card worth $50 on purchase of $500",
];

const DealsTicker = () => {
    return (
        <div className="bg-yellow-400 overflow-hidden py-3 border-y border-yellow-500">
            <div className="flex w-[200%] animate-scroll">
                {/* First Set */}
                <div className="flex-1 flex justify-around items-center whitespace-nowrap px-4">
                    {deals.map((deal, index) => (
                        <div key={`d1-${index}`} className="flex items-center gap-2 font-bold text-yellow-900 mx-8">
                            <Tag className="w-5 h-5" />
                            {deal}
                        </div>
                    ))}
                </div>
                {/* Duplicate Set for Seamless Loop */}
                <div className="flex-1 flex justify-around items-center whitespace-nowrap px-4">
                    {deals.map((deal, index) => (
                        <div key={`d2-${index}`} className="flex items-center gap-2 font-bold text-yellow-900 mx-8">
                            <Tag className="w-5 h-5" />
                            {deal}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DealsTicker;
