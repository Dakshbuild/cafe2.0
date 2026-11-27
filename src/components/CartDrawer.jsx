import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2, Clock, Sparkles, RefreshCw, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CAFE_CONFIG } from '../data/cafeData';
import { api } from '../utils/api';

export default function CartDrawer() {
  const { cart, isOpen, setIsOpen, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const [pickupTime, setPickupTime] = useState('10-15 mins');
  const [notes, setNotes] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [orderRef, setOrderRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Live order tracker tab
  const [drawerMode, setDrawerMode] = useState('cart'); // cart | track
  const [trackQuery, setTrackQuery] = useState('');
  const [trackResult, setTrackResult] = useState(null);
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState('');

  // Polling for live status when an order is open
  useEffect(() => {
    if (!isOrdered || !orderRef) return;
    const interval = setInterval(async () => {
      try {
        const live = await api.lookupOrder(orderRef);
        setOrderData(live);
      } catch (err) {
        console.warn('Status poll error:', err);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isOrdered, orderRef]);

  if (!isOpen) return null;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const payload = {
        customerName: customerName.trim() || 'Sanctuary Guest',
        customerPhone: customerPhone.trim(),
        items: cart,
        pickupTime,
        notes: notes.trim(),
      };

      const res = await api.createOrder(payload);
      setOrderRef(res.order.orderToken);
      setOrderData(res.order);
      setIsOrdered(true);
      clearCart();
    } catch (err) {
      setErrorMessage(err.message || 'Unable to submit takeaway order to barista queue.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTrackSubmit = async (e) => {
    e.preventDefault();
    if (!trackQuery.trim()) return;

    setTrackLoading(true);
    setTrackError('');
    setTrackResult(null);

    try {
      const res = await api.lookupOrder(trackQuery.trim());
      setTrackResult(res);
    } catch (err) {
      setTrackError(err.message || 'Order token not found in current barista queue.');
    } finally {
      setTrackLoading(false);
    }
  };

  const handleDone = () => {
    setIsOrdered(false);
    setOrderData(null);
    setOrderRef('');
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[10000] flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => !isOrdered && setIsOpen(false)}
      />

      {/* Slide-out Panel */}
      <div className="relative z-10 w-full max-w-md bg-[#13110f]/95 text-[#f4ede1] border-l border-white/10 shadow-2xl flex flex-col h-full transform transition-transform duration-500 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#b8934f]/20 border border-[#b8934f]/40 flex items-center justify-center text-[#b8934f]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg tracking-wide">Takeaway Sanctuary</h2>
              <div className="flex gap-2 text-[10px] font-mono uppercase tracking-widest text-[#b8934f]">
                <button
                  type="button"
                  onClick={() => setDrawerMode('cart')}
                  className={`hover:underline ${drawerMode === 'cart' ? 'font-bold underline' : 'opacity-60'}`}
                >
                  Bag ({totalItems})
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setDrawerMode('track')}
                  className={`hover:underline ${drawerMode === 'track' ? 'font-bold underline' : 'opacity-60'}`}
                >
                  Live Order Tracker
                </button>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white/70 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* TRACKER TAB */}
        {drawerMode === 'track' && (
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            <div>
              <span className="eyebrow">Real-Time Extraction Status</span>
              <h3 className="font-serif text-xl mt-1">Track Barista Queue</h3>
              <p className="text-xs font-mono opacity-70 mt-1">
                Enter your order token (e.g. <strong className="text-[#b8934f]">KOHI-ORD-9102</strong>) to verify extraction progress.
              </p>
            </div>

            <form onSubmit={handleTrackSubmit} className="flex gap-2">
              <input
                type="text"
                required
                value={trackQuery}
                onChange={(e) => setTrackQuery(e.target.value)}
                placeholder="KOHI-ORD-XXXX"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs font-mono uppercase tracking-wider focus:outline-none focus:border-[#b8934f]"
              />
              <button
                type="submit"
                disabled={trackLoading}
                className="px-4 py-2.5 rounded-xl bg-[#b8934f] text-[#13110f] text-xs font-mono uppercase font-bold hover:bg-[#d9a05b] transition-colors disabled:opacity-50"
              >
                {trackLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : 'Track'}
              </button>
            </form>

            {trackError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                {trackError}
              </div>
            )}

            {trackResult && (
              <div className="liquid-glass rounded-2xl p-5 border-[#b8934f]/30 space-y-4 animate-fadeIn">
                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <span className="font-mono text-sm font-bold text-[#b8934f]">
                    {trackResult.orderToken}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase font-bold tracking-widest border ${
                      trackResult.status === 'received'
                        ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                        : trackResult.status === 'brewing'
                        ? 'bg-blue-500/15 text-blue-400 border-blue-500/30 animate-pulse'
                        : trackResult.status === 'ready'
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                        : 'bg-white/10 text-white/50 border-white/10'
                    }`}
                  >
                    {trackResult.status}
                  </span>
                </div>

                {/* Progress bar steps */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-mono opacity-70">
                    <span>Received</span>
                    <span>Brewing (9 Bars)</span>
                    <span>Ready at Counter</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#b8934f] h-full transition-all duration-700"
                      style={{
                        width:
                          trackResult.status === 'received'
                            ? '33%'
                            : trackResult.status === 'brewing'
                            ? '66%'
                            : trackResult.status === 'ready' || trackResult.status === 'collected'
                            ? '100%'
                            : '0%',
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-1 pt-2 text-xs font-mono">
                  <div className="flex justify-between opacity-70">
                    <span>Guest Name:</span>
                    <span>{trackResult.customerName}</span>
                  </div>
                  <div className="flex justify-between opacity-70">
                    <span>Ready Window:</span>
                    <span className="text-[#b8934f] font-bold">{trackResult.pickupTime}</span>
                  </div>
                  <div className="flex justify-between opacity-70">
                    <span>Total Amount:</span>
                    <span>${trackResult.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ORDER SUCCESS STATE */}
        {drawerMode === 'cart' && isOrdered && (
          <div className="p-8 my-auto text-center flex flex-col items-center space-y-5 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-[#b8934f]/20 border-2 border-[#b8934f] flex items-center justify-center text-[#b8934f] shadow-lg shadow-[#b8934f]/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <span className="eyebrow text-[#b8934f]">Saved to Backend Engine</span>
              <h3 className="font-serif text-2xl mt-1">Ritual In Barista Queue</h3>
              <p className="text-xs text-[#f4ede1]/70 mt-2 font-mono">
                Transmitted directly to head barista at {CAFE_CONFIG.name}
              </p>
            </div>

            <div className="liquid-glass rounded-2xl p-5 w-full border-[#b8934f]/30 space-y-3 text-left">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#f4ede1]/60 font-mono">Order Token:</span>
                <span className="font-mono font-bold text-[#b8934f] text-sm tracking-wider">{orderRef}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#f4ede1]/60 font-mono">Status:</span>
                <span className="font-mono font-bold uppercase text-emerald-400">
                  {orderData?.status || 'received'}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#f4ede1]/60 font-mono">Ready Window:</span>
                <span className="text-[#f4ede1] font-mono">{pickupTime}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#f4ede1]/60 font-mono">Total Paid:</span>
                <span className="text-[#b8934f] font-mono font-bold">${orderData?.totalPrice?.toFixed(2) || totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <p className="text-xs text-[#f4ede1]/60 leading-relaxed max-w-xs font-mono">
              Show your token at the pickup counter or view its progress in the Barista Portal (/admin).
            </p>

            <button
              type="button"
              onClick={handleDone}
              className="w-full py-3.5 bg-[#b8934f] hover:bg-[#d9a05b] text-[#13110f] font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg cursor-pointer"
            >
              Return to Sanctuary
            </button>
          </div>
        )}

        {/* REGULAR CART CONTENT */}
        {drawerMode === 'cart' && !isOrdered && (
          <>
            {cart.length === 0 ? (
              <div className="p-8 my-auto text-center flex flex-col items-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-serif text-xl">Your Bag is Empty</h3>
                  <p className="text-xs text-[#f4ede1]/50 mt-1 max-w-xs leading-relaxed font-mono">
                    Explore our single origins, harvest filter rituals, and tea pastries on the Menu page.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                    {errorMessage}
                  </div>
                )}

                {/* Selected Items */}
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="liquid-glass rounded-2xl p-4 flex items-center justify-between gap-4 border-white/10"
                    >
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-medium truncate">{item.name}</h4>
                        <span className="text-xs font-mono text-[#b8934f] block mt-0.5">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-full bg-white/5 border border-white/10 p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-white/70"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-mono font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-white/70"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white/40 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Guest Details */}
                <div className="liquid-glass rounded-2xl p-4 border-white/10 space-y-3">
                  <span className="text-xs font-mono uppercase text-[#b8934f] block">
                    Guest Information
                  </span>
                  <input
                    type="text"
                    placeholder="Guest Name (e.g. Elena Rostova)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-[#f4ede1] placeholder-white/30 focus:outline-none focus:border-[#b8934f]"
                  />
                  <input
                    type="tel"
                    placeholder="Mobile Phone (for pickup SMS notification)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-[#f4ede1] placeholder-white/30 focus:outline-none focus:border-[#b8934f]"
                  />
                </div>

                {/* Pickup timing selection */}
                <div className="liquid-glass rounded-2xl p-4 border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#b8934f]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Pickup Timing</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {['10-15 mins', '30 mins', 'Custom / Later'].map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setPickupTime(time)}
                        className={`py-2 px-2 rounded-xl text-[10px] font-mono uppercase tracking-wider transition-all text-center ${
                          pickupTime === time
                            ? 'bg-[#b8934f] text-[#13110f] font-bold shadow-md'
                            : 'bg-white/5 text-white/70 hover:bg-white/10'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Barista Note */}
                <div className="liquid-glass rounded-2xl p-3 border-white/10">
                  <input
                    type="text"
                    placeholder="Special barista request (e.g. Oat milk, light ice)..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-transparent text-xs text-[#f4ede1] placeholder-white/30 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-black/40 space-y-4">
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-[#f4ede1]/70">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#f4ede1]/70">
                    <span>Taxes & Compostable Packaging</span>
                    <span className="text-[#b8934f]">${(totalPrice * 0.09).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-[#f4ede1] pt-2 border-t border-white/10">
                    <span className="font-serif">Estimated Total</span>
                    <span className="text-[#b8934f]">${(totalPrice * 1.09).toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#b8934f] hover:bg-[#d9a05b] text-[#13110f] font-semibold text-xs tracking-widest uppercase rounded-full transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting && <RefreshCw className="w-4 h-4 animate-spin" />}
                  <span>{isSubmitting ? 'Transmitting to Barista...' : 'Transmitted for Extraction'}</span>
                  {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
