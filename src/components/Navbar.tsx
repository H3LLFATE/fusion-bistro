import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-paper/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="flex flex-col items-center">
          <span className={`font-display text-2xl tracking-[0.2em] uppercase transition-colors duration-500 ${isScrolled ? 'text-dark' : 'text-white'}`}>
            Fusion Bistro
          </span>
          <span className={`text-[10px] uppercase tracking-[0.4em] transition-colors duration-500 ${isScrolled ? 'text-gold' : 'text-gold-light'}`}>
            Culinary Excellence
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs uppercase tracking-[0.2em] hover:text-gold transition-colors duration-300 ${
                isScrolled ? 'text-dark' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reservations"
            className={`px-6 py-2 border text-xs uppercase tracking-[0.2em] transition-all duration-300 ${
              isScrolled
                ? 'border-gold text-gold hover:bg-gold hover:text-white'
                : 'border-white text-white hover:bg-white hover:text-dark'
            }`}
          >
            Reservations
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-dark' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-dark' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-paper shadow-xl md:hidden py-8 px-6 flex flex-col space-y-6 items-center"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-dark hover:text-gold"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#reservations"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-8 py-3 border border-gold text-gold text-sm uppercase tracking-[0.2em]"
            >
              Reservations
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
