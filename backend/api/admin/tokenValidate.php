<?php
require_once '../../core/response.php';
require_once '../../config/database.php';

/* GET Only */
checkMethod('GET');

/* Token */
$token = $_GET['token'] ?? '';

if ($token === '') {
    response(false, 'توکن ارسال نشده است', null, 401);
}

/* Token Hash */
$tokenHash = hash('sha256', $token);

try {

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

    $admin = $stmt->fetch();

    /* Invalid Token */
    if (!$admin) {
        response(false, 'توکن نامعتبر یا منقضی شده است', null, 401);
    }

    /* Success */
    response(true, '', [
        'id' => (int) $admin['id'],
        'name' => $admin['name'],
        'username' => $admin['username']
    ]);
} catch (PDOException $e) {

    error_log('Admin profile error: ' . $e->getMessage());

    response(false, 'خطا در دریافت اطلاعات مدیر', null, 500);
} catch (Throwable $e) {

    error_log('Admin profile error: ' . $e->getMessage());

    response(false, 'خطای داخلی سرور', null, 500);
}
