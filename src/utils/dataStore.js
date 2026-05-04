import { Redis } from '@upstash/redis';

// Default data (fallback)
const defaultGallery = [
  { id: '101', title: 'Custom Gate', category: 'Gates', material: 'MS', img: 'https://images.unsplash.com/photo-1590060419661-688ea71d629f?q=80&w=800&auto=format&fit=crop', createdAt: '2026-04-01T10:00:00Z' },
  { id: '102', title: 'Modern Entrance Gate', category: 'Gates', material: 'SS', img: 'https://images.unsplash.com/photo-1621290333779-70529949176f?q=80&w=800&auto=format&fit=crop', createdAt: '2026-04-05T10:00:00Z' },
  { id: '103', title: 'Premium Laser Cut Gate', category: 'Gates', material: 'MS', img: 'https://images.unsplash.com/photo-1516149893016-813d9a01d5d3?q=80&w=800&auto=format&fit=crop', createdAt: '2026-04-10T10:00:00Z' },
];

const defaultServices = [
  { id: '1', title: 'Steel Gates', description: 'Simple, modern, and sliding gates engineered for security and aesthetics.', icon: 'FaToriiGate' },
  { id: '2', title: 'Shed Fabrication', description: 'Durable industrial and residential sheds built with premium grade materials.', icon: 'FaIndustry' },
  { id: '3', title: 'Staircase Fabrication', description: 'Custom metal stairs and railings combining structural integrity with design.', icon: 'FaStairs' },
  { id: '4', title: 'Sheet Metal Work', description: 'Precision sheet metal cutting, bending, and finishing for varied applications.', icon: 'FaHammer' },
  { id: '5', title: 'Custom Fabrication', description: 'Bespoke metalwork solutions tailored precisely to your unique requirements.', icon: 'FaCubes' },
  { id: '6', title: 'Roofing Solutions', description: 'Professional metal roofing and structural supports for industrial and residential projects.', icon: 'FaIndustry' },
];

const defaultTestimonials = [
  { id: '1', name: 'Rajesh Kumar', review: 'NSVM Industries built a beautiful sliding gate for our residence. The finish is premium, and the mechanism works flawlessly. Highly recommended for their professionalism.', initial: 'R' },
  { id: '2', name: 'Senthil Nathan', review: 'We contracted them for our factory shed fabrication in Coimbatore. They delivered exactly on time with top-grade materials. The structural integrity is excellent.', initial: 'S' },
  { id: '3', name: 'Anitha Reddy', review: 'Their custom staircase work transformed our office interior. The attention to detail in the metalwork and the sleek finish is exactly what we wanted.', initial: 'A' },
];

const defaultPricing = {
  materialRates: { 'MS': { min: 450, max: 650 }, 'SS': { min: 1200, max: 1800 } },
  typeModifiers: {
    'Sliding Gate': 1.1, 'Swing Gate': 1.0, 'Main Entrance': 1.2,
    'Collapsible Gate': 0.9, 'Shed Work': 1.5, 'Roofing': 1.3,
    'Staircase': 1.4, 'Metal & Sheet Work': 1.0, 'Other Work': 1.0
  }
};

const LS_KEYS = {
  GALLERY: 'nsvm_gallery', SERVICES: 'nsvm_services',
  TESTIMONIALS: 'nsvm_testimonials', LEADS: 'nsvm_leads',
  AUTH: 'nsvm_auth', PRICING: 'nsvm_pricing'
};

const getLS = (key, def) => { try { const d = localStorage.getItem(key); return d ? JSON.parse(d) : def; } catch { return def; } };
const setLS = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

const upstashUrl = import.meta.env.VITE_KV_REST_API_URL;
const upstashToken = import.meta.env.VITE_KV_REST_API_TOKEN;

const redisEnabled = Boolean(upstashUrl && upstashToken);
const redis = redisEnabled ? new Redis({ url: upstashUrl, token: upstashToken }) : null;

if (!redisEnabled) {
  console.warn('Vercel KV is not configured. Falling back to localStorage.');
}

