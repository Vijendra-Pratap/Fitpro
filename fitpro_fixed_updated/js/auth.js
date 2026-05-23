// ============================================================
// auth.js — FitPro Auth Helpers (localStorage-based)
// ============================================================

// Get current logged-in user from localStorage
function _getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('fitpro_user') || 'null');
  } catch(e) { return null; }
}

// Storage object — used by pages that call Storage.currentUser()
const Storage = {
  currentUser() { return _getStoredUser(); },
  get(key) {
    try { return JSON.parse(localStorage.getItem('fitpro_' + key) || 'null'); } catch(e) { return null; }
  },
  set(key, value) { localStorage.setItem('fitpro_' + key, JSON.stringify(value)); },
  remove(key)     { localStorage.removeItem('fitpro_' + key); }
};

// Guard: redirect to login if not authenticated
function requireAuth() {
  const user = _getStoredUser();
  if (!user) {
    window.location.href = '../index.html';
    return false;
  }
  return true;
}

// Guard: redirect if not admin
function requireAdmin() {
  const user = _getStoredUser();
  if (!user) { window.location.href = '../index.html'; return false; }
  if (user.role !== 'admin') { window.location.href = '../dashboard.html'; return false; }
  return true;
}

// Get logged-in user object
function getUser() { return _getStoredUser(); }

// Logout helper
function logout() {
  localStorage.removeItem('fitpro_user');
  sessionStorage.removeItem('fitpro_user');
  window.location.href = '../index.html';
}

// Populate sidebar user info
function populateSidebar() {
  const u = _getStoredUser();
  if (!u) return;
  const nm = u.fullname || u.name || u.email || 'User';
  ['sidebarAvatar','topbarAvatar'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = nm.charAt(0).toUpperCase();
  });
  const nameEl = document.getElementById('sidebarName');
  const roleEl = document.getElementById('sidebarRole');
  if (nameEl) nameEl.textContent = nm;
  if (roleEl) roleEl.textContent = u.role || 'member';
}

// Mark active nav
function setActiveNav() {
  const current = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item, .sidebar-link, .nav-a').forEach(item => {
    const href = item.getAttribute('href') || '';
    if (href && href.endsWith(current)) item.classList.add('active');
    else item.classList.remove('active');
  });
}
// ============================================================
// FPAuth — Registration & Login object
// (used by register.html — was missing, causing register to fail)
// ============================================================
const FPAuth = {
  async register(userData) {
    try {
      if (!userData.email || !userData.fullname || !userData.password) {
        return { success: false, message: 'Please fill all required fields.' };
      }
      // Check if email already exists
      const existing = JSON.parse(localStorage.getItem('fitpro_users') || '[]');
      if (existing.find(u => u.email === userData.email)) {
        return { success: false, message: 'An account with this email already exists.' };
      }
      // Create user object
      const newUser = {
        id:        'u_' + Date.now(),
        fullname:  userData.fullname,
        name:      userData.fullname,
        email:     userData.email,
        password:  userData.password,
        role:      userData.role || 'user',
        age:       userData.age,
        gender:    userData.gender,
        weight:    userData.weight,
        height:    userData.height,
        activity:  userData.activity,
        goal:      userData.goal,
        level:     userData.level,
        createdAt: new Date().toISOString()
      };
      // Save to users list and set as current user
      existing.push(newUser);
      localStorage.setItem('fitpro_users', JSON.stringify(existing));
      localStorage.setItem('fitpro_user', JSON.stringify(newUser));
      return { success: true, user: newUser };
    } catch(e) {
      return { success: false, message: 'Registration failed. Please try again.' };
    }
  },

  async login(email, password) {
    try {
      const users = JSON.parse(localStorage.getItem('fitpro_users') || '[]');
      const user  = users.find(u => u.email === email && u.password === password);
      if (!user) return { success: false, message: 'Invalid email or password.' };
      localStorage.setItem('fitpro_user', JSON.stringify(user));
      return { success: true, user };
    } catch(e) {
      return { success: false, message: 'Login failed. Please try again.' };
    }
  }
};
