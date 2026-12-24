
<?php

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once '../core/db.php';

function respond($success, $error = null, $admin = null)
{
    echo json_encode([
        'success' => $success,
        'error' => $error,
        'admin' => $admin
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    respond(false, 'Method not allowed');
}

$token = $_GET['token'] ?? '';

if (!$token) {
    http_response_code(401);
    respond(false, 'Token is required');
}

$tokenHash = hash('sha256', $token);

$stmt = $pdo->prepare("
    SELECT
        a.id,
        a.name,
        a.username
    FROM admin_tokens at
    INNER JOIN admin a ON a.id = at.admin_id
    WHERE at.token_hash = ?
      AND at.expires_at > NOW()
    LIMIT 1
");

$stmt->execute([$tokenHash]);
$admin = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$admin) {
    http_response_code(401);
    respond(false, 'Invalid or expired token');
}

respond(true, null, $admin);
