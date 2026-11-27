import React, { useState, useEffect } from 'react';
import { 
  Coffee, Calendar, Users, DollarSign, Clock, CheckCircle2, 
  AlertCircle, RefreshCw, Search, Phone, Mail, ChevronRight,
  TrendingUp, Sparkles, Filter, X
} from 'lucide-react';
import { api } from '../utils/api';
import { CAFE_CONFIG, MENU_DATA } from '../data/cafeData';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('orders'); // orders | reservations | rsvps | stock
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [events, setEvents] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [orderFilter, setOrderFilter] = useState('active'); // active | all
  const [refreshing, setRefreshing] = useState(false);
  const [notification, setNotification] = useState(null);

  // Load all admin data
  const loadData = async () => {
    try {
      setRefreshing(true);
      const [statsData, ordersData, resData, eventsData, subsData, inqData] = await Promise.all([
        api.getStats().catch(() => null),
        api.getOrders().catch(() => []),
        api.getReservations().catch(() => []),
        api.getEvents().catch(() => []),
        api.getSubscribers().catch(() => []),
        api.getInquiries().catch(() => []),
      ]);

      if (statsData) setStats(statsData);
      setOrders(ordersData);
      setReservations(resData);
      setEvents(eventsData);
      setSubscribers(subsData);
      setInquiries(inqData);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
    // Auto-refresh every 12 seconds for live barista queue
    const interval = setInterval(loadData, 12000);
    return () => clearInterval(interval);
  }, []);

  const showNotify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Update order status
  const handleOrderStatus = async (orderId, newStatus) => {
    try {
      await api.updateOrderStatus(orderId, newStatus);
      showNotify(`Order updated to: ${newStatus.toUpperCase()}`);
      loadData();
    } catch (err) {
      showNotify(`Error updating order: ${err.message}`);
    }
  };

  // Update reservation status
  const handleReservationStatus = async (resId, newStatus) => {
    try {
      await api.updateReservationStatus(resId, newStatus);
      showNotify(`Reservation updated to: ${newStatus.toUpperCase()}`);
      loadData();
    } catch (err) {
      showNotify(`Error: ${err.message}`);
    }
  };

  // Filtered lists
  const filteredOrders = orders.filter((o) => {
    if (orderFilter === 'active' && !['received', 'brewing', 'ready'].includes(o.status)) {
      return false;
    }
    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      return (
        o.orderToken.toLowerCase().includes(s) ||
        o.customerName.toLowerCase().includes(s) ||
        (o.customerPhone && o.customerPhone.includes(s))
      );
    }
    return true;
  });

  const filteredReservations = reservations.filter((r) => {
    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      return (
        r.referenceCode.toLowerCase().includes(s) ||
        r.name.toLowerCase().includes(s) ||
        r.phone.includes(s) ||
        r.date.includes(s)
      );
    }
    return true;
  });

  return (
    <div className="relative z-10 pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 liquid-glass border-[#b8934f] text-[#b8934f] px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fadeIn">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-mono tracking-wider font-semibold">{notification}</span>
        </div>
      )}

      {/* Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-black/10 dark:border-white/10">
        <div>
          <div className="flex items-center gap-3">
            <span className="eyebrow">Atelier Backstage</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-mono uppercase font-bold tracking-wider">
              Live Engine
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-light mt-1">
            Barista & Sanctuary Portal
          </h1>
          <p className="text-xs sm:text-sm text-[#24211d]/70 dark:text-[#f4ede1]/70 mt-2 font-mono">
            {CAFE_CONFIG.name} · Operational Command & Guest Concierge
          </p>
        </div>

        <button
          type="button"
          onClick={loadData}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full liquid-glass text-xs font-mono uppercase tracking-wider hover:border-[#b8934f] transition-all self-start md:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#b8934f] ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Syncing...' : 'Live Refresh'}</span>
        </button>
      </div>

      {/* METRIC KPI STRIP */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          <div className="liquid-glass rounded-2xl p-5 border-white/15">
            <div className="flex items-center justify-between text-[#b8934f] mb-3">
              <Coffee className="w-5 h-5" />
              <span className="text-[10px] font-mono uppercase tracking-widest">Active Bar Queue</span>
            </div>
            <div className="text-3xl font-serif font-light">{stats.activeOrdersCount}</div>
            <span className="text-[10px] font-mono text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1 block">
              {stats.totalOrdersCount} Total Takeaways Processed
            </span>
          </div>

          <div className="liquid-glass rounded-2xl p-5 border-white/15">
            <div className="flex items-center justify-between text-[#b8934f] mb-3">
              <Calendar className="w-5 h-5" />
              <span className="text-[10px] font-mono uppercase tracking-widest">Today's Covers</span>
            </div>
            <div className="text-3xl font-serif font-light">{stats.todayReservationsCount}</div>
            <span className="text-[10px] font-mono text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1 block">
              {reservations.length} Active Bookings in Ledger
            </span>
          </div>

          <div className="liquid-glass rounded-2xl p-5 border-white/15">
            <div className="flex items-center justify-between text-[#b8934f] mb-3">
              <DollarSign className="w-5 h-5" />
              <span className="text-[10px] font-mono uppercase tracking-widest">Ritual Revenue</span>
            </div>
            <div className="text-3xl font-serif font-light">${stats.totalRevenue.toFixed(2)}</div>
            <span className="text-[10px] font-mono text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1 block">
              Gross Bar Extractions
            </span>
          </div>

          <div className="liquid-glass rounded-2xl p-5 border-white/15">
            <div className="flex items-center justify-between text-[#b8934f] mb-3">
              <Users className="w-5 h-5" />
              <span className="text-[10px] font-mono uppercase tracking-widest">Sanctuary Circle</span>
            </div>
            <div className="text-3xl font-serif font-light">{stats.subscribersCount}</div>
            <span className="text-[10px] font-mono text-[#24211d]/60 dark:text-[#f4ede1]/60 mt-1 block">
              Dispatch Subscribers + {inquiries.length} Inquiries
            </span>
          </div>
        </div>
      )}

      {/* NAVIGATION TABS & SEARCH */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 p-1.5 rounded-full liquid-glass border-white/15 self-start">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
              activeTab === 'orders'
                ? 'bg-[#b8934f] text-[#13110f] font-bold shadow-md'
                : 'text-[#24211d]/70 dark:text-[#f4ede1]/70 hover:text-[#b8934f]'
            }`}
          >
            Takeaway Queue ({orders.filter(o => ['received', 'brewing', 'ready'].includes(o.status)).length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reservations')}
            className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
              activeTab === 'reservations'
                ? 'bg-[#b8934f] text-[#13110f] font-bold shadow-md'
                : 'text-[#24211d]/70 dark:text-[#f4ede1]/70 hover:text-[#b8934f]'
            }`}
          >
            Table Reservations ({reservations.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rsvps')}
            className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all ${
              activeTab === 'rsvps'
                ? 'bg-[#b8934f] text-[#13110f] font-bold shadow-md'
                : 'text-[#24211d]/70 dark:text-[#f4ede1]/70 hover:text-[#b8934f]'
            }`}
          >
            Masterclasses & Inquiries
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#b8934f] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search code, guest, phone..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white/40 dark:bg-white/5 border border-black/10 dark:border-white/15 text-xs font-mono focus:outline-none focus:border-[#b8934f]"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: LIVE BARISTA TAKEAWAY QUEUE */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase text-[#b8934f] tracking-wider">
                Filter Queue:
              </span>
              <button
                type="button"
                onClick={() => setOrderFilter('active')}
                className={`text-xs font-mono px-3 py-1 rounded-full border transition-colors ${
                  orderFilter === 'active'
                    ? 'border-[#b8934f] bg-[#b8934f]/15 text-[#b8934f]'
                    : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                Active Only
              </button>
              <button
                type="button"
                onClick={() => setOrderFilter('all')}
                className={`text-xs font-mono px-3 py-1 rounded-full border transition-colors ${
                  orderFilter === 'all'
                    ? 'border-[#b8934f] bg-[#b8934f]/15 text-[#b8934f]'
                    : 'border-transparent text-white/60 hover:text-white'
                }`}
              >
                All Orders ({orders.length})
              </button>
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="liquid-glass rounded-3xl p-12 text-center text-sm font-mono opacity-70">
              No orders matching this filter in the barista queue.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOrders.map((order) => {
                const statusStyles = {
                  received: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
                  brewing: 'bg-blue-500/10 text-blue-400 border-blue-500/30 animate-pulse',
                  ready: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
                  collected: 'bg-white/5 text-white/40 border-white/10',
                  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
                };

                return (
                  <div
                    key={order.id}
                    className="liquid-glass rounded-3xl p-6 border-white/15 flex flex-col justify-between hover-lift transition-all"
                  >
                    <div>
                      {/* Order Header */}
                      <div className="flex items-center justify-between pb-4 border-b border-black/10 dark:border-white/10">
                        <div>
                          <span className="font-mono text-xs font-bold text-[#b8934f] tracking-wider block">
                            {order.orderToken}
                          </span>
                          <span className="font-serif text-lg leading-tight mt-0.5 block">
                            {order.customerName}
                          </span>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest border ${
                            statusStyles[order.status] || ''
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>

                      {/* Details & Items */}
                      <div className="py-4 space-y-3">
                        <div className="flex justify-between text-xs font-mono text-[#24211d]/70 dark:text-[#f4ede1]/70">
                          <span>Ready Window:</span>
                          <strong className="text-[#b8934f]">{order.pickupTime}</strong>
                        </div>

                        {order.customerPhone && (
                          <div className="flex items-center gap-2 text-xs font-mono text-[#24211d]/70 dark:text-[#f4ede1]/70">
                            <Phone className="w-3.5 h-3.5 text-[#b8934f]" />
                            <span>{order.customerPhone}</span>
                          </div>
                        )}

                        {order.notes && (
                          <div className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 text-[11px] font-mono text-[#b8934f] italic">
                            “{order.notes}”
                          </div>
                        )}

                        <div className="space-y-1.5 pt-2">
                          <span className="text-[10px] font-mono uppercase tracking-widest opacity-60 block">
                            Selected Extractions:
                          </span>
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between items-center text-xs">
                              <span>
                                {it.quantity}x {it.name}
                              </span>
                              <span className="font-mono opacity-70">
                                ${(it.price * it.quantity).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Order Footer & Status Action Stepper */}
                    <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-3">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="opacity-60">Total Bill:</span>
                        <strong className="text-base text-[#b8934f] font-bold">
                          ${order.totalPrice.toFixed(2)}
                        </strong>
                      </div>

                      <div className="flex gap-2 pt-1">
                        {order.status === 'received' && (
                          <button
                            type="button"
                            onClick={() => handleOrderStatus(order.id, 'brewing')}
                            className="flex-1 py-2 px-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs uppercase tracking-wider transition-colors shadow-md flex items-center justify-center gap-1.5"
                          >
                            <Coffee className="w-3.5 h-3.5" />
                            Start Brewing
                          </button>
                        )}

                        {order.status === 'brewing' && (
                          <button
                            type="button"
                            onClick={() => handleOrderStatus(order.id, 'ready')}
                            className="flex-1 py-2 px-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs uppercase tracking-wider transition-colors shadow-md flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Mark Ready
                          </button>
                        )}

                        {order.status === 'ready' && (
                          <button
                            type="button"
                            onClick={() => handleOrderStatus(order.id, 'collected')}
                            className="flex-1 py-2 px-3 rounded-full bg-[#b8934f] hover:bg-[#d9a05b] text-[#13110f] font-mono text-xs uppercase tracking-wider font-bold transition-colors shadow-md flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Mark Handed Off
                          </button>
                        )}

                        {order.status !== 'cancelled' && order.status !== 'collected' && (
                          <button
                            type="button"
                            onClick={() => handleOrderStatus(order.id, 'cancelled')}
                            className="py-2 px-3 rounded-full bg-white/5 hover:bg-red-500/20 text-white/50 hover:text-red-400 font-mono text-xs uppercase transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TABLE RESERVATION CONCIERGE */}
      {activeTab === 'reservations' && (
        <div className="space-y-6">
          <div className="overflow-x-auto liquid-glass rounded-3xl border-white/15 p-2 sm:p-6 shadow-xl">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 text-[#b8934f] uppercase tracking-wider">
                  <th className="p-3.5">Ref Code</th>
                  <th className="p-3.5">Guest</th>
                  <th className="p-3.5">Date & Time</th>
                  <th className="p-3.5">Party</th>
                  <th className="p-3.5">Seating Zone</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/5">
                {filteredReservations.map((res) => {
                  const statusColors = {
                    confirmed: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
                    seated: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
                    completed: 'text-white/40 bg-white/5 border-white/10',
                    cancelled: 'text-red-400 bg-red-400/10 border-red-400/20',
                  };

                  return (
                    <tr key={res.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3.5 font-bold text-[#b8934f]">{res.referenceCode}</td>
                      <td className="p-3.5">
                        <div className="font-serif text-sm font-normal text-[#24211d] dark:text-[#f4ede1]">
                          {res.name}
                        </div>
                        <div className="opacity-60 text-[11px]">{res.phone}</div>
                        {res.note && (
                          <div className="text-[10px] text-[#b8934f] italic mt-0.5">
                            “{res.note}”
                          </div>
                        )}
                      </td>
                      <td className="p-3.5">
                        <div className="font-semibold">{res.date}</div>
                        <div className="opacity-60 text-[11px]">{res.time}</div>
                      </td>
                      <td className="p-3.5">{res.partySize} Guests</td>
                      <td className="p-3.5 text-[#24211d]/80 dark:text-[#f4ede1]/80">
                        {res.seatingPreference}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                            statusColors[res.status] || ''
                          }`}
                        >
                          {res.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right space-x-1.5">
                        {res.status === 'confirmed' && (
                          <button
                            type="button"
                            onClick={() => handleReservationStatus(res.id, 'seated')}
                            className="px-3 py-1 rounded-full bg-emerald-600/80 hover:bg-emerald-600 text-white text-[10px] uppercase font-bold tracking-wider transition-colors"
                          >
                            Seat
                          </button>
                        )}
                        {res.status === 'seated' && (
                          <button
                            type="button"
                            onClick={() => handleReservationStatus(res.id, 'completed')}
                            className="px-3 py-1 rounded-full bg-[#b8934f] hover:bg-[#d9a05b] text-[#13110f] text-[10px] uppercase font-bold tracking-wider transition-colors"
                          >
                            Finish
                          </button>
                        )}
                        {res.status !== 'cancelled' && res.status !== 'completed' && (
                          <button
                            type="button"
                            onClick={() => handleReservationStatus(res.id, 'cancelled')}
                            className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-red-500/20 text-white/50 hover:text-red-400 text-[10px] uppercase transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: MASTERCLASSES & PRIVATE INQUIRIES */}
      {activeTab === 'rsvps' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Masterclass RSVPs */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl">Masterclass Registrations</h3>
            <div className="space-y-4">
              {events.map((evt) => (
                <div key={evt.id} className="liquid-glass rounded-2xl p-6 border-white/15 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-serif text-lg">{evt.title}</h4>
                      <span className="text-xs font-mono text-[#b8934f]">
                        {evt.date} · {evt.time}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#b8934f]/15 border border-[#b8934f]/30 text-[#b8934f]">
                      {evt.reservedSeats}/{evt.totalCapacity} Booked
                    </span>
                  </div>

                  <div className="pt-2 border-t border-black/10 dark:border-white/10">
                    <span className="text-[10px] font-mono uppercase tracking-widest opacity-60 block mb-2">
                      Confirmed Attendees ({evt.rsvps?.length || 0}):
                    </span>
                    <div className="space-y-1.5 max-h-36 overflow-y-auto pr-2">
                      {evt.rsvps && evt.rsvps.length > 0 ? (
                        evt.rsvps.map((r, i) => (
                          <div
                            key={i}
                            className="flex justify-between items-center text-xs font-mono p-2 rounded-xl bg-black/5 dark:bg-white/5"
                          >
                            <div>
                              <strong className="block">{r.name}</strong>
                              <span className="opacity-60 text-[10px]">{r.email}</span>
                            </div>
                            <span className="text-[#b8934f]">{r.tickets} Tickets</span>
                          </div>
                        ))
                      ) : (
                        <div className="text-xs font-mono opacity-50">No registrations yet.</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Private Sanctuary Inquiries */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl">Private Sanctuary Hire Inquiries</h3>
            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <div className="liquid-glass rounded-2xl p-8 text-center text-xs font-mono opacity-60">
                  No private hire inquiries pending.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div key={inq.id} className="liquid-glass rounded-2xl p-6 border-white/15 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-serif text-lg">{inq.name}</h4>
                        <a
                          href={`mailto:${inq.email}`}
                          className="text-xs font-mono text-[#b8934f] hover:underline"
                        >
                          {inq.email}
                        </a>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/15 border border-purple-500/30 text-purple-300">
                        {inq.type}
                      </span>
                    </div>
                    <p className="text-xs font-mono leading-relaxed bg-black/5 dark:bg-white/5 p-3 rounded-xl opacity-90">
                      “{inq.message}”
                    </p>
                    <div className="flex justify-between items-center text-[10px] font-mono opacity-50 pt-1">
                      <span>Target Date: {inq.date}</span>
                      <span>Received: {new Date(inq.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              )}

              {/* Newsletter Subscriber Roster */}
              <div className="pt-6">
                <h4 className="font-serif text-xl mb-3">Atelier Dispatch Subscribers ({subscribers.length})</h4>
                <div className="liquid-glass rounded-2xl p-4 max-h-48 overflow-y-auto space-y-1.5 font-mono text-xs">
                  {subscribers.map((sub, idx) => (
                    <div key={idx} className="flex justify-between items-center py-1 border-b border-white/5">
                      <span>{sub.email}</span>
                      <span className="text-[10px] opacity-50">via {sub.source}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
