/* ============================================================
   FITPRO – nutrition.js
   Food database, calorie calculation, meal logging,
   photo upload handling, macro tracking.
   ============================================================ */

// ── FOOD DATABASE (extend to 200+ in production) ──────────
const FOOD_DB = [
  // FRUITS
  { name:'Banana',        emoji:'🍌', cal:89,  p:1.1, c:23,  f:0.3, fib:2.6, type:'fruit' },
  { name:'Apple',         emoji:'🍎', cal:52,  p:0.3, c:14,  f:0.2, fib:2.4, type:'fruit' },
  { name:'Orange',        emoji:'🍊', cal:47,  p:0.9, c:12,  f:0.1, fib:2.4, type:'fruit' },
  { name:'Mango',         emoji:'🥭', cal:60,  p:0.8, c:15,  f:0.4, fib:1.6, type:'fruit' },
  { name:'Strawberries',  emoji:'🍓', cal:32,  p:0.7, c:8,   f:0.3, fib:2.0, type:'fruit' },
  { name:'Watermelon',    emoji:'🍉', cal:30,  p:0.6, c:8,   f:0.2, fib:0.4, type:'fruit' },
  { name:'Grapes',        emoji:'🍇', cal:69,  p:0.7, c:18,  f:0.2, fib:0.9, type:'fruit' },
  { name:'Blueberries',   emoji:'🫐', cal:57,  p:0.7, c:14,  f:0.3, fib:2.4, type:'fruit' },
  { name:'Pineapple',     emoji:'🍍', cal:50,  p:0.5, c:13,  f:0.1, fib:1.4, type:'fruit' },
  { name:'Papaya',        emoji:'🍑', cal:43,  p:0.5, c:11,  f:0.3, fib:1.7, type:'fruit' },
  // PROTEINS
  { name:'Chicken Breast',emoji:'🍗', cal:165, p:31,  c:0,   f:3.6, fib:0,   type:'protein' },
  { name:'Egg',           emoji:'🥚', cal:155, p:13,  c:1.1, f:11,  fib:0,   type:'protein' },
  { name:'Tuna (canned)', emoji:'🐟', cal:128, p:28,  c:0,   f:1.4, fib:0,   type:'protein' },
  { name:'Salmon',        emoji:'🐠', cal:208, p:20,  c:0,   f:13,  fib:0,   type:'protein' },
  { name:'Greek Yogurt',  emoji:'🥛', cal:59,  p:10,  c:3.6, f:0.4, fib:0,   type:'dairy'   },
  { name:'Cottage Cheese',emoji:'🧀', cal:98,  p:11,  c:3.4, f:4.3, fib:0,   type:'dairy'   },
  { name:'Paneer',        emoji:'🧀', cal:265, p:18,  c:1.2, f:21,  fib:0,   type:'protein' },
  { name:'Lentils',       emoji:'🫘', cal:116, p:9,   c:20,  f:0.4, fib:8,   type:'legume'  },
  { name:'Chickpeas',     emoji:'🫛', cal:164, p:8.9, c:27,  f:2.6, fib:7.6, type:'legume'  },
  { name:'Tofu',          emoji:'🫙', cal:76,  p:8,   c:1.9, f:4.8, fib:0.3, type:'protein' },
  { name:'Beef (lean)',   emoji:'🥩', cal:250, p:26,  c:0,   f:17,  fib:0,   type:'protein' },
  { name:'Shrimp',        emoji:'🦐', cal:99,  p:24,  c:0.2, f:0.3, fib:0,   type:'protein' },
  // CARBS
  { name:'White Rice',    emoji:'🍚', cal:130, p:2.7, c:28,  f:0.3, fib:0.4, type:'carb'   },
  { name:'Brown Rice',    emoji:'🍙', cal:123, p:2.7, c:26,  f:1.0, fib:1.8, type:'carb'   },
  { name:'Oats',          emoji:'🌾', cal:389, p:17,  c:66,  f:7,   fib:10,  type:'carb'   },
  { name:'Whole Wheat Bread',emoji:'🍞', cal:247, p:13, c:41, f:4,  fib:7,   type:'carb'   },
  { name:'Pasta',         emoji:'🍝', cal:158, p:5.8, c:31,  f:0.9, fib:1.8, type:'carb'   },
  { name:'Sweet Potato',  emoji:'🍠', cal:86,  p:1.6, c:20,  f:0.1, fib:3,   type:'carb'   },
  { name:'Potato',        emoji:'🥔', cal:87,  p:1.9, c:20,  f:0.1, fib:1.8, type:'carb'   },
  { name:'Quinoa',        emoji:'🌾', cal:120, p:4.4, c:22,  f:1.9, fib:2.8, type:'carb'   },
  // VEGETABLES
  { name:'Spinach',       emoji:'🥬', cal:23,  p:2.9, c:3.6, f:0.4, fib:2.2, type:'veg'   },
  { name:'Broccoli',      emoji:'🥦', cal:34,  p:2.8, c:7,   f:0.4, fib:2.6, type:'veg'   },
  { name:'Carrot',        emoji:'🥕', cal:41,  p:0.9, c:10,  f:0.2, fib:2.8, type:'veg'   },
  { name:'Tomato',        emoji:'🍅', cal:18,  p:0.9, c:3.9, f:0.2, fib:1.2, type:'veg'   },
  { name:'Cucumber',      emoji:'🥒', cal:16,  p:0.7, c:3.6, f:0.1, fib:0.5, type:'veg'   },
  { name:'Onion',         emoji:'🧅', cal:40,  p:1.1, c:9,   f:0.1, fib:1.7, type:'veg'   },
  { name:'Bell Pepper',   emoji:'🫑', cal:31,  p:1,   c:6,   f:0.3, fib:2.1, type:'veg'   },
  { name:'Mushroom',      emoji:'🍄', cal:22,  p:3.1, c:3.3, f:0.3, fib:1,   type:'veg'   },
  // DAIRY & FATS
  { name:'Milk (full fat)',emoji:'🥛', cal:61,  p:3.2, c:4.8, f:3.3, fib:0,  type:'dairy'  },
  { name:'Almond Milk',   emoji:'🥛', cal:17,  p:0.6, c:0.6, f:1.5, fib:0.2, type:'dairy'  },
  { name:'Peanut Butter', emoji:'🥜', cal:588, p:25,  c:20,  f:50,  fib:6,   type:'fat'    },
  { name:'Almonds',       emoji:'🌰', cal:579, p:21,  c:22,  f:50,  fib:12.5, type:'fat'   },
  { name:'Avocado',       emoji:'🥑', cal:160, p:2,   c:9,   f:15,  fib:7,   type:'fat'    },
  { name:'Olive Oil',     emoji:'🫙', cal:884, p:0,   c:0,   f:100, fib:0,   type:'fat'    },
  { name:'Butter',        emoji:'🧈', cal:717, p:0.9, c:0.1, f:81,  fib:0,   type:'fat'    },
  // SNACKS / EXTRAS
  { name:'Dark Chocolate',emoji:'🍫', cal:604, p:7.8, c:46,  f:43,  fib:11,  type:'snack'  },
  { name:'Protein Bar',   emoji:'🍫', cal:200, p:20,  c:22,  f:6,   fib:3,   type:'snack'  },
  { name:'Dates',         emoji:'🫚', cal:282, p:2.5, c:75,  f:0.4, fib:8,   type:'snack'  },
  { name:'Honey',         emoji:'🍯', cal:304, p:0.3, c:82,  f:0,   fib:0.2, type:'snack'  },
  { name:'Chia Seeds',    emoji:'🌱', cal:486, p:17,  c:42,  f:31,  fib:34,  type:'fat'    },
];

