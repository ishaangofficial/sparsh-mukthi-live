
import { useRef } from "react";
import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    useMotionValue,
    useVelocity,
    useAnimationFrame
} from "framer-motion";
import { wrap } from "@motionone/utils";

interface VelocityScrollProps {
    baseVelocity: number;
    children: React.ReactNode;
    className?: string;
}

export function VelocityScroll({ baseVelocity = 5, children, className }: VelocityScrollProps) {
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
        damping: 50,
        stiffness: 400
    });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 2], { // Reduced multiplier from 5 to 2
        clamp: false
    });

    // Wrapping between -0% and -50% assumes we have enough duplicate content to cover the gap
    const x = useTransform(baseX, (v) => `${wrap(0, -50, v)}%`);

    const directionFactor = useRef<number>(1);

    useAnimationFrame((t, delta) => {
        let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

        // Dynamic speed adjustment based on scroll
        if (velocityFactor.get() < 0) {
            directionFactor.current = -1;
        } else if (velocityFactor.get() > 0) {
            directionFactor.current = 1;
        }

        moveBy += directionFactor.current * moveBy * velocityFactor.get();

        baseX.set(baseX.get() + moveBy);
    });

    return (
        <div className={`overflow-hidden m-0 flex flex-nowrap relative ${className}`}>
            <motion.div className="flex flex-nowrap items-center whitespace-nowrap" style={{ x }}>
                {children}
                {children}
                {children}
                {children}
                {children}
                {children}
            </motion.div>
        </div>
    );
}
