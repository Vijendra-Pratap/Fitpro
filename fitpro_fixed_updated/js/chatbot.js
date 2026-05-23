/* ============================================================
   FITPRO – chatbot.js
   Rule-based fitness AI coach with 20+ topic categories.
   ============================================================ */

const CHAT_RULES = [
  // GREETINGS
  { kw: ['hello','hi','hey','sup','good morning','good evening','good afternoon'],
    r: '👋 Hey! I\'m your FitPro AI Coach. Ask me anything about <strong>workouts, nutrition, weight loss, muscle gain, BMI, hydration, posture,</strong> or <strong>mental wellness</strong>. Let\'s crush your goals! 💪' },

  // WEIGHT LOSS
  { kw: ['lose weight','weight loss','fat loss','slim','burn fat','cut','shred','get lean'],
    r: '🔥 <strong>Fat Loss Blueprint:</strong><br>• Create a <strong>500 calorie deficit</strong> daily → lose ~0.5kg/week<br>• <strong>150 min cardio/week</strong> (walking, cycling, HIIT)<br>• Strength training <strong>3x/week</strong> to preserve muscle<br>• <strong>High protein diet</strong> (1.6-2.2g/kg bodyweight)<br>• Sleep 7-9 hours (critical for fat hormones!)<br><br>📌 Track your meals in the 🍎 Nutrition section!' },

  // MUSCLE GAIN
  { kw: ['muscle','bulk','gain','build','mass','hypertrophy','get bigger'],
    r: '💪 <strong>Muscle Building Guide:</strong><br>• Eat <strong>200-300 calorie surplus</strong> daily<br>• <strong>1.6-2.2g protein/kg</strong> bodyweight<br>• Train each muscle <strong>2x per week</strong><br>• Focus on <strong>progressive overload</strong> (add weight weekly)<br>• Best rep range: <strong>6-12 reps</strong> for hypertrophy<br>• Key lifts: Squat, Deadlift, Bench Press, Row, Press' },

  // BEGINNER
  { kw: ['beginner','start','new','first time','just started','never worked out'],
    r: '🌟 <strong>Beginner 3-Day Plan:</strong><br><br>📅 <strong>Day 1 – Upper:</strong> Push-ups 3×10 | DB Row 3×10 | Shoulder Press 3×10<br>📅 <strong>Day 2 – Rest</strong><br>📅 <strong>Day 3 – Lower:</strong> Squats 3×12 | Lunges 3×10 | Glute Bridge 3×15<br>📅 <strong>Day 4 – Rest</strong><br>📅 <strong>Day 5 – Full:</strong> Plank 3×30s | Burpees 3×8 | Mountain Climbers 3×20<br><br>💡 <strong>FORM over WEIGHT always!</strong>' },

  // PROTEIN
  { kw: ['protein','how much protein','protein intake','daily protein','protein foods'],
    r: '🥩 <strong>Protein Guide:</strong><br>• General health: <strong>0.8g/kg</strong><br>• Muscle building: <strong>1.6-2.2g/kg</strong><br>• Weight loss: <strong>1.8-2.4g/kg</strong> (preserve muscle)<br><br>📊 75kg person needs <strong>120-165g/day</strong><br><br>🍽️ <strong>Best sources:</strong><br>Chicken (31g/100g) | Eggs (13g each) | Tuna (28g/100g) | Greek Yogurt (10g/100g) | Lentils (9g/100g) | Paneer (18g/100g)' },

  // CALORIES
  { kw: ['calorie','calories','how many calories','tdee','bmr','calorie deficit'],
    r: '🔢 <strong>Calorie Formula (Mifflin-St Jeor):</strong><br>Men: BMR = 10×kg + 6.25×cm − 5×age + 5<br>Women: BMR = 10×kg + 6.25×cm − 5×age − 161<br><br>Then × activity factor:<br>• Sedentary: ×1.2 | Light: ×1.375<br>• Moderate: ×1.55 | Very Active: ×1.725<br><br>💡 Use our <strong>TDEE Calculator</strong> on the Dashboard!' },

  // WATER
  { kw: ['water','hydration','drink water','how much water'],
    r: '💧 <strong>Hydration Guide:</strong><br>• Daily target: <strong>8-10 glasses (2-2.5L)</strong><br>• Add <strong>500ml per hour of exercise</strong><br>• Drink <strong>500ml immediately on waking</strong><br>• Dark urine = drink more; light yellow = perfect!<br><br>⏰ <strong>Schedule:</strong> Wake: 500ml | Pre-meal: 250ml | Pre-workout: 500ml | During: 200ml/15min' },

  // BMI
  { kw: ['bmi','body mass index','overweight','underweight','obese'],
    r: '📊 <strong>BMI Guide:</strong><br>Formula: weight(kg) ÷ height(m)²<br><br>• Under 18.5 → Underweight<br>• 18.5-24.9 → ✅ Normal<br>• 25-29.9 → Overweight<br>• 30+ → Obese<br><br>⚠️ Note: BMI doesn\'t account for muscle. Athletes may have high BMI but low body fat!<br><br>Try our <strong>BMI Calculator</strong> on the Dashboard.' },

  // SLEEP & RECOVERY
  { kw: ['sleep','recovery','rest day','overtraining','sore','doms','rest'],
    r: '😴 <strong>Recovery Science:</strong><br>• Muscles grow during <strong>REST</strong>, not during workouts<br>• Aim for <strong>7-9 hours sleep</strong> every night<br>• Have <strong>1-2 rest days/week</strong> minimum<br>• DOMS peaks 24-72 hours after training<br><br>🛠️ <strong>Recovery tools:</strong> Foam rolling | Stretching | Cold shower | Protein meal post-workout<br><br>⚠️ <strong>Overtraining signs:</strong> Persistent soreness, poor sleep, mood swings' },

  // SMOOTHIES
  { kw: ['smoothie','protein shake','shake','post-workout drink'],
    r: '🥤 <strong>Top Smoothies:</strong><br><br>💪 <strong>Post-Workout:</strong><br>Banana + milk + 1 scoop protein + peanut butter + ice → ~380 cal, 35g protein<br><br>🌿 <strong>Green Energy:</strong><br>Banana + spinach + almond milk + chia seeds → ~220 cal, 8g protein<br><br>🍓 <strong>Berry Blast:</strong><br>Berries + Greek yogurt + honey + milk → ~280 cal, 22g protein<br><br>Build your own in the 🥤 Smoothie Builder page!' },

  // POSTURE
  { kw: ['posture','back pain','slouch','form check','spine','sitting'],
    r: '🧍 <strong>Posture Fix:</strong><br>• Ears over shoulders over hips (neutral spine)<br>• Screen at eye level<br>• Sit back in chair, feet flat on floor<br>• Stand every 30 minutes!<br><br>💪 <strong>Best posture exercises:</strong><br>Face pulls | Rows | Reverse flies | Cat-cow | Dead hangs<br><br>📹 Try our <strong>Posture Check</strong> page with live camera feedback!' },

  // STRESS & MENTAL
  { kw: ['stress','anxiety','mental','depression','overwhelmed','burnout','tired'],
    r: '🧘 <strong>Exercise & Mental Wellness:</strong><br>Exercise releases endorphins, serotonin & dopamine — natural mood boosters!<br><br>🌬️ <strong>Quick stress relief:</strong><br>• 4-7-8 breathing: Inhale 4s → Hold 7s → Exhale 8s (4 cycles)<br>• 10 min walk outside<br>• Box breathing: 4-4-4-4<br><br>Try our 🧘 Mental Wellness breathing module now!' },

  // MOTIVATION
  { kw: ['motivation','give up','quit','lazy','no energy','unmotivated','can\'t'],
    r: '🌟 <strong>Motivation Reset:</strong><br><br>"Every champion was once a beginner who refused to quit."<br><br>💡 <strong>Proven motivation hacks:</strong><br>• Start with just <strong>5 minutes</strong> — momentum builds<br>• Lay out gym clothes the night before<br>• Track progress — seeing results IS motivation<br>• Find a workout buddy<br>• Your <strong>streak is on the line</strong>! Even a 15-min walk counts.' },

  // CARDIO
  { kw: ['cardio','running','cycling','hiit','aerobic','endurance','swimming'],
    r: '🏃 <strong>Cardio Guide:</strong><br>• For fat loss: <strong>150 min/week moderate</strong> OR 75 min intense<br>• HIIT: 20 min = 45 min steady state (more efficient!)<br>• Zone 2: Can hold conversation — best for fat burn<br><br>📊 <strong>Calories/30min (70kg person):</strong><br>Running: 350 | HIIT: 400 | Cycling: 290 | Swimming: 280 | Walking: 150' },

  // DIET
  { kw: ['diet','meal plan','what to eat','keto','vegan','vegetarian','food'],
    r: '🥗 <strong>Diet Approaches:</strong><br><br>🥦 <strong>Balanced (recommended):</strong> 50% carbs + 25% protein + 25% fat<br>🥩 <strong>High Protein:</strong> 40% protein + 30% carbs + 30% fat<br>🫒 <strong>Keto:</strong> 5% carbs + 25% protein + 70% fat<br>🌱 <strong>Vegan Protein:</strong> Lentils, chickpeas, tofu, quinoa, hemp seeds, tempeh<br><br>Check our 📖 Recipes and 🍎 Nutrition pages!' },

  // PUSH-UPS
  { kw: ['push up','pushup','chest','press up'],
    r: '✅ <strong>Perfect Push-Up Form:</strong><br>• Hands shoulder-width apart<br>• Body straight (no sagging hips!)<br>• Elbows at 45° — not flared<br>• Lower until chest nearly touches floor<br>• Push back up, arms extended<br><br>🎯 <strong>Progression:</strong> 3×8 → 3×12 → 3×15 → Weighted → Variations<br>Variations: Wide grip (chest) | Diamond (triceps) | Decline (upper chest)' },

  // SQUATS
  { kw: ['squat','leg day','quads','glutes','legs'],
    r: '🦵 <strong>Perfect Squat:</strong><br>• Feet shoulder-width, toes slightly out<br>• Chest up, back straight<br>• Knees track over toes — don\'t cave in!<br>• Squat to parallel or below<br>• Drive through heels to stand<br><br>🎯 3-4 sets × 8-12 reps<br>⚠️ Common mistakes: Heels lifting, rounding back, shallow depth' },

  // HELP
  { kw: ['help','what can you do','topics','commands','menu'],
    r: '🤖 <strong>I can help with:</strong><br><br>🏋️ Workouts (beginner/advanced, home/gym)<br>🍎 Nutrition (calories, macros, meal plans)<br>📊 Calculations (BMI, BMR, TDEE)<br>💪 Goals (fat loss, muscle, endurance)<br>🧠 Mental (stress, motivation, breathing)<br>🥤 Smoothies & recipes<br>❤️ Recovery, sleep, hydration, posture<br><br>Just type naturally — I understand fitness language!' },
];

