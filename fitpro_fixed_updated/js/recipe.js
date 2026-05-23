/* ============================================================
   FITPRO – recipe.js
   Healthy recipes, smoothie builder, meal categories,
   recipe filtering, and nutritional summaries.
   ============================================================ */

// ── RECIPE DATABASE ───────────────────────────────────────
const RECIPES = [
  // SMOOTHIES
  {
    id: 'sm1', name: 'Post-Workout Power Shake', category: 'smoothie', diet: 'veg',
    prepTime: '5 min', calories: 380, protein: 35, emoji: '💪',
    ingredients: ['1 banana', '1 cup milk', '1 scoop protein powder', '1 tbsp peanut butter', 'Handful of ice'],
    steps: ['Add banana and milk to blender', 'Add protein powder and peanut butter', 'Add ice cubes', 'Blend 60 seconds until smooth', 'Pour and drink immediately post-workout'],
    tips: 'Consume within 30 minutes after workout for best muscle recovery.',
  },
  {
    id: 'sm2', name: 'Green Detox Smoothie', category: 'smoothie', diet: 'veg',
    prepTime: '5 min', calories: 220, protein: 8, emoji: '🌿',
    ingredients: ['1 banana', '1 cup baby spinach', '200ml almond milk', '1 tbsp chia seeds', '½ tsp ginger'],
    steps: ['Add spinach and almond milk first', 'Add banana and chia seeds', 'Add fresh ginger', 'Blend 90 seconds', 'Pour over ice and enjoy'],
    tips: 'Best drunk in the morning for a metabolic boost.',
  },
  {
    id: 'sm3', name: 'Berry Protein Blast', category: 'smoothie', diet: 'veg',
    prepTime: '5 min', calories: 280, protein: 22, emoji: '🍓',
    ingredients: ['1 cup mixed berries', '200g Greek yogurt', '1 tbsp honey', '100ml milk', '1 scoop protein powder'],
    steps: ['Combine all ingredients in blender', 'Blend 60 seconds', 'Add milk to adjust consistency', 'Serve immediately'],
    tips: 'Frozen berries work great and make it naturally thick.',
  },
  {
    id: 'sm4', name: 'Mango Tropical Energy', category: 'smoothie', diet: 'veg',
    prepTime: '5 min', calories: 240, protein: 5, emoji: '🥭',
    ingredients: ['1 cup mango chunks', '½ banana', '200ml coconut water', '1 tbsp lime juice', 'Mint leaves'],
    steps: ['Add all ingredients to blender', 'Blend until smooth', 'Garnish with mint', 'Serve chilled'],
    tips: 'Rich in Vitamin C and electrolytes — great pre-workout.',
  },
  // BREAKFAST
  {
    id: 'br1', name: 'High Protein Overnight Oats', category: 'breakfast', diet: 'veg',
    prepTime: '5 min + overnight', calories: 420, protein: 28, emoji: '🌾',
    ingredients: ['1 cup rolled oats', '200g Greek yogurt', '200ml milk', '1 tbsp honey', '100g mixed berries', '1 tbsp chia seeds'],
    steps: ['Mix oats, yogurt, and milk in a jar', 'Stir in honey and chia seeds', 'Seal and refrigerate overnight', 'Top with fresh berries in the morning', 'Add nuts for extra protein if desired'],
    tips: 'Prep 3-4 jars at once for the whole week.',
  },
  {
    id: 'br2', name: 'Egg & Veggie Scramble', category: 'breakfast', diet: 'veg',
    prepTime: '10 min', calories: 320, protein: 24, emoji: '🍳',
    ingredients: ['3 eggs', '½ cup spinach', '¼ bell pepper', '¼ onion', '1 tsp olive oil', 'Salt, pepper, turmeric'],
    steps: ['Heat oil in pan over medium heat', 'Sauté onion and pepper 2 minutes', 'Add spinach, cook 1 minute', 'Beat eggs and pour in', 'Scramble gently, season and serve'],
    tips: 'Add feta cheese for extra flavor and calcium.',
  },
  // LUNCH
  {
    id: 'lu1', name: 'Grilled Chicken Salad', category: 'lunch', diet: 'non-veg',
    prepTime: '20 min', calories: 380, protein: 40, emoji: '🥗',
    ingredients: ['150g chicken breast', '2 cups mixed greens', '½ avocado', '10 cherry tomatoes', '2 tbsp olive oil', 'Lemon juice, salt, pepper'],
    steps: ['Season chicken with salt, pepper', 'Grill 6-7 min each side until cooked', 'Let rest 5 minutes, then slice', 'Toss greens with olive oil and lemon', 'Top with chicken, avocado, tomatoes'],
    tips: 'Marinate chicken overnight for extra flavor.',
  },
  {
    id: 'lu2', name: 'Lentil & Veggie Bowl', category: 'lunch', diet: 'veg',
    prepTime: '25 min', calories: 350, protein: 18, emoji: '🫘',
    ingredients: ['1 cup cooked lentils', '½ cup brown rice', '1 cup roasted vegetables', '1 tbsp tahini', 'Lemon juice, cumin, garlic'],
    steps: ['Cook lentils and rice separately', 'Roast veggies at 200°C for 20 min', 'Mix tahini with lemon and garlic', 'Assemble bowl with all components', 'Drizzle tahini dressing'],
    tips: 'Perfect meal prep — keeps 4 days in fridge.',
  },
  // DINNER
  {
    id: 'di1', name: 'Baked Salmon with Veggies', category: 'dinner', diet: 'non-veg',
    prepTime: '30 min', calories: 450, protein: 38, emoji: '🐠',
    ingredients: ['200g salmon fillet', '1 cup broccoli', '1 sweet potato', '2 tbsp olive oil', 'Garlic, lemon, herbs'],
    steps: ['Preheat oven to 200°C', 'Cube sweet potato and toss with oil', 'Roast potato 15 min', 'Add broccoli and salmon to tray', 'Season salmon with garlic and lemon', 'Bake 15 more minutes'],
    tips: 'Rich in omega-3s — great for muscle recovery.',
  },
  {
    id: 'di2', name: 'Paneer Tikka Bowl', category: 'dinner', diet: 'veg',
    prepTime: '30 min', calories: 480, protein: 28, emoji: '🧀',
    ingredients: ['200g paneer', '1 cup Greek yogurt', 'Tikka spices', '1 cup basmati rice', 'Salad and mint chutney'],
    steps: ['Marinate paneer in yogurt + spices 30 min', 'Grill or bake until golden', 'Cook rice', 'Serve paneer over rice with salad'],
    tips: 'One of the highest protein vegetarian meals.',
  },
  // SNACKS
  {
    id: 'sn1', name: 'Peanut Butter Energy Balls', category: 'snack', diet: 'veg',
    prepTime: '15 min + chill', calories: 120, protein: 5, emoji: '⚡',
    ingredients: ['1 cup rolled oats', '½ cup peanut butter', '3 tbsp honey', '2 tbsp chia seeds', '½ cup dark chocolate chips'],
    steps: ['Mix all ingredients in bowl', 'Refrigerate 30 minutes', 'Roll into 12 balls', 'Store in fridge up to 1 week'],
    tips: 'Perfect pre-workout snack — make a batch Sunday.',
  },
];

