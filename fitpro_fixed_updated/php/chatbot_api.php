<?php
/* ============================================================
   chatbot_api.php  –  Proxy to Anthropic API
   Keeps your API key server-side (never exposed to browser).
   ============================================================ */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

// ── CONFIG ────────────────────────────────────────────────
define('ANTHROPIC_API_KEY', 'YOUR_ANTHROPIC_API_KEY_HERE'); // <-- paste your key
define('ANTHROPIC_MODEL',   'claude-sonnet-4-20250514');
define('MAX_TOKENS',        1024);

// ── SYSTEM PROMPT ─────────────────────────────────────────
$SYSTEM = 'You are FitPro AI Coach — an expert, warm, and motivating personal fitness assistant built into the FitPro app.

Your expertise: strength training, HIIT, cardio, yoga, nutrition, macros, TDEE/BMI calculations, meal planning (including Indian diet), weight management, fat loss, muscle gain, body recomposition, recovery, sleep optimisation, injury prevention, mental wellness, motivation, habit building, and evidence-based supplements.

Tone & Style:
- Warm, direct, encouraging — like a knowledgeable best friend who is a certified trainer
- Give REAL, actionable advice. No vague generalities.
- Use markdown formatting: **bold**, bullet lists, numbered steps
- Use relevant emojis occasionally (💪 🔥 🥗 ⚡) but not excessively
- Keep answers focused and concise

Safety: Always recommend consulting a doctor/physio for injuries or medical conditions. Never diagnose. For mental health crises, gently suggest professional help.';

// ── READ REQUEST ──────────────────────────────────────────
$body = json_decode(file_get_contents('php://input'), true);
if (!$body || !isset($body['messages'])) {
    http_response_code(400);
    echo json_encode(['error' => 'messages array required']);
    exit;
}

$messages = array_map(function($m) {
    return [
        'role'    => $m['role'] === 'user' ? 'user' : 'assistant',
        'content' => (string)($m['content'] ?? ''),
    ];
}, $body['messages']);

// ── CALL ANTHROPIC API ────────────────────────────────────
$payload = json_encode([
    'model'      => ANTHROPIC_MODEL,
    'max_tokens' => MAX_TOKENS,
    'system'     => $SYSTEM,
    'messages'   => $messages,
]);

$ch = curl_init('https://api.anthropic.com/v1/messages');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_HTTPHEADER     => [
        'Content-Type: application/json',
        'x-api-key: ' . ANTHROPIC_API_KEY,
        'anthropic-version: 2023-06-01',
    ],
    CURLOPT_TIMEOUT        => 60,
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlErr  = curl_error($ch);
curl_close($ch);

if ($curlErr) {
    http_response_code(502);
    echo json_encode(['error' => 'cURL error: ' . $curlErr]);
    exit;
}

$result = json_decode($response, true);

if ($httpCode !== 200 || !isset($result['content'][0]['text'])) {
    http_response_code($httpCode ?: 502);
    echo json_encode([
        'error'   => $result['error']['message'] ?? 'Unexpected API response',
        'details' => $result,
    ]);
    exit;
}

// ── OPTIONALLY SAVE TO DB ─────────────────────────────────
// Uncomment if you want to persist chat logs in MySQL:
/*
require_once 'db.php';
$db = getDB();
$sessionId = $body['session_id'] ?? null;
$userId    = $body['user_id']    ?? null;
$userMsg   = end($messages)['content'];
$botMsg    = $result['content'][0]['text'];

$db->prepare("INSERT INTO chat_history (user_id, session_id, role, content) VALUES (?,?,?,?)")
   ->execute([$userId, $sessionId, 'user', $userMsg]);
$db->prepare("INSERT INTO chat_history (user_id, session_id, role, content) VALUES (?,?,?,?)")
   ->execute([$userId, $sessionId, 'assistant', $botMsg]);
*/

echo json_encode(['reply' => $result['content'][0]['text']]);
