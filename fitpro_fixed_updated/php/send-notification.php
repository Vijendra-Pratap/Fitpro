<?php
// Notification handler - logs notifications to XML
// For real push notifications, integrate with Firebase FCM
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

$data = json_decode(file_get_contents('php://input'), true) ?? [];
$type = $data['type'] ?? 'general';
$msg  = $data['message'] ?? '';
$user = $data['user'] ?? '';

$logFile = '../data/notifications.xml';
if (!file_exists($logFile)) {
    $xml = new SimpleXMLElement('<notifications/>');
    $xml->asXML($logFile);
}

$xml  = simplexml_load_file($logFile);
$notif = $xml->addChild('notification');
$notif->addChild('timestamp', date('Y-m-d H:i:s'));
$notif->addChild('user',      htmlspecialchars($user));
$notif->addChild('type',      htmlspecialchars($type));
$notif->addChild('message',   htmlspecialchars($msg));
$notif->addChild('status',    'sent');

$dom = new DOMDocument('1.0');
$dom->formatOutput = true;
$dom->loadXML($xml->asXML());
$dom->save($logFile);

// Notification types: workout_reminder, water_reminder, meal_reminder, streak_alert
$responses = [
    'workout_reminder' => "Time to workout! 💪 Don't break your streak!",
    'water_reminder'   => "Stay hydrated! 💧 Drink a glass of water now.",
    'meal_reminder'    => "Meal time! 🥗 Log your meal to track nutrition.",
    'streak_alert'     => "🔥 You're on a streak! Keep it going!",
    'general'          => $msg,
];

echo json_encode([
    'success' => true,
    'message' => $responses[$type] ?? $msg,
    'type'    => $type,
]);