"use client";

import { motion, useReducedMotion, Variants } from "motion/react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AnimationVariant = "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale" | "none";

interface AnimatedSectionProps {
    children: ReactNode;
    className?: string;
    variant?: AnimationVariant;
    delay?: number;
    duration?: number;
    once?: boolean;
    amount?: number;
    staggerChildren?: number;
}

const animationVariants: Record<AnimationVariant, Variants> = {
    "fade-up": {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
    },
    "fade-in": {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    },
    "slide-left": {
        hidden: { opacity: 0, x: -40 },
        visible: { opacity: 1, x: 0 },
    },
    "slide-right": {
        hidden: { opacity: 0, x: 40 },
        visible: { opacity: 1, x: 0 },
    },
    "scale": {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1 },
    },
    "none": {
        hidden: {},
        visible: {},
    },
};

export function AnimatedSection({
    children,
    className,
    variant = "fade-up",
    delay = 0,
    duration = 0.7,
    once = true,
    amount = 0.15,
    staggerChildren = 0,
}: AnimatedSectionProps) {
    const shouldReduceMotion = useReducedMotion();

    // Respect reduced motion preference
    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    const containerVariants: Variants = {
        hidden: animationVariants[variant].hidden,
        visible: {
            ...animationVariants[variant].visible,
            transition: {
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1], // Modern, smooth cubic-bezier (ease-out-expo style)
                staggerChildren: staggerChildren > 0 ? staggerChildren : undefined,
            },
        },
    };


    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once, amount }}
            variants={containerVariants}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Staggered children wrapper for lists/grids
interface AnimatedItemProps {
    children: ReactNode;
    className?: string;
}

export function AnimatedItem({ children, className }: AnimatedItemProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}


// Text reveal animation component
interface AnimatedTextProps {
    text: string;
    className?: string;
    as?: "h1" | "h2" | "h3" | "p" | "span";
    delay?: number;
}

export function AnimatedText({
    text,
    className,
    as: Component = "span",
    delay = 0,
}: AnimatedTextProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <Component className={className}>{text}</Component>;
    }

    const words = text.split(" ");

    return (
        <Component className={cn("inline-block", className)}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.4,
                        delay: delay + i * 0.08,
                        ease: [0.25, 0.1, 0.25, 1],
                    }}
                    className="inline-block mr-[0.25em] whitespace-pre"
                >
                    {word}
                </motion.span>
            ))}
        </Component>
    );
}

export default AnimatedSection;
