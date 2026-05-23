<?php
/* ============================================================
   save-data.php  –  Generic data save endpoint (MySQL)
   ============================================================ */
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

require_once 'db.php';

$type = $_GET['type'] ?? '';
$data = json_decode(file_get_contents('php://input'), true) ?? [];
$db   = getDB();

// ── NUTRITION LOG ─────────────────────────────────────────
if ($type === 'nutrition') {
    $stmt = $db->prepare(
        "INSERT INTO nutrition_logs (user_id, food_name, meal_type, calories, protein_g, carbs_g, fat_g, log_date)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->execute([
        $data['user_id']  ?? null,
        $data['food_name'],
        $data['meal_type'] ?? 'snack',
        $data['calories']  ?? null,
        $data['protein_g'] ?? null,
        $data['carbs_g']   ?? null,
        $data['fat_g']     ?? null,
        $data['log_date']  ?? date('Y-m-d'),
    ]);
    echo json_encode(['success'=>true,'id'=>$db->lastInsertId()]);

// ── WORKOUT LOG ───────────────────────────────────────────
} elseif ($type === 'workout') {
    $stmt = $db->prepare(
        "INSERT INTO workouts (user_id, title, category, duration_min, calories, notes, workout_date)
         VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->execute([
        $data['user_id']      ?? null,
        $data['title'],
        $data['category']     ?? null,
        $data['duration_min'] ?? null,
        $data['calories']     ?? null,
        $data['notes']        ?? null,
        $data['workout_date'] ?? date('Y-m-d'),
    ]);
    $workoutId = $db->lastInsertId();

    // Insert exercises if provided
    if (!empty($data['exercises']) && is_array($data['exercises'])) {
        $exStmt = $db->prepare(
            "INSERT INTO workout_exercises (workout_id, exercise_name, sets, reps, weight_kg, duration_sec)
             VALUES (?, ?, ?, ?, ?, ?)"
        );
        foreach ($data['exercises'] as $ex) {
            $exStmt->execute([
                $workoutId,
                $ex['name']         ?? '',
                $ex['sets']         ?? null,
                $ex['reps']         ?? null,
                $ex['weight_kg']    ?? null,
                $ex['duration_sec'] ?? null,
            ]);
        }
    }
    echo json_encode(['success'=>true,'id'=>$workoutId]);

// ── PROGRESS LOG ──────────────────────────────────────────
} elseif ($type === 'progress') {
    $stmt = $db->prepare(
        "INSERT INTO progress_logs (user_id, weight_kg, body_fat_pct, chest_cm, waist_cm, hips_cm, biceps_cm, log_date, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->execute([
        $data['user_id']      ?? null,
        $data['weight_kg']    ?? null,
        $data['body_fat_pct'] ?? null,
        $data['chest_cm']     ?? null,
        $data['waist_cm']     ?? null,
        $data['hips_cm']      ?? null,
        $data['biceps_cm']    ?? null,
        $data['log_date']     ?? date('Y-m-d'),
        $data['notes']        ?? null,
    ]);
    echo json_encode(['success'=>true,'id'=>$db->lastInsertId()]);

// ── HABIT LOG ─────────────────────────────────────────────
} elseif ($type === 'habit_log') {
    $stmt = $db->prepare(
        "INSERT INTO habit_logs (habit_id, log_date, completed)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE completed = VALUES(completed)"
    );
    $stmt->execute([
        $data['habit_id'],
        $data['log_date'] ?? date('Y-m-d'),
        $data['completed'] ?? 1,
    ]);
    echo json_encode(['success'=>true]);

} else {
    echo json_encode(['success'=>false,'message'=>'Unknown data type']);
}
