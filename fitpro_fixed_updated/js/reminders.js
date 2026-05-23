/* ============================================================
   FITPRO – reminders.js
   Browser notifications, workout reminders, water reminders,
   motivational quotes, and daily check-ins.
   ============================================================ */

// ── REQUEST PERMISSION ────────────────────────────────────
async function requestNotificationPermission() {
  if (!('Notification' in window)) return false;
  if (Notification.permission === 'granted') return true;
  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return false;
}

// ── SEND NOTIFICATION ─────────────────────────────────────
function sendNotification(title, body, icon = '/assets/icons/logo.png') {
  if (Notification.permission !== 'granted') return;
  try {
    new Notification(title, { body, icon });
  } catch (e) {
    console.warn('Notification error:', e);
  }
}

// ── SCHEDULE WORKOUT REMINDER ─────────────────────────────
let workoutReminderInterval = null;

function scheduleWorkoutReminder(hour = 7, minute = 0) {
  if (workoutReminderInterval) clearInterval(workoutReminderInterval);
  workoutReminderInterval = setInterval(() => {
    const now = new Date();
    if (now.getHours() === hour && now.getMinutes() === minute) {
      sendNotification('🏋️ Workout Time!', 'Your scheduled workout is ready. Let\'s crush it!');
    }
  }, 60_000);
}

// ── WATER REMINDERS ───────────────────────────────────────
let waterReminderInterval = null;

function startWaterReminder(intervalHours = 2) {
  if (waterReminderInterval) clearInterval(waterReminderInterval);
  waterReminderInterval = setInterval(() => {
    const water = typeof Storage !== 'undefined' ? Storage.getWater() : 0;
    if (water < 8) {
      sendNotification('💧 Hydration Check!', `You've had ${water} glasses so far. Stay hydrated — aim for 8!`);
    }
  }, intervalHours * 60 * 60 * 1000);
}

function stopWaterReminder() {
  if (waterReminderInterval) clearInterval(waterReminderInterval);
}

// ── MEAL REMINDERS ────────────────────────────────────────
const MEAL_TIMES = [
  { hour: 8,  minute: 0,  label: 'Breakfast' },
  { hour: 13, minute: 0,  label: 'Lunch'     },
  { hour: 19, minute: 0,  label: 'Dinner'    },
];

let mealReminderInterval = null;

function startMealReminders() {
  if (mealReminderInterval) clearInterval(mealReminderInterval);
  mealReminderInterval = setInterval(() => {
    const now  = new Date();
    const meal = MEAL_TIMES.find(m => m.hour === now.getHours() && m.minute === now.getMinutes());
    if (meal) {
      sendNotification(`🍽️ ${meal.label} Time!`, `Don\'t forget to log your ${meal.label.toLowerCase()} in FitPro!`);
    }
  }, 60_000);
}

// ── MOTIVATIONAL QUOTES ───────────────────────────────────
const MOTIVATIONAL_QUOTES = [
  'The only bad workout is the one that didn\'t happen!',
  'Your body can stand almost anything. It\'s your mind you have to convince.',
  'Sweat now, shine later.',
  'Small progress is still progress. Keep going!',
  'Be stronger than your excuses.',
  'Success is the sum of small efforts repeated daily.',
  'The pain you feel today is the strength you feel tomorrow.',
  'Don\'t wish for a good body. Work for it.',
  'You don\'t have to be extreme. Just be consistent.',
  'Every rep is a step closer to your goal.',
  'Push yourself — no one else is going to do it for you.',
  'You are one workout away from a good mood.',
];

function sendDailyMotivation() {
  const quote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
  sendNotification('🌟 Daily Motivation', quote);
}

function scheduleDailyMotivation(hour = 9, minute = 0) {
  setInterval(() => {
    const now = new Date();
    if (now.getHours() === hour && now.getMinutes() === minute) {
      sendDailyMotivation();
    }
  }, 60_000);
}

// ── IN-APP NOTIFICATION BANNER ────────────────────────────
function showInAppReminder(message, type = 'info') {
  const colors = { info: '#3498db', success: '#C8F53B', warn: '#f39c12', danger: '#e74c3c' };
  const banner = document.createElement('div');
  banner.style.cssText = `
    position:fixed;top:0;left:0;right:0;z-index:9999;
    background:${colors[type] || colors.info};color:#0A0A0A;
    padding:12px 20px;text-align:center;font-weight:600;
    font-family:'DM Sans',sans-serif;font-size:.9rem;
    display:flex;align-items:center;justify-content:center;gap:12px;
    box-shadow:0 2px 20px rgba(0,0,0,.3);
  `;
  banner.innerHTML = `${message}<span style="cursor:pointer;margin-left:12px;opacity:.7" onclick="this.parentElement.remove()">✕</span>`;
  document.body.prepend(banner);
  setTimeout(() => banner.remove(), 5000);
}

// ── REST DAY NOTIFICATION ─────────────────────────────────
function checkRestDayReminder() {
  if (typeof Storage === 'undefined') return;
  const workoutsThisWeek = Storage.getWeeklyWorkoutCount();
  if (workoutsThisWeek >= 5) {
    const lastRest = Storage.get('last_rest_day');
    const today    = Storage.getTodayKey();
    if (lastRest !== today) {
      sendNotification('😴 Rest Day Recommended!', `You\'ve worked out ${workoutsThisWeek} days this week. Consider taking a rest day for recovery!`);
    }
  }
}

// ── STREAK REMINDER ───────────────────────────────────────
function checkStreakReminder() {
  if (typeof Storage === 'undefined') return;
  const streak = Storage.getStreak('workout');
  if (streak >= 6) {
    sendNotification(`🔥 ${streak}-Day Streak!`, 'Amazing consistency! Don\'t break your streak today. Keep it up!');
  }
}

// ── INIT ALL REMINDERS ────────────────────────────────────
async function initReminders() {
  const granted = await requestNotificationPermission();
  if (!granted) return;

  const settings = typeof Storage !== 'undefined' ? Storage.getSettings() : {};
  if (settings.notifications !== false) {
    startWaterReminder(2);
    startMealReminders();
    scheduleWorkoutReminder(7, 0);
    scheduleDailyMotivation(9, 0);
    setTimeout(checkRestDayReminder, 3000);
    setTimeout(checkStreakReminder, 5000);
  }
}

document.addEventListener('DOMContentLoaded', initReminders);