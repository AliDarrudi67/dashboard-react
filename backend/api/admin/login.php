<?php

require_once '../../core/response.php';
require_once '../../config/database.php';

/* POST Only */
checkMethod('POST');

/* Input */
$input = json_decode(file_get_contents('php://input'), true);
$data = is_array($input) ? $input : $_POST;

$username = trim($data['username'] ?? '');
$password = $data['password'] ?? '';

/* Validation */
if ($username === '' || $password === '') {
    response(false, 'نام کاربری و رمز عبور الزامی است', null, 400);
}

try {

    /* Fetch Admin */
    $stmt = $pdo->prepare("
        SELECT id, name, username, password
        FROM admin
        WHERE username = ?
        LIMIT 1
    ");

    $stmt->execute([$username]);

    $admin = $stmt->fetch();

    if (!$admin || !password_verify($password, $admin['password'])) {
        response(false, 'نام کاربری یا رمز عبور اشتباه است', null, 401);
    }

    /* Generate Token */
    $token = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $token);

    $expiresAt = date(
        'Y-m-d H:i:s',
        strtotime('+30 days')
    );

    /* Save Token */
    $insert = $pdo->prepare("
        INSERT INTO admin_tokens (
            admin_id,
            token_hash,
            expires_at
        ) VALUES (?, ?, ?)
    ");

    $insert->execute([
        (int) $admin['id'],
        $tokenHash,
        $expiresAt
    ]);

    /* Success */
    response(true, '', [
        'token' => $token,
        'admin' => [
            'id' => (int) $admin['id'],
            'name' => $admin['name'],
            'username' => $admin['username']
        ],
        'expiresAt' => $expiresAt
    ]);
} catch (PDOException $e) {

    error_log('Login database error: ' . $e->getMessage());

    response(false, 'خطا در ارتباط با دیتابیس', null, 500);
} catch (Throwable $e) {

    error_log('Login error: ' . $e->getMessage());

    response(false, 'خطای داخلی سرور', null, 500);
}