// ── SEARCH FOOD ──────────────────────────────────────────
function searchFood() {
  const query   = (document.getElementById('foodSearch')?.value || '').toLowerCase().trim();
  const results = document.getElementById('foodResults');
  const defEl   = document.getElementById('foodDefault');
  if (!results) return;

  if (query.length < 2) {
    results.innerHTML = '';
    if (defEl) defEl.style.display = 'block';
    return;
  }
  if (defEl) defEl.style.display = 'none';

  const matches = FOOD_DB.filter(f =>
    f.name.toLowerCase().includes(query) || f.type.includes(query)
  );

  if (matches.length === 0) {
    results.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🔍</div><div class="empty-state-title">No results for "${query}"</div><div class="empty-state-desc">Try a different food name</div></div>`;
    return;
  }

  results.innerHTML = matches.slice(0, 12).map(f => `
    <div class="food-result-item" onclick="selectFood('${f.name}')">
      <div class="food-result-emoji">${f.emoji}</div>
      <div class="food-result-info">
        <div class="food-result-name">${f.name}</div>
        <div class="food-result-cal">${f.cal} kcal / 100g</div>
        <div class="food-result-macro">P: ${f.p}g · C: ${f.c}g · F: ${f.f}g</div>
      </div>
      <i class="bi bi-plus-circle-fill" style="color:var(--lime);font-size:1.1rem;cursor:pointer"></i>
    </div>`).join('');
}

// ── SELECT & LOG FOOD ─────────────────────────────────────
function selectFood(name) {
  const food  = FOOD_DB.find(f => f.name === name);
  if (!food) return;

  const grams  = parseFloat(document.getElementById('gramsInput')?.value) || 100;
  const meal   = document.getElementById('mealTime')?.value || 'lunch';
  const factor = grams / 100;

  const entry = {
    name:    food.name,
    emoji:   food.emoji,
    meal,
    grams,
    cal:     Math.round(food.cal * factor),
    protein: parseFloat((food.p  * factor).toFixed(1)),
    carbs:   parseFloat((food.c  * factor).toFixed(1)),
    fat:     parseFloat((food.f  * factor).toFixed(1)),
    fiber:   parseFloat((food.fib * factor).toFixed(1)),
  };

  if (typeof Storage !== 'undefined') Storage.addMealEntry(entry);

  if (typeof renderMealLog === 'function')   renderMealLog();
  if (typeof updateMacroUI === 'function')   updateMacroUI();
  if (typeof renderMacroDonut === 'function') renderMacroDonut();

  // Clear search
  const searchEl = document.getElementById('foodSearch');
  const resultsEl = document.getElementById('foodResults');
  const defEl     = document.getElementById('foodDefault');
  if (searchEl)  searchEl.value = '';
  if (resultsEl) resultsEl.innerHTML = '';
  if (defEl)     defEl.style.display = 'block';

  if (typeof showToast === 'function')
    showToast('Food Logged', `${food.name} (${grams}g) — ${entry.cal} kcal`, 'success');
}

// ── CALCULATE FROM PHOTO ──────────────────────────────────
function calcPhotoCalories() {
  const foodName = (document.getElementById('photoFoodName')?.value || '').trim().toLowerCase();
  const grams    = parseFloat(document.getElementById('photoGrams')?.value) || 100;
  if (!foodName) { alert('Please confirm the food name!'); return; }

  const found = FOOD_DB.find(f =>
    f.name.toLowerCase().includes(foodName) || foodName.includes(f.name.toLowerCase())
  );

  const resultBox = document.getElementById('photoResult');
  if (resultBox) resultBox.style.display = 'block';

  if (found) {
    const factor  = grams / 100;
    const cal     = Math.round(found.cal * factor);
    const protein = (found.p   * factor).toFixed(1);
    const carbs   = (found.c   * factor).toFixed(1);
    const fat     = (found.f   * factor).toFixed(1);

    const calEl    = document.getElementById('resultCal');
    const macroEl  = document.getElementById('resultMacros');
    if (calEl)   calEl.textContent   = `${cal} kcal`;
    if (macroEl) macroEl.textContent = `Protein: ${protein}g · Carbs: ${carbs}g · Fat: ${fat}g`;

    // Auto-log
    const meal = document.getElementById('mealTime')?.value || 'lunch';
    if (typeof Storage !== 'undefined') {
      Storage.addMealEntry({ name: found.name, emoji: found.emoji, meal, grams, cal, protein: +protein, carbs: +carbs, fat: +fat, fiber: +(found.fib * factor).toFixed(1) });
    }
    if (typeof renderMealLog === 'function') renderMealLog();
    if (typeof updateMacroUI === 'function') updateMacroUI();
    if (typeof showToast === 'function')     showToast('Meal Logged', `${found.name} — ${cal} kcal`, 'success');
  } else {
    const calEl   = document.getElementById('resultCal');
    const macroEl = document.getElementById('resultMacros');
    if (calEl)   calEl.textContent   = 'Not found';
    if (macroEl) macroEl.textContent = `"${foodName}" is not in the database. Try a different name.`;
  }
}

// ── PREVIEW PHOTO ─────────────────────────────────────────
function previewPhoto(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = document.getElementById('previewImg');
    if (img) { img.src = e.target.result; img.style.display = 'block'; }
  };
  reader.readAsDataURL(file);
}

// ── RENDER MEAL LOG ───────────────────────────────────────
function renderMealLog() {
  const container = document.getElementById('mealLog');
  if (!container) return;

  const log = typeof Storage !== 'undefined' ? Storage.getMealLog() : [];
  if (log.length === 0) {
    container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🥗</div><div class="empty-state-title">No meals logged yet</div><div class="empty-state-desc">Search for a food above to start tracking</div></div>`;
    return;
  }

  const MEALS = { breakfast: '🌅 Breakfast', lunch: '☀️ Lunch', dinner: '🌙 Dinner', snack: '🍪 Snacks' };
  let html = '';

  Object.entries(MEALS).forEach(([key, label]) => {
    const items = log.filter(i => i.meal === key);
    if (items.length === 0) return;
    const total = items.reduce((s, i) => s + i.cal, 0);
    html += `
      <div class="meal-section">
        <div class="meal-section-header">
          <span>${label}</span>
          <span style="color:var(--lime);font-weight:600">${total} kcal</span>
        </div>`;
    items.forEach(item => {
      html += `
        <div class="meal-log-item">
          <span style="font-size:1.2rem">${item.emoji || '🍽️'}</span>
          <div style="flex:1">
            <div style="font-size:.88rem;font-weight:600">${item.name} <span style="color:var(--muted);font-size:.75rem">(${item.grams}g)</span></div>
            <div style="font-size:.74rem;color:var(--muted)">P:${item.protein}g C:${item.carbs}g F:${item.fat}g</div>
          </div>
          <div style="color:var(--muted);font-size:.82rem">${item.cal} kcal</div>
          <i class="bi bi-trash3" style="color:var(--muted);cursor:pointer;font-size:.85rem" onclick="removeMeal(${item.id})"></i>
        </div>`;
    });
    html += '</div>';
  });
  container.innerHTML = html;
}

