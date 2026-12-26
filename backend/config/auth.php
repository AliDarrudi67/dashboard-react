<?php

function authenticateAdmin(PDO $pdo): array
{
    $token = $_GET['token'] ?? '';

    if ($token === '') {
        http_response_code(401);
        echo json_encode([
            'result' => false,
            'error' => 'Unauthorized'
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $tokenHash = hash('sha256', $token);

    $stmt = $pdo->prepare("
        SELECT a.id, a.name, a.username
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
        echo json_encode([
            'result' => false,
            'error' => 'Unauthorized'
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    return $admin;
}
