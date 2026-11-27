import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Volume2, VolumeX, Moon, Sun, Pause, Play, Menu, X, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeData';
import { toggleAmbientSound, getAudioState } from '../utils/audio';
import { useCart } from '../context/CartContext';

export default function Navbar({ darkMode, setDarkMode, reduceMotion, setReduceMotion }) {
  const { totalItems, setIsOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioActive, setAudioActive] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleAudioToggle = () => {
    const nextState = toggleAmbientSound();
    setAudioActive(nextState);
  };

  const navLinks = [
    { label: 'Menu', path: '/menu' },
    { label: 'Ambience', path: '/ambience' },
    { label: 'Our Story', path: '/story' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Journal & Events', path: '/journal' },
    { label: 'Visit', path: '/reserve' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? 'py-3' : 'py-5 md:py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Main Navigation"
            className={`liquid-glass rounded-full px-5 py-2.5 sm:px-7 sm:py-3 flex items-center justify-between transition-all duration-700 ${
              scrolled ? 'shadow-2xl border-white/20 dark:border-white/10' : 'bg-surface-trans/60'
            }`}
          >
            {/* Brand Logo */}
            <Link
              to="/"
              className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8934f] rounded-lg"
            >
              <div className="w-8 h-8 rounded-full border border-[#b8934f] flex items-center justify-center transition-transform duration-700 group-hover:rotate-180">
                <span className="text-[10px] font-serif font-bold text-[#b8934f]">K</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif tracking-[0.18em] text-sm md:text-base font-bold uppercase transition-colors text-[#24211d] dark:text-[#f4ede1]">
                  {CAFE_CONFIG.name}
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#b8934f] opacity-80 -mt-0.5">
                  Kyoto · 2026
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative text-xs tracking-[0.16em] uppercase transition-colors duration-500 py-1 overflow-hidden group ${
                      isActive
                        ? 'text-[#b8934f] font-semibold'
                        : 'text-[#24211d]/75 dark:text-[#f4ede1]/75 hover:text-[#24211d] dark:hover:text-white'
                    }`}
                  >
                    <span className="inline-block transition-transform duration-500 group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span className="absolute top-0 left-0 inline-block text-[#b8934f] transition-transform duration-500 translate-y-full group-hover:translate-y-0">
                      {item.label}
                    </span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#b8934f] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Action Toggles & CTAs */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Audio Toggle */}
              <button
                type="button"
                onClick={handleAudioToggle}
                aria-label={audioActive ? 'Mute ambient cafe soundscape' : 'Play soft ambient cafe soundscape'}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#24211d]/80 dark:text-[#f4ede1]/80 hover:text-[#b8934f] hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300 relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8934f]"
                title={audioActive ? 'Mute ambient cafe sound' : 'Enable ambient soundscape'}
              >
                {audioActive ? (
                  <Volume2 className="w-4 h-4 text-[#b8934f] animate-pulse" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                {audioActive && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#b8934f]" />
                )}
              </button>

              {/* Reduced Motion Toggle */}
              <button
                type="button"
                onClick={() => setReduceMotion(!reduceMotion)}
                aria-label={reduceMotion ? 'Resume cinematic motion' : 'Pause animations for reduced motion'}
                className={`w-9 h-9 rounded-full hidden sm:flex items-center justify-center transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/5 ${
                  reduceMotion ? 'text-[#b8934f]' : 'text-[#24211d]/80 dark:text-[#f4ede1]/80'
                }`}
                title={reduceMotion ? 'Motion paused (click to enable)' : 'Pause motion'}
              >
                {reduceMotion ? <Play className="w-3.5 h-3.5 text-[#b8934f]" /> : <Pause className="w-3.5 h-3.5" />}
              </button>

              {/* Dark / Light Toggle */}
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? 'Switch to daylight palette' : 'Switch to nocturnal mode'}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#24211d]/80 dark:text-[#f4ede1]/80 hover:text-[#b8934f] hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-300"
                title={darkMode ? 'Light mode' : 'Dark mode'}
              >
                {darkMode ? <Sun className="w-4 h-4 text-[#d9a05b]" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Takeaway Order Bag */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="View takeaway bag"
                className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full liquid-glass text-xs text-[#24211d] dark:text-[#f4ede1] hover:border-[#b8934f] transition-all"
                title="Open takeaway order bag"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#b8934f]" />
                <span className="hidden sm:inline font-mono text-[11px] font-semibold">Bag</span>
                {totalItems > 0 && (
                  <span className="w-4 h-4 rounded-full bg-[#b8934f] text-[#13110f] text-[10px] font-bold flex items-center justify-center font-mono">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Reserve Pill Desktop */}
              <Link
                to="/reserve"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 text-xs tracking-wider uppercase font-semibold text-[#13110f] bg-[#b8934f] hover:bg-[#d9a05b] rounded-full transition-all duration-500 shadow-sm hover:shadow-md transform hover:scale-[1.02]"
              >
                Reserve
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              {/* Mobile Menu Toggle Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-[#24211d] dark:text-[#f4ede1]"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex flex-col justify-between pt-24 pb-8 px-6 bg-[#f4ede1]/95 dark:bg-[#13110f]/95 backdrop-blur-2xl transition-all duration-500 animate-fadeIn">
          <div className="flex flex-col gap-6 text-center mt-6">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="font-serif text-2xl tracking-wider text-[#24211d] dark:text-[#f4ede1] hover:text-[#b8934f] transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/reserve"
              className="mt-4 mx-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#b8934f] text-[#13110f] font-semibold text-sm tracking-widest uppercase rounded-full shadow-lg"
            >
              Reserve a Table
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="text-center text-xs tracking-widest text-[#24211d]/60 dark:text-[#f4ede1]/60 space-y-2 border-t border-black/10 dark:border-white/10 pt-6">
            <p className="font-serif italic">{CAFE_CONFIG.tagline}</p>
            <p>{CAFE_CONFIG.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
