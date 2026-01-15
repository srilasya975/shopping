import { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface RevealProps {
    children: React.ReactNode;
    width?: "fit-content" | "100%";
    delay?: number;
    className?: string;
    direction?: "up" | "down" | "left" | "right";
}

const Reveal = ({ children, width = "fit-content", delay = 0.25, className = "", direction = "up" }: RevealProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const mainControls = useAnimation();

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible");
        }
    }, [isInView, mainControls]);

    const getVariants = () => {
        switch (direction) {
            case "up": return { hidden: { opacity: 0, y: 75 }, visible: { opacity: 1, y: 0 } };
            case "down": return { hidden: { opacity: 0, y: -75 }, visible: { opacity: 1, y: 0 } };
            case "left": return { hidden: { opacity: 0, x: 75 }, visible: { opacity: 1, x: 0 } };
            case "right": return { hidden: { opacity: 0, x: -75 }, visible: { opacity: 1, x: 0 } };
            default: return { hidden: { opacity: 0, y: 75 }, visible: { opacity: 1, y: 0 } };
        }
    };

    return (
        <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }} className={className}>
            <motion.div
                variants={getVariants()}
                initial="hidden"
                animate={mainControls}
                transition={{ duration: 0.5, delay: delay }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default Reveal;
