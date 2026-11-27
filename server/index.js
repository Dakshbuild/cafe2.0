import express from 'express';
import cors from 'cors';
import { getDb, saveDb } from './db.js';

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Request logger for observability
app.use((req, res, next) => {
  const timestamp = new Date().toISOString().split('T')[1].slice(0, 8);
  console.log(`[API ${timestamp}] ${req.method} ${req.url}`);
  next();
});

// Helper for generating unique luxury codes
function generateReferenceCode(prefix = 'KOHI') {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${randomDigits}`;
}

// Helper for order token
function generateOrderToken() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `KOHI-ORD-${randomDigits}`;
}

/* ==========================================================================
   HEALTH & METRICS
   ========================================================================== */

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Atelier Kōhī Backend API',
    version: '2.0.0',
    timestamp: new Date().toISOString(),
    nodeVersion: process.version
  });
});

app.get('/api/stats', (req, res) => {
  const db = getDb();
  const todayStr = new Date().toISOString().split('T')[0];

  const todayReservations = db.reservations.filter(r => r.date === todayStr);
  const activeOrders = db.orders.filter(o => ['received', 'brewing', 'ready'].includes(o.status));
  const totalRevenue = db.orders.reduce((acc, curr) => acc + (curr.totalPrice || 0), 0);

  res.json({
    todayReservationsCount: todayReservations.length,
    activeOrdersCount: activeOrders.length,
    totalOrdersCount: db.orders.length,
    subscribersCount: db.subscribers.length,
    totalRevenue: Number(totalRevenue.toFixed(2)),
    inquiriesCount: db.inquiries.length
  });
});

/* ==========================================================================
   TABLE RESERVATIONS
   ========================================================================== */

// GET /api/reservations - list with optional filters
app.get('/api/reservations', (req, res) => {
  const db = getDb();
  let results = [...db.reservations];

  const { date, status, search } = req.query;

  if (date) {
    results = results.filter(r => r.date === date);
  }
  if (status) {
    results = results.filter(r => r.status.toLowerCase() === status.toLowerCase());
  }
  if (search) {
    const s = search.toLowerCase();
    results = results.filter(r => 
      r.name.toLowerCase().includes(s) ||
      r.referenceCode.toLowerCase().includes(s) ||
      r.email.toLowerCase().includes(s) ||
      r.phone.includes(s)
    );
  }

  // Sort by date, then by time
  results.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  res.json(results);
});

// POST /api/reservations - Create table reservation
app.post('/api/reservations', (req, res) => {
  const { name, email, phone, date, time, partySize, seatingPreference, note } = req.body;

  if (!name || !email || !phone || !date || !time) {
    return res.status(400).json({ error: 'Please provide full guest details (name, email, phone, date, time).' });
  }

  const db = getDb();

  // Generate unique booking reference code
  let referenceCode = generateReferenceCode('KOHI');
  while (db.reservations.some(r => r.referenceCode === referenceCode)) {
    referenceCode = generateReferenceCode('KOHI');
  }

  const newReservation = {
    id: `res-${Date.now()}`,
    referenceCode,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    date,
    time,
    partySize: Number(partySize) || 2,
    seatingPreference: seatingPreference || 'Sunken Communal Pavilion',
    note: (note || '').trim(),
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  db.reservations.unshift(newReservation);
  saveDb(db);

  console.log(`[API] Created Reservation ${referenceCode} for ${newReservation.name}`);

  res.status(201).json({
    success: true,
    message: 'Sanctuary reservation confirmed.',
    reservation: newReservation
  });
});

// GET /api/reservations/:ref - Lookup reservation by reference code
app.get('/api/reservations/:ref', (req, res) => {
  const db = getDb();
  const searchKey = req.params.ref.trim().toUpperCase();

  const found = db.reservations.find(r => 
    r.referenceCode.toUpperCase() === searchKey ||
    r.phone.replace(/\D/g, '') === searchKey.replace(/\D/g, '')
  );

  if (!found) {
    return res.status(404).json({ error: 'No reservation found matching this reference code or telephone number.' });
  }

  res.json(found);
});

// PATCH /api/reservations/:id/status - Update reservation status
app.patch('/api/reservations/:id/status', (req, res) => {
  const { status } = req.body;
  const validStatuses = ['confirmed', 'seated', 'completed', 'cancelled'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Invalid status. Valid values: ${validStatuses.join(', ')}` });
  }

  const db = getDb();
  const index = db.reservations.findIndex(r => r.id === req.params.id || r.referenceCode === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Reservation not found.' });
  }

  db.reservations[index].status = status;
  db.reservations[index].updatedAt = new Date().toISOString();
  saveDb(db);

  res.json({ success: true, reservation: db.reservations[index] });
});

