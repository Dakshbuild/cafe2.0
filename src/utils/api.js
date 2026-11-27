/**
 * ATELIER KŌHĪ — API CLIENT
 * Connects the frontend to the backend REST API
 */

const API_BASE = '/api';

async function request(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Server request failed');
    }
    return data;
  } catch (err) {
    console.error(`API Error [${endpoint}]:`, err.message);
    throw err;
  }
}

export const api = {
  // Health
  getHealth: () => request('/health'),
  getStats: () => request('/stats'),

  // Reservations
  createReservation: (data) =>
    request('/reservations', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  lookupReservation: (ref) => request(`/reservations/${encodeURIComponent(ref)}`),
  getReservations: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/reservations${query ? `?${query}` : ''}`);
  },
  updateReservationStatus: (id, status) =>
    request(`/reservations/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  // Orders
  createOrder: (orderData) =>
    request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }),
  lookupOrder: (token) => request(`/orders/${encodeURIComponent(token)}`),
  getOrders: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/orders${query ? `?${query}` : ''}`);
  },
  updateOrderStatus: (id, status) =>
    request(`/orders/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  // Events & Masterclasses
  getEvents: () => request('/events'),
  rsvpEvent: (data) =>
    request('/events/rsvp', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Newsletter
  subscribeNewsletter: (email, source = 'website') =>
    request('/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email, source }),
    }),
  getSubscribers: () => request('/newsletter'),

  // Inquiries & Sanctuary Hire
  sendInquiry: (data) =>
    request('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getInquiries: () => request('/contact'),

  // Menu Stock
  getMenuStock: () => request('/menu/stock'),
  toggleMenuStock: (id, inStock) =>
    request(`/menu/${encodeURIComponent(id)}/stock`, {
      method: 'PATCH',
      body: JSON.stringify({ inStock }),
    }),
};