// ── SMOOTHIE INGREDIENTS DATABASE ────────────────────────
const SMOOTHIE_INGREDIENTS = [
  { id:'banana',     name:'Banana',         emoji:'🍌', cal:89,  p:1.1, c:23,  f:0.3, unit:'1 medium',  grams:120, cat:'fruit'   },
  { id:'strawberry', name:'Strawberries',   emoji:'🍓', cal:32,  p:0.7, c:8,   f:0.3, unit:'1 cup',     grams:150, cat:'fruit'   },
  { id:'mango',      name:'Mango',          emoji:'🥭', cal:60,  p:0.8, c:15,  f:0.4, unit:'1 cup',     grams:165, cat:'fruit'   },
  { id:'blueberry',  name:'Blueberries',    emoji:'🫐', cal:57,  p:0.7, c:14,  f:0.3, unit:'1 cup',     grams:150, cat:'fruit'   },
  { id:'pineapple',  name:'Pineapple',      emoji:'🍍', cal:50,  p:0.5, c:13,  f:0.1, unit:'1 cup',     grams:165, cat:'fruit'   },
  { id:'spinach',    name:'Spinach',        emoji:'🥬', cal:23,  p:2.9, c:3.6, f:0.4, unit:'1 cup',     grams:30,  cat:'veggie'  },
  { id:'kale',       name:'Kale',           emoji:'🥦', cal:49,  p:4.3, c:8.8, f:0.9, unit:'1 cup',     grams:67,  cat:'veggie'  },
  { id:'avocado',    name:'Avocado',        emoji:'🥑', cal:160, p:2,   c:9,   f:15,  unit:'½ avocado', grams:75,  cat:'veggie'  },
  { id:'greekYog',   name:'Greek Yogurt',   emoji:'🥛', cal:59,  p:10,  c:3.6, f:0.4, unit:'1 cup',     grams:245, cat:'protein' },
  { id:'whey',       name:'Protein Powder', emoji:'🧪', cal:120, p:25,  c:3,   f:1.5, unit:'1 scoop',   grams:30,  cat:'protein' },
  { id:'almondMilk', name:'Almond Milk',    emoji:'🥛', cal:17,  p:0.6, c:0.6, f:1.5, unit:'1 cup',     grams:240, cat:'liquid'  },
  { id:'coconutWater',name:'Coconut Water', emoji:'🥥', cal:46,  p:1.7, c:9,   f:0.5, unit:'1 cup',     grams:240, cat:'liquid'  },
  { id:'oatMilk',    name:'Oat Milk',       emoji:'🌾', cal:120, p:3,   c:23,  f:2.5, unit:'1 cup',     grams:240, cat:'liquid'  },
  { id:'peanutButter',name:'Peanut Butter', emoji:'🥜', cal:94,  p:4,   c:3.2, f:8,   unit:'1 tbsp',    grams:16,  cat:'nut'     },
  { id:'chia',       name:'Chia Seeds',     emoji:'🌱', cal:486, p:17,  c:42,  f:31,  unit:'1 tbsp',    grams:10,  cat:'nut'     },
  { id:'honey',      name:'Honey',          emoji:'🍯', cal:304, p:0.3, c:82,  f:0,   unit:'1 tsp',     grams:7,   cat:'boost'   },
  { id:'cocoa',      name:'Cocoa Powder',   emoji:'🍫', cal:228, p:20,  c:57,  f:14,  unit:'1 tbsp',    grams:7,   cat:'boost'   },
  { id:'oats',       name:'Rolled Oats',    emoji:'🌾', cal:389, p:17,  c:66,  f:7,   unit:'¼ cup',     grams:20,  cat:'boost'   },
  { id:'ice',        name:'Ice',            emoji:'🧊', cal:0,   p:0,   c:0,   f:0,   unit:'handful',   grams:0,   cat:'boost'   },
];

