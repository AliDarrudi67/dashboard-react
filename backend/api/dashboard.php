
<?php

require_once '../config/database.php';
require_once '../core/response.php';

checkMethod('GET');

try {

    // =========================
    // Summary
    // =========================

    $totalUsers = $pdo->query("
        SELECT COUNT(*) FROM users
    ")->fetchColumn();

    $totalProducts = $pdo->query("
        SELECT COUNT(*) FROM products
    ")->fetchColumn();

    $totalOrders = $pdo->query("
        SELECT COUNT(*) FROM orders
    ")->fetchColumn();

    $totalSales = $pdo->query("
        SELECT COALESCE(SUM(total_amount), 0)
        FROM orders
        WHERE status = 'completed'
    ")->fetchColumn();


    // =========================
    // Monthly Sales
    // =========================

    $stmt = $pdo->query("
        SELECT
            DATE_FORMAT(created_at, '%Y-%m') AS month,
            SUM(total_amount) AS sales
        FROM orders
        WHERE
            status = 'completed'
            AND created_at >= DATE_SUB(
                CURDATE(),
                INTERVAL 5 MONTH
            )
        GROUP BY DATE_FORMAT(created_at, '%Y-%m')
        ORDER BY month ASC
    ");

    $monthlySales = $stmt->fetchAll();

    $monthlySales = array_map(function ($item) {
        return [
            'month' => $item['month'],
            'sales' => (float) $item['sales']
        ];
    }, $monthlySales);


    // =========================
    // Order Statuses
    // =========================

    $stmt = $pdo->query("
        SELECT
            status,
            COUNT(*) AS count
        FROM orders
        GROUP BY status
    ");

    $statusResults = $stmt->fetchAll();

    $statuses = [
        'pending' => 0,
        'processing' => 0,
        'completed' => 0,
        'cancelled' => 0
    ];

    foreach ($statusResults as $item) {
        $statuses[$item['status']] = (int) $item['count'];
    }

    $orderStatuses = [];

    foreach ($statuses as $status => $count) {
        $orderStatuses[] = [
            'status' => $status,
            'count' => $count
        ];
    }


    // =========================
    // Latest Orders
    // =========================

    $stmt = $pdo->query("
        SELECT
            orders.id,
            orders.total_amount,
            orders.status,
            orders.created_at,
            users.name AS user_name,
            users.email AS user_email
        FROM orders
        INNER JOIN users
            ON users.id = orders.user_id
        ORDER BY orders.created_at DESC, orders.id DESC
        LIMIT 5
    ");

    $latestOrders = $stmt->fetchAll();

    $latestOrders = array_map(function ($item) {
        $item['id'] = (int) $item['id'];
        $item['total_amount'] = (float) $item['total_amount'];

        return $item;
    }, $latestOrders);


    // =========================
    // Response
    // =========================

    response(true, '', [
        'summary' => [
            'totalUsers' => (int) $totalUsers,
            'totalProducts' => (int) $totalProducts,
            'totalOrders' => (int) $totalOrders,
            'totalSales' => (float) $totalSales
        ],

        'monthlySales' => $monthlySales,

        'orderStatuses' => $orderStatuses,

        'latestOrders' => $latestOrders
    ]);
} catch (PDOException $e) {

    error_log($e->getMessage());

    response(
        false,
        'خطا در دریافت اطلاعات داشبورد',
        null,
        500
    );
}
