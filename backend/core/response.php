<?php

header('Content-Type: application/json; charset=utf-8');

header('Access-Control-Allow-Origin: *');

header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');

header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function response($result, $error = '', $data = null, $statusCode = 200)
{
    http_response_code($statusCode);

    echo json_encode([
        'result' => $result,
        'error' => $error,
        'data' => $data
    ], JSON_UNESCAPED_UNICODE);

    exit;
}

function checkMethod($method)
{
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        response(
            false,
            'متد درخواست مجاز نیست',
            null,
            405
        );
    }
}
