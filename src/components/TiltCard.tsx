"use client";

import { useState, useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface TiltCardProps {
    children: ReactNode;
    className?: string;
    tiltAmount?: number;
    perspective?: number;
    scale?: number;
    glare?: boolean;
}

export function TiltCard({
    children,
    className,
    tiltAmount = 10,
    perspective = 1000,
    scale = 1.02,
    glare = true,
}: TiltCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);

    // Motion values for smooth tracking
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Spring animations for smooth feel
    const springConfig = { stiffness: 300, damping: 30 };
    const xSpring = useSpring(x, springConfig);
    const ySpring = useSpring(y, springConfig);

    // Transform mouse position to rotation
    const rotateX = useTransform(ySpring, [-0.5, 0.5], [tiltAmount, -tiltAmount]);
    const rotateY = useTransform(xSpring, [-0.5, 0.5], [-tiltAmount, tiltAmount]);

    // Glare position
    const glareX = useTransform(xSpring, [-0.5, 0.5], [0, 100]);
    const glareY = useTransform(ySpring, [-0.5, 0.5], [0, 100]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Normalize to -0.5 to 0.5
        x.set((e.clientX - centerX) / rect.width);
        y.set((e.clientY - centerY) / rect.height);
    };

    const handleMouseEnter = () => {
        setIsHovering(true);
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                perspective,
                transformStyle: "preserve-3d",
            }}
            className={cn("relative", className)}
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                animate={{
                    scale: isHovering ? scale : 1,
                }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-full"
            >
                {children}

                {/* Glare effect */}
                {glare && (
                    <motion.div
                        className="absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden"
                        style={{
                            opacity: isHovering ? 0.15 : 0,
                        }}
                    >
                        <motion.div
                            className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2"
                            style={{
                                background: "radial-gradient(circle at center, white 0%, transparent 50%)",
                                x: glareX,
                                y: glareY,
                            }}
                        />
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    );
}

export default TiltCard;
