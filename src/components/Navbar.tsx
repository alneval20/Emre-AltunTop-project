import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/src/lib/utils";

const navLinks = [
  { name: "Anasayfa", path: "/" },
  { name: "Sanatçı", path: "/sanatci" },
  { name: "Eserler", path: "/eserler" },
  { name: "Sergiler", path: "/sergiler" },
  { name: "Atölye", path: "/atolye" },
  { name: "İletişim", path: "/iletisim" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-12 flex justify-between items-center h-20 border-b border-white/5",
        isScrolled 
          ? "bg-black/90 backdrop-blur-xl border-white/10" 
          : "bg-black/40 backdrop-blur-sm"
      )}
    >
      <Link 
        to="/" 
        className="group flex items-center gap-4 transition-opacity hover:opacity-80"
      >
        <div className="w-7 h-7 bg-white flex items-center justify-center text-black font-display font-bold text-sm">
          E
        </div>
        <div className="flex flex-col">
          <span className="text-[13px] font-bold tracking-[0.25em] uppercase font-display leading-none">Emre</span>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase font-display leading-tight opacity-50">Altuntop</span>
        </div>
      </Link>

      {/* Desktop Menu - Aligned to Right */}
      <div className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={cn(
              "text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 relative py-2",
              location.pathname === link.path ? "text-white" : "text-white/40 hover:text-white"
            )}
          >
            {link.name}
            {location.pathname === link.path && (
              <motion.div 
                layoutId="nav-active"
                className="absolute bottom-0 left-0 w-full h-[1px] bg-white"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        ))}
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden text-white p-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black z-40 flex flex-col justify-center items-center gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-2xl uppercase tracking-[0.2em] font-display transition-all duration-300",
                  location.pathname === link.path ? "text-white" : "text-white/50"
                )}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
