import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowUpRight, Check, Sparkles, User, Mail, X, BookOpen, RefreshCw, AlertCircle } from 'lucide-react';
import { JOURNAL_POSTS, UPCOMING_EVENTS } from '../data/cafeData';
import { api } from '../utils/api';

export default function Journal() {
  const [events, setEvents] = useState(UPCOMING_EVENTS);
  const [rsvpEvent, setRsvpEvent] = useState(null);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpError, setRsvpError] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState('');
  const [newsletterError, setNewsletterError] = useState('');

  // Fetch live masterclasses on mount
  useEffect(() => {
    async function fetchEvents() {
      try {
        const liveEvents = await api.getEvents();
        if (liveEvents && liveEvents.length > 0) {
          // Merge images and styling from UPCOMING_EVENTS
          const merged = liveEvents.map((evt, idx) => ({
            ...evt,
            image: UPCOMING_EVENTS[idx]?.image || '/images/workshop-roasting.jpg',
            description: UPCOMING_EVENTS[idx]?.description || 'Intimate masterclass exploring single-origin terroir and brew chemistry.',
            capacity: `${evt.reservedSeats}/${evt.totalCapacity} Booked`,
          }));
          setEvents(merged);
        }
      } catch (err) {
        console.warn('Using offline events fallback:', err);
      }
    }
    fetchEvents();
  }, []);

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    setRsvpSubmitting(true);
    setRsvpError('');

    try {
      await api.rsvpEvent({
        eventId: rsvpEvent.id,
        name,
        email,
        tickets: 1,
      });

      setRsvpSuccess(true);
      setTimeout(() => {
        setRsvpSuccess(false);
        setRsvpEvent(null);
        setName('');
        setEmail('');
      }, 3000);
    } catch (err) {
      setRsvpError(err.message || 'Unable to register for masterclass.');
    } finally {
      setRsvpSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setNewsletterSubmitting(true);
    setNewsletterError('');
    setNewsletterSuccess('');

    try {
      const res = await api.subscribeNewsletter(newsletterEmail, 'journal_page');
      setNewsletterSuccess(res.message || 'Subscribed to the Atelier Dispatch.');
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterError(err.message || 'Subscription failed.');
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  return (
    <div className="relative z-10 pt-36 pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Intro Header */}
      <div className="max-w-3xl mb-20">
        <span className="eyebrow">Dispatches & Gatherings</span>
        <h1 className="text-fluid-display font-serif font-light mt-2">
          Journal & Masterclasses
        </h1>
        <p className="text-sm sm:text-base text-[#24211d]/75 dark:text-[#f4ede1]/75 mt-6 max-w-xl leading-relaxed">
          Essays on extraction physics, harvest field logs, and intimate evening workshops gathered around our roasting table.
        </p>
      </div>

      {/* UPCOMING EVENTS SECTION */}
      <section className="mb-28">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="eyebrow">Sanctuary Calendar</span>
            <h2 className="text-2xl sm:text-4xl font-serif mt-1">Upcoming Gatherings</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="liquid-glass rounded-3xl p-6 flex flex-col justify-between hover-lift shadow-lg group"
            >
              <div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 editorial-grade"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#13110f]/80 text-[#f4ede1] backdrop-blur-md border border-white/10">
                    {event.date}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#b8934f]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{event.time}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl leading-snug group-hover:text-[#b8934f] transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed pt-1">
                    {event.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono font-semibold block text-[#b8934f]">{event.price}</span>
                  <span className="text-[10px] opacity-60 font-mono">{event.capacity}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setRsvpEvent(event)}
                  className="px-4 py-2 bg-[#24211d] dark:bg-[#f4ede1] text-[#f4ede1] dark:text-[#24211d] rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#b8934f] dark:hover:bg-[#b8934f] transition-colors cursor-pointer"
                >
                  RSVP
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDITORIAL ARTICLES & HARVEST LOGS */}
      <section className="mb-24">
        <div className="mb-10">
          <span className="eyebrow">Field Notes & Craft</span>
          <h2 className="text-2xl sm:text-4xl font-serif mt-1">The Journal Archive</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_POSTS.map((post) => (
            <article
              key={post.slug}
              onClick={() => setSelectedPost(post)}
              className="group liquid-glass rounded-3xl p-6 hover-lift flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 editorial-grade"
                  />
                </div>

                <div className="flex items-center gap-3 text-[10px] font-mono tracking-widest text-[#b8934f] uppercase mb-2">
                  <span>{post.category}</span>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl leading-snug group-hover:text-[#b8934f] transition-colors">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed mt-2.5">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs font-mono text-[#b8934f]">
                <span>{post.date}</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Essay <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NEWSLETTER DISPATCH CALLOUT */}
      <section className="liquid-glass rounded-3xl p-8 sm:p-12 border-white/20 text-center max-w-3xl mx-auto shadow-2xl">
        <span className="eyebrow">Seasonal Correspondence</span>
        <h3 className="font-serif text-2xl sm:text-3xl mt-2 mb-3">
          The Atelier Dispatch
        </h3>
        <p className="text-xs sm:text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 max-w-md mx-auto leading-relaxed mb-6 font-light">
          Receive seasonal cupping notes, private harvest releases, and invitations to architectural sound sessions.
        </p>

        {newsletterSuccess ? (
          <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono max-w-md mx-auto animate-fadeIn flex items-center justify-center gap-2">
            <Check className="w-4 h-4" />
            <span>{newsletterSuccess}</span>
          </div>
        ) : (
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="curator@studio.com"
              className="flex-1 px-4 py-3 rounded-full bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-xs font-mono focus:outline-none focus:border-[#b8934f]"
            />
            <button
              type="submit"
              disabled={newsletterSubmitting}
              className="px-6 py-3 rounded-full bg-[#b8934f] text-[#13110f] text-xs uppercase font-mono font-bold tracking-wider hover:bg-[#d9a05b] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {newsletterSubmitting && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
              <span>Subscribe</span>
            </button>
          </form>
        )}

        {newsletterError && (
          <div className="mt-3 text-xs font-mono text-red-400">
            {newsletterError}
          </div>
        )}
      </section>

      {/* ESSAY READER MODAL */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 animate-fadeIn overflow-y-auto"
        >
          <div className="liquid-glass rounded-3xl p-6 sm:p-10 max-w-2xl w-full shadow-2xl relative border-white/20 my-auto space-y-6">
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Close Essay"
              className="absolute top-5 right-5 w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-black/70 dark:text-white/70 hover:text-[#b8934f]"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#b8934f] uppercase">
                <span>{selectedPost.category}</span>
                <span>·</span>
                <span>{selectedPost.readingTime}</span>
                <span>·</span>
                <span>{selectedPost.date}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl mt-2 leading-tight">
                {selectedPost.title}
              </h2>
            </div>

            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-lg">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#24211d]/85 dark:text-[#f4ede1]/85 leading-relaxed font-light">
              {selectedPost.fullContent ? (
                selectedPost.fullContent.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))
              ) : (
                <p>{selectedPost.excerpt}</p>
              )}
            </div>

            <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-[#b8934f]">
                Atelier Kōhī Dispatch Series
              </span>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="px-5 py-2 rounded-full bg-[#b8934f] text-[#13110f] text-xs font-semibold uppercase tracking-wider hover:bg-[#d9a05b] transition-colors"
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RSVP MODAL DIALOG */}
      {rsvpEvent && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn"
        >
          <div className="liquid-glass rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6 relative border-white/20">
            <div>
              <span className="eyebrow">Guest Reservation</span>
              <h3 className="font-serif text-2xl mt-1">{rsvpEvent.title}</h3>
              <p className="text-xs font-mono text-[#b8934f] mt-1">
                {rsvpEvent.date} · {rsvpEvent.time}
              </p>
            </div>

            {rsvpError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{rsvpError}</span>
              </div>
            )}

            {rsvpSuccess ? (
              <div className="p-6 rounded-2xl bg-[#b8934f]/15 border border-[#b8934f]/30 text-center space-y-2 animate-fadeIn">
                <Check className="w-8 h-8 text-[#b8934f] mx-auto" />
                <h4 className="font-serif text-lg font-medium">Your Seat is Reserved</h4>
                <p className="text-xs text-[#24211d]/80 dark:text-[#f4ede1]/80">
                  Confirmation and sensory prep notes have been recorded in the Atelier database.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Kenji Sato"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kenji@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f]"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setRsvpEvent(null)}
                    className="flex-1 px-4 py-2.5 rounded-full text-xs uppercase font-semibold liquid-glass"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={rsvpSubmitting}
                    className="flex-1 px-4 py-2.5 rounded-full text-xs uppercase font-semibold bg-[#b8934f] text-[#13110f] hover:bg-[#d9a05b] transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    {rsvpSubmitting && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                    <span>{rsvpSubmitting ? 'Reserving...' : 'Confirm RSVP'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
