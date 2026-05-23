<?php
/* ============================================================
   auth.php  –  User authentication via MySQL
   ============================================================ */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

require_once 'db.php';

$action = $_GET['action'] ?? '';
$data   = json_decode(file_get_contents('php://input'), true) ?? [];

// ── REGISTER ─────────────────────────────────────────────
if ($action === 'register') {
    $email    = trim($data['email']    ?? '');
    $fullname = trim($data['fullname'] ?? '');
    $password = $data['password'] ?? '';

    if (!$email || !$fullname || !$password) {
        echo json_encode(['success'=>false,'message'=>'All fields are required']); exit;
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success'=>false,'message'=>'Invalid email address']); exit;
    }

    $db = getDB();
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        echo json_encode(['success'=>false,'message'=>'Email already registered']); exit;
    }

    $stmt = $db->prepare(
        "INSERT INTO users (fullname, email, password, role, age, weight, height, goal)
         VALUES (?, ?, ?, 'user', ?, ?, ?, ?)"
    );
    $stmt->execute([
        $fullname,
        $email,
        password_hash($password, PASSWORD_BCRYPT),
        $data['age']    ?? null,
        $data['weight'] ?? null,
        $data['height'] ?? null,
        $data['goal']   ?? 'maintain',
    ]);

    echo json_encode(['success'=>true,'message'=>'Registered successfully']);

// ── LOGIN ─────────────────────────────────────────────────
} elseif ($action === 'login') {
    $email    = trim($data['email']    ?? '');
    $password = $data['password'] ?? '';

    $db   = getDB();
    $stmt = $db->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user) {
        echo json_encode(['success'=>false,'message'=>'Email not found']); exit;
    }
    if (!password_verify($password, $user['password'])) {
        echo json_encode(['success'=>false,'message'=>'Incorrect password']); exit;
    }

    unset($user['password']); // never send password hash to client
    echo json_encode(['success'=>true,'user'=>$user]);

// ── GET USERS (admin) ─────────────────────────────────────
} elseif ($action === 'get_users') {
    $db   = getDB();
    $stmt = $db->query("SELECT id, fullname, email, role, created_at FROM users ORDER BY created_at DESC");
    echo json_encode(['success'=>true,'users'=>$stmt->fetchAll()]);

// ── UPDATE PROFILE ────────────────────────────────────────
} elseif ($action === 'update_profile') {
    $id = intval($data['id'] ?? 0);
    if (!$id) { echo json_encode(['success'=>false,'message'=>'User id required']); exit; }

    $db = getDB();
    $db->prepare(
        "UPDATE users SET fullname=?, age=?, weight=?, height=?, goal=?, updated_at=NOW() WHERE id=?"
    )->execute([
        $data['fullname'] ?? '',
        $data['age']      ?? null,
        $data['weight']   ?? null,
        $data['height']   ?? null,
        $data['goal']     ?? 'maintain',
        $id
    ]);
    echo json_encode(['success'=>true,'message'=>'Profile updated']);

} else {
    echo json_encode(['success'=>false,'message'=>'Unknown action']);
}
