<?php

header('Content-Type: application/json; charset=utf-8');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require_once '../core/db.php';

global $pdo;

$response = [
    'result' => false,
    'error'  => '',
    'token'  => ''
];

/* CORS */
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

/* POST Only */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);

    $response['error'] = 'متد درخواست نامعتبر است';

    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}

/* Input */
$input = json_decode(file_get_contents('php://input'), true);
$data = is_array($input) ? $input : $_POST;

$username = trim($data['username'] ?? '');
$password = $data['password'] ?? '';

/* Validation */
if ($username === '' || $password === '') {
    $response['error'] = 'نام کاربری و رمز عبور الزامی است';

    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}

/* Fetch Admin */
$stmt = $pdo->prepare("
    SELECT id, name, username, password
    FROM admin
    WHERE username = ?
    LIMIT 1
");

$stmt->execute([$username]);

$admin = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$admin || !password_verify($password, $admin['password'])) {
    $response['error'] = 'نام کاربری یا رمز عبور اشتباه است';

    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}

/* Generate Token */
$token = bin2hex(random_bytes(32));
$tokenHash = hash('sha256', $token);

$expiresAt = date('Y-m-d H:i:s', strtotime('+1 year'));

/* Save Token */
try {
    $insert = $pdo->prepare("
        INSERT INTO admin_tokens (
            admin_id,
            token_hash,
            expires_at
        ) VALUES (?, ?, ?)
    ");

    $insert->execute([
        (int)$admin['id'],
        $tokenHash,
        $expiresAt
    ]);
} catch (PDOException $e) {

    error_log('Login token error: ' . $e->getMessage());

    http_response_code(500);

    $response['error'] = 'خطا در ایجاد توکن ورود';

    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}

/* Success */
$response['result'] = true;
$response['token'] = $token;
$response['admin'] = [
    'id' => (int)$admin['id'],
    'name' => $admin['name'],
    'username' => $admin['username']
];

echo json_encode($response, JSON_UNESCAPED_UNICODE);