/* ==========================================================================
   TAKEAWAY ORDERS & BARISTA QUEUE
   ========================================================================== */

// GET /api/orders - list all orders
app.get('/api/orders', (req, res) => {
  const db = getDb();
  const { status } = req.query;

  let results = [...db.orders];
  if (status) {
    if (status === 'active') {
      results = results.filter(o => ['received', 'brewing', 'ready'].includes(o.status));
    } else {
      results = results.filter(o => o.status === status);
    }
  }

  // Most recent first
  results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json(results);
});

// POST /api/orders - Place takeaway order
app.post('/api/orders', (req, res) => {
  const { customerName, customerPhone, items, pickupTime, notes } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item.' });
  }

  const db = getDb();

  // Calculate verified server-side total
  let subtotal = 0;
  const cleanItems = items.map(item => {
    const qty = Math.max(1, parseInt(item.quantity) || 1);
    const unitPrice = parseFloat(item.price) || 0;
    subtotal += unitPrice * qty;
    return {
      id: item.id || `item-${Math.random()}`,
      name: item.name || 'Artisan Extraction',
      price: unitPrice,
      quantity: qty
    };
  });

  const tax = Number((subtotal * 0.09).toFixed(2)); // 9% tax
  const totalPrice = Number((subtotal + tax).toFixed(2));

  let orderToken = generateOrderToken();
  while (db.orders.some(o => o.orderToken === orderToken)) {
    orderToken = generateOrderToken();
  }

  const newOrder = {
    id: `ord-${Date.now()}`,
    orderToken,
    customerName: (customerName || 'Sanctuary Guest').trim(),
    customerPhone: (customerPhone || '').trim(),
    pickupTime: pickupTime || '10-15 mins',
    notes: (notes || '').trim(),
    items: cleanItems,
    subtotal: Number(subtotal.toFixed(2)),
    tax,
    totalPrice,
    status: 'received', // received -> brewing -> ready -> collected
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.orders.unshift(newOrder);
  saveDb(db);

  console.log(`[API] New Order ${orderToken} total $${totalPrice}`);

  res.status(201).json({
    success: true,
    message: 'Takeaway ritual received at espresso bar.',
    order: newOrder
  });
});

// GET /api/orders/:token - Live order status tracker
app.get('/api/orders/:token', (req, res) => {
  const db = getDb();
  const searchToken = req.params.token.trim().toUpperCase();

  const found = db.orders.find(o => 
    o.orderToken.toUpperCase() === searchToken ||
    o.id.toUpperCase() === searchToken
  );

  if (!found) {
    return res.status(404).json({ error: 'Order token not found in current barista queue.' });
  }

  // Calculate simulated stage timing
  const ageMs = Date.now() - new Date(found.createdAt).getTime();
  let estimatedPrepMinutes = 12;
  if (found.status === 'ready') estimatedPrepMinutes = 0;
  if (found.status === 'collected') estimatedPrepMinutes = 0;

  res.json({
    ...found,
    estimatedPrepMinutes,
    ageMinutes: Math.floor(ageMs / 60000)
  });
});

// PATCH /api/orders/:id/status - Barista order workflow
app.patch('/api/orders/:id/status', (req, res) => {
  const { status } = req.body;
  const validWorkflow = ['received', 'brewing', 'ready', 'collected', 'cancelled'];

  if (!validWorkflow.includes(status)) {
    return res.status(400).json({ error: `Invalid status. Choose from: ${validWorkflow.join(', ')}` });
  }

  const db = getDb();
  const orderIndex = db.orders.findIndex(o => o.id === req.params.id || o.orderToken === req.params.id);

  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  db.orders[orderIndex].status = status;
  db.orders[orderIndex].updatedAt = new Date().toISOString();
  saveDb(db);

  res.json({ success: true, order: db.orders[orderIndex] });
});

