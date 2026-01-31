"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Play, GraduationCap, Library, Download, Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import WaitlistDialog from "./WaitlistDialog";
import MobileNav from "./MobileNav";
import logoIcon from "@/assets/sparshmuktilogo (1).ico";

const TubelightNavbar = () => {
  const location = useLocation();
  const [showWaitlist, setShowWaitlist] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // Track scroll for enhanced navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: "/studio", label: "Studio", icon: Play },
    { path: "/training", label: "Training", icon: GraduationCap },
    { path: "/library", label: "Library", icon: Library },
  ];

  return (
    <>
      {/* Fixed container for proper centering */}
      <div className="fixed top-3 sm:top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-4">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="w-full sm:w-auto md:min-w-[600px] lg:min-w-[700px] max-w-[800px]"
        >

          {/* Animated gradient border */}
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50 bg-[length:200%_100%] animate-gradient opacity-60 blur-[1px]" />

          {/* Main navbar container */}
          <div
            className={cn(
              "relative rounded-2xl backdrop-blur-2xl border border-white/10 transition-all duration-500 overflow-hidden",
              scrolled
                ? "bg-background/90 shadow-2xl shadow-primary/5"
                : "bg-background/70"
            )}
          >
            <div className="px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
              {/* Logo */}
              <Link
                to="/"
                className="flex items-center gap-2 sm:gap-3 group shrink-0"
              >
                <motion.img
                  src={logoIcon}
                  alt="SparshMukhti Logo"
                  className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                />
                <span className="hidden xs:inline sm:inline text-base sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient truncate max-w-[120px] sm:max-w-none">
                  Sparsh Mukthi
                </span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-1 lg:gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  const hovered = hoveredItem === item.path;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onMouseEnter={() => setHoveredItem(item.path)}
                      onMouseLeave={() => setHoveredItem(null)}
                    >
                      <motion.div
                        className="relative"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {/* Glow effect on hover */}
                        {(hovered || active) && (
                          <motion.div
                            layoutId="navGlow"
                            className={cn(
                              "absolute inset-0 rounded-lg",
                              active
                                ? "bg-primary/20"
                                : "bg-primary/10"
                            )}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          />
                        )}

                        <Button
                          variant="ghost"
                          size="sm"
                          className={cn(
                            "relative gap-2 transition-all duration-300 rounded-lg",
                            active && "text-primary font-semibold",
                            hovered && !active && "text-primary/80"
                          )}
                        >
                          <Icon className={cn(
                            "w-4 h-4 transition-transform duration-300",
                            (hovered || active) && "scale-110"
                          )} />
                          <span className="hidden lg:inline">{item.label}</span>
                          <span className="lg:hidden">{item.label}</span>
                        </Button>

                        {/* Active indicator */}
                        {active && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary shadow-[0_0_8px_2px] shadow-primary/50"
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          />
                        )}
                      </motion.div>
                    </Link>
                  );
                })}

                {/* Get App Button */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button
                    size="sm"
                    className="ml-2 gap-2 bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 rounded-lg font-semibold"
                    onClick={() => setShowWaitlist(true)}
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Get App</span>
                  </Button>
                </motion.div>
              </div>

              {/* Mobile Hamburger Menu */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="md:hidden"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-xl hover:bg-primary/10 transition-colors"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Navigation */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onWaitlistOpen={() => setShowWaitlist(true)}
      />

      <WaitlistDialog open={showWaitlist} onOpenChange={setShowWaitlist} />
    </>
  );
};

export default TubelightNavbar;
