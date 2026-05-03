import { 
  collection, doc, getDocs, setDoc, addDoc, 
  deleteDoc, getDoc, onSnapshot, updateDoc 
} from 'firebase/firestore';
import { db, firebaseEnabled } from './firebase';

// --- Default data ---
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

// --- LocalStorage helpers (fallback) ---
const LS_KEYS = {
  GALLERY: 'nsvm_gallery', SERVICES: 'nsvm_services',
  TESTIMONIALS: 'nsvm_testimonials', LEADS: 'nsvm_leads',
  AUTH: 'nsvm_auth', PRICING: 'nsvm_pricing'
};
const getLS = (key, def) => { try { const d = localStorage.getItem(key); return d ? JSON.parse(d) : def; } catch { return def; } };
const setLS = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

// --- Firebase seed helpers ---
const seedCollection = async (collectionName, defaultItems) => {
  const ref = collection(db, collectionName);
  const snap = await getDocs(ref);
  if (snap.empty) {
    for (const item of defaultItems) {
      await setDoc(doc(db, collectionName, String(item.id)), item);
    }
  }
};

const seedDocument = async (collectionName, docId, defaultData) => {
  const ref = doc(db, collectionName, docId);
  const snap = await getDoc(ref);
  if (!snap.exists()) await setDoc(ref, defaultData);
};

// --- Auth ---
const AUTH_KEY = 'nsvm_auth';

