/* ============================================================
   FITPRO – charts.js
   All Chart.js graph functions used across the app.
   ============================================================ */

// ── SHARED CHART DEFAULTS ────────────────────────────────
Chart.defaults.color          = '#606060';
Chart.defaults.borderColor    = '#232323';
Chart.defaults.font.family    = 'DM Sans';

const CHART_COLORS = {
  lime:   '#C8F53B',
  blue:   '#3498db',
  orange: '#f39c12',
  red:    '#e74c3c',
  green:  '#2ecc71',
  purple: '#9b59b6',
};

// ── WEIGHT PROGRESS CHART ────────────────────────────────
let weightChartInstance = null;

function renderWeightChart() {
  const ctx = document.getElementById('weightChart');
  if (!ctx) return;

  const log = typeof Storage !== 'undefined' ? Storage.getWeightLog() : [];

  let labels, weights;
  if (log.length >= 2) {
    const sorted = [...log].sort((a, b) => a.ts - b.ts).slice(-12);
    labels  = sorted.map(e => e.date);
    weights = sorted.map(e => e.weight);
  } else {
    // Demo data
    labels  = ['Jan 1','Jan 8','Jan 15','Jan 22','Jan 29','Feb 5','Feb 12','Feb 19','Feb 24'];
    weights = [82, 81.5, 81, 80.2, 79.8, 79.5, 78.8, 78.3, 77.9];
  }

  if (weightChartInstance) weightChartInstance.destroy();

  weightChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Weight (kg)',
        data:  weights,
        borderColor:     CHART_COLORS.lime,
        backgroundColor: 'rgba(200,245,59,0.07)',
        tension: 0.4, fill: true,
        pointBackgroundColor: CHART_COLORS.lime,
        pointRadius: 4, pointHoverRadius: 7,
        borderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#161616', borderColor: '#232323', borderWidth: 1,
          titleColor: '#F0F0EB', bodyColor: '#606060',
          callbacks: { label: ctx => ` ${ctx.parsed.y} kg` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#606060', font: { size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#606060', font: { size: 10 } }, beginAtZero: false }
      }
    }
  });
}

// ── MACRO DONUT CHART ────────────────────────────────────
let macroChartInstance = null;

function renderMacroDonut() {
  const ctx = document.getElementById('macroChart');
  if (!ctx) return;

  const m = typeof Storage !== 'undefined'
    ? Storage.getMacroTotals()
    : { protein: 45, carbs: 120, fat: 30, cal: 930 };

  const calGoal = typeof Storage !== 'undefined'
    ? Storage.getSettings().calorieGoal : 2000;
  const remaining = Math.max(0, calGoal - m.cal);

  if (macroChartInstance) macroChartInstance.destroy();

  macroChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Protein', 'Carbs', 'Fat', 'Remaining'],
      datasets: [{
        data: [m.protein * 4, m.carbs * 4, m.fat * 9, remaining],
        backgroundColor: [CHART_COLORS.blue, CHART_COLORS.orange, CHART_COLORS.red, '#1e1e1e'],
        borderWidth: 0, hoverOffset: 4,
      }]
    },
    options: {
      responsive: true, cutout: '76%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#161616', borderColor: '#232323', borderWidth: 1,
          titleColor: '#F0F0EB', bodyColor: '#606060',
        }
      }
    }
  });

  // Update macro pill labels
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = Math.round(val); };
  setEl('mP', m.protein);
  setEl('mC', m.carbs);
  setEl('mF', m.fat);
}

// ── CALORIE BAR CHART (weekly) ────────────────────────────
function renderCalorieBarChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const days    = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const burned  = [320, 0, 480, 250, 600, 0, 410];  // demo
  const consumed= [1800, 2100, 1950, 1700, 2200, 2400, 1600]; // demo

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: days,
      datasets: [
        {
          label: 'Consumed',
          data: consumed,
          backgroundColor: 'rgba(52,152,219,0.25)',
          borderColor: CHART_COLORS.blue,
          borderWidth: 1, borderRadius: 6,
        },
        {
          label: 'Burned',
          data: burned,
          backgroundColor: 'rgba(200,245,59,0.25)',
          borderColor: CHART_COLORS.lime,
          borderWidth: 1, borderRadius: 6,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#606060', font: { size: 11 } } } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#606060' } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#606060' }, beginAtZero: true }
      }
    }
  });
}

// ── PROGRESS LINE CHART (multiple metrics) ────────────────
function renderProgressChart(canvasId, labels, datasets) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: { labels, datasets: datasets.map(d => ({
      ...d,
      tension: 0.4, fill: false,
      pointRadius: 4, pointHoverRadius: 6, borderWidth: 2,
    }))},
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#606060', font: { size: 11 } } } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#606060', font: { size: 10 } } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#606060', font: { size: 10 } }, beginAtZero: false }
      }
    }
  });
}

// ── HABIT RADAR CHART ────────────────────────────────────
function renderHabitRadar(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const streaks = typeof Storage !== 'undefined' ? Storage.getAllStreaks() : {};

  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Workout', 'Water', 'Sleep', 'Diet', 'Meditation'],
      datasets: [{
        label: 'Your Streaks',
        data: [
          Math.min(streaks.workout   || 0, 30),
          Math.min(streaks.water     || 0, 30),
          Math.min(streaks.sleep     || 0, 30),
          Math.min(streaks.diet      || 0, 30),
          Math.min(streaks.meditation|| 0, 30),
        ],
        backgroundColor: 'rgba(200,245,59,0.12)',
        borderColor: CHART_COLORS.lime,
        pointBackgroundColor: CHART_COLORS.lime,
        borderWidth: 2, pointRadius: 4,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          grid:       { color: 'rgba(255,255,255,0.06)' },
          ticks:      { color: '#606060', backdropColor: 'transparent', stepSize: 5 },
          pointLabels:{ color: '#909090', font: { size: 11 } },
          min: 0, max: 30,
        }
      }
    }
  });
}

// ── NUTRITION PIE ────────────────────────────────────────
function renderNutritionPie(canvasId, data) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: data.map(d => d.label),
      datasets: [{
        data:  data.map(d => d.value),
        backgroundColor: [CHART_COLORS.lime, CHART_COLORS.blue, CHART_COLORS.orange, CHART_COLORS.red, CHART_COLORS.green],
        borderWidth: 0, hoverOffset: 4,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#606060', font: { size: 11 } } } }
    }
  });
}

// ── BMI GAUGE ────────────────────────────────────────────
function renderBMIGauge(canvasId, bmiValue) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  const clamped = Math.min(40, Math.max(15, bmiValue));
  const pct     = (clamped - 15) / 25;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: [pct, 1 - pct],
        backgroundColor: [
          bmiValue < 18.5 ? CHART_COLORS.blue :
          bmiValue < 25   ? CHART_COLORS.lime  :
          bmiValue < 30   ? CHART_COLORS.orange : CHART_COLORS.red,
          '#1e1e1e'
        ],
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true, cutout: '80%', circumference: 180, rotation: -90,
      plugins: { legend: { display: false }, tooltip: { enabled: false } }
    }
  });
}