const SMOOTHIE_PRESETS = {
  powerup:   ['banana','whey','peanutButter','almondMilk','oats'],
  fat:       ['spinach','avocado','coconutWater','chia'],
  green:     ['spinach','kale','banana','oatMilk','chia'],
  morning:   ['banana','mango','coconutWater','honey'],
  recovery:  ['banana','greekYog','blueberry','honey','almondMilk'],
  vegan:     ['spinach','banana','almondMilk','chia','oats'],
};

// ── FILTER RECIPES ────────────────────────────────────────
function filterRecipes(category, el) {
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  if (el) el.classList.add('active');
  renderRecipes(category);
}

function renderRecipes(category = 'all') {
  const grid = document.getElementById('recipeGrid');
  if (!grid) return;

  const filtered = category === 'all'
    ? RECIPES
    : RECIPES.filter(r => r.category === category || r.diet === category);

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🍽️</div><div class="empty-state-title">No recipes found</div></div>';
    return;
  }

  grid.innerHTML = filtered.map(r => `
    <div class="recipe-card" onclick="openRecipe('${r.id}')">
      <div class="recipe-thumb">${r.emoji}</div>
      <div class="recipe-body">
        <div class="recipe-tags">
          <span class="ex-tag tag-muscle">${r.category}</span>
          <span class="ex-tag tag-level">${r.diet}</span>
          <span class="ex-tag tag-equip">${r.prepTime}</span>
        </div>
        <div class="recipe-name">${r.name}</div>
        <div class="recipe-macros">
          <span>🔥 ${r.calories} kcal</span>
          <span>💪 ${r.protein}g protein</span>
        </div>
      </div>
    </div>`).join('');
}

