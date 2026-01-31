import { ReactNode } from "react";
import { FloatingNav } from "./FloatingNav";
import { motion, AnimatePresence } from "framer-motion";

interface MainLayoutProps {
    children: ReactNode;
    className?: string;
}

export function MainLayout({ children, className = "" }: MainLayoutProps) {
    return (
        <div className="min-h-screen bg-[#fdfcf0] text-[#1a1a1a] relative overflow-hidden selection:bg-primary selection:text-black">
            {/* Fun Mesmerising Environment */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Neobrutalist Grid */}
                <div className="absolute inset-0 bg-pastel-grid opacity-100" />

                {/* Floating Pastel Blobs */}
                <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
                <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

                {/* Neobrutalist Shapes */}
                <div className="absolute top-20 right-[15%] w-32 h-32 border-[3px] border-black rounded-3xl rotate-12 opacity-5 hidden lg:block" />
                <div className="absolute bottom-40 left-[10%] w-48 h-48 border-[3px] border-black rounded-[4rem] -rotate-6 opacity-5 hidden lg:block" />
            </div>

            {/* Content Container */}
            <AnimatePresence mode="wait">
                <motion.main
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    className={`relative z-10 flex flex-col min-h-screen ${className}`}
                >
                    {children}
                </motion.main>
            </AnimatePresence>

            {/* Fun Navigation */}
            <FloatingNav />
        </div>
    );
}
