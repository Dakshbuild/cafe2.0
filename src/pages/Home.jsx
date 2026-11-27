import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X, Check, ShoppingBag, Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TESTIMONIALS, GIFT_CARD_INFO } from '../data/cafeData';
import { IMAGES } from '../data/images';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { addToCart } = useCart();
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const explodedSectionRef = useRef(null);
  const marqueeRef = useRef(null);
  const scaleTextRef = useRef(null);

  const [nowPouringModal, setNowPouringModal] = useState(false);
  const [giftCardModal, setGiftCardModal] = useState(false);
  const [giftPurchased, setGiftPurchased] = useState(false);
  const [heroImageTab, setHeroImageTab] = useState('espresso');
  const [activeLayer, setActiveLayer] = useState(2);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero headline reveal
      gsap.from('.hero-reveal-word', {
        y: 80,
        opacity: 0,
        rotateZ: 2,
        duration: 1.4,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
      });

      // Anatomy of a Cup section entrance
      if (explodedSectionRef.current) {
        gsap.from(explodedSectionRef.current.querySelectorAll('.liquid-glass'), {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: explodedSectionRef.current,
            start: 'top 80%',
          },
        });
      }

      // Marquee scroll acceleration
      if (marqueeRef.current) {
        gsap.to('.marquee-track', {
          xPercent: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      // Giant word scaling toward viewer
      if (scaleTextRef.current) {
        gsap.fromTo(
          scaleTextRef.current,
          { scale: 0.7, opacity: 0.2 },
          {
            scale: 1.35,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: scaleTextRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 1.2,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative z-10 overflow-hidden">
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-between pt-36 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        {/* Top Eyebrow & Now Pouring Badge */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            data-cursor="TASTE"
            onClick={() => setNowPouringModal(true)}
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full liquid-glass text-xs font-mono tracking-wider hover:border-[#b8934f] transition-colors cursor-pointer group"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-[#b8934f] font-semibold">NOW POURING:</span>
            <span>Geisha Lot #14 Washed</span>
            <span className="text-[10px] text-[#b8934f] opacity-60 group-hover:opacity-100">
              [Info →]
            </span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-[#24211d]/70 dark:text-[#f4ede1]/70 font-mono tracking-widest uppercase">
            <span>Lat: 35.0116° N</span>
            <span>·</span>
            <span>Lon: 135.7681° E</span>
          </div>
        </div>

        {/* Hero Two-Column Grid: Typography + Cinematic Visual Pedestal */}
        <div className="my-auto py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7">
            <h1 className="text-fluid-hero font-serif font-light tracking-tight leading-[0.94] text-[#24211d] dark:text-[#f4ede1]">
              <span className="block overflow-hidden">
                <span className="inline-block hero-reveal-word">Slow mornings,</span>
              </span>
              <span className="block overflow-hidden italic font-normal text-[#b8934f]">
                <span className="inline-block hero-reveal-word">poured with intent.</span>
              </span>
            </h1>

            <p className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl text-[#24211d]/80 dark:text-[#f4ede1]/80 max-w-xl font-light leading-relaxed">
              An intentional sensory sanctuary blending Kyoto kissaten soul with Nordic minimalism. Single-origin roasts extracted to exact mineral standards.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                to="/menu"
                data-cursor="HARVEST"
                className="px-6 sm:px-7 py-3 sm:py-3.5 bg-[#24211d] text-[#f4ede1] dark:bg-[#f4ede1] dark:text-[#13110f] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#b8934f] dark:hover:bg-[#b8934f] dark:hover:text-[#13110f] transition-all duration-500 shadow-xl inline-flex items-center gap-2 group"
              >
                Explore Harvest Menu
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <button
                type="button"
                data-cursor="ADD"
                onClick={() =>
                  addToCart({
                    id: 'geisha-lot-14',
                    name: 'Geisha Lot #14 Washed',
                    origin: 'Huila Colombia · 1,950m',
                    price: 14.0,
                    image: IMAGES.heroEspresso.src,
                  })
                }
                className="px-6 py-3 sm:py-3.5 bg-[#b8934f] hover:bg-[#d9a05b] text-[#13110f] rounded-full text-xs uppercase tracking-widest font-bold transition-all shadow-lg inline-flex items-center gap-2 group cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Takeaway Pour · $14</span>
              </button>

              <Link
                to="/reserve"
                data-cursor="RESERVE"
                className="px-5 py-3 sm:py-3.5 liquid-glass rounded-full text-xs uppercase tracking-widest font-semibold hover:border-[#b8934f] transition-all inline-flex items-center gap-2"
              >
                Reserve Table
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Visual Showcase Pedestal */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden liquid-glass p-2 sm:p-3 border-[#b8934f]/30 shadow-2xl group">
              {/* Image Visualizer */}
              <div className="relative aspect-[4/5] sm:aspect-[1/1] rounded-2xl overflow-hidden bg-black/40">
                <img
                  src={heroImageTab === 'espresso' ? IMAGES.heroEspresso.src : IMAGES.heroLatteArt.src}
                  alt={heroImageTab === 'espresso' ? IMAGES.heroEspresso.alt : IMAGES.heroLatteArt.alt}
                  className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-1000 will-change-transform"
                />

                {/* Shimmer gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                {/* Floating Hotspot: Top Right Extraction Status */}
                <div className="absolute top-4 right-4 liquid-glass rounded-full px-3 py-1.5 flex items-center gap-2 border-white/20 text-[11px] font-mono text-[#f4ede1] shadow-lg backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#b8934f] animate-ping" />
                  <span>9.0 Bar Gold Crema</span>
                </div>

                {/* Floating Hotspot: Bottom Left Coffee Notes */}
                <div className="absolute bottom-4 left-4 right-4 liquid-glass rounded-2xl p-3 sm:p-4 border-white/20 text-[#f4ede1] shadow-xl backdrop-blur-md space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-serif font-medium text-sm text-[#b8934f]">
                      {heroImageTab === 'espresso' ? 'Geisha Lot #14 Washed' : 'Velvet Swan Micro-Foam'}
                    </span>
                    <span className="font-mono text-xs font-bold text-white/90">
                      {heroImageTab === 'espresso' ? '93.5°C' : '62.0°C'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#f4ede1]/80 font-mono truncate">
                    {heroImageTab === 'espresso'
                      ? 'Huila Colombia · Jasmine, White Peach & Bergamot'
                      : 'Hokkaido Organic Whole Milk · Silk Texture'}
                  </p>
                </div>
              </div>

              {/* View Switcher Controls */}
              <div className="mt-3 flex items-center justify-between px-2 pt-1 text-xs">
                <div className="flex items-center gap-1.5 bg-black/30 dark:bg-white/5 rounded-full p-1 border border-white/10 font-mono text-[10px] uppercase">
                  <button
                    type="button"
                    onClick={() => setHeroImageTab('espresso')}
                    className={`px-3 py-1 rounded-full transition-all ${
                      heroImageTab === 'espresso'
                        ? 'bg-[#b8934f] text-[#13110f] font-bold shadow-sm'
                        : 'text-[#f4ede1]/70 hover:text-white'
                    }`}
                  >
                    Extraction
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroImageTab('latte')}
                    className={`px-3 py-1 rounded-full transition-all ${
                      heroImageTab === 'latte'
                        ? 'bg-[#b8934f] text-[#13110f] font-bold shadow-sm'
                        : 'text-[#f4ede1]/70 hover:text-white'
                    }`}
                  >
                    Latte Art
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: heroImageTab === 'espresso' ? 'geisha-lot-14' : 'flat-white-swan',
                      name: heroImageTab === 'espresso' ? 'Geisha Lot #14 Washed' : 'Signature Swan Flat White',
                      price: heroImageTab === 'espresso' ? 14.0 : 7.0,
                      image: heroImageTab === 'espresso' ? IMAGES.heroEspresso.src : IMAGES.heroLatteArt.src,
                    })
                  }
                  className="flex items-center gap-1.5 text-[#b8934f] hover:underline font-mono text-[11px] font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add To Bag</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Footer Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-black/10 dark:border-white/10 text-xs font-mono">
          <div>
            <span className="text-[#b8934f] block uppercase tracking-wider mb-1">Extraction</span>
            <span>9.0 Bars / 93.5°C</span>
          </div>
          <div>
            <span className="text-[#b8934f] block uppercase tracking-wider mb-1">Single Origins</span>
            <span>Direct Micro-Lots</span>
          </div>
          <div>
            <span className="text-[#b8934f] block uppercase tracking-wider mb-1">Sanctuary</span>
            <span>Acoustic Fluted Glass</span>
          </div>
          <div>
            <span className="text-[#b8934f] block uppercase tracking-wider mb-1">Vessel</span>
            <span>Shigaraki Hand-Thrown</span>
          </div>
        </div>
      </section>

      {/* NOW POURING DETAIL MODAL */}
      {nowPouringModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn"
        >
          <div className="liquid-glass rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative border-white/20 space-y-4">
            <button
              type="button"
              onClick={() => setNowPouringModal(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full liquid-glass flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="eyebrow">Autumn Harvest Feature</span>
            <h3 className="font-serif text-2xl">Geisha Lot #14 Washed</h3>
            <p className="font-mono text-xs text-[#b8934f]">
              Finca El Paraíso · Huila, Colombia · 1,950 MASL
            </p>
            <p className="text-xs sm:text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed">
              Double anaerobic fermentation for 48 hours followed by gentle parabolic sun drying. Tastes vividly of sweet bergamot, ripe white peach, night-blooming jasmine, and wild clover honey.
            </p>
            <div className="pt-2 flex justify-between items-center text-xs font-mono">
              <span>Ratio: 1:16.5 · 93.5°C</span>
              <Link
                to="/menu"
                onClick={() => setNowPouringModal(false)}
                className="text-[#b8934f] hover:underline"
              >
                View on Menu →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ANATOMY OF A CUP SECTION (Interactive Layer Deconstruction) */}
      <section
        ref={explodedSectionRef}
        className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="text-center mb-14">
          <span className="eyebrow">Anatomy of a Cup</span>
          <h2 className="text-3xl sm:text-5xl font-serif mt-2">
            Deconstructed Perfection
          </h2>
          <p className="text-xs sm:text-sm text-[#24211d]/70 dark:text-[#f4ede1]/70 mt-2 font-mono">
            Interactive layer breakdown · Select a stratum to inspect the extraction chemistry
          </p>
        </div>

        {/* Interactive Deconstruction Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left / Center: Visual Cup Slices */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl liquid-glass p-6 flex flex-col justify-between border-[#b8934f]/30 shadow-2xl">
              {/* Layer 1: Foam */}
              <button
                type="button"
                onClick={() => setActiveLayer(1)}
                className={`w-full p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between ${
                  activeLayer === 1
                    ? 'bg-[#b8934f]/25 border-[#b8934f] shadow-lg shadow-[#b8934f]/20 scale-[1.02]'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#b8934f] block">Layer 01</span>
                  <span className="font-serif text-sm font-semibold text-[#f4ede1]">Velvet Micro-Foam</span>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/80">62.0°C</span>
              </button>

              {/* Layer 2: Crema */}
              <button
                type="button"
                onClick={() => setActiveLayer(2)}
                className={`w-full p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between ${
                  activeLayer === 2
                    ? 'bg-[#b8934f]/30 border-[#b8934f] shadow-lg shadow-[#b8934f]/20 scale-[1.02]'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#b8934f] block">Layer 02</span>
                  <span className="font-serif text-sm font-semibold text-[#f4ede1]">Golden Crema Emulsion</span>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/80">9.0 Bars</span>
              </button>

              {/* Layer 3: Core Espresso */}
              <button
                type="button"
                onClick={() => setActiveLayer(3)}
                className={`w-full p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between ${
                  activeLayer === 3
                    ? 'bg-[#b8934f]/25 border-[#b8934f] shadow-lg shadow-[#b8934f]/20 scale-[1.02]'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#b8934f] block">Layer 03</span>
                  <span className="font-serif text-sm font-semibold text-[#f4ede1]">Single-Origin Core</span>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/80">93.5°C</span>
              </button>

              {/* Layer 4: Stoneware */}
              <button
                type="button"
                onClick={() => setActiveLayer(4)}
                className={`w-full p-4 rounded-2xl border transition-all duration-300 text-left flex items-center justify-between ${
                  activeLayer === 4
                    ? 'bg-[#b8934f]/25 border-[#b8934f] shadow-lg shadow-[#b8934f]/20 scale-[1.02]'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#b8934f] block">Layer 04</span>
                  <span className="font-serif text-sm font-semibold text-[#f4ede1]">Shigaraki Stoneware</span>
                </div>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/80">Kiln #08</span>
              </button>
            </div>
          </div>

          {/* Right: Detailed Analytical Breakdown of Active Layer */}
          <div className="lg:col-span-7">
            <div className="liquid-glass rounded-3xl p-8 sm:p-10 border-[#b8934f]/30 space-y-6 shadow-2xl">
              {activeLayer === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#b8934f]/20 border border-[#b8934f]/40 flex items-center justify-center text-[#b8934f] font-mono font-bold">
                      01
                    </span>
                    <div>
                      <span className="eyebrow">Top Stratum</span>
                      <h3 className="font-serif text-2xl sm:text-3xl">Velvet Silk Micro-Foam</h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed font-light">
                    Steamed to precisely 62°C using double-hole artisan wands. Micro-bubbles are sheared down to less than 0.1mm, preserving lactose sweetness without caramelizing or burning delicate milk fats.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-black/10 dark:border-white/10 text-xs font-mono">
                    <div>
                      <span className="text-[#b8934f] block">Target Temp</span>
                      <span>61.5°C — 62.5°C</span>
                    </div>
                    <div>
                      <span className="text-[#b8934f] block">Texture</span>
                      <span>Wet Paint Gloss</span>
                    </div>
                    <div>
                      <span className="text-[#b8934f] block">Dairy Sourcing</span>
                      <span>Hokkaido Organic</span>
                    </div>
                  </div>
                </div>
              )}

              {activeLayer === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#b8934f]/20 border border-[#b8934f]/40 flex items-center justify-center text-[#b8934f] font-mono font-bold">
                      02
                    </span>
                    <div>
                      <span className="eyebrow">Aromatic Barrier</span>
                      <h3 className="font-serif text-2xl sm:text-3xl">Golden Crema Emulsion</h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed font-light">
                    A dense, reddish-gold lipid emulsion formed under 9 bars of hydraulic pressure. It locks in the volatile jasmine florals and sweet stone-fruit esters, providing a velvety first palate impression.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-black/10 dark:border-white/10 text-xs font-mono">
                    <div>
                      <span className="text-[#b8934f] block">Extraction Pressure</span>
                      <span>9.0 Bar Static</span>
                    </div>
                    <div>
                      <span className="text-[#b8934f] block">Crema Depth</span>
                      <span>3.5mm Tiger Stripe</span>
                    </div>
                    <div>
                      <span className="text-[#b8934f] block">Aroma Longevity</span>
                      <span>+8 mins in cup</span>
                    </div>
                  </div>
                </div>
              )}

              {activeLayer === 3 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#b8934f]/20 border border-[#b8934f]/40 flex items-center justify-center text-[#b8934f] font-mono font-bold">
                      03
                    </span>
                    <div>
                      <span className="eyebrow">Soul & terroir</span>
                      <h3 className="font-serif text-2xl sm:text-3xl">9-Bar Espresso Core</h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed font-light">
                    Extracted from 20 grams of roasted Geisha micro-lot to yield 42 grams of liquid nectar in exactly 27.5 seconds. Filtered with 93.5°C volcanic mineral water for balanced acidity and tea-like elegance.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-black/10 dark:border-white/10 text-xs font-mono">
                    <div>
                      <span className="text-[#b8934f] block">Dose / Yield</span>
                      <span>20.0g in · 42.0g out</span>
                    </div>
                    <div>
                      <span className="text-[#b8934f] block">Water Spec</span>
                      <span>85 PPM · pH 7.2</span>
                    </div>
                    <div>
                      <span className="text-[#b8934f] block">Tasting Notes</span>
                      <span>Bergamot & Honey</span>
                    </div>
                  </div>
                </div>
              )}

              {activeLayer === 4 && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#b8934f]/20 border border-[#b8934f]/40 flex items-center justify-center text-[#b8934f] font-mono font-bold">
                      04
                    </span>
                    <div>
                      <span className="eyebrow">Ceramic Sanctuary</span>
                      <h3 className="font-serif text-2xl sm:text-3xl">Shigaraki Stoneware</h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed font-light">
                    Hand-thrown in Shiga prefecture using iron-rich coarse clay. Fired in wood kilns for 72 hours to achieve micro-textured tactile warmth and unmatched thermal inertia that lets coffee evolve as it cools.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-black/10 dark:border-white/10 text-xs font-mono">
                    <div>
                      <span className="text-[#b8934f] block">Material</span>
                      <span>Coarse Shigaraki Clay</span>
                    </div>
                    <div>
                      <span className="text-[#b8934f] block">Thermal Inertia</span>
                      <span>Retains heat 45m</span>
                    </div>
                    <div>
                      <span className="text-[#b8934f] block">Glaze</span>
                      <span>Unglazed Exterior</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* VELOCITY MARQUEE */}
      <section ref={marqueeRef} className="py-12 border-y border-black/10 dark:border-white/10 overflow-hidden bg-black/5 dark:bg-white/5">
        <div className="flex whitespace-nowrap marquee-track text-4xl sm:text-6xl md:text-7xl font-serif uppercase tracking-widest text-[#24211d]/40 dark:text-[#f4ede1]/40 select-none">
          <span className="mr-8">· ATELIER KŌHĪ</span>
          <span className="mr-8 text-[#b8934f]">· UNHURRIED MINIMALISM</span>
          <span className="mr-8">· KYOTO ROOTS</span>
          <span className="mr-8 text-[#b8934f]">· ARCHITECTURAL LIGHT</span>
          <span className="mr-8">· 9-BAR EXTRACTION</span>
          <span className="mr-8 text-[#b8934f]">· SINGLE ORIGIN GESHA</span>
        </div>
      </section>

      {/* SPLIT-SCREEN MENU PREVIEW */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <span className="eyebrow">Seasonal Selections</span>
            <h2 className="text-fluid-section font-serif">
              Curated for the Season of Stillness
            </h2>
            <p className="text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed">
              Our menu evolves with every global harvest. We roast in micro-batches twice weekly, pairing our extractions with slow-laminated pastries and heritage Japanese botanicals.
            </p>
            <div className="pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#b8934f] text-[#13110f] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#d9a05b] transition-colors shadow-lg"
              >
                View Full Menu
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Editorial Item Cards */}
          <div className="lg:col-span-7 space-y-8">
            {/* Card 1 */}
            <div className="group liquid-glass rounded-3xl p-6 sm:p-8 hover-lift overflow-hidden">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                <img
                  src={IMAGES.signaturePourover.src}
                  alt={IMAGES.signaturePourover.alt}
                  loading="lazy"
                  className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-1000"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full liquid-glass text-[10px] uppercase font-mono text-[#b8934f]">
                  Single Origin Filter
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-2xl group-hover:text-[#b8934f] transition-colors">
                  Geisha Lot #14 Pour-Over
                </h3>
                <span className="font-mono text-base font-semibold text-[#b8934f]">$14.00</span>
              </div>
              <p className="text-xs font-mono text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1">
                Finca El Paraíso, Colombia · Washed · 1,950m
              </p>
              <p className="text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 mt-3 leading-relaxed">
                Delicate floral aromatics of bergamot, fresh jasmine blossoms, and sweet white peach finish.
              </p>
              <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#b8934f]">Ready in ~10 mins</span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: 'geisha-pourover',
                      name: 'Geisha Lot #14 Pour-Over',
                      origin: 'Finca El Paraíso, Colombia',
                      price: 14.0,
                      image: IMAGES.signaturePourover.src,
                    })
                  }
                  className="px-4 py-2 bg-[#b8934f] hover:bg-[#d9a05b] text-[#13110f] rounded-full text-xs font-mono uppercase font-bold tracking-wider inline-flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add To Bag</span>
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group liquid-glass rounded-3xl p-6 sm:p-8 hover-lift overflow-hidden">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6">
                <img
                  src={IMAGES.pastryPlate.src}
                  alt={IMAGES.pastryPlate.alt}
                  loading="lazy"
                  className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-1000"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full liquid-glass text-[10px] uppercase font-mono text-[#b8934f]">
                  Artisan Viennoiserie
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-2xl group-hover:text-[#b8934f] transition-colors">
                  Cardamom Orange Knot & Croissant
                </h3>
                <span className="font-mono text-base font-semibold text-[#b8934f]">$7.50</span>
              </div>
              <p className="text-xs font-mono text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1">
                72-Hour Sourdough Lamination · Normandy Butter
              </p>
              <p className="text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 mt-3 leading-relaxed">
                Hand-crushed Guatemalan green cardamom, crisp caramelized honeycomb shell, and fragrant orange glaze.
              </p>
              <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#b8934f]">Freshly baked 07:00</span>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      id: 'cardamom-orange-knot',
                      name: 'Cardamom Orange Knot & Croissant',
                      origin: '72-Hour Sourdough · Normandy Butter',
                      price: 7.5,
                      image: IMAGES.pastryPlate.src,
                    })
                  }
                  className="px-4 py-2 bg-[#b8934f] hover:bg-[#d9a05b] text-[#13110f] rounded-full text-xs font-mono uppercase font-bold tracking-wider inline-flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add To Bag</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AMBIENCE TEASER FILMSTRIP */}
      <section className="py-20 bg-[#eae0d0]/50 dark:bg-[#1a1714]/50 border-y border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="eyebrow">Atmospheric Sanctuary</span>
              <h2 className="text-3xl sm:text-4xl font-serif mt-2">
                Designed for Presence
              </h2>
            </div>
            <Link
              to="/ambience"
              className="text-xs uppercase tracking-widest font-semibold text-[#b8934f] hover:underline inline-flex items-center gap-1.5"
            >
              Experience Day-to-Night Sequence <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group relative rounded-2xl overflow-hidden aspect-[4/5] hover-lift">
              <img
                src={IMAGES.interiorDawn.src}
                alt={IMAGES.interiorDawn.alt}
                loading="lazy"
                className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="font-mono text-xs text-[#b8934f]">07:00 DAWN</span>
                <h3 className="font-serif text-xl mt-1">Sunlit Travertine Bar</h3>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden aspect-[4/5] hover-lift">
              <img
                src={IMAGES.interiorGolden.src}
                alt={IMAGES.interiorGolden.alt}
                loading="lazy"
                className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="font-mono text-xs text-[#b8934f]">17:00 GOLDEN HOUR</span>
                <h3 className="font-serif text-xl mt-1">Long Slanting Shadows</h3>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden aspect-[4/5] hover-lift">
              <img
                src={IMAGES.interiorNight.src}
                alt={IMAGES.interiorNight.alt}
                loading="lazy"
                className="w-full h-full object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="font-mono text-xs text-[#b8934f]">20:00 CANDLELIGHT</span>
                <h3 className="font-serif text-xl mt-1">Kissaten Night Sanctuary</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CRITICAL ACCLAIM & PATRON REFLECTIONS */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow">Critical Acclaim</span>
          <h2 className="text-3xl sm:text-4xl font-serif mt-2">
            Poured for the Discerning
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="liquid-glass rounded-3xl p-8 flex flex-col justify-between hover-lift border-white/20"
            >
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase text-[#b8934f] bg-[#b8934f]/15 border border-[#b8934f]/30 inline-block">
                  {t.badge}
                </span>
                <p className="font-serif text-lg leading-relaxed text-[#24211d] dark:text-[#f4ede1] italic">
                  “{t.quote}”
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-black/10 dark:border-white/10">
                <strong className="block text-sm font-semibold">{t.author}</strong>
                <span className="text-xs font-mono text-[#b8934f]">{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GIFT CARD / SANCTUARY PASS TEASER */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="liquid-glass rounded-3xl p-8 sm:p-12 border-[#b8934f]/30 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-md">
            <span className="eyebrow">Sensory Gifting</span>
            <h2 className="font-serif text-2xl sm:text-3xl">{GIFT_CARD_INFO.title}</h2>
            <p className="text-xs sm:text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed">
              {GIFT_CARD_INFO.subtitle}. Redeemable for afternoon tea rituals, rare micro-lot flights, and signature bakery sets.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              type="button"
              onClick={() => setGiftCardModal(true)}
              className="px-6 py-3.5 bg-[#b8934f] text-[#13110f] rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-[#d9a05b] transition-colors shadow-lg cursor-pointer whitespace-nowrap"
            >
              Inquire Gift Pass
            </button>
            <Link
              to="/reserve"
              className="px-6 py-3.5 liquid-glass rounded-full text-xs font-semibold uppercase tracking-widest hover:border-[#b8934f] transition-colors whitespace-nowrap"
            >
              Book For A Guest
            </Link>
          </div>
        </div>
      </section>

      {/* GIFT PASS INQUIRY MODAL */}
      {giftCardModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn"
        >
          <div className="liquid-glass rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative border-white/20 space-y-6">
            <button
              type="button"
              onClick={() => {
                setGiftCardModal(false);
                setGiftPurchased(false);
              }}
              className="absolute top-5 right-5 w-8 h-8 rounded-full liquid-glass flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="eyebrow">Sanctuary Gift Tiers</span>
              <h3 className="font-serif text-2xl mt-1">{GIFT_CARD_INFO.title}</h3>
            </div>

            {giftPurchased ? (
              <div className="p-6 rounded-2xl bg-[#b8934f]/15 border border-[#b8934f]/30 text-center space-y-2 animate-fadeIn">
                <Check className="w-7 h-7 text-[#b8934f] mx-auto" />
                <h4 className="font-serif text-lg font-medium">Inquiry Dispatched</h4>
                <p className="text-xs text-[#24211d]/80 dark:text-[#f4ede1]/80">
                  Our concierge has sent the bespoke digital voucher details to your inbox.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {GIFT_CARD_INFO.tiers.map((tier, tIdx) => (
                  <div
                    key={tIdx}
                    className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <strong className="block text-sm font-serif">{tier.name}</strong>
                      <p className="text-[11px] text-[#24211d]/70 dark:text-[#f4ede1]/70 mt-0.5">
                        {tier.desc}
                      </p>
                    </div>
                    <span className="font-mono text-base font-bold text-[#b8934f]">
                      {tier.value}
                    </span>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setGiftPurchased(true)}
                  className="w-full py-3.5 rounded-full bg-[#b8934f] text-[#13110f] text-xs font-semibold uppercase tracking-widest hover:bg-[#d9a05b] transition-colors cursor-pointer"
                >
                  Request Digital Pass Voucher
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CLIMACTIC SCALING WORD & FINAL CTA */}
      <section className="py-36 px-4 text-center overflow-hidden flex flex-col items-center justify-center relative">
        <div ref={scaleTextRef} className="select-none pointer-events-none mb-8">
          <span className="font-serif text-7xl sm:text-9xl md:text-[12rem] font-bold tracking-tighter text-[#24211d]/20 dark:text-[#f4ede1]/15 leading-none block">
            INTENT
          </span>
        </div>

        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <span className="eyebrow">Your Table Awaits</span>
          <h2 className="text-3xl sm:text-5xl font-serif">
            Step Out of the Rush.
          </h2>
          <p className="text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 leading-relaxed">
            Reserve your quiet seat for tomorrow morning's first pour, or drop by any afternoon for slow tea and vinyl listening.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              to="/reserve"
              className="px-8 py-4 bg-[#b8934f] text-[#13110f] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#d9a05b] transition-colors shadow-2xl inline-flex items-center gap-2"
            >
              Book Table Reservation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/reserve"
              className="px-8 py-4 liquid-glass rounded-full text-xs uppercase tracking-widest font-semibold hover:border-[#b8934f] transition-colors"
            >
              Hours & Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
