import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Copy, Check, Mail, Phone, Clock, MapPin } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeData';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CAFE_CONFIG.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <footer className="relative bg-[#eae0d0] dark:bg-[#181512] text-[#24211d] dark:text-[#f4ede1] border-t border-black/5 dark:border-white/5 pt-20 pb-28 sm:pb-20 overflow-hidden transition-colors duration-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-black/10 dark:border-white/10">
          {/* Brand Manifesto */}
          <div className="lg:col-span-5 space-y-5">
            <span className="eyebrow">Atelier Concept · 2026</span>
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight font-medium">
              {CAFE_CONFIG.tagline}
            </h2>
            <p className="text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 max-w-md leading-relaxed">
              {CAFE_CONFIG.story.lead}
            </p>

            {/* Address with tactile copy button */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass text-xs hover:border-[#b8934f] transition-colors"
                title="Click to copy address"
              >
                <MapPin className="w-3.5 h-3.5 text-[#b8934f]" />
                <span className="font-mono">{CAFE_CONFIG.address}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60" />
                )}
              </button>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="eyebrow">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/menu" className="hover:text-[#b8934f] transition-colors inline-flex items-center gap-1">
                  Menu & Single Origins <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/ambience" className="hover:text-[#b8934f] transition-colors inline-flex items-center gap-1">
                  Ambience & Sensory Guide <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-[#b8934f] transition-colors inline-flex items-center gap-1">
                  Our Story & Kyoto Roots <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#b8934f] transition-colors inline-flex items-center gap-1">
                  Visual Archive & Light <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-[#b8934f] transition-colors inline-flex items-center gap-1">
                  Journal & Cupping Events <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/reserve" className="hover:text-[#b8934f] transition-colors inline-flex items-center gap-1">
                  Reserve a Sanctuary Table <ArrowUpRight className="w-3 h-3 opacity-60" />
                </Link>
              </li>
              <li className="pt-2">
                <Link to="/admin" className="text-[#b8934f] hover:underline transition-colors inline-flex items-center gap-1.5 font-mono text-xs font-semibold">
                  <span>Barista & Ledger Portal</span> <ArrowUpRight className="w-3 h-3 opacity-80" />
                </Link>
              </li>
              <li>
                <Link to="/integrity-log" className="text-emerald-700 dark:text-emerald-400 hover:underline transition-colors inline-flex items-center gap-1.5 font-mono text-xs font-semibold">
                  <span>AI Integrity & Ethics Log</span> <ArrowUpRight className="w-3 h-3 opacity-80" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="eyebrow">Hours & Inquiries</h3>
            <div className="space-y-2 text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#b8934f]" />
                <span>Mon — Fri: <strong className="font-semibold">{CAFE_CONFIG.hours.weekdays}</strong></span>
              </div>
              <div className="flex items-center gap-2 pl-5.5">
                <span>Sat — Sun: <strong className="font-semibold">{CAFE_CONFIG.hours.weekends}</strong></span>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <Phone className="w-3.5 h-3.5 text-[#b8934f]" />
                <a href={`tel:${CAFE_CONFIG.phone}`} className="hover:text-[#b8934f] transition-colors">
                  {CAFE_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#b8934f]" />
                <a href={`mailto:${CAFE_CONFIG.email}`} className="hover:text-[#b8934f] transition-colors">
                  {CAFE_CONFIG.email}
                </a>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-4">
              <p className="text-xs uppercase tracking-wider text-[#b8934f] font-semibold mb-2">
                The Morning Dispatch
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#b8934f]/15 border border-[#b8934f]/30 text-xs text-[#b8934f] animate-fadeIn">
                  <Check className="w-4 h-4" />
                  <span>Welcome to the circle. First harvest notes incoming.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-white/50 dark:bg-white/5 border border-black/15 dark:border-white/15 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-[#b8934f] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#24211d] dark:bg-[#f4ede1] text-[#f4ede1] dark:text-[#24211d] text-xs font-semibold rounded-full hover:bg-[#b8934f] dark:hover:bg-[#b8934f] transition-colors"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Giant Trademark / Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#24211d]/60 dark:text-[#f4ede1]/60 gap-4">
          <p>© {new Date().getFullYear()} {CAFE_CONFIG.name}. Crafted as a 2026 concept sanctuary.</p>
          <div className="flex items-center gap-6">
            <a
              href={CAFE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#b8934f] transition-colors inline-flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
              <span>{CAFE_CONFIG.instagram}</span>
            </a>
            <span className="opacity-40">|</span>
            <span>All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
