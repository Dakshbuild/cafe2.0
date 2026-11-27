import React, { useState, useMemo } from 'react';
import { Clock, MapPin, Phone, Mail, Check, ChevronDown, Navigation, Copy, Search, AlertCircle, RefreshCw } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeData';
import { api } from '../utils/api';

export default function Reserve() {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [activeTab, setActiveTab] = useState('book'); // book | lookup
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: todayStr,
    time: '09:00',
    partySize: '2',
    seatingPreference: 'Sunken Communal Pavilion',
    note: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [bookingCode, setBookingCode] = useState('');
  const [confirmedReservation, setConfirmedReservation] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  // Reservation lookup state
  const [lookupQuery, setLookupQuery] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupError, setLookupError] = useState('');

  // Live Open / Closed Status Calculation
  const isOpen = useMemo(() => {
    const currentHour = new Date().getHours();
    return currentHour >= CAFE_CONFIG.hours.openHour && currentHour < CAFE_CONFIG.hours.closeHour;
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const response = await api.createReservation(formData);
      setBookingCode(response.reservation.referenceCode);
      setConfirmedReservation(response.reservation);
      setSubmitted(true);
    } catch (err) {
      setErrorMessage(err.message || 'Unable to confirm reservation at this time.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!lookupQuery.trim()) return;

    setLookupLoading(true);
    setLookupError('');
    setLookupResult(null);

    try {
      const res = await api.lookupReservation(lookupQuery.trim());
      setLookupResult(res);
    } catch (err) {
      setLookupError(err.message || 'No reservation found for this reference code.');
    } finally {
      setLookupLoading(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(bookingCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCancelReservation = async (id) => {
    if (!window.confirm('Are you certain you wish to cancel this reservation?')) return;
    try {
      await api.updateReservationStatus(id, 'cancelled');
      setLookupResult((prev) => (prev ? { ...prev, status: 'cancelled' } : null));
      alert('Your reservation has been cancelled.');
    } catch (err) {
      alert(`Error cancelling reservation: ${err.message}`);
    }
  };

  const faqs = [
    {
      q: 'Do I need a reservation for morning coffee?',
      a: 'No. Walk-ins are warmly welcomed throughout the day at our Travertine Window Bar and standing espresso counter. Reservations are primarily for afternoon tea sets and cupping sessions.',
    },
    {
      q: 'Are dogs and pets allowed?',
      a: 'Well-behaved companions are welcome on our outdoor garden terrace, where fresh water bowls and organic oat treats are provided.',
    },
    {
      q: 'Is high-speed Wi-Fi available for work?',
      a: 'We offer discreet Wi-Fi at our window bar seating zone with power outlets. In our sunken communal lounge, we encourage an unhurried digital detox.',
    },
    {
      q: 'Is the space available for private architectural hire?',
      a: 'Yes. Our sanctuary can be booked after 19:30 for private dining, cuppings, brand launches, and architectural shoots. Please contact atelier@kohi-sanctuary.com.',
    },
  ];

  return (
    <div className="relative z-10 pt-36 pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Intro Header */}
      <div className="max-w-3xl mb-16">
        <span className="eyebrow">Sanctuary Access</span>
        <h1 className="text-fluid-display font-serif font-light mt-2">
          Visit & Reservations
        </h1>
        <p className="text-sm sm:text-base text-[#24211d]/75 dark:text-[#f4ede1]/75 mt-6 max-w-xl leading-relaxed">
          Whether dropping in for an unhurried morning flat white or booking an intentional afternoon tea ritual, we welcome you.
        </p>
      </div>

      {/* SPLIT SCREEN: LEFT INFO PANEL / RIGHT BOOKING & LOOKUP FORM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-28">
        {/* Sticky Glass Info Panel */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
          <div className="liquid-glass rounded-3xl p-8 space-y-6 shadow-xl border-white/20">
            {/* Live Open / Closed Status Indicator */}
            <div className="flex items-center justify-between pb-6 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-3">
                <span
                  className={`w-3 h-3 rounded-full ${
                    isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                  }`}
                />
                <span className="font-mono text-xs uppercase tracking-wider font-semibold">
                  {isOpen ? 'Open Now · Welcoming Guests' : 'Currently Closed · Opens 07:00'}
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#b8934f]">
                {CAFE_CONFIG.hours.timeZone}
              </span>
            </div>

            {/* Address & Hours */}
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#b8934f] mt-1 flex-shrink-0" />
                <div>
                  <strong className="block font-medium">{CAFE_CONFIG.name}</strong>
                  <span className="text-xs text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed">
                    {CAFE_CONFIG.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#b8934f] mt-1 flex-shrink-0" />
                <div className="text-xs space-y-1">
                  <strong className="block font-medium">Hours of Ritual</strong>
                  <span className="block text-[#24211d]/75 dark:text-[#f4ede1]/75 font-mono">
                    Weekdays: {CAFE_CONFIG.hours.weekdays}
                  </span>
                  <span className="block text-[#24211d]/75 dark:text-[#f4ede1]/75 font-mono">
                    Weekends: {CAFE_CONFIG.hours.weekends}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#b8934f] mt-1 flex-shrink-0" />
                <div>
                  <strong className="block font-medium">Phone Inquiries</strong>
                  <a href={`tel:${CAFE_CONFIG.phone}`} className="text-xs text-[#b8934f] hover:underline font-mono">
                    {CAFE_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#b8934f] mt-1 flex-shrink-0" />
                <div>
                  <strong className="block font-medium">Email Dispatch</strong>
                  <a href={`mailto:${CAFE_CONFIG.email}`} className="text-xs text-[#b8934f] hover:underline font-mono">
                    {CAFE_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps External Action */}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={CAFE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-full bg-[#24211d] dark:bg-[#f4ede1] text-[#f4ede1] dark:text-[#24211d] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#b8934f] dark:hover:bg-[#b8934f] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                Open Directions in Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Reservation & Lookup Tabs */}
        <div className="lg:col-span-7">
          <div className="liquid-glass rounded-3xl p-8 sm:p-10 shadow-2xl border-white/20">
            {/* Tab Selector */}
            <div className="flex items-center justify-between pb-6 border-b border-black/10 dark:border-white/10 mb-8">
              <div>
                <span className="eyebrow">Table Concierge</span>
                <h2 className="text-2xl sm:text-3xl font-serif mt-1">
                  {activeTab === 'book' ? 'Reserve Your Table' : 'Find Your Booking'}
                </h2>
              </div>

              <div className="flex gap-2 bg-black/5 dark:bg-white/5 p-1 rounded-full text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab('book')}
                  className={`px-4 py-1.5 rounded-full transition-all ${
                    activeTab === 'book'
                      ? 'bg-[#b8934f] text-[#13110f] font-bold shadow'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  New Table
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('lookup')}
                  className={`px-4 py-1.5 rounded-full transition-all ${
                    activeTab === 'lookup'
                      ? 'bg-[#b8934f] text-[#13110f] font-bold shadow'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  Lookup Code
                </button>
              </div>
            </div>

            {/* TAB A: BOOKING FORM */}
            {activeTab === 'book' && (
              <>
                {errorMessage && (
                  <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono flex items-center gap-3">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {submitted ? (
                  <div className="p-8 sm:p-12 rounded-2xl bg-[#b8934f]/15 border border-[#b8934f]/30 text-center space-y-4 animate-fadeIn">
                    <div className="w-14 h-14 rounded-full bg-[#b8934f] text-[#13110f] flex items-center justify-center mx-auto shadow-xl">
                      <Check className="w-7 h-7" />
                    </div>
                    <h3 className="font-serif text-2xl font-medium">Table Reserved in Ledger</h3>
                    
                    {/* Booking Reference Pill */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass border-[#b8934f]/40 mx-auto">
                      <span className="text-xs font-mono uppercase tracking-wider text-[#b8934f]">
                        Booking Code: <strong>{bookingCode}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="text-xs text-[#b8934f] hover:text-[#24211d] dark:hover:text-white"
                        title="Copy booking code"
                      >
                        {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <p className="text-sm text-[#24211d]/80 dark:text-[#f4ede1]/80 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{formData.name}</strong>. Your sanctuary table has been allocated in our active database for {formData.date} at {formData.time} ({formData.seatingPreference}, {formData.partySize} guests).
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            phone: '',
                            date: todayStr,
                            time: '09:00',
                            partySize: '2',
                            seatingPreference: 'Sunken Communal Pavilion',
                            note: '',
                          });
                        }}
                        className="px-6 py-2.5 rounded-full liquid-glass text-xs uppercase font-semibold hover:border-[#b8934f]"
                      >
                        Book Another Table
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase font-mono tracking-wider mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Astrid Lindgren"
                          className="w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase font-mono tracking-wider mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="astrid@designstudio.se"
                          className="w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-xs uppercase font-mono tracking-wider mb-2">
                          Mobile Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+1 (555) 019-2834"
                          className="w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase font-mono tracking-wider mb-2">
                          Date *
                        </label>
                        <input
                          type="date"
                          required
                          min={todayStr}
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f] transition-colors font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase font-mono tracking-wider mb-2">
                          Arrival Time *
                        </label>
                        <select
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f] transition-colors font-mono"
                        >
                          <option value="08:00">08:00 — Dawn Ritual</option>
                          <option value="09:00">09:00 — Morning Sun</option>
                          <option value="10:30">10:30 — Light Roasts</option>
                          <option value="12:00">12:00 — Midday Repose</option>
                          <option value="14:00">14:00 — Cupping Slot</option>
                          <option value="15:30">15:30 — Afternoon Tea</option>
                          <option value="17:00">17:00 — Golden Hour</option>
                          <option value="18:30">18:30 — Candlelight</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase font-mono tracking-wider mb-2">
                          Party Size
                        </label>
                        <select
                          value={formData.partySize}
                          onChange={(e) => setFormData({ ...formData, partySize: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f] transition-colors"
                        >
                          <option value="1">1 Person (Solo Stillness)</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          <option value="6">6 Guests (Pavilion)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs uppercase font-mono tracking-wider mb-2">
                          Seating Preference
                        </label>
                        <select
                          value={formData.seatingPreference}
                          onChange={(e) => setFormData({ ...formData, seatingPreference: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f] transition-colors"
                        >
                          <option value="Travertine Window Bar">Travertine Window Bar (Courtyard View)</option>
                          <option value="Sunken Communal Pavilion">Sunken Communal Pavilion (Under Olive Tree)</option>
                          <option value="Espresso Omakase Counter">Espresso Omakase Counter (Face-to-Face)</option>
                          <option value="Garden Terrace">Garden Terrace (Outdoor)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase font-mono tracking-wider mb-2">
                        Notes or Dietary Desires
                      </label>
                      <textarea
                        rows={3}
                        value={formData.note}
                        onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                        placeholder="E.g., interested in tasting the Lot #14 Washed Geisha, celebrating quiet anniversary..."
                        className="w-full px-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm focus:outline-none focus:border-[#b8934f] transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-full bg-[#b8934f] text-[#13110f] text-xs font-semibold uppercase tracking-widest hover:bg-[#d9a05b] transition-all shadow-xl hover:shadow-2xl cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting && <RefreshCw className="w-4 h-4 animate-spin" />}
                      <span>{isSubmitting ? 'Recording In Ledger...' : 'Confirm Table Booking'}</span>
                    </button>
                  </form>
                )}
              </>
            )}

            {/* TAB B: LOOKUP EXISTING RESERVATION */}
            {activeTab === 'lookup' && (
              <div className="space-y-6 animate-fadeIn">
                <p className="text-xs text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed font-mono">
                  Enter your reference code (e.g. <strong className="text-[#b8934f]">KOHI-7821</strong>) or registered phone number to verify booking details or cancel your reservation.
                </p>

                <form onSubmit={handleLookup} className="flex gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#b8934f] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={lookupQuery}
                      onChange={(e) => setLookupQuery(e.target.value)}
                      placeholder="Enter KOHI-XXXX or Phone"
                      className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-sm font-mono focus:outline-none focus:border-[#b8934f]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="px-6 py-3 rounded-2xl bg-[#b8934f] text-[#13110f] text-xs uppercase font-mono font-bold hover:bg-[#d9a05b] transition-colors disabled:opacity-50 flex items-center gap-2"
                  >
                    {lookupLoading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                    <span>Lookup</span>
                  </button>
                </form>

                {lookupError && (
                  <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono flex items-center gap-3">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{lookupError}</span>
                  </div>
                )}

                {lookupResult && (
                  <div className="liquid-glass rounded-2xl p-6 border-[#b8934f]/40 space-y-4 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#b8934f] block">
                          Booking Verified
                        </span>
                        <h4 className="font-serif text-xl">{lookupResult.name}</h4>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${
                          lookupResult.status === 'confirmed'
                            ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                            : lookupResult.status === 'seated'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : 'bg-white/5 text-white/50 border-white/10'
                        }`}
                      >
                        {lookupResult.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="opacity-60 block">Reference Code:</span>
                        <strong className="text-[#b8934f] text-sm">{lookupResult.referenceCode}</strong>
                      </div>
                      <div>
                        <span className="opacity-60 block">Date & Slot:</span>
                        <span>{lookupResult.date} at {lookupResult.time}</span>
                      </div>
                      <div>
                        <span className="opacity-60 block">Party Size:</span>
                        <span>{lookupResult.partySize} Guests</span>
                      </div>
                      <div>
                        <span className="opacity-60 block">Seating:</span>
                        <span>{lookupResult.seatingPreference}</span>
                      </div>
                    </div>

                    {lookupResult.note && (
                      <div className="p-3 rounded-xl bg-black/5 dark:bg-white/5 text-xs font-mono text-[#b8934f] italic">
                        “{lookupResult.note}”
                      </div>
                    )}

                    {lookupResult.status !== 'cancelled' && (
                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCancelReservation(lookupResult.id)}
                          className="px-4 py-2 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-mono uppercase transition-colors"
                        >
                          Cancel Reservation
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* STYLIZED SVG MAP WITH PULSING BEACON */}
      <section className="mb-28">
        <div className="relative rounded-3xl overflow-hidden aspect-[21/9] liquid-glass p-8 flex items-center justify-center border-white/20 shadow-2xl">
          <svg className="absolute inset-0 w-full h-full opacity-35 dark:opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <path d="M 0 120 Q 300 200 600 80 T 1200 160" fill="none" stroke="#b8934f" strokeWidth="2" strokeDasharray="6 6" />
            <path d="M 200 0 Q 400 300 800 400" fill="none" stroke="#b8934f" strokeWidth="1.5" strokeOpacity="0.4" />
          </svg>

          {/* Central Pulsating Beacon Pin */}
          <div className="relative z-10 flex flex-col items-center select-none text-center">
            <div className="relative flex items-center justify-center">
              <span className="absolute w-14 h-14 rounded-full bg-[#b8934f]/30 animate-ping" />
              <div className="w-10 h-10 rounded-full bg-[#b8934f] text-[#13110f] flex items-center justify-center shadow-2xl">
                <MapPin className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3 liquid-glass px-4 py-2 rounded-full text-xs font-mono">
              <span className="font-semibold text-[#b8934f]">{CAFE_CONFIG.name}</span>
              <span className="opacity-70"> · {CAFE_CONFIG.address}</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="eyebrow">Common Inquiries</span>
          <h2 className="text-2xl sm:text-3xl font-serif mt-1">Frequently Asked</h2>
        </div>

        <div className="divide-y divide-black/10 dark:divide-white/10">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left group focus:outline-none cursor-pointer"
                >
                  <span className="font-serif text-lg sm:text-xl group-hover:text-[#b8934f] transition-colors">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#b8934f] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-[#24211d]/75 dark:text-[#f4ede1]/75 leading-relaxed animate-fadeIn">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