/* ==========================================================================
   JOURNAL MASTERCLASSES & RSVPS
   ========================================================================== */

// GET /api/events - List masterclasses with dynamic seat availability
app.get('/api/events', (req, res) => {
  const db = getDb();
  const events = db.events.map(evt => {
    const remainingSeats = Math.max(0, evt.totalCapacity - evt.reservedSeats);
    return {
      ...evt,
      remainingSeats,
      isSoldOut: remainingSeats === 0
    };
  });
  res.json(events);
});

// POST /api/events/rsvp - RSVP for a masterclass
app.post('/api/events/rsvp', (req, res) => {
  const { eventId, name, email, tickets = 1 } = req.body;

  if (!eventId || !name || !email) {
    return res.status(400).json({ error: 'Missing required RSVP information (eventId, name, email).' });
  }

  const db = getDb();
  const event = db.events.find(e => e.id === eventId);

  if (!event) {
    return res.status(404).json({ error: 'Event masterclass not found.' });
  }

  const ticketCount = Math.max(1, parseInt(tickets) || 1);
  const remaining = event.totalCapacity - event.reservedSeats;

  if (remaining < ticketCount) {
    return res.status(400).json({ 
      error: `Only ${remaining} ${remaining === 1 ? 'seat remains' : 'seats remain'} for this masterclass.` 
    });
  }

  event.reservedSeats += ticketCount;
  event.rsvps.push({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    tickets: ticketCount,
    createdAt: new Date().toISOString()
  });

  saveDb(db);

  res.status(201).json({
    success: true,
    message: `Seat reserved for ${event.title}. Confirmation dispatched to ${email}.`,
    event: {
      id: event.id,
      title: event.title,
      remainingSeats: event.totalCapacity - event.reservedSeats
    }
  });
});

/* ==========================================================================
   NEWSLETTER SUBSCRIPTIONS
   ========================================================================== */

app.get('/api/newsletter', (req, res) => {
  const db = getDb();
  res.json(db.subscribers);
});

app.post('/api/newsletter', (req, res) => {
  const { email, source = 'website' } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const db = getDb();

  const existing = db.subscribers.find(s => s.email === cleanEmail);
  if (existing) {
    return res.json({ success: true, message: 'You are already subscribed to the Atelier Dispatch.' });
  }

  db.subscribers.unshift({
    email: cleanEmail,
    source,
    subscribedAt: new Date().toISOString()
  });
  saveDb(db);

  console.log(`[API] New Subscriber: ${cleanEmail} from ${source}`);

  res.status(201).json({
    success: true,
    message: 'Welcome to the Atelier Dispatch. Harvest notes will arrive seasonally.'
  });
});

/* ==========================================================================
   PRIVATE SANCTUARY HIRE & INQUIRIES
   ========================================================================== */

app.get('/api/contact', (req, res) => {
  const db = getDb();
  res.json(db.inquiries);
});

app.post('/api/contact', (req, res) => {
  const { name, email, type, date, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please include your name, email, and inquiry details.' });
  }

  const db = getDb();
  const newInquiry = {
    id: `inq-${Date.now()}`,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    type: type || 'General Inquiry',
    date: date || 'Flexible',
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  db.inquiries.unshift(newInquiry);
  saveDb(db);

  res.status(201).json({
    success: true,
    message: 'Your inquiry has been received by our head curator. We will respond within 24 hours.'
  });
});

/* ==========================================================================
   MENU AVAILABILITY & STOCK MANAGEMENT
   ========================================================================== */

app.get('/api/menu/stock', (req, res) => {
  const db = getDb();
  res.json(db.menuStock || {});
});

app.patch('/api/menu/:id/stock', (req, res) => {
  const { inStock } = req.body;
  const db = getDb();
  if (!db.menuStock) db.menuStock = {};

  db.menuStock[req.params.id] = {
    inStock: Boolean(inStock),
    updatedAt: new Date().toISOString()
  };

  saveDb(db);
  res.json({ success: true, itemId: req.params.id, inStock: Boolean(inStock) });
});

/* ==========================================================================
   START SERVER
   ========================================================================== */

app.listen(PORT, () => {
  console.log(`☕ [Atelier Kōhī API] Engine humming smoothly at http://localhost:${PORT}`);
  console.log(`📊 Health Endpoint: http://localhost:${PORT}/api/health`);
});
