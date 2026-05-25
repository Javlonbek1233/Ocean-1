import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Coffee, Anchor, Compass } from "lucide-react";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "about", label: "Our Story" },
    { id: "menu", label: "Menu" },
    { id: "gallery", label: "Gallery" },
    { id: "testimonials", label: "Atmosphere" },
    { id: "reservation", label: "Book a Table" },
  ];

  const scrollToSection = (id: string) => {
    setIsMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of floating navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 font-sans ${
          isScrolled 
            ? "py-4 bg-slate-950/75 backdrop-blur-xl border-b border-cyan-500/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]" 
            : "py-6 bg-transparent"
        }`}
        id="navbar-root"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand Emblem */}
          <button 
            onClick={() => scrollToSection("hero")}
            className="flex items-center space-x-2 text-white group focus:outline-none"
            id="nav-logo"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/20 bg-slate-900/60 backdrop-blur-md transition-all duration-300 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]">
              <Compass className="h-5 w-5 text-cyan-400 group-hover:rotate-45 transition-transform duration-500" />
              <div className="absolute -inset-1 rounded-lg bg-cyan-400/5 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col items-start leading-none pl-1">
              <span className="text-lg font-light tracking-[0.25em] text-white">
                CAFE <span className="text-cyan-400 font-medium">OCEAN</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-slate-400 mt-0.5">EST. 2026</span>
            </div>
          </button>

          {/* Large screens Menu Items */}
          <div className="hidden lg:flex items-center space-x-1" id="nav-desktop-items">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 text-xs font-mono tracking-widest uppercase transition-all duration-300 focus:outline-none ${
                    isActive 
                      ? "text-cyan-300 font-medium" 
                      : "text-slate-400 hover:text-white"
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-cyan-500/5 border border-cyan-400/20 rounded-lg -z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-cyan-400 to-teal-400"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* CTA Booking Button */}
          <div className="hidden lg:block" id="nav-desktop-cta">
            <button
              onClick={() => scrollToSection("reservation")}
              className="relative overflow-hidden group px-6 py-2.5 rounded-lg border border-cyan-400/30 bg-slate-900/40 font-mono text-[11px] tracking-widest uppercase text-cyan-300 cursor-pointer transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] focus:outline-none active:scale-95"
              id="nav-cta-btn"
            >
              <span className="relative z-10 flex items-center space-x-1">
                <Anchor className="h-3 w-3 text-cyan-400 group-hover:translate-y-px transition-transform" />
                <span>Reserve a Salon</span>
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 transition-transform duration-500" />
            </button>
          </div>

          {/* Tablet / Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center space-x-4" id="nav-mobile-toggle-area">
            <button
              onClick={() => scrollToSection("reservation")}
              className="px-4 py-2 rounded-lg border border-cyan-500/20 bg-slate-900/40 text-[10px] font-mono tracking-wider uppercase text-cyan-400"
              id="nav-mobile-cta"
            >
              Reservations
            </button>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 border border-slate-800 rounded-lg text-slate-300 hover:text-cyan-400 transition-colors bg-slate-900/60"
              aria-label="Toggle Menu"
              id="nav-burger-btn"
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Floating Canvas Overlays side panel for mobile tray */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.5 }}
            className="fixed inset-y-0 right-0 w-full sm:w-80 bg-slate-950/98 backdrop-blur-2xl z-50 border-l border-cyan-500/15 flex flex-col p-8 font-sans"
            id="mobile-drawer"
          >
            <div className="flex items-center justify-between pb-8 border-b border-slate-900" id="mobile-drawer-header">
              <div className="flex items-center space-x-2">
                <Compass className="h-5 w-5 text-cyan-400" />
                <span className="text-md font-light tracking-widest text-white uppercase">CAFE <span className="text-cyan-400 font-normal">OCEAN</span></span>
              </div>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-2 border border-slate-800 rounded-lg text-slate-300 hover:text-cyan-400 transition-colors bg-slate-900/60"
                id="mobile-drawer-close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Nav list */}
            <div className="flex flex-col space-y-4 py-12" id="mobile-drawer-links">
              {navItems.map((item, i) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left py-2 font-mono text-[13px] tracking-widest uppercase focus:outline-none transition-colors ${
                      isActive ? "text-cyan-400 font-semibold pl-2 border-l-2 border-cyan-400" : "text-slate-400"
                    }`}
                    id={`mobile-nav-link-${item.id}`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
            </div>

            {/* Footer / contact */}
            <div className="mt-auto pt-8 border-t border-slate-900 text-center sm:text-left" id="mobile-drawer-footer">
              <span className="text-[10px] font-mono tracking-widest text-cyan-400/60 block mb-2">MARINE RIDGE CONCOURSE</span>
              <p className="text-xs text-slate-500 leading-relaxed">
                Suite 40, Bioluminescent Highway, Midnight Sea concourse.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