function removeMeal(id) {
  if (typeof Storage !== 'undefined') Storage.removeMealEntry(id);
  renderMealLog();
  updateMacroUI();
  if (typeof renderMacroDonut === 'function') renderMacroDonut();
}

// ── UPDATE MACRO UI BARS ──────────────────────────────────
function updateMacroUI() {
  const m       = typeof Storage !== 'undefined' ? Storage.getMacroTotals() : { cal:0, protein:0, carbs:0, fat:0, fiber:0 };
  const settings= typeof Storage !== 'undefined' ? Storage.getSettings()    : { calorieGoal: 2000 };
  const goal    = settings.calorieGoal || 2000;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const bar = (id, pct) => { const el = document.getElementById(id); if (el) el.style.width = Math.min(100, pct) + '%'; };

  set('calTotal',    m.cal);
  set('calRemain',   Math.max(0, goal - m.cal));
  set('calGoal',     goal);
  set('pVal',        Math.round(m.protein) + ' / 150g');
  set('cVal',        Math.round(m.carbs)   + ' / 250g');
  set('fVal',        Math.round(m.fat)     + ' / 65g');
  set('fibVal',      Math.round(m.fiber)   + ' / 30g');

  bar('pBar',  m.protein / 1.5);
  bar('cBar',  m.carbs   / 2.5);
  bar('fBar',  m.fat     / 0.65);
  bar('fibBar',m.fiber   / 0.3);
}

// ── LOOKUP FOOD BY NAME (for chatbot / PHP) ───────────────
function lookupFood(name, grams = 100) {
  const food = FOOD_DB.find(f => f.name.toLowerCase().includes(name.toLowerCase()));
  if (!food) return null;
  const factor = grams / 100;
  return {
    name:    food.name,
    cal:     Math.round(food.cal * factor),
    protein: parseFloat((food.p   * factor).toFixed(1)),
    carbs:   parseFloat((food.c   * factor).toFixed(1)),
    fat:     parseFloat((food.f   * factor).toFixed(1)),
    fiber:   parseFloat((food.fib * factor).toFixed(1)),
  };
}