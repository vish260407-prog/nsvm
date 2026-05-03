// Stub Firebase module – disables real Firebase usage.
// The app will fall back to localStorage for all data persistence.
export const db = null;
export const firebaseEnabled = false;
console.warn('Firebase is disabled – using localStorage fallback.');
