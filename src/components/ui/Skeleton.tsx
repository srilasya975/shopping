interface SkeletonProps {
    width?: string | number;
    height?: string | number;
    className?: string;
    variant?: 'text' | 'circular' | 'rectangular';
}

const Skeleton = ({
    width,
    height,
    className = "",
    variant = "rectangular"
}: SkeletonProps) => {
    const baseClasses = "animate-pulse bg-gray-200";
    const variantClasses = {
        text: "rounded",
        circular: "rounded-full",
        rectangular: "rounded-lg"
    };

    const style = {
        width,
        height,
    };

    return (
        <div
            className={`${baseClasses} ${variantClasses[variant]} ${className}`}
            style={style}
        />
    );
};

export default Skeleton;