// ── GET BOT RESPONSE ──────────────────────────────────────
function getBotResponse(message) {
  const msg = message.toLowerCase().trim();
  for (const rule of CHAT_RULES) {
    if (rule.kw.some(k => msg.includes(k))) return rule.r;
  }
  return '🤔 I didn\'t quite catch that!<br>Try asking about: <em>workouts, nutrition, weight loss, protein, BMI, calories, sleep, stress, smoothies, or motivation</em>.<br>Or type <strong>"help"</strong> for all topics.';
}

// ── TIME STRING ───────────────────────────────────────────
function timeStr() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ── APPEND MESSAGE ────────────────────────────────────────
function appendMessage(sender, html) {
  const container = document.getElementById('chatMessages');
  if (!container) return;

  const div       = document.createElement('div');
  div.className   = `msg ${sender}`;

  if (sender === 'bot') {
    div.innerHTML = `
      <div class="msg-icon">🤖</div>
      <div>
        <div class="msg-bubble">${html}</div>
        <div class="msg-time">${timeStr()}</div>
      </div>`;
  } else {
    div.innerHTML = `
      <div>
        <div class="msg-bubble">${html}</div>
        <div class="msg-time">${timeStr()}</div>
      </div>
      <div class="msg-icon"><i class="bi bi-person" style="color:var(--lime)"></i></div>`;
  }

  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// ── TYPING INDICATOR ──────────────────────────────────────
function showTyping() {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const div       = document.createElement('div');
  div.className   = 'msg bot'; div.id = 'typingIndicator';
  div.innerHTML   = `
    <div class="msg-icon">🤖</div>
    <div class="typing-dots">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  document.getElementById('typingIndicator')?.remove();
}

// ── SEND MESSAGE ──────────────────────────────────────────
function sendMessage() {
  const input = document.getElementById('chatInput');
  if (!input) return;
  const msg = input.value.trim();
  if (!msg) return;

  appendMessage('user', msg);
  input.value = '';

  showTyping();
  const delay = 600 + Math.random() * 700;
  setTimeout(() => {
    removeTyping();
    appendMessage('bot', getBotResponse(msg));
  }, delay);
}

// ── QUICK SEND (chip buttons) ─────────────────────────────
function quickSend(msg) {
  const input = document.getElementById('chatInput');
  if (input) input.value = msg;
  sendMessage();
}

// ── KEYBOARD ENTER ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('chatInput');
  if (input) {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }
});