function openRecipe(id) {
  const recipe = RECIPES.find(r => r.id === id);
  if (!recipe) return;

  const modal = document.getElementById('recipeModal');
  if (!modal) return;

  document.getElementById('modalRecipeName').textContent    = recipe.name;
  document.getElementById('modalRecipeEmoji').textContent   = recipe.emoji;
  document.getElementById('modalRecipeCal').textContent     = recipe.calories;
  document.getElementById('modalRecipeProtein').textContent = recipe.protein;
  document.getElementById('modalRecipeTime').textContent    = recipe.prepTime;
  document.getElementById('modalIngredients').innerHTML     = recipe.ingredients.map(i => `<li>${i}</li>`).join('');
  document.getElementById('modalSteps').innerHTML           = recipe.steps.map((s, i) => `<li><strong>Step ${i+1}:</strong> ${s}</li>`).join('');
  document.getElementById('modalTips').textContent          = recipe.tips || '';

  new bootstrap.Modal(modal).show();
}

// ── SMOOTHIE BUILDER ──────────────────────────────────────
let selectedSmoothieItems = [];

function toggleSmoothieIng(id) {
  if (selectedSmoothieItems.includes(id)) {
    selectedSmoothieItems = selectedSmoothieItems.filter(s => s !== id);
  } else {
    selectedSmoothieItems.push(id);
  }
  renderSmoothieIngredients();
  updateSmoothieSummary();
}

function renderSmoothieIngredients(cat = 'all') {
  const grid = document.getElementById('smoothieIngGrid');
  if (!grid) return;
  const items = cat === 'all' ? SMOOTHIE_INGREDIENTS : SMOOTHIE_INGREDIENTS.filter(i => i.cat === cat);
  grid.innerHTML = items.map(ing => `
    <div class="ing-card ${selectedSmoothieItems.includes(ing.id) ? 'selected' : ''}"
         onclick="toggleSmoothieIng('${ing.id}')">
      <div style="font-size:1.8rem">${ing.emoji}</div>
      <div style="flex:1">
        <div style="font-size:.85rem;font-weight:600">${ing.name}</div>
        <div style="font-size:.72rem;color:var(--lime)">${Math.round(ing.cal * ing.grams / 100)} cal</div>
        <div style="font-size:.68rem;color:var(--muted)">${ing.unit}</div>
      </div>
      <i class="bi bi-check2-circle" style="color:var(--lime);opacity:${selectedSmoothieItems.includes(ing.id)?1:0}"></i>
    </div>`).join('');
}

function updateSmoothieSummary() {
  const items = selectedSmoothieItems.map(id => SMOOTHIE_INGREDIENTS.find(i => i.id === id)).filter(Boolean);
  const totals = items.reduce((acc, ing) => {
    const factor = ing.grams / 100;
    return { cal: acc.cal + ing.cal * factor, p: acc.p + ing.p * factor, c: acc.c + ing.c * factor, f: acc.f + ing.f * factor };
  }, { cal: 0, p: 0, c: 0, f: 0 });

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('smoothieCal',  Math.round(totals.cal));
  set('smoothieProt', Math.round(totals.p) + 'g');
  set('smoothieCarb', Math.round(totals.c) + 'g');
  set('smoothieFat',  Math.round(totals.f) + 'g');
}

function loadSmoothiePreset(preset) {
  selectedSmoothieItems = [...(SMOOTHIE_PRESETS[preset] || [])];
  renderSmoothieIngredients();
  updateSmoothieSummary();
}

function saveSmoothieToLog() {
  if (selectedSmoothieItems.length === 0) { alert('Add some ingredients first!'); return; }
  const items  = selectedSmoothieItems.map(id => SMOOTHIE_INGREDIENTS.find(i => i.id === id)).filter(Boolean);
  const totals = items.reduce((acc, ing) => {
    const f = ing.grams / 100;
    return { cal: acc.cal + Math.round(ing.cal*f), p: +(acc.p + ing.p*f).toFixed(1), c: +(acc.c + ing.c*f).toFixed(1), f: +(acc.f + ing.f*f).toFixed(1) };
  }, { cal: 0, p: 0, c: 0, f: 0 });

  if (typeof Storage !== 'undefined') {
    Storage.addMealEntry({ name: 'Custom Smoothie 🥤', emoji: '🥤', meal: 'snack', grams: 400, cal: totals.cal, protein: totals.p, carbs: totals.c, fat: totals.f, fiber: 0 });
  }
  if (typeof showToast === 'function') showToast('Smoothie Saved! 🥤', `${totals.cal} kcal logged to meal diary`, 'success');
}