export const dataStore = {

  // --- GALLERY ---
  initGallery: () => firebaseEnabled ? seedCollection('gallery', defaultGallery) : Promise.resolve(),
  getGallery: (callback) => {
    if (firebaseEnabled) {
      return onSnapshot(collection(db, 'gallery'), (snap) => {
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
        items.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        callback(items);
      });
    }
    callback(getLS(LS_KEYS.GALLERY, defaultGallery));
    return () => {};
  },
  addGalleryItem: async (item) => {
    const newItem = { ...item, createdAt: new Date().toISOString() };
    if (firebaseEnabled) {
      const ref = await addDoc(collection(db, 'gallery'), newItem);
      return { ...newItem, id: ref.id };
    }
    const items = getLS(LS_KEYS.GALLERY, defaultGallery);
    const withId = { ...newItem, id: String(Date.now()) };
    setLS(LS_KEYS.GALLERY, [...items, withId]);
    return withId;
  },
  updateGalleryItem: async (item) => {
    const { id, ...data } = item;
    if (firebaseEnabled) { await updateDoc(doc(db, 'gallery', String(id)), data); return; }
    const items = getLS(LS_KEYS.GALLERY, defaultGallery);
    setLS(LS_KEYS.GALLERY, items.map(i => i.id === id ? { ...i, ...data } : i));
  },
  deleteGalleryItem: async (id) => {
    if (firebaseEnabled) { await deleteDoc(doc(db, 'gallery', String(id))); return; }
    setLS(LS_KEYS.GALLERY, getLS(LS_KEYS.GALLERY, defaultGallery).filter(i => i.id !== id));
  },

  // --- SERVICES ---
  initServices: () => firebaseEnabled ? seedCollection('services', defaultServices) : Promise.resolve(),
  getServices: (callback) => {
    if (firebaseEnabled) {
      return onSnapshot(collection(db, 'services'), (snap) => {
        callback(snap.docs.map(d => ({ ...d.data(), id: d.id })));
      });
    }
    callback(getLS(LS_KEYS.SERVICES, defaultServices));
    return () => {};
  },
  addService: async (service) => {
    if (firebaseEnabled) {
      const ref = await addDoc(collection(db, 'services'), service);
      return { ...service, id: ref.id };
    }
    const items = getLS(LS_KEYS.SERVICES, defaultServices);
    const newItem = { ...service, id: String(Date.now()) };
    setLS(LS_KEYS.SERVICES, [...items, newItem]);
    return newItem;
  },
  deleteService: async (id) => {
    if (firebaseEnabled) { await deleteDoc(doc(db, 'services', String(id))); return; }
    setLS(LS_KEYS.SERVICES, getLS(LS_KEYS.SERVICES, defaultServices).filter(s => s.id !== id));
  },

  // --- TESTIMONIALS ---
  initTestimonials: () => firebaseEnabled ? seedCollection('testimonials', defaultTestimonials) : Promise.resolve(),
  getTestimonials: (callback) => {
    if (firebaseEnabled) {
      return onSnapshot(collection(db, 'testimonials'), (snap) => {
        callback(snap.docs.map(d => ({ ...d.data(), id: d.id })));
      });
    }
    callback(getLS(LS_KEYS.TESTIMONIALS, defaultTestimonials));
    return () => {};
  },
  addTestimonial: async (t) => {
    const newT = { ...t, initial: t.name.charAt(0) };
    if (firebaseEnabled) {
      const ref = await addDoc(collection(db, 'testimonials'), newT);
      return { ...newT, id: ref.id };
    }
    const items = getLS(LS_KEYS.TESTIMONIALS, defaultTestimonials);
    const withId = { ...newT, id: String(Date.now()) };
    setLS(LS_KEYS.TESTIMONIALS, [...items, withId]);
    return withId;
  },
  deleteTestimonial: async (id) => {
    if (firebaseEnabled) { await deleteDoc(doc(db, 'testimonials', String(id))); return; }
    setLS(LS_KEYS.TESTIMONIALS, getLS(LS_KEYS.TESTIMONIALS, defaultTestimonials).filter(i => i.id !== id));
  },

  // --- LEADS ---
  initLeads: () => Promise.resolve(),
  getLeads: (callback) => {
    if (firebaseEnabled) {
      return onSnapshot(collection(db, 'leads'), (snap) => {
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
        items.sort((a, b) => new Date(b.date) - new Date(a.date));
        callback(items);
      });
    }
    callback(getLS(LS_KEYS.LEADS, []));
    return () => {};
  },
  addLead: async (lead) => {
    const newLead = { ...lead, date: new Date().toISOString() };
    if (firebaseEnabled) {
      const ref = await addDoc(collection(db, 'leads'), newLead);
      return { ...newLead, id: ref.id };
    }
    const leads = getLS(LS_KEYS.LEADS, []);
    const withId = { ...newLead, id: String(Date.now()) };
    setLS(LS_KEYS.LEADS, [withId, ...leads]);
    return withId;
  },
  deleteLead: async (id) => {
    if (firebaseEnabled) { await deleteDoc(doc(db, 'leads', String(id))); return; }
    setLS(LS_KEYS.LEADS, getLS(LS_KEYS.LEADS, []).filter(l => l.id !== id));
  },

  // --- PRICING ---
  initPricing: () => firebaseEnabled ? seedDocument('config', 'pricing', defaultPricing) : Promise.resolve(),
  getPricing: (callback) => {
    if (firebaseEnabled) {
      return onSnapshot(doc(db, 'config', 'pricing'), (snap) => {
        callback(snap.exists() ? { ...defaultPricing, ...snap.data() } : defaultPricing);
      });
    }
    callback(getLS(LS_KEYS.PRICING, defaultPricing));
    return () => {};
  },
  savePricing: async (config) => {
    if (firebaseEnabled) { await setDoc(doc(db, 'config', 'pricing'), config); return; }
    setLS(LS_KEYS.PRICING, config);
  },

  // --- AUTH ---
  login: (username, password) => {
    if (username === 'admin' && password === 'nsvm123') {
      const user = { username, role: 'admin', token: 'mock-jwt-token' };
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      return user;
    }
    return null;
  },
  logout: () => localStorage.removeItem(AUTH_KEY),
  isAuthenticated: () => !!localStorage.getItem(AUTH_KEY),
};

export const initializeFirebaseData = async () => {
  if (!firebaseEnabled) return;
  await Promise.all([
    dataStore.initGallery(),
    dataStore.initServices(),
    dataStore.initTestimonials(),
    dataStore.initPricing(),
  ]);
};
