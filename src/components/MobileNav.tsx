"use client";

import { motion, AnimatePresence } from "motion/react";
import { X, Play, GraduationCap, Library, Download, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onWaitlistOpen: () => void;
}

const MobileNav = ({ isOpen, onClose, onWaitlistOpen }: MobileNavProps) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/studio", label: "Studio", icon: Play },
    { path: "/training", label: "Training", icon: GraduationCap },
    { path: "/library", label: "Library", icon: Library },
  ];

  const menuVariants = {
    closed: {
      x: "100%",
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    open: {
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const itemVariants = {
    closed: { x: 30, opacity: 0 },
    open: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: 0.1 + i * 0.07,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  const handleNavClick = () => {
    onClose();
  };


  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100]"
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-0 right-0 h-full w-[85%] max-w-[350px] bg-gradient-to-b from-background via-background to-background/95 backdrop-blur-2xl border-l border-white/5 shadow-2xl z-[101] overflow-hidden"
          >
            {/* Gradient Glow Effect */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-accent/15 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <div className="flex justify-end p-5">
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>

            {/* Nav Items */}
            <nav className="px-6 py-4 space-y-3">
              {navItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.path}
                    custom={i}
                    variants={itemVariants}
                    initial="closed"
                    animate="open"
                  >
                    <Link to={item.path} onClick={handleNavClick}>
                      <Button
                        variant={isActive(item.path) ? "default" : "ghost"}
                        className={cn(
                          "w-full justify-start gap-4 h-14 text-lg font-medium rounded-xl transition-all duration-300",
                          isActive(item.path)
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/40"
                            : "hover:bg-white/5"
                        )}
                      >
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </Button>
                    </Link>
                  </motion.div>
                );
              })}

              {/* Get App Button */}
              <motion.div
                custom={navItems.length}
                variants={itemVariants}
                initial="closed"
                animate="open"
                className="pt-6"
              >
                <Button
                  className="w-full h-14 text-lg font-semibold rounded-xl bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 gap-3"
                  onClick={() => {
                    onWaitlistOpen();
                    onClose();
                  }}
                >
                  <Download className="w-5 h-5" />
                  Get App
                </Button>
              </motion.div>
            </nav>

            {/* Bottom Decoration */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-primary/10 via-accent/5 to-transparent pointer-events-none" />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileNav;
