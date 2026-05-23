/* ============================================================
   FITPRO – posture.js
   MediaPipe Pose Detection for real-time posture analysis.
   Camera-based form checking for Squat, Push-up, Plank.
   ============================================================ */

let poseInstance   = null;
let cameraInstance = null;
let isRunning      = false;
let canvasCtx      = null;

// ── ANGLE CALCULATION ─────────────────────────────────────
function calculateAngle(a, b, c) {
  const radians = Math.atan2(c.y - b.y, c.x - b.x)
                - Math.atan2(a.y - b.y, a.x - b.x);
  let angle = Math.abs(radians * 180.0 / Math.PI);
  if (angle > 180) angle = 360 - angle;
  return Math.round(angle);
}

// ── POSTURE CHECKS ────────────────────────────────────────

// SQUAT
function checkSquat(lm) {
  const feedback = [];
  const hip    = lm[24]; // Right hip
  const knee   = lm[26]; // Right knee
  const ankle  = lm[28]; // Right ankle
  const shoulder = lm[12]; // Right shoulder
  const kneeAngle = calculateAngle(hip, knee, ankle);

  if (kneeAngle > 160) feedback.push({ msg: '⬇️ Go deeper — bend knees more', color: '#f39c12' });
  if (kneeAngle < 60)  feedback.push({ msg: '⬆️ Too deep — rise slightly',      color: '#f39c12' });
  if (kneeAngle >= 80 && kneeAngle <= 110) feedback.push({ msg: '✅ Great depth!', color: '#C8F53B' });

  // Knee over toe check
  if (knee.x > ankle.x + 0.06) feedback.push({ msg: '⚠️ Knees going past toes — push hips back', color: '#e74c3c' });

  // Back straightness
  const backLean = Math.abs(shoulder.x - hip.x);
  if (backLean > 0.15) feedback.push({ msg: '⚠️ Keep back straighter', color: '#e74c3c' });
  else feedback.push({ msg: '✅ Good back alignment', color: '#C8F53B' });

  return feedback.length > 0 ? feedback : [{ msg: '✅ Perfect squat form! Keep it up!', color: '#C8F53B' }];
}

// PUSH-UP
function checkPushup(lm) {
  const feedback = [];
  const shoulder = lm[12];
  const elbow    = lm[14];
  const wrist    = lm[16];
  const hip      = lm[24];
  const ankle    = lm[28];

  const elbowAngle = calculateAngle(shoulder, elbow, wrist);
  const bodyAngle  = calculateAngle(shoulder, hip, ankle);

  if (elbowAngle < 70)  feedback.push({ msg: '⬆️ Arms too bent — rise up slightly', color: '#f39c12' });
  if (elbowAngle > 160) feedback.push({ msg: '⬇️ Lower your body more',             color: '#f39c12' });
  if (elbowAngle >= 85 && elbowAngle <= 100) feedback.push({ msg: '✅ Perfect push-up depth!', color: '#C8F53B' });

  if (bodyAngle < 160) feedback.push({ msg: '⚠️ Hips sagging — engage core & glutes!', color: '#e74c3c' });
  else feedback.push({ msg: '✅ Body is straight — great form!', color: '#C8F53B' });

  return feedback;
}

// PLANK
function checkPlank(lm) {
  const feedback = [];
  const shoulder = lm[12];
  const hip      = lm[24];
  const ankle    = lm[28];

  const bodyAngle = calculateAngle(shoulder, hip, ankle);

  if (bodyAngle < 155) feedback.push({ msg: '⚠️ Hips too high or too low — straighten body', color: '#f39c12' });
  else                  feedback.push({ msg: '✅ Perfect plank alignment!',                  color: '#C8F53B' });

  // Head neutral
  const nose  = lm[0];
  const delta = Math.abs(nose.y - shoulder.y);
  if (delta > 0.08) feedback.push({ msg: '⚠️ Keep head neutral — don\'t drop or lift', color: '#f39c12' });
  else              feedback.push({ msg: '✅ Good head position',                        color: '#C8F53B' });

  return feedback;
}

// ── DISPATCH TO CORRECT CHECKER ──────────────────────────
function checkPosture(landmarks, exercise) {
  switch (exercise) {
    case 'squat':  return checkSquat(landmarks);
    case 'pushup': return checkPushup(landmarks);
    case 'plank':  return checkPlank(landmarks);
    default:       return [{ msg: 'Select an exercise above to begin', color: '#606060' }];
  }
}

