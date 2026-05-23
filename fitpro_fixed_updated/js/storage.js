// ============================================================
// storage.js — Re-exports Storage (defined in auth.js)
// Load auth.js BEFORE storage.js, or load storage.js alone.
// This file is kept for backward compatibility.
// ============================================================
if (typeof Storage === 'undefined') {
  window.Storage = {
    currentUser() {
      try { return JSON.parse(localStorage.getItem('fitpro_user') || 'null'); } catch(e) { return null; }
    },
    get(key) {
      try { return JSON.parse(localStorage.getItem('fitpro_' + key) || 'null'); } catch(e) { return null; }
    },
    set(key, value) { localStorage.setItem('fitpro_' + key, JSON.stringify(value)); },
    remove(key)     { localStorage.removeItem('fitpro_' + key); }
  };
}