export const dataStore = {
  initGallery: async () => {
    if (!redisEnabled) return;
    const exists = await redis.get(LS_KEYS.GALLERY);
    if (!exists) await redis.set(LS_KEYS.GALLERY, defaultGallery);
  },
  getGallery: (callback) => {
    if (redisEnabled) {
      redis.get(LS_KEYS.GALLERY).then(data => callback(data || defaultGallery));
    } else {
      callback(getLS(LS_KEYS.GALLERY, defaultGallery));
    }
    return () => {};
  },
  addGalleryItem: async (item) => {
    const newItem = { ...item, createdAt: new Date().toISOString(), id: String(Date.now()) };
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.GALLERY) || defaultGallery;
      await redis.set(LS_KEYS.GALLERY, [...items, newItem]);
      return newItem;
    }
    const items = getLS(LS_KEYS.GALLERY, defaultGallery);
    setLS(LS_KEYS.GALLERY, [...items, newItem]);
    return newItem;
  },
  updateGalleryItem: async (item) => {
    const { id, ...data } = item;
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.GALLERY) || defaultGallery;
      await redis.set(LS_KEYS.GALLERY, items.map(i => i.id === id ? { ...i, ...data } : i));
      return;
    }
    const items = getLS(LS_KEYS.GALLERY, defaultGallery);
    setLS(LS_KEYS.GALLERY, items.map(i => i.id === id ? { ...i, ...data } : i));
  },
  deleteGalleryItem: async (id) => {
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.GALLERY) || defaultGallery;
      await redis.set(LS_KEYS.GALLERY, items.filter(i => i.id !== id));
      return;
    }
    setLS(LS_KEYS.GALLERY, getLS(LS_KEYS.GALLERY, defaultGallery).filter(i => i.id !== id));
  },

  initServices: async () => {
    if (!redisEnabled) return;
    const exists = await redis.get(LS_KEYS.SERVICES);
    if (!exists) await redis.set(LS_KEYS.SERVICES, defaultServices);
  },
  getServices: (callback) => {
    if (redisEnabled) {
      redis.get(LS_KEYS.SERVICES).then(data => callback(data || defaultServices));
    } else {
      callback(getLS(LS_KEYS.SERVICES, defaultServices));
    }
    return () => {};
  },
  addService: async (service) => {
    const newItem = { ...service, id: String(Date.now()) };
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.SERVICES) || defaultServices;
      await redis.set(LS_KEYS.SERVICES, [...items, newItem]);
      return newItem;
    }
    const items = getLS(LS_KEYS.SERVICES, defaultServices);
    setLS(LS_KEYS.SERVICES, [...items, newItem]);
    return newItem;
  },
  deleteService: async (id) => {
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.SERVICES) || defaultServices;
      await redis.set(LS_KEYS.SERVICES, items.filter(i => i.id !== id));
      return;
    }
    setLS(LS_KEYS.SERVICES, getLS(LS_KEYS.SERVICES, defaultServices).filter(i => i.id !== id));
  },

  initTestimonials: async () => {
    if (!redisEnabled) return;
    const exists = await redis.get(LS_KEYS.TESTIMONIALS);
    if (!exists) await redis.set(LS_KEYS.TESTIMONIALS, defaultTestimonials);
  },
  getTestimonials: (callback) => {
    if (redisEnabled) {
      redis.get(LS_KEYS.TESTIMONIALS).then(data => callback(data || defaultTestimonials));
    } else {
      callback(getLS(LS_KEYS.TESTIMONIALS, defaultTestimonials));
    }
    return () => {};
  },
  addTestimonial: async (t) => {
    const newT = { ...t, id: String(Date.now()), initial: t.name.charAt(0) };
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.TESTIMONIALS) || defaultTestimonials;
      await redis.set(LS_KEYS.TESTIMONIALS, [...items, newT]);
      return newT;
    }
    const items = getLS(LS_KEYS.TESTIMONIALS, defaultTestimonials);
    setLS(LS_KEYS.TESTIMONIALS, [...items, newT]);
    return newT;
  },
  deleteTestimonial: async (id) => {
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.TESTIMONIALS) || defaultTestimonials;
      await redis.set(LS_KEYS.TESTIMONIALS, items.filter(i => i.id !== id));
      return;
    }
    setLS(LS_KEYS.TESTIMONIALS, getLS(LS_KEYS.TESTIMONIALS, defaultTestimonials).filter(i => i.id !== id));
  },

  initLeads: async () => {},
  getLeads: (callback) => {
    if (redisEnabled) {
      redis.get(LS_KEYS.LEADS).then(data => callback(data || []));
    } else {
      callback(getLS(LS_KEYS.LEADS, []));
    }
    return () => {};
  },
  addLead: async (lead) => {
    const newLead = { ...lead, id: String(Date.now()), date: new Date().toISOString() };
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.LEADS) || [];
      await redis.set(LS_KEYS.LEADS, [newLead, ...items]);
      return newLead;
    }
    const leads = getLS(LS_KEYS.LEADS, []);
    setLS(LS_KEYS.LEADS, [newLead, ...leads]);
    return newLead;
  },
  deleteLead: async (id) => {
    if (redisEnabled) {
      const items = await redis.get(LS_KEYS.LEADS) || [];
      await redis.set(LS_KEYS.LEADS, items.filter(i => i.id !== id));
      return;
    }
    setLS(LS_KEYS.LEADS, getLS(LS_KEYS.LEADS, []).filter(i => i.id !== id));
  },

  initPricing: async () => {
    if (!redisEnabled) return;
    const exists = await redis.get(LS_KEYS.PRICING);
    if (!exists) await redis.set(LS_KEYS.PRICING, defaultPricing);
  },
  getPricing: (callback) => {
    if (redisEnabled) {
      redis.get(LS_KEYS.PRICING).then(data => callback(data || defaultPricing));
    } else {
      callback(getLS(LS_KEYS.PRICING, defaultPricing));
    }
    return () => {};
  },
  savePricing: async (config) => {
    if (redisEnabled) {
      await redis.set(LS_KEYS.PRICING, config);
      return;
    }
    setLS(LS_KEYS.PRICING, config);
  },

  login: (username, password) => {
    if (username === 'admin' && password === 'nsvm123') {
      const user = { username, role: 'admin', token: 'mock-jwt-token' };
      localStorage.setItem(LS_KEYS.AUTH, JSON.stringify(user));
      return user;
    }
    return null;
  },
  logout: () => localStorage.removeItem(LS_KEYS.AUTH),
  isAuthenticated: () => !!localStorage.getItem(LS_KEYS.AUTH),
};

export const initializeDataStore = async () => {
  if (!redisEnabled) return;
  await Promise.all([
    dataStore.initGallery(),
    dataStore.initServices(),
    dataStore.initTestimonials(),
    dataStore.initPricing(),
  ]);
};
