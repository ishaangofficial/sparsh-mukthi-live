"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FloatingElementsProps {
    className?: string;
    variant?: "hero" | "subtle" | "vibrant";
}

export function FloatingElements({
    className,
    variant = "hero",
}: FloatingElementsProps) {
    const variants = {
        hero: {
            orbs: [
                { size: 500, color: "from-blue-500/30 to-purple-500/10", x: "5%", y: "10%", duration: 25 },
                { size: 400, color: "from-purple-500/25 to-blue-500/10", x: "70%", y: "50%", duration: 30 },
                { size: 350, color: "from-cyan-500/20 to-blue-500/10", x: "85%", y: "5%", duration: 22 },
                { size: 300, color: "from-indigo-500/20 to-purple-500/5", x: "20%", y: "70%", duration: 28 },
            ],
        },
        subtle: {
            orbs: [
                { size: 250, color: "from-blue-500/15 to-transparent", x: "20%", y: "30%", duration: 30 },
                { size: 200, color: "from-purple-500/10 to-transparent", x: "60%", y: "70%", duration: 35 },
            ],
        },
        vibrant: {
            orbs: [
                { size: 600, color: "from-blue-600/35 to-purple-600/15", x: "0%", y: "5%", duration: 20 },
                { size: 500, color: "from-purple-600/30 to-pink-600/15", x: "70%", y: "40%", duration: 25 },
                { size: 400, color: "from-cyan-500/25 to-blue-600/15", x: "50%", y: "75%", duration: 28 },
            ],
        },
    };

    const selectedVariant = variants[variant];

    return (
        <div
            className={cn(
                "absolute inset-0 overflow-hidden pointer-events-none -z-10",
                className
            )}
        >
            {selectedVariant.orbs.map((orb, i) => (
                <motion.div
                    key={i}
                    className={cn(
                        "absolute rounded-full bg-gradient-radial blur-3xl",
                        `bg-gradient-to-br ${orb.color}`
                    )}
                    style={{
                        width: orb.size,
                        height: orb.size,
                        left: orb.x,
                        top: orb.y,
                    }}
                    animate={{
                        x: [0, 20, -15, 10, 0],
                        y: [0, -15, 20, -10, 0],
                        scale: [1, 1.05, 0.98, 1.02, 1],
                    }}
                    transition={{
                        duration: orb.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Mesh gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background opacity-70" />
        </div>
    );
}

// Animated gradient border component
interface GradientBorderProps {
    children: React.ReactNode;
    className?: string;
    borderWidth?: number;
    animate?: boolean;
}

export function GradientBorder({
    children,
    className,
    borderWidth = 2,
    animate = true,
}: GradientBorderProps) {
    return (
        <div
            className={cn(
                "relative rounded-2xl p-[2px] overflow-hidden group",
                className
            )}
            style={{ padding: borderWidth }}
        >
            {/* Animated gradient border */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                animate={
                    animate
                        ? {
                            backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
                        }
                        : undefined
                }
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            {/* Content container */}
            <div className="relative rounded-[inherit] bg-card z-10">{children}</div>
        </div>
    );
}

export default FloatingElements;
