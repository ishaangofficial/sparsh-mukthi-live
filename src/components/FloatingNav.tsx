import { Link, useLocation } from "react-router-dom";
import { Home, Zap, BookOpen, Layers, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
    { name: "Interface", path: "/", icon: Home },
    { name: "Studio", path: "/studio", icon: Zap },
    { name: "Training", path: "/training", icon: BookOpen },
    { name: "Library", path: "/library", icon: Layers },
    { name: "Contact", path: "/contact", icon: Mail },
];

export function FloatingNav() {
    const location = useLocation();

    return (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-[100] w-full max-w-fit px-4">
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white border-[3px] border-black p-2 rounded-2xl shadow-[8px_8px_0px_#000] flex items-center gap-2 overflow-x-auto no-scrollbar"
            >
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-2 px-6 py-3 rounded-xl border-[3px] border-transparent font-black uppercase text-xs tracking-widest transition-all whitespace-nowrap",
                                isActive
                                    ? "bg-primary border-black shadow-[4px_4px_0px_#000] translate-x-[-2px] translate-y-[-2px]"
                                    : "hover:bg-muted"
                            )}
                        >
                            <item.icon className="w-5 h-5" strokeWidth={3} />
                            <span className="hidden md:block">{item.name}</span>
                        </Link>
                    );
                })}
            </motion.div>
        </div>
    );
}
