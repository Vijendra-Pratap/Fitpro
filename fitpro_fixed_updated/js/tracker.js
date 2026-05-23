/* ============================================================
   FITPRO – tracker.js
   BMI, BMR, TDEE, Calories Burned, Weight Log, Progress.
   ============================================================ */

// ── BMI ───────────────────────────────────────────────────
function calculateBMI(weightKg, heightCm) {
  const h   = heightCm / 100;
  const bmi = weightKg / (h * h);
  let category, color;
  if      (bmi < 18.5) { category = 'Underweight'; color = '#3498db'; }
  else if (bmi < 25)   { category = 'Normal Weight'; color = '#C8F53B'; }
  else if (bmi < 30)   { category = 'Overweight';   color = '#f39c12'; }
  else                 { category = 'Obese';          color = '#e74c3c'; }
  return { bmi: parseFloat(bmi.toFixed(1)), category, color };
}

// Call from dashboard BMI card
function calcBMI() {
  const w = parseFloat(document.getElementById('bmiW')?.value);
  const h = parseFloat(document.getElementById('bmiH')?.value);
  if (!w || !h || w <= 0 || h <= 0) {
    alert('Please enter valid weight and height.'); return;
  }
  const result = calculateBMI(w, h);
  const pct    = Math.min(100, Math.max(0, ((result.bmi - 15) / 25) * 100));

  const numEl  = document.getElementById('bmiNum');
  const catEl  = document.getElementById('bmiCat');
  const fillEl = document.getElementById('bmiFill');

  if (numEl)  numEl.textContent  = result.bmi;
  if (catEl)  { catEl.textContent = result.category; catEl.style.color = result.color; }
  if (fillEl) fillEl.style.width = pct + '%';

  // Save to storage
  if (typeof Storage !== 'undefined') {
    const profile = Storage.getProfile();
    Storage.saveProfile({ ...profile, weight: w, height: h });
    Storage.addWeightEntry(w);
  }

  showToast('BMI Calculated', `Your BMI is ${result.bmi} – ${result.category}`, result.color === '#C8F53B' ? 'success' : 'info');
}

