import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, CalendarCheck, Navigation, Phone } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeData';

export default function MobileBottomBar() {

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden pointer-events-none">
      <nav
        aria-label="Mobile Navigation Bar"
        className="liquid-glass rounded-full px-5 py-2.5 flex items-center justify-between shadow-2xl pointer-events-auto border-white/20 dark:border-white/10"
      >
        <Link
          to="/menu"
          className="flex flex-col items-center gap-1 text-[11px] font-medium tracking-wider uppercase text-[#24211d] dark:text-[#f4ede1] hover:text-[#b8934f]"
        >
          <Utensils className="w-4 h-4 text-[#b8934f]" />
          <span>Menu</span>
        </Link>

        <Link
          to="/reserve"
          className="flex items-center gap-1.5 px-4 py-2 bg-[#b8934f] text-[#13110f] rounded-full text-xs font-semibold tracking-wider uppercase shadow-md transform -translate-y-1"
        >
          <CalendarCheck className="w-3.5 h-3.5" />
          <span>Reserve</span>
        </Link>

        <a
          href={CAFE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-[11px] font-medium tracking-wider uppercase text-[#24211d] dark:text-[#f4ede1] hover:text-[#b8934f]"
        >
          <Navigation className="w-4 h-4 text-[#b8934f]" />
          <span>Maps</span>
        </a>

        <a
          href={`tel:${CAFE_CONFIG.phone}`}
          className="flex flex-col items-center gap-1 text-[11px] font-medium tracking-wider uppercase text-[#24211d] dark:text-[#f4ede1] hover:text-[#b8934f]"
          title="Call Cafe"
        >
          <Phone className="w-4 h-4 text-[#b8934f]" />
          <span>Call</span>
        </a>
      </nav>
    </div>
  );
}
