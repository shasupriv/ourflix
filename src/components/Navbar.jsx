import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { CONFIG } from '../config';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [clickCount, setClickCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll listener to toggle solid/transparent glass navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle click logo 5 times easter egg
  const handleLogoClick = () => {
    setClickCount((prev) => {
      const next = prev + 1;
      if (next === 5) {
        // Unlock and navigate
        navigate('/secret');
        // Trigger a tiny alert/notification
        window.dispatchEvent(new CustomEvent('heart-rain'));
        return 0;
      }
      return next;
    });
  };

  // Reset count after 2.5 seconds of inactivity
  useEffect(() => {
    if (clickCount > 0) {
      const timer = setTimeout(() => setClickCount(0), 2500);
      return () => clearTimeout(timer);
    }
  }, [clickCount]);

  const navLinks = [
    { name: 'Home', path: '/home' },
    { name: 'Reasons', path: '/reasons' },
    { name: 'Games', path: '/games' },
    { name: 'Letters', path: '/letters' },
    { name: 'Birthday Special 🎁', path: '/birthday', special: true },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#0b0b0b]/90 backdrop-blur-md border-b border-white/5 py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={handleLogoClick}
          className="flex items-center space-x-2 cursor-pointer select-none group"
        >
          <span className="text-[#E50914] font-extrabold text-2xl md:text-3xl tracking-tighter animate-logo-glow">
            {CONFIG.logoText}
          </span>
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 group-hover:scale-125 transition-transform duration-300" />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors duration-300 ${
                link.special 
                  ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white px-3.5 py-1.5 rounded-full hover:shadow-[0_0_15px_rgba(229,9,20,0.5)] transition-all'
                  : location.pathname === link.path
                    ? 'text-[#E50914]'
                    : 'text-white/80 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Avatar Profile */}
          <div className="w-8 h-8 rounded-md bg-rose-600/30 border border-rose-500/50 flex items-center justify-center cursor-pointer hover:border-[#E50914] transition-all">
            <span className="text-xs">❤️</span>
          </div>
        </div>

        {/* Mobile menu trigger */}
        <div className="md:hidden flex items-center space-x-4">
          <div className="w-8 h-8 rounded-md bg-rose-600/30 border border-rose-500/50 flex items-center justify-center">
            <span className="text-xs">❤️</span>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-[#E50914]"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Links Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0b0b0b] border-b border-white/5 py-4 px-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-base font-semibold py-1 transition-colors ${
                link.special
                  ? 'text-pink-500 underline underline-offset-4 decoration-rose-500'
                  : location.pathname === link.path
                    ? 'text-[#E50914]'
                    : 'text-white/70 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};
