import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DEFAULT_DB = {
  reservations: [
    {
      id: 'res-101',
      referenceCode: 'KOHI-7821',
      name: 'Elena Rostova',
      email: 'elena.rostova@designstudio.io',
      phone: '+1 (555) 234-8901',
      date: new Date().toISOString().split('T')[0],
      time: '14:30',
      partySize: 2,
      seatingPreference: 'Sunken Communal Pavilion',
      note: 'Celebrating architectural monograph release; request natural window light.',
      status: 'confirmed',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: 'res-102',
      referenceCode: 'KOHI-4912',
      name: 'Marcus Vance',
      email: 'mvance@acme.co',
      phone: '+1 (555) 902-3481',
      date: new Date().toISOString().split('T')[0],
      time: '16:00',
      partySize: 4,
      seatingPreference: 'Travertine Window Bar',
      note: 'Interested in the Ethiopian Guji cupping set.',
      status: 'seated',
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
    {
      id: 'res-103',
      referenceCode: 'KOHI-3390',
      name: 'Kenji Takahashi',
      email: 'kenji.takahashi@gmail.com',
      phone: '+1 (555) 441-2890',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '10:00',
      partySize: 1,
      seatingPreference: 'Espresso Omakase Counter',
      note: 'First time visiting; interested in anaerobic fermentations.',
      status: 'confirmed',
      createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    }
  ],
  orders: [
    {
      id: 'ord-501',
      orderToken: 'KOHI-ORD-9102',
      customerName: 'Sora Lindqvist',
      customerPhone: '+1 (555) 712-4019',
      pickupTime: '10-15 mins',
      notes: 'Oat milk if available, light ice on cold brew.',
      items: [
        { id: 'item-1', name: 'Kyoto Slow Drip Cold Brew', price: 9.5, quantity: 2 },
        { id: 'item-4', name: 'Cardamom & Miso Glazed Canelé', price: 6.5, quantity: 1 }
      ],
      subtotal: 25.5,
      tax: 2.30,
      totalPrice: 27.80,
      status: 'brewing', // received | brewing | ready | collected | cancelled
      createdAt: new Date(Date.now() - 600000).toISOString(),
      updatedAt: new Date(Date.now() - 300000).toISOString()
    },
    {
      id: 'ord-502',
      orderToken: 'KOHI-ORD-4418',
      customerName: 'Devon Zhao',
      customerPhone: '+1 (555) 304-9812',
      pickupTime: 'Ready for Pickup',
      notes: 'No sugar.',
      items: [
        { id: 'item-2', name: 'Geisha Blossom Filter (V60)', price: 14.0, quantity: 1 }
      ],
      subtotal: 14.0,
      tax: 1.26,
      totalPrice: 15.26,
      status: 'ready',
      createdAt: new Date(Date.now() - 1500000).toISOString(),
      updatedAt: new Date(Date.now() - 300000).toISOString()
    }
  ],
  events: [
    {
      id: 'evt-1',
      title: 'Water Chemistry & Extraction Workshop',
      date: 'OCT 24, 2026',
      time: '18:30 — 20:30',
      price: '$65',
      priceNum: 65,
      totalCapacity: 8,
      reservedSeats: 6,
      rsvps: [
        { name: 'Chloe Dubois', email: 'chloe@artisan.fr', tickets: 2, createdAt: new Date().toISOString() },
        { name: 'Liam O\'Connor', email: 'liam@dublinbrew.ie', tickets: 1, createdAt: new Date().toISOString() },
        { name: 'Aoi Tanaka', email: 'aoi.t@kyoto.jp', tickets: 3, createdAt: new Date().toISOString() }
      ]
    },
    {
      id: 'evt-2',
      title: 'Geisha Terroir Cupping: Panama vs Huila',
      date: 'NOV 07, 2026',
      time: '11:00 — 13:00',
      price: '$85',
      priceNum: 85,
      totalCapacity: 6,
      reservedSeats: 4,
      rsvps: [
        { name: 'Julian Gray', email: 'jgray@arch.org', tickets: 2, createdAt: new Date().toISOString() },
        { name: 'Mia Sun', email: 'mia.sun@design.co', tickets: 2, createdAt: new Date().toISOString() }
      ]
    },
    {
      id: 'evt-3',
      title: 'Ceramic Rituals: Shigaraki Dripper Crafting',
      date: 'NOV 21, 2026',
      time: '14:00 — 17:00',
      price: '$120',
      priceNum: 120,
      totalCapacity: 10,
      reservedSeats: 8,
      rsvps: [
        { name: 'Sarah Jenkins', email: 's.jenkins@studio.com', tickets: 4, createdAt: new Date().toISOString() },
        { name: 'Mateo Rossi', email: 'mateo@milano.it', tickets: 4, createdAt: new Date().toISOString() }
      ]
    }
  ],
  subscribers: [
    { email: 'curator@archdigest.com', source: 'footer', subscribedAt: new Date(Date.now() - 86400000 * 3).toISOString() },
    { email: 'tastingnotes@specialtycoffee.org', source: 'journal', subscribedAt: new Date(Date.now() - 86400000 * 2).toISOString() },
    { email: 'barista.clara@cph.dk', source: 'footer', subscribedAt: new Date(Date.now() - 86400000).toISOString() }
  ],
  inquiries: [
    {
      id: 'inq-01',
      name: 'Bottega Veneta Editorial Team',
      email: 'press@bottegaveneta.com',
      date: '2026-11-15',
      type: 'Private Sanctuary Hire / Editorial Shoot',
      message: 'Inquiring regarding after-hours access (19:30 - 23:00) for Japanese minimalism feature.',
      createdAt: new Date().toISOString()
    }
  ],
  menuStock: {}
};

// Initialize file if not exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
}

/**
 * Read the entire database safely
 */
export function getDb() {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading DB file, reverting to default:', err);
    return DEFAULT_DB;
  }
}

/**
 * Write to the database safely
 */
export function saveDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing DB file:', err);
    return false;
  }
}
