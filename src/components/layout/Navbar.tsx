import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ShoppingCart, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Etusivu", href: "/" },
    { label: "Merkit", href: "/patches" },
    { label: "Meistä", href: "/about" },
    { label: "Yhteystiedot", href: "/contact" },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b",
          isScrolled ? "bg-bg-white shadow-sm border-white/5 py-3" : "bg-bg-white border-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          
          {/* Mobile Menu Toggle & Logo2 on Mobile */}
          <div className="flex md:hidden flex-1 items-center gap-4">
            <button
              className="text-text-dark hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-7 w-7" />
            </button>
            <img src="/neulatrm.png" alt="Needles icon" className="h-8 w-auto object-contain brightness-0 invert" />
          </div>

          {/* Desktop Left: Logo2 */}
          <div className="hidden md:flex flex-1 items-center justify-start">
             <img src="/neulatrm.png" alt="Needles icon" className="h-10 w-auto object-contain brightness-0 invert" />
          </div>

          {/* Center: Main Logo */}
          <Link to="/" className="flex-shrink-0 flex justify-center items-center">
            <img src="/logorm.png" alt="MERGHAIN" className="h-10 md:h-12 object-contain" />
          </Link>

          {/* Right: Cart */}
          <div className="flex flex-1 items-center justify-end">
            <button className="flex items-center gap-2 text-text-dark hover:text-primary transition-colors group">
              <div className="relative">
                <ShoppingCart className="h-6 w-6 relative z-10" />
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white z-20 group-hover:scale-110 transition-transform">
                  3
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex mx-auto max-w-7xl justify-center items-center gap-8 mt-4 pb-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href || (link.href !== "/" && location.pathname.startsWith(link.href));
            return (
              <Link
                key={link.label}
                to={link.href}
                className={cn(
                  "text-[15px] font-bold uppercase tracking-wide transition-colors relative py-1",
                  isActive ? "text-primary" : "text-text-dark hover:text-primary"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </Link>
            )
          })}
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-bg-white px-6 py-6 border-r border-white/5 shadow-xl sm:max-w-sm"
          >
            <div className="flex items-center justify-between mb-12">
              <img src="/logorm.png" alt="MERGHAIN" className="h-8 object-contain" />
              <button
                className="text-text-muted hover:text-primary transition-colors p-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href || (link.href !== "/" && location.pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "text-xl font-bold uppercase tracking-wide transition-colors",
                      isActive ? "text-primary" : "text-text-muted hover:text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
