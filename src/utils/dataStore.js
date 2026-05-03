import { 
  collection, doc, getDocs, setDoc, addDoc, 
  deleteDoc, getDoc, onSnapshot, updateDoc 
} from 'firebase/firestore';
import { db } from './firebase';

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

// --- Helper to seed initial data ---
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
  if (!snap.exists()) {
    await setDoc(ref, defaultData);
  }
};

// --- Auth (still localStorage-based for simplicity) ---
const AUTH_KEY = 'nsvm_auth';

export const dataStore = {

  // --- GALLERY ---
  initGallery: () => seedCollection('gallery', defaultGallery),
  getGallery: (callback) => {
    return onSnapshot(collection(db, 'gallery'), (snap) => {
      const items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      items.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      callback(items);
    });
  },
  addGalleryItem: async (item) => {
    const newItem = { ...item, createdAt: new Date().toISOString() };
    const ref = await addDoc(collection(db, 'gallery'), newItem);
    return { ...newItem, id: ref.id };
  },
  updateGalleryItem: async (item) => {
    const { id, ...data } = item;
    await updateDoc(doc(db, 'gallery', String(id)), data);
  },
  deleteGalleryItem: async (id) => {
    await deleteDoc(doc(db, 'gallery', String(id)));
  },

  // --- SERVICES ---
  initServices: () => seedCollection('services', defaultServices),
  getServices: (callback) => {
    return onSnapshot(collection(db, 'services'), (snap) => {
      const items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      callback(items);
    });
  },
  addService: async (service) => {
    const ref = await addDoc(collection(db, 'services'), service);
    return { ...service, id: ref.id };
  },
  deleteService: async (id) => {
    await deleteDoc(doc(db, 'services', String(id)));
  },

  // --- TESTIMONIALS ---
  initTestimonials: () => seedCollection('testimonials', defaultTestimonials),
  getTestimonials: (callback) => {
    return onSnapshot(collection(db, 'testimonials'), (snap) => {
      const items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      callback(items);
    });
  },
  addTestimonial: async (t) => {
    const newT = { ...t, initial: t.name.charAt(0) };
    const ref = await addDoc(collection(db, 'testimonials'), newT);
    return { ...newT, id: ref.id };
  },
  deleteTestimonial: async (id) => {
    await deleteDoc(doc(db, 'testimonials', String(id)));
  },

  // --- LEADS ---
  initLeads: () => Promise.resolve(),
  getLeads: (callback) => {
    return onSnapshot(collection(db, 'leads'), (snap) => {
      const items = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      items.sort((a, b) => new Date(b.date) - new Date(a.date));
      callback(items);
    });
  },
  addLead: async (lead) => {
    const newLead = { ...lead, date: new Date().toISOString() };
    const ref = await addDoc(collection(db, 'leads'), newLead);
    return { ...newLead, id: ref.id };
  },
  deleteLead: async (id) => {
    await deleteDoc(doc(db, 'leads', String(id)));
  },

  // --- PRICING ---
  initPricing: () => seedDocument('config', 'pricing', defaultPricing),
  getPricing: (callback) => {
    return onSnapshot(doc(db, 'config', 'pricing'), (snap) => {
      if (snap.exists()) {
        callback({ ...defaultPricing, ...snap.data() });
      } else {
        callback(defaultPricing);
      }
    });
  },
  savePricing: async (config) => {
    await setDoc(doc(db, 'config', 'pricing'), config);
  },

  // --- AUTH (localStorage) ---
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

// Initialize default data on first run
export const initializeFirebaseData = async () => {
  await Promise.all([
    dataStore.initGallery(),
    dataStore.initServices(),
    dataStore.initTestimonials(),
    dataStore.initPricing(),
    dataStore.initLeads(),
  ]);
};
