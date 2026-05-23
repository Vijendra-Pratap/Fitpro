<?php
/* ============================================================
   get-data.php  –  Generic data fetch endpoint (MySQL)
   ============================================================ */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

require_once 'db.php';

$type    = $_GET['type']    ?? '';
$userId  = intval($_GET['user_id'] ?? 0);
$date    = $_GET['date']    ?? date('Y-m-d');
$db      = getDB();

// ── NUTRITION LOGS ────────────────────────────────────────
if ($type === 'nutrition') {
    $stmt = $db->prepare(
        "SELECT * FROM nutrition_logs WHERE user_id = ? AND log_date = ? ORDER BY created_at"
    );
    $stmt->execute([$userId, $date]);
    echo json_encode(['success'=>true,'data'=>$stmt->fetchAll()]);

// ── WORKOUTS ──────────────────────────────────────────────
} elseif ($type === 'workouts') {
    $stmt = $db->prepare(
        "SELECT w.*, 
                (SELECT JSON_ARRAYAGG(JSON_OBJECT(
                    'id', e.id, 'name', e.exercise_name,
                    'sets', e.sets, 'reps', e.reps,
                    'weight_kg', e.weight_kg, 'duration_sec', e.duration_sec))
                 FROM workout_exercises e WHERE e.workout_id = w.id) AS exercises
         FROM workouts w WHERE w.user_id = ? ORDER BY w.workout_date DESC LIMIT 50"
    );
    $stmt->execute([$userId]);
    echo json_encode(['success'=>true,'data'=>$stmt->fetchAll()]);

// ── PROGRESS LOGS ─────────────────────────────────────────
} elseif ($type === 'progress') {
    $stmt = $db->prepare(
        "SELECT * FROM progress_logs WHERE user_id = ? ORDER BY log_date DESC LIMIT 90"
    );
    $stmt->execute([$userId]);
    echo json_encode(['success'=>true,'data'=>$stmt->fetchAll()]);

// ── HABITS ────────────────────────────────────────────────
} elseif ($type === 'habits') {
    $stmt = $db->prepare(
        "SELECT h.*,
                (SELECT COUNT(*) FROM habit_logs l WHERE l.habit_id = h.id AND l.completed = 1) AS total_done,
                (SELECT MAX(l.log_date) FROM habit_logs l WHERE l.habit_id = h.id) AS last_done
         FROM habits h WHERE h.user_id = ? ORDER BY h.created_at"
    );
    $stmt->execute([$userId]);
    echo json_encode(['success'=>true,'data'=>$stmt->fetchAll()]);

// ── DASHBOARD SUMMARY ─────────────────────────────────────
} elseif ($type === 'dashboard') {
    // Today's calories
    $calStmt = $db->prepare(
        "SELECT COALESCE(SUM(calories),0) AS total_calories FROM nutrition_logs WHERE user_id=? AND log_date=?"
    );
    $calStmt->execute([$userId, $date]);
    $cals = $calStmt->fetch()['total_calories'];

    // This week's workouts
    $wkStmt = $db->prepare(
        "SELECT COUNT(*) AS count FROM workouts WHERE user_id=?
         AND workout_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)"
    );
    $wkStmt->execute([$userId]);
    $wkCount = $wkStmt->fetch()['count'];

    // Latest weight
    $wtStmt = $db->prepare(
        "SELECT weight_kg, log_date FROM progress_logs WHERE user_id=? AND weight_kg IS NOT NULL
         ORDER BY log_date DESC LIMIT 1"
    );
    $wtStmt->execute([$userId]);
    $latestWeight = $wtStmt->fetch();

    echo json_encode([
        'success'        => true,
        'calories_today' => (int)$cals,
        'workouts_week'  => (int)$wkCount,
        'latest_weight'  => $latestWeight,
    ]);

} else {
    echo json_encode(['success'=>false,'message'=>'Unknown data type']);
}