// ── RENDER FEEDBACK ───────────────────────────────────────
function renderFeedback(feedbackArr) {
  const alertEl = document.getElementById('postureAlert');
  if (!alertEl) return;

  alertEl.innerHTML = feedbackArr.map(f =>
    `<div style="padding:8px 14px;border-radius:8px;margin-bottom:6px;
      background:${f.color}20;border:1px solid ${f.color}40;
      color:${f.color};font-size:.88rem;font-weight:500;">
      ${f.msg}
    </div>`
  ).join('');
}

// ── INITIALIZE MEDIAPIPE ──────────────────────────────────
function initPostureCheck() {
  const video    = document.getElementById('webcam');
  const canvas   = document.getElementById('overlay');
  const alertEl  = document.getElementById('postureAlert');
  if (!video || !canvas) {
    if (alertEl) alertEl.innerHTML = '<div style="color:#e74c3c">Webcam elements not found on page.</div>';
    return;
  }

  canvasCtx = canvas.getContext('2d');

  // Load MediaPipe Pose
  poseInstance = new Pose({
    locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${f}`
  });

  poseInstance.setOptions({
    modelComplexity:        1,
    smoothLandmarks:        true,
    minDetectionConfidence: 0.5,
    minTrackingConfidence:  0.5,
  });

  poseInstance.onResults(results => {
    if (!results.poseLandmarks) {
      if (alertEl) alertEl.innerHTML = '<div style="color:#f39c12;padding:10px">No pose detected. Stand in front of camera and make sure your full body is visible.</div>';
      return;
    }

    // Draw canvas
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
    canvasCtx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

    // Draw skeleton
    if (window.drawConnectors && window.POSE_CONNECTIONS) {
      drawConnectors(canvasCtx, results.poseLandmarks, POSE_CONNECTIONS, { color: '#C8F53B', lineWidth: 2 });
      drawLandmarks(canvasCtx, results.poseLandmarks, { color: '#ffffff', lineWidth: 1, radius: 3 });
    }
    canvasCtx.restore();

    // Check posture
    const exercise = document.getElementById('exerciseSelect')?.value || 'squat';
    const feedback = checkPosture(results.poseLandmarks, exercise);
    renderFeedback(feedback);
  });
}

// ── START CAMERA ──────────────────────────────────────────
async function startCamera() {
  const video   = document.getElementById('webcam');
  const canvas  = document.getElementById('overlay');
  const startBtn = document.getElementById('startCameraBtn');
  const stopBtn  = document.getElementById('stopCameraBtn');

  if (!video) return;

  // Check if MediaPipe is loaded
  if (typeof Pose === 'undefined') {
    document.getElementById('postureAlert').innerHTML =
      '<div style="color:#e74c3c">⚠️ MediaPipe not loaded. Make sure you have internet connection.</div>';
    return;
  }

  try {
    initPostureCheck();

    cameraInstance = new Camera(video, {
      onFrame: async () => {
        if (poseInstance) await poseInstance.send({ image: video });
      },
      width: 640, height: 480,
    });

    await cameraInstance.start();
    isRunning = true;

    if (canvas) { canvas.width = 640; canvas.height = 480; }
    if (startBtn) startBtn.style.display = 'none';
    if (stopBtn)  stopBtn.style.display  = 'block';

    document.getElementById('postureAlert').innerHTML =
      '<div style="color:var(--lime);padding:10px">✅ Camera active. Strike your pose!</div>';

  } catch (err) {
    document.getElementById('postureAlert').innerHTML =
      `<div style="color:#e74c3c">❌ Camera error: ${err.message}. Please allow camera access.</div>`;
  }
}

// ── STOP CAMERA ───────────────────────────────────────────
function stopCamera() {
  if (cameraInstance) { cameraInstance.stop(); cameraInstance = null; }
  isRunning = false;
  const startBtn = document.getElementById('startCameraBtn');
  const stopBtn  = document.getElementById('stopCameraBtn');
  if (startBtn) startBtn.style.display = 'block';
  if (stopBtn)  stopBtn.style.display  = 'none';
  const canvas = document.getElementById('overlay');
  if (canvas) canvasCtx?.clearRect(0, 0, canvas.width, canvas.height);
  document.getElementById('postureAlert').innerHTML =
    '<div style="color:var(--muted);padding:10px">Camera stopped.</div>';
}