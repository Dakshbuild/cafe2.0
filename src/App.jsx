import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import LiquidScrollCue from './components/LiquidScrollCue';
import MobileBottomBar from './components/MobileBottomBar';
import Preloader from './components/Preloader';
import CartDrawer from './components/CartDrawer';
import SoundscapeDock from './components/SoundscapeDock';
import { CartProvider } from './context/CartContext';
import { useLenisGsap } from './hooks/useLenisGsap';

// Lazy-loaded premium 3D background layer
const Background3D = lazy(() => import('./components/Background3D'));

import Home from './pages/Home';
import Menu from './pages/Menu';
import Ambience from './pages/Ambience';
import Story from './pages/Story';
import Gallery from './pages/Gallery';
import Journal from './pages/Journal';
import Reserve from './pages/Reserve';
import Admin from './pages/Admin';
import IntegrityLog from './pages/IntegrityLog';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);

    const routeTitles = {
      '/': 'ATELIER KŌHĪ — Slow mornings, poured with intent.',
      '/menu': 'Harvest Menu & Single Origins — ATELIER KŌHĪ',
      '/ambience': 'Ambience & Sensory Guide — ATELIER KŌHĪ',
      '/story': 'Our Story & Kyoto Roots — ATELIER KŌHĪ',
      '/gallery': 'Visual Archive & Light — ATELIER KŌHĪ',
      '/journal': 'Journal & Masterclasses — ATELIER KŌHĪ',
      '/reserve': 'Table Reservations & Sanctuary Access — ATELIER KŌHĪ',
      '/visit': 'Visit & Directions — ATELIER KŌHĪ',
      '/admin': 'Barista & Sanctuary Ledger — ATELIER KŌHĪ',
      '/integrity-log': 'AI Usage & Academic Integrity Log — ATELIER KŌHĪ',
    };

    document.title = routeTitles[pathname] || 'ATELIER KŌHĪ — 2026 Sanctuary';
  }, [pathname]);
  return null;
}

function MainLayout() {
  const [darkMode, setDarkMode] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const location = useLocation();

  // Sync dark mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync reduce motion class on <body>
  useEffect(() => {
    if (reduceMotion) {
      document.body.classList.add('reduce-motion');
    } else {
      document.body.classList.remove('reduce-motion');
    }
  }, [reduceMotion]);

  // Initialize Lenis smooth scroll
  useLenisGsap(reduceMotion);

  const isHome = location.pathname === '/';

  return (
    <div className="relative min-h-screen text-[#24211d] dark:text-[#f4ede1] transition-colors duration-700 isolate">
      {/* Preloader */}
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      {/* Film Grain Texture Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Custom Lerping Cursor (Desktop) */}
      <CustomCursor />

      {/* Premium Cinematic 3D Background Layer */}
      <Suspense fallback={null}>
        <Background3D reduceMotion={reduceMotion} />
      </Suspense>

      {/* Liquid Glass Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        reduceMotion={reduceMotion}
        setReduceMotion={setReduceMotion}
      />

      {/* Liquid Scroll Cue Capsule */}
      <LiquidScrollCue />

      {/* Mobile Floating Bottom Bar */}
      <MobileBottomBar />

      {/* Scroll Reset Component */}
      <ScrollToTop />

      {/* Page Routing */}
      <main className="relative z-10 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/ambience" element={<Ambience />} />
          <Route path="/story" element={<Story />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/reserve" element={<Reserve />} />
          <Route path="/visit" element={<Reserve />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/integrity-log" element={<IntegrityLog />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Takeaway Order Drawer */}
      <CartDrawer />

      {/* Persistent Kissaten Ambient Soundscape Dock */}
      <SoundscapeDock />

      {/* Master Editorial Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <MainLayout />
      </CartProvider>
    </BrowserRouter>
  );
}
