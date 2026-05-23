// ============================================================
// rewards.js — FitPro Rewards, XP & Habit Checker
// ============================================================

// Mark a habit as done for today
function markHabitDone(userId, habitKey) {
  const today = new Date().toISOString().split('T')[0];
  const key   = 'fitpro_habit_checks';
  let checks  = {};
  try { checks = JSON.parse(localStorage.getItem(key) || '{}'); } catch(e) {}
  if (!checks[userId]) checks[userId] = {};
  if (!checks[userId][today]) checks[userId][today] = [];
  if (!checks[userId][today].includes(habitKey)) {
    checks[userId][today].push(habitKey);
  }
  localStorage.setItem(key, JSON.stringify(checks));
  awardXP(userId, 10); // 10 XP per habit completion
}

// Award XP to a user
function awardXP(userId, points) {
  const key = 'fitpro_xp';
  let xpData = {};
  try { xpData = JSON.parse(localStorage.getItem(key) || '{}'); } catch(e) {}
  xpData[userId] = (xpData[userId] || 0) + points;
  localStorage.setItem(key, JSON.stringify(xpData));
  return xpData[userId];
}

// Get user XP
function getUserXP(userId) {
  try {
    const xpData = JSON.parse(localStorage.getItem('fitpro_xp') || '{}');
    return xpData[userId] || 0;
  } catch(e) { return 0; }
}

// Calculate streak (consecutive days with at least one habit)
function getUserStreak(userId) {
  try {
    const checks = JSON.parse(localStorage.getItem('fitpro_habit_checks') || '{}');
    const userChecks = checks[userId] || {};
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      if (userChecks[dateStr] && userChecks[dateStr].length > 0) {
        streak++;
      } else if (i > 0) { break; }
    }
    return streak;
  } catch(e) { return 0; }
}

// Get XP level name
function getXPLevel(xp) {
  if (xp >= 5000) return 'FitPro Legend';
  if (xp >= 3000) return 'Elite Athlete';
  if (xp >= 2000) return 'Advanced Trainer';
  if (xp >= 1200) return 'Fitness Enthusiast';
  if (xp >= 700)  return 'Consistent Mover';
  if (xp >= 350)  return 'Active Starter';
  if (xp >= 100)  return 'Getting Going';
  return 'Fitness Rookie';
}