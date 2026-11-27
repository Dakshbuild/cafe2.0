import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { MENU_DATA } from '../data/cafeData';
import { useCart } from '../context/CartContext';

const DIETARY_FILTERS = [
  'All',
  'Single Origin',
  'Washed',
  'Vegan',
  'Gluten-Friendly',
  'Direct Trade',
];

export default function Menu() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState(MENU_DATA[0].category);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDietary, setSelectedDietary] = useState('All');
  const [activeItemModal, setActiveItemModal] = useState(null);
  const categoryRefs = useRef({});

  useEffect(() => {
    if (searchQuery || selectedDietary !== 'All') return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of MENU_DATA) {
        const el = categoryRefs.current[section.category];
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveCategory(section.category);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [searchQuery, selectedDietary]);

  const scrollToCategory = (cat) => {
    setSearchQuery('');
    setSelectedDietary('All');
    const el = categoryRefs.current[cat];
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 110,
        behavior: 'smooth',
      });
    }
  };

  // Filter items across all categories if search or dietary filter is active
  const filterItem = (item) => {
    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.notes.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDietary =
      selectedDietary === 'All' ||
      item.dietary?.some((d) => d.toLowerCase() === selectedDietary.toLowerCase());

    return matchesSearch && matchesDietary;
  };

  const isFiltering = searchQuery.trim() !== '' || selectedDietary !== 'All';

  return (
    <div className="relative z-10 pt-36 pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Eyebrow & Intro */}
      <div className="max-w-3xl mb-12">
        <span className="eyebrow">Autumn 2026 Harvest</span>
        <h1 className="text-fluid-display font-serif font-light mt-2 leading-none">
          The Harvest Menu
        </h1>
        <p className="text-sm sm:text-base text-[#24211d]/75 dark:text-[#f4ede1]/75 mt-6 leading-relaxed max-w-xl">
          Every extraction is calibrated twice daily for ambient barometric pressure and water mineral composition. Unadulterated, unhurried, and poured with pure intent.
        </p>
      </div>

      {/* SEARCH & DIETARY FILTER BAR */}
      <div className="mb-10 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b8934f]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search beans, florals, notes (e.g. Geisha, Jasmine, Croissant)..."
            className="w-full pl-11 pr-10 py-3 rounded-full liquid-glass text-xs sm:text-sm focus:outline-none focus:border-[#b8934f] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-black/50 dark:text-white/50 hover:text-[#b8934f]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Dietary Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {DIETARY_FILTERS.map((tag) => {
            const active = selectedDietary === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedDietary(tag)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-wider uppercase whitespace-nowrap transition-all duration-300 ${
                  active
                    ? 'bg-[#b8934f] text-[#13110f] font-semibold shadow-sm'
                    : 'liquid-glass text-[#24211d]/70 dark:text-[#f4ede1]/70 hover:text-[#b8934f]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky Liquid Glass Category Index Bar (visible when not deep in search) */}
      {!isFiltering && (
        <div className="sticky top-20 z-30 mb-16 py-2">
          <div className="liquid-glass rounded-full p-1.5 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto no-scrollbar shadow-lg">
            {MENU_DATA.map((cat) => {
              const isActive = activeCategory === cat.category;
              return (
                <button
                  key={cat.category}
                  type="button"
                  onClick={() => scrollToCategory(cat.category)}
                  className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all duration-500 ${
                    isActive
                      ? 'bg-[#b8934f] text-[#13110f] shadow-md scale-105'
                      : 'text-[#24211d]/70 dark:text-[#f4ede1]/70 hover:text-[#24211d] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {cat.category}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* FILTER ACTIVE NOTICE */}
      {isFiltering && (
        <div className="mb-10 flex items-center justify-between p-4 rounded-2xl liquid-glass text-xs font-mono">
          <span>
            Filtering by:{' '}
            <strong className="text-[#b8934f]">
              {searchQuery ? `"${searchQuery}"` : ''} {selectedDietary !== 'All' ? `[${selectedDietary}]` : ''}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedDietary('All');
            }}
            className="text-[#b8934f] hover:underline uppercase tracking-wider"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Categories Content List */}
      <div className="space-y-28">
        {MENU_DATA.map((cat) => {
          const visibleItems = cat.items.filter(filterItem);
          if (isFiltering && visibleItems.length === 0) return null;

          return (
            <section
              key={cat.category}
              ref={(el) => (categoryRefs.current[cat.category] = el)}
              className="scroll-mt-32"
            >
              {/* Category Full-Bleed Opening Banner */}
              {!isFiltering && (
                <div className="relative rounded-3xl overflow-hidden aspect-[21/9] mb-12 shadow-2xl">
                  <img
                    src={cat.image}
                    alt={cat.category}
                    loading="lazy"
                    className="w-full h-full object-cover editorial-grade"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
                    <span className="font-mono text-xs text-[#b8934f] tracking-widest uppercase">
                      {cat.subtitle}
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-serif mt-1">
                      {cat.category}
                    </h2>
                  </div>
                </div>
              )}

              {isFiltering && (
                <div className="mb-6 border-b border-black/10 dark:border-white/10 pb-2">
                  <span className="font-mono text-xs text-[#b8934f] uppercase tracking-wider">
                    Category
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl">{cat.category}</h2>
                </div>
              )}

              {/* Menu Items Table */}
              <div className="divide-y divide-black/10 dark:divide-white/10">
                {visibleItems.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveItemModal({ ...item, category: cat.category, categoryImage: cat.image })}
                    className="group py-7 sm:py-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-all duration-500 hover:pl-3 relative cursor-pointer"
                  >
                    {/* Gold Underline Reveal */}
                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#b8934f] transition-all duration-700 group-hover:w-full" />

                    {/* Left Column: Name & Origin */}
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-3">
                        <h3 className="font-serif text-xl sm:text-2xl text-[#24211d] dark:text-[#f4ede1] group-hover:text-[#b8934f] transition-colors">
                          {item.name}
                        </h3>
                        {item.highlight && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wider uppercase bg-[#b8934f]/20 text-[#b8934f] border border-[#b8934f]/30">
                            Bestseller
                          </span>
                        )}
                      </div>

                      <p className="font-mono text-xs text-[#b8934f]/90 tracking-wide">
                        {item.origin}
                      </p>

                      <p className="text-xs sm:text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed pt-1">
                        {item.notes}
                      </p>

                      {/* Dietary Tags as Glass Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.dietary?.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-0.5 rounded-full liquid-glass text-[10px] font-mono text-[#24211d]/70 dark:text-[#f4ede1]/70"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono text-[#b8934f] opacity-0 group-hover:opacity-100 transition-opacity">
                          Click for details →
                        </span>
                      </div>
                    </div>

                    {/* Right Column: Price & Ritual */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2">
                      <div className="flex flex-col items-end">
                        <span className="font-mono text-lg sm:text-xl font-bold text-[#b8934f]">
                          {item.price}
                        </span>
                        <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">
                          Single Serving
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart({
                            id: `menu-${item.name.toLowerCase().replace(/\s+/g, '-')}`,
                            name: item.name,
                            origin: item.origin,
                            price: item.price,
                            image: cat.image,
                          });
                        }}
                        className="px-3 py-1.5 rounded-full bg-[#b8934f]/15 hover:bg-[#b8934f] text-[#b8934f] hover:text-[#13110f] border border-[#b8934f]/30 text-[11px] font-mono uppercase font-semibold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                        title="Add to takeaway bag"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Order</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* ITEM DETAILS MODAL */}
      {activeItemModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn"
        >
          <div className="liquid-glass rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative border-white/20 space-y-6">
            <button
              type="button"
              onClick={() => setActiveItemModal(null)}
              aria-label="Close Item Details"
              className="absolute top-5 right-5 w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-black/70 dark:text-white/70 hover:text-[#b8934f]"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="eyebrow">{activeItemModal.category}</span>
                {activeItemModal.highlight && (
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono tracking-wider uppercase bg-[#b8934f]/20 text-[#b8934f] border border-[#b8934f]/30">
                    Bestseller
                  </span>
                )}
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl mt-1">
                {activeItemModal.name}
              </h3>
              <p className="font-mono text-xs text-[#b8934f] mt-1">
                {activeItemModal.origin}
              </p>
            </div>

            <div className="space-y-3 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-xs sm:text-sm">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#b8934f] block">
                Sensory Profile
              </span>
              <p className="leading-relaxed text-[#24211d]/80 dark:text-[#f4ede1]/80">
                {activeItemModal.notes}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeItemModal.dietary?.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full liquid-glass text-xs font-mono text-[#b8934f]"
                >
                  ✓ {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-black/10 dark:border-white/10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider opacity-60 block">
                  Price
                </span>
                <span className="font-mono text-2xl font-bold text-[#b8934f]">
                  {activeItemModal.price}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addToCart({
                      id: `menu-${activeItemModal.name.toLowerCase().replace(/\s+/g, '-')}`,
                      name: activeItemModal.name,
                      origin: activeItemModal.origin,
                      price: activeItemModal.price,
                      image: activeItemModal.categoryImage,
                    });
                    setActiveItemModal(null);
                  }}
                  className="px-5 py-3 rounded-full bg-[#b8934f] hover:bg-[#d9a05b] text-[#13110f] text-xs font-semibold uppercase tracking-widest transition-colors shadow-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Order Now</span>
                </button>

                <Link
                  to="/reserve"
                  onClick={() => setActiveItemModal(null)}
                  className="px-5 py-3 rounded-full liquid-glass text-xs font-semibold uppercase tracking-widest hover:border-[#b8934f] transition-all inline-flex items-center gap-1.5"
                >
                  Reserve Table
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Origin & Allergen Assurance Note */}
      <div className="mt-24 p-8 rounded-3xl liquid-glass max-w-3xl mx-auto text-center space-y-3">
        <span className="eyebrow">Provenance Standard</span>
        <h3 className="font-serif text-xl">Traceable to the Farm Gate</h3>
        <p className="text-xs sm:text-sm text-[#24211d]/70 dark:text-[#f4ede1]/70 leading-relaxed max-w-xl mx-auto">
          We pay an average of 210% above Fair Trade minimums directly to harvesting families. Organic oat milk available on all beverage selections without surcharge.
        </p>
      </div>
    </div>
  );
}
