import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, HardHat } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "LinkedIn", href: "/linkedin" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled 
          ? "backdrop-blur-xl bg-black/30 border-b border-white/10 shadow-lg py-3" 
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <HardHat className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform" />
              <span className="text-2xl font-black tracking-tighter text-white">
                <span className="text-primary">IRON</span>CLAD
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = location === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <div className="relative cursor-pointer py-2 group">
                    <span
                      className={cn(
                        "text-sm font-medium uppercase tracking-wider transition-colors",
                        isActive ? "text-primary" : "text-white/80 group-hover:text-white"
                      )}
                    >
                      {link.name}
                    </span>
                    <span
                      className={cn(
                        "absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300",
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      )}
                    />
                  </div>
                </Link>
              );
            })}
            <Link href="/contact">
              <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-sm font-semibold tracking-wide transition-all transform hover:-translate-y-0.5 active:translate-y-0">
                GET A QUOTE
              </button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 right-0 bg-[#1A1A1A] border-b border-white/10 transition-all duration-300 overflow-hidden",
          mobileMenuOpen ? "max-h-[400px] py-4" : "max-h-0 py-0 border-transparent"
        )}
      >
        <div className="flex flex-col px-4 gap-4">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              <div
                className={cn(
                  "block text-sm font-medium uppercase tracking-wider p-2 cursor-pointer",
                  location === link.href ? "text-primary" : "text-white/80"
                )}
              >
                {link.name}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
