<?php
// Report generator - returns JSON data for client-side report generation
// For full PDF generation, install mPDF: composer require mpdf/mpdf
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$user     = $_GET['user'] ?? '';
$format   = $_GET['format'] ?? 'json';

$progressFile = '../data/progress.xml';
$habitsFile   = '../data/habits.xml';

$progressData = [];
$habitsData   = [];

if (file_exists($progressFile)) {
    $xml = simplexml_load_file($progressFile);
    foreach ($xml->entry as $e) {
        if (!$user || (string)$e->user === $user) {
            $progressData[] = [(string)$e->timestamp, (string)$e->weight, (string)$e->workouts];
        }
    }
}

if (file_exists($habitsFile)) {
    $xml = simplexml_load_file($habitsFile);
    foreach ($xml->entry as $e) {
        if (!$user || (string)$e->user === $user) {
            $habitsData[] = [(string)$e->timestamp, (string)$e->completed];
        }
    }
}

$report = [
    'generated'    => date('Y-m-d H:i:s'),
    'user'         => $user,
    'total_logs'   => count($progressData),
    'total_habits' => count($habitsData),
    'progress'     => $progressData,
    'habits'       => $habitsData,
];

echo json_encode(['success' => true, 'report' => $report]);