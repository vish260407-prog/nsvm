// Default data for initialization
const defaultGallery = [
  { 
    id: 101, 
    title: 'Custom Gate', 
    category: 'Gates', 
    material: 'MS',
    img: 'https://images.unsplash.com/photo-1590060419661-688ea71d629f?q=80&w=800&auto=format&fit=crop',
    createdAt: '2026-04-01T10:00:00Z'
  },
  { 
    id: 102, 
    title: 'Modern Entrance Gate', 
    category: 'Gates', 
    material: 'SS',
    img: 'https://images.unsplash.com/photo-1621290333779-70529949176f?q=80&w=800&auto=format&fit=crop',
    createdAt: '2026-04-05T10:00:00Z'
  },
  { 
    id: 103, 
    title: 'Premium Laser Cut Gate', 
    category: 'Gates', 
    material: 'MS',
    img: 'https://images.unsplash.com/photo-1516149893016-813d9a01d5d3?q=80&w=800&auto=format&fit=crop',
    createdAt: '2026-04-10T10:00:00Z'
  },
  { 
    id: 105, 
    title: 'Modern Gate Design', 
    category: 'Gates', 
    material: 'MS',
    img: 'https://images.unsplash.com/photo-1621290333779-70529949176f?q=80&w=800&auto=format&fit=crop',
    createdAt: '2026-04-20T10:00:00Z'
  }
];

const defaultPricing = {
  materialRates: {
    'MS': { min: 450, max: 650 },
    'SS': { min: 1200, max: 1800 }
  },
  typeModifiers: {
    'Sliding Gate': 1.1,
    'Swing Gate': 1.0,
    'Main Entrance': 1.2,
    'Collapsible Gate': 0.9,
    'Shed Work': 1.5,
    'Roofing': 1.3,
    'Staircase': 1.4,
    'Metal & Sheet Work': 1.0,
    'Other Work': 1.0
  }
};

const defaultServices = [
  {
    id: 1,
    title: 'Steel Gates',
    description: 'Simple, modern, and sliding gates engineered for security and aesthetics.',
    icon: 'FaToriiGate'
  },
  {
    id: 2,
    title: 'Shed Fabrication',
    description: 'Durable industrial and residential sheds built with premium grade materials.',
    icon: 'FaIndustry'
  },
  {
    id: 3,
    title: 'Staircase Fabrication',
    description: 'Custom metal stairs and railings combining structural integrity with design.',
    icon: 'FaStairs'
  },
  {
    id: 4,
    title: 'Sheet Metal Work',
    description: 'Precision sheet metal cutting, bending, and finishing for varied applications.',
    icon: 'FaHammer'
  },
  {
    id: 5,
    title: 'Custom Fabrication',
    description: 'Bespoke metalwork solutions tailored precisely to your unique requirements.',
    icon: 'FaCubes'
  },
  {
    id: 6,
    title: 'Roofing Solutions',
    description: 'Professional metal roofing and structural supports for industrial and residential projects.',
    icon: 'FaIndustry'
  }
];

const defaultTestimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    review: 'NSVM Industries built a beautiful sliding gate for our residence. The finish is premium, and the mechanism works flawlessly. Highly recommended for their professionalism.',
    initial: 'R'
  },
  {
    id: 2,
    name: 'Senthil Nathan',
    review: 'We contracted them for our factory shed fabrication in Coimbatore. They delivered exactly on time with top-grade materials. The structural integrity is excellent.',
    initial: 'S'
  },
  {
    id: 3,
    name: 'Anitha Reddy',
    review: 'Their custom staircase work transformed our office interior. The attention to detail in the metalwork and the sleek finish is exactly what we wanted.',
    initial: 'A'
  }
];

const KEYS = {
  GALLERY: 'nsvm_gallery',
  SERVICES: 'nsvm_services',
  TESTIMONIALS: 'nsvm_testimonials',
  LEADS: 'nsvm_leads',
  AUTH: 'nsvm_auth',
  PRICING: 'nsvm_pricing'
};

const getFromStorage = (key, defaultValue) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

const saveToStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const dataStore = {
  // Pricing
  getPricing: () => {
    const stored = getFromStorage(KEYS.PRICING, null);
    if (!stored) return defaultPricing;
    return {
      materialRates: { ...defaultPricing.materialRates, ...stored.materialRates },
      typeModifiers: { ...defaultPricing.typeModifiers, ...stored.typeModifiers }
    };
  },
  savePricing: (config) => saveToStorage(KEYS.PRICING, config),

  // Gallery
  getGallery: () => getFromStorage(KEYS.GALLERY, defaultGallery),
  saveGallery: (items) => saveToStorage(KEYS.GALLERY, items),
  addGalleryItem: (item) => {
    const items = dataStore.getGallery();
    const newItem = { 
      ...item, 
      id: Date.now(), 
      createdAt: new Date().toISOString() 
    };
    saveToStorage(KEYS.GALLERY, [...items, newItem]);
    return newItem;
  },
  updateGalleryItem: (item) => {
    const items = dataStore.getGallery();
    const index = items.findIndex(i => i.id === item.id);
    if (index !== -1) {
      items[index] = { ...items[index], ...item };
      saveToStorage(KEYS.GALLERY, items);
      return items[index];
    }
    return null;
  },
  deleteGalleryItem: (id) => {
    const items = dataStore.getGallery();
    saveToStorage(KEYS.GALLERY, items.filter(i => i.id !== id));
  },

  // Services
  getServices: () => getFromStorage(KEYS.SERVICES, defaultServices),
  saveServices: (items) => saveToStorage(KEYS.SERVICES, items),
  addService: (service) => {
    const items = dataStore.getServices();
    const newService = { ...service, id: Date.now() };
    saveToStorage(KEYS.SERVICES, [...items, newService]);
    return newService;
  },
  deleteService: (id) => {
    const items = dataStore.getServices();
    saveToStorage(KEYS.SERVICES, items.filter(s => s.id !== id));
  },

  // Testimonials
  getTestimonials: () => getFromStorage(KEYS.TESTIMONIALS, defaultTestimonials),
  saveTestimonials: (items) => saveToStorage(KEYS.TESTIMONIALS, items),
  addTestimonial: (t) => {
    const items = dataStore.getTestimonials();
    const newT = { ...t, id: Date.now(), initial: t.name.charAt(0) };
    saveToStorage(KEYS.TESTIMONIALS, [...items, newT]);
    return newT;
  },
  deleteTestimonial: (id) => {
    const items = dataStore.getTestimonials();
    saveToStorage(KEYS.TESTIMONIALS, items.filter(i => i.id !== id));
  },

  // Leads
  getLeads: () => getFromStorage(KEYS.LEADS, []),
  addLead: (lead) => {
    const leads = dataStore.getLeads();
    const newLead = { ...lead, id: Date.now(), date: new Date().toISOString() };
    saveToStorage(KEYS.LEADS, [newLead, ...leads]);
    return newLead;
  },
  deleteLead: (id) => {
    const leads = dataStore.getLeads();
    saveToStorage(KEYS.LEADS, leads.filter(l => l.id !== id));
  },

  // Auth (Mock)
  login: (username, password) => {
    if (username === 'admin' && password === 'nsvm123') {
      const user = { username, role: 'admin', token: 'mock-jwt-token' };
      saveToStorage(KEYS.AUTH, user);
      return user;
    }
    return null;
  },
  logout: () => {
    localStorage.removeItem(KEYS.AUTH);
  },
  isAuthenticated: () => {
    return !!localStorage.getItem(KEYS.AUTH);
  },

  // Global Sync/Export
  getAllData: () => {
    return {
      gallery: dataStore.getGallery(),
      services: dataStore.getServices(),
      testimonials: dataStore.getTestimonials(),
      pricing: dataStore.getPricing(),
      leads: dataStore.getLeads()
    };
  },
  saveAllData: (data) => {
    if (data.gallery) saveToStorage(KEYS.GALLERY, data.gallery);
    if (data.services) saveToStorage(KEYS.SERVICES, data.services);
    if (data.testimonials) saveToStorage(KEYS.TESTIMONIALS, data.testimonials);
    if (data.pricing) saveToStorage(KEYS.PRICING, data.pricing);
    if (data.leads) saveToStorage(KEYS.LEADS, data.leads);
  }
};