// ── BMR (Mifflin-St Jeor) ────────────────────────────────
function calculateBMR(weightKg, heightCm, age, gender) {
  if (gender === 'male')
    return Math.round((10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5);
  else
    return Math.round((10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161);
}

// ── TDEE ─────────────────────────────────────────────────
function calculateTDEE(bmr, activityFactor) {
  return Math.round(bmr * parseFloat(activityFactor));
}

// Call from dashboard TDEE card
function calcTDEE() {
  const gender   = document.getElementById('bmrGender')?.value   || 'male';
  const age      = parseFloat(document.getElementById('bmrAge')?.value);
  const weight   = parseFloat(document.getElementById('bmrW')?.value);
  const height   = parseFloat(document.getElementById('bmrH')?.value);
  const activity = document.getElementById('bmrActivity')?.value || '1.55';

  if (!age || !weight || !height) { alert('Please fill in all fields.'); return; }

  const bmr  = calculateBMR(weight, height, age, gender);
  const tdee = calculateTDEE(bmr, activity);

  const tdeeEl = document.getElementById('tdeeDisplay');
  if (tdeeEl) tdeeEl.textContent = tdee.toLocaleString();

  // Save settings
  if (typeof Storage !== 'undefined') {
    const settings = Storage.getSettings();
    Storage.saveSettings({ ...settings, calorieGoal: tdee });
    const profile = Storage.getProfile();
    Storage.saveProfile({ ...profile, age, weight, height, gender });
  }

  showToast('TDEE Calculated', `You need ~${tdee.toLocaleString()} kcal/day`, 'success');
}

// ── CALORIES BURNED ───────────────────────────────────────
const MET_VALUES = {
  running: 9.8,   cycling: 7.5,   swimming: 8.0,
  weightlifting: 6.0,  yoga: 3.0,  walking: 3.5,
  hiit: 10.0,    jumping_jacks: 8.0, plank: 4.0,
  pushups: 5.0,  squats: 5.5,    burpees: 8.5,
  rowing: 7.0,   elliptical: 5.0,  dancing: 5.5,
  boxing: 9.0,   basketball: 8.0,  football: 8.0,
};

function estimateCaloriesBurned(exercise, durationMinutes, weightKg) {
  const met = MET_VALUES[exercise.toLowerCase().replace(/\s+/g, '_')] || 5.0;
  return Math.round(met * weightKg * (durationMinutes / 60));
}

// ── WEIGHT LOG PAGE ───────────────────────────────────────
function renderWeightLog() {
  const log    = typeof Storage !== 'undefined' ? Storage.getWeightLog() : [];
  const tbody  = document.getElementById('weightLogTable');
  const emptyEl = document.getElementById('weightLogEmpty');
  if (!tbody) return;

  if (log.length === 0) {
    tbody.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'block';
    return;
  }
  if (emptyEl) emptyEl.style.display = 'none';

  // Sort newest first
  const sorted = [...log].sort((a, b) => b.ts - a.ts);
  const first  = sorted[sorted.length - 1]?.weight || 0;
  const latest = sorted[0]?.weight || 0;
  const diff   = (latest - first).toFixed(1);
  const arrow  = diff > 0 ? '▲' : diff < 0 ? '▼' : '—';

  tbody.innerHTML = sorted.map((entry, i) => `
    <tr>
      <td>${entry.date}</td>
      <td><strong>${entry.weight} kg</strong></td>
      <td style="color:${diff < 0 ? '#2ecc71' : '#e74c3c'}">${i === sorted.length - 1 ? '—' : (entry.weight - sorted[i + 1]?.weight || 0).toFixed(1) + ' kg'}</td>
      <td><span class="badge-lime">${i === 0 ? 'Latest' : ''}</span></td>
    </tr>`).join('');

  const summaryEl = document.getElementById('weightSummary');
  if (summaryEl)
    summaryEl.innerHTML = `Started: <strong>${first} kg</strong> &nbsp;|&nbsp; Current: <strong>${latest} kg</strong> &nbsp;|&nbsp; Change: <strong style="color:${diff<=0?'#2ecc71':'#e74c3c'}">${arrow} ${Math.abs(diff)} kg</strong>`;
}

function logWeight() {
  const val = parseFloat(document.getElementById('newWeight')?.value);
  if (!val || val < 20 || val > 300) { alert('Enter a valid weight (20–300 kg)'); return; }
  if (typeof Storage !== 'undefined') {
    Storage.addWeightEntry(val);
    renderWeightLog();
    if (typeof renderWeightChart === 'function') renderWeightChart();
    showToast('Weight Logged', `${val} kg recorded for today`, 'success');
  }
  const inp = document.getElementById('newWeight');
  if (inp) inp.value = '';
}

// ── WORKOUT CHECKLIST (Dashboard) ────────────────────────
const DAILY_WORKOUTS = [
  { name: 'Push-ups',     sets: '3 × 15 reps',  muscle: 'Chest',   cal: 40 },
  { name: 'Squats',       sets: '4 × 12 reps',  muscle: 'Legs',    cal: 60 },
  { name: 'Plank',        sets: '3 × 60 sec',   muscle: 'Core',    cal: 30 },
  { name: 'Pull-ups',     sets: '3 × 8 reps',   muscle: 'Back',    cal: 50 },
  { name: 'Lunges',       sets: '3 × 12 each',  muscle: 'Glutes',  cal: 45 },
  { name: 'Dumbbell Curl',sets: '3 × 12 reps',  muscle: 'Biceps',  cal: 35 },
];

function renderWorkoutChecklist() {
  const container = document.getElementById('workoutChecklist');
  if (!container) return;
  const done = typeof Storage !== 'undefined'
    ? Storage.get('today_checked_' + Storage.getTodayKey(), [])
    : [];

  container.innerHTML = DAILY_WORKOUTS.map((w, i) => `
    <div class="workout-item" id="wi${i}">
      <div class="workout-num">${i + 1}</div>
      <div class="workout-info">
        <div class="workout-name">${w.name}</div>
        <div class="workout-sets">${w.sets} · ${w.muscle}</div>
      </div>
      <div class="workout-check ${done.includes(i) ? 'done' : ''}"
           onclick="toggleWorkoutItem(${i})"
           id="wc${i}">
        ${done.includes(i) ? '<i class="bi bi-check" style="font-size:.85rem"></i>' : ''}
      </div>
    </div>`).join('');
}

function toggleWorkoutItem(i) {
  const key  = 'today_checked_' + Storage.getTodayKey();
  let done   = Storage.get(key, []);
  const isDone = done.includes(i);
  done        = isDone ? done.filter(x => x !== i) : [...done, i];
  Storage.set(key, done);

  // Log calories
  const w = DAILY_WORKOUTS[i];
  if (!isDone) {
    const profile = Storage.getProfile();
    const cal     = w.cal;
    const log     = Storage.getWorkoutLog();
    const entry   = { name: w.name, sets: w.sets, calBurned: cal, date: Storage.getTodayKey() };
    if (!log.find(e => e.name === w.name)) Storage.logWorkout(entry);
  }

  renderWorkoutChecklist();
  loadDashboardStats();
}
