// ============================================================
// workout.js — FitPro Workout Data + Logger
// ============================================================

// ── WORKOUT DATA ────────────────────────────────────────────
const WORKOUT_DATA = {
  beginner: {
    name: 'Beginner Full Body',
    schedule: {
      'Day 1 – Full Body': [
        {name:'Push-Up',       sets:3, reps:12, rest:60,  muscle:'Chest',     video:'IODxDxX7oi4'},
        {name:'Squat',         sets:3, reps:15, rest:60,  muscle:'Legs',      video:'bEv6CCg2BC8'},
        {name:'Plank',         sets:3, reps:'30s', rest:45, muscle:'Core',    video:'ASdvSXt8IiQ'},
        {name:'Mountain Climber',sets:3, reps:'20s', rest:45, muscle:'Cardio',video:'nmwgirgXLYM'},
        {name:'Tricep Dips',   sets:3, reps:10, rest:60,  muscle:'Triceps',   video:'6kALZikXxLc'},
      ],
      'Day 2 – Rest': [],
      'Day 3 – Lower Body': [
        {name:'Squat',         sets:4, reps:15, rest:60,  muscle:'Quads',     video:'bEv6CCg2BC8'},
        {name:'Calf Raise',    sets:3, reps:20, rest:45,  muscle:'Calves',    video:'gwLzBJYoWlA'},
        {name:'Dumbbell Lunge',sets:3, reps:10, rest:60,  muscle:'Legs',      video:'D7KaRcUTQeE'},
        {name:'Plank',         sets:3, reps:'40s', rest:45, muscle:'Core',    video:'ASdvSXt8IiQ'},
        {name:'High Knees',    sets:3, reps:'30s', rest:45, muscle:'Cardio',  video:'tx5rgpDAJCI'},
      ],
      'Day 4 – Rest': [],
      'Day 5 – Upper Body': [
        {name:'Push-Up',       sets:4, reps:15, rest:60,  muscle:'Chest',     video:'IODxDxX7oi4'},
        {name:'Tricep Dips',   sets:3, reps:12, rest:60,  muscle:'Triceps',   video:'6kALZikXxLc'},
        {name:'Bicycle Crunch',sets:3, reps:20, rest:45,  muscle:'Core',      video:'9FGilxCbdz8'},
        {name:'Burpee',        sets:3, reps:8,  rest:60,  muscle:'Full Body', video:'dZgVxmf6jkA'},
        {name:'Mountain Climber',sets:3, reps:'30s', rest:45, muscle:'Cardio',video:'nmwgirgXLYM'},
      ],
      'Day 6 – Rest': [],
      'Day 7 – Rest': [],
    }
  },
  intermediate: {
    name: 'Push / Pull / Legs',
    schedule: {
      'Push Day': [
        {name:'Bench Press',   sets:4, reps:10, rest:90,  muscle:'Chest',     video:'vcBig73ojpE'},
        {name:'Incline Press', sets:3, reps:12, rest:75,  muscle:'Upper Chest',video:'8iPEnn-ltC8'},
        {name:'Overhead Press',sets:4, reps:8,  rest:90,  muscle:'Shoulders', video:'2yjwXTZbrDM'},
        {name:'Lateral Raise', sets:3, reps:15, rest:60,  muscle:'Side Delts',video:'3VcKaXpzqRo'},
        {name:'Skull Crusher', sets:3, reps:12, rest:75,  muscle:'Triceps',   video:'d_KZxkY_0cM'},
        {name:'Cable Pushdown',sets:3, reps:15, rest:60,  muscle:'Triceps',   video:'2-LAMcpzODU'},
      ],
      'Pull Day': [
        {name:'Pull-Up',       sets:4, reps:8,  rest:90,  muscle:'Back/Lats', video:'eGo4IYlbE5g'},
        {name:'Barbell Row',   sets:4, reps:10, rest:90,  muscle:'Back',      video:'G8l_8chR5BE'},
        {name:'Lat Pulldown',  sets:3, reps:12, rest:75,  muscle:'Lats',      video:'CAwf7n6Luuc'},
        {name:'Cable Row',     sets:3, reps:12, rest:75,  muscle:'Mid-Back',  video:'GZbfZ033f74'},
        {name:'Face Pull',     sets:3, reps:15, rest:60,  muscle:'Rear Delts',video:'rep-qVOkqgk'},
        {name:'Barbell Curl',  sets:3, reps:12, rest:60,  muscle:'Biceps',    video:'ykJmrZ5v0Oo'},
        {name:'Hammer Curl',   sets:3, reps:12, rest:60,  muscle:'Biceps',    video:'TwD-YGVP4Bk'},
      ],
      'Leg Day': [
        {name:'Barbell Squat', sets:4, reps:10, rest:120, muscle:'Quads',     video:'bEv6CCg2BC8'},
        {name:'Romanian Deadlift',sets:3,reps:12,rest:90, muscle:'Hamstrings',video:'jEy_czb3RKA'},
        {name:'Leg Press',     sets:3, reps:15, rest:90,  muscle:'Quads',     video:'IZxyjW7LYLM'},
        {name:'Calf Raise',    sets:4, reps:20, rest:45,  muscle:'Calves',    video:'gwLzBJYoWlA'},
        {name:'Plank',         sets:3, reps:'60s', rest:45, muscle:'Core',    video:'ASdvSXt8IiQ'},
      ],
      'Rest Day': [],
    }
  },
  advanced: {
    name: 'Power + Strength 5-Day',
    schedule: {
      'Monday – Chest/Tri': [
        {name:'Bench Press',   sets:5, reps:5,  rest:180, muscle:'Chest',     video:'vcBig73ojpE'},
        {name:'Incline Press', sets:4, reps:8,  rest:120, muscle:'Upper Chest',video:'8iPEnn-ltC8'},
        {name:'Cable Fly',     sets:3, reps:15, rest:60,  muscle:'Chest',     video:'Iwe6AmxVf7o'},
        {name:'Skull Crusher', sets:4, reps:10, rest:90,  muscle:'Triceps',   video:'d_KZxkY_0cM'},
        {name:'Cable Pushdown',sets:3, reps:15, rest:60,  muscle:'Triceps',   video:'2-LAMcpzODU'},
      ],
      'Tuesday – Back/Bi': [
        {name:'Deadlift',      sets:5, reps:5,  rest:180, muscle:'Full Back', video:'op9kVnSso6Q'},
        {name:'Pull-Up',       sets:4, reps:10, rest:90,  muscle:'Lats',      video:'eGo4IYlbE5g'},
        {name:'Barbell Row',   sets:4, reps:8,  rest:120, muscle:'Back',      video:'G8l_8chR5BE'},
        {name:'Face Pull',     sets:3, reps:20, rest:60,  muscle:'Rear Delts',video:'rep-qVOkqgk'},
        {name:'Barbell Curl',  sets:4, reps:10, rest:75,  muscle:'Biceps',    video:'ykJmrZ5v0Oo'},
      ],
      'Wednesday – Legs': [
        {name:'Barbell Squat', sets:5, reps:5,  rest:180, muscle:'Quads',     video:'bEv6CCg2BC8'},
        {name:'Romanian Deadlift',sets:4,reps:8,rest:120, muscle:'Hamstrings',video:'jEy_czb3RKA'},
        {name:'Bulgarian Split Squat',sets:3,reps:10,rest:90,muscle:'Quads', video:'2C-uNgKwPLE'},
        {name:'Leg Press',     sets:3, reps:15, rest:90,  muscle:'Quads',     video:'IZxyjW7LYLM'},
        {name:'Calf Raise',    sets:5, reps:20, rest:45,  muscle:'Calves',    video:'gwLzBJYoWlA'},
      ],
      'Thursday – Shoulders': [
        {name:'Overhead Press',sets:5, reps:5,  rest:180, muscle:'Shoulders', video:'2yjwXTZbrDM'},
        {name:'Arnold Press',  sets:4, reps:10, rest:90,  muscle:'All Delts', video:'6Z15_WdXmVw'},
        {name:'Lateral Raise', sets:4, reps:15, rest:60,  muscle:'Side Delts',video:'3VcKaXpzqRo'},
        {name:'Face Pull',     sets:3, reps:20, rest:60,  muscle:'Rear Delts',video:'rep-qVOkqgk'},
        {name:'Thruster',      sets:3, reps:8,  rest:120, muscle:'Full Body', video:'BI8TiPGnRIo'},
      ],
      'Friday – Full Body': [
        {name:'Deadlift',      sets:3, reps:5,  rest:180, muscle:'Full Back', video:'op9kVnSso6Q'},
        {name:'Bench Press',   sets:3, reps:8,  rest:120, muscle:'Chest',     video:'vcBig73ojpE'},
        {name:'Pull-Up',       sets:3, reps:10, rest:90,  muscle:'Lats',      video:'eGo4IYlbE5g'},
        {name:'Kettlebell Swing',sets:4,reps:15,rest:75,  muscle:'Full Body', video:'sSESeQAir2Y'},
        {name:'Plank',         sets:3, reps:'90s', rest:45, muscle:'Core',    video:'ASdvSXt8IiQ'},
      ],
      'Saturday – Rest': [],
      'Sunday – Rest': [],
    }
  }
};

// ── WORKOUT LOGGER ──────────────────────────────────────────
function logWorkout(userId, data) {
  const key = 'fitpro_workoutLog';
  let log = [];
  try { log = JSON.parse(localStorage.getItem(key) || '[]'); } catch(e) {}
  log.unshift({ userId, ...data, date: data.date || new Date().toISOString() });
  if (log.length > 200) log = log.slice(0, 200);
  localStorage.setItem(key, JSON.stringify(log));
}

function getWorkoutLog(userId) {
  try {
    const log = JSON.parse(localStorage.getItem('fitpro_workoutLog') || '[]');
    return userId ? log.filter(e => e.userId === userId) : log;
  } catch(e) { return []; }
}