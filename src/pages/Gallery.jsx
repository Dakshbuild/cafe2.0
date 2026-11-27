import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Tag } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/images';

const FILTERS = ['All', 'Coffee', 'Space', 'Bakes', 'Moments'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = activeFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.tag.toLowerCase() === activeFilter.toLowerCase());

  // Lightbox keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <div className="relative z-10 pt-36 pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Intro Header */}
      <div className="max-w-3xl mb-12">
        <span className="eyebrow">Visual Archive</span>
        <h1 className="text-fluid-display font-serif font-light mt-2">
          Glimpses of Stillness
        </h1>
        <p className="text-sm sm:text-base text-[#24211d]/75 dark:text-[#f4ede1]/75 mt-6 max-w-xl leading-relaxed">
          Fragments of daily rituals, architectural reflections, steam against cold glass, and freshly turned crumb.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-14">
        {FILTERS.map((cat) => {
          const isActive = activeFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-[#b8934f] text-[#13110f] shadow-md scale-105'
                  : 'liquid-glass text-[#24211d]/70 dark:text-[#f4ede1]/70 hover:text-[#24211d] dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Staggered Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map((item, idx) => (
          <div
            key={item.id + idx}
            onClick={() => setLightboxIndex(idx)}
            className="group relative rounded-3xl overflow-hidden liquid-glass break-inside-avoid cursor-pointer hover-lift shadow-lg"
          >
            <div className="relative overflow-hidden">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-auto object-cover editorial-grade group-hover:scale-105 transition-transform duration-700"
              />
              {/* Soft Liquid Ripple & Hover Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#b8934f]">
                  {item.tag}
                </span>
                <h3 className="font-serif text-lg mt-0.5">{item.title}</h3>
                <p className="text-xs text-white/80 mt-1 line-clamp-2">{item.caption}</p>
              </div>

              {/* Expand lens icon */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full liquid-glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FULL-SCREEN LIQUID LIGHTBOX */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 sm:p-8 animate-fadeIn"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close Lightbox"
            className="absolute top-6 right-6 z-50 w-11 h-11 rounded-full liquid-glass flex items-center justify-center text-white hover:border-[#b8934f] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1))
            }
            aria-label="Previous Image"
            className="absolute left-6 z-50 w-11 h-11 rounded-full liquid-glass flex items-center justify-center text-white hover:border-[#b8934f] transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0))
            }
            aria-label="Next Image"
            className="absolute right-6 z-50 w-11 h-11 rounded-full liquid-glass flex items-center justify-center text-white hover:border-[#b8934f] transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center select-none">
            <div className="relative rounded-2xl overflow-hidden max-h-[70vh] shadow-2xl">
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].alt}
                className="max-h-[70vh] w-auto object-contain rounded-2xl"
              />
            </div>
            {/* Caption Glass Bar */}
            <div className="mt-4 px-6 py-3 rounded-full liquid-glass text-center text-white max-w-xl">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#b8934f] block">
                {filteredItems[lightboxIndex].tag} · {lightboxIndex + 1} of {filteredItems.length}
              </span>
              <p className="font-serif text-base mt-0.5">{filteredItems[lightboxIndex].title}</p>
              <p className="text-xs text-white/70 mt-0.5">{filteredItems[lightboxIndex].caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
