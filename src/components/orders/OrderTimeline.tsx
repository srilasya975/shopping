import { CheckCircle, Truck } from 'lucide-react';

interface OrderTimelineProps {
    currentStep: number;
    status: string;
}

const OrderTimeline = ({ currentStep, status }: OrderTimelineProps) => {
    // Steps requested by user: Packed, Picked, Shipped, In Transit, Out for Delivery, Delivered
    const steps = [
        { label: 'Packed', date: 'Oct 24, 2023' },
        { label: 'Picked', date: 'Oct 25, 2023' },
        { label: 'Shipped', date: 'Oct 26, 2023' },
        { label: 'In Transit', date: 'Oct 27, 2023' },
        { label: 'Out for Delivery', date: 'Today' },
        { label: 'Delivered', date: 'Expected Today' },
    ];

    // If cancelled, don't show timeline (or show different one), but user asked for Processing/Delivered
    if (status === 'Cancelled') return null;

    return (
        <div className="w-full py-6">
            <div className="relative">
                {/* Horizontal Bar Background */}
                <div className="absolute top-4 left-0 w-full h-1 bg-gray-200 dark:bg-gray-700 -z-10 rounded-full"></div>

                {/* Horizontal Bar Progress */}
                <div
                    className="absolute top-4 left-0 h-1 bg-green-500 rounded-full -z-10 transition-all duration-1000 ease-out"
                    style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                ></div>

                <div className="flex justify-between w-full">
                    {steps.map((step, index) => {
                        const isCompleted = index <= currentStep;
                        const isCurrent = index === currentStep;

                        return (
                            <div key={index} className="flex flex-col items-center group relative">
                                {/* Dot / Icon */}
                                <div
                                    className={`w-9 h-9 flex items-center justify-center rounded-full border-2 transition-all duration-300 z-10 
                                    ${isCompleted
                                            ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-200 dark:shadow-green-900/30'
                                            : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-400'
                                        }`}
                                >
                                    {isCurrent && status !== 'Delivered' ? (
                                        <Truck className="w-5 h-5 animate-pulse" />
                                    ) : isCompleted ? (
                                        <CheckCircle className="w-5 h-5" />
                                    ) : (
                                        <div className="w-2.5 h-2.5 bg-gray-300 dark:bg-gray-600 rounded-full" />
                                    )}
                                </div>

                                {/* Label */}
                                <div className="mt-3 text-center absolute -bottom-14 w-24">
                                    <p className={`text-xs font-bold mb-0.5 ${isCompleted ? 'text-gray-900 dark:text-white' : 'text-gray-400'} `}>
                                        {step.label}
                                    </p>
                                    {/* Mock dates - in a real app these would come from the order object */}
                                    {isCompleted && (
                                        <p className="text-[10px] text-gray-500 hidden sm:block">
                                            {/* Just showing a placeholder date logic for demo */}
                                            {index === currentStep ? 'Today' : 'Completed'}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            {/* Spacing for labels */}
            <div className="h-12 sm:h-8"></div>
        </div>
    );
};

export default OrderTimeline;
