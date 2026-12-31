<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

function respond(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method === 'GET') {
    $search = trim((string)($_GET['search'] ?? ''));

    if ($search !== '') {
        $like = '%' . $search . '%';
        $stmt = $conn->prepare(
            'SELECT id, name, price, quantity, category, created_at
             FROM products
             WHERE name LIKE ? OR category LIKE ?
             ORDER BY id DESC'
        );
        $stmt->bind_param('ss', $like, $like);
    } else {
        $stmt = $conn->prepare(
            'SELECT id, name, price, quantity, category, created_at
             FROM products
             ORDER BY id DESC'
        );
    }

    $stmt->execute();
    $result = $stmt->get_result();
    $products = [];

    while ($row = $result->fetch_assoc()) {
        $row['id'] = (int)$row['id'];
        $row['price'] = (float)$row['price'];
        $row['quantity'] = (int)$row['quantity'];
        $products[] = $row;
    }

    $stmt->close();
    respond(200, ['products' => $products]);
}

if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '', true);
    if (!is_array($data)) {
        $data = $_POST;
    }

    $name     = trim((string)($data['name'] ?? ''));
    $category = trim((string)($data['category'] ?? ''));
    $price    = filter_var($data['price'] ?? null, FILTER_VALIDATE_FLOAT);
    $quantity = filter_var($data['quantity'] ?? null, FILTER_VALIDATE_INT);

    if ($name === '' || $category === '' || $price === false || $price < 0.01 || $quantity === false || $quantity < 0) {
        respond(422, ['error' => 'Provide valid name, category, price (>= 0.01), and quantity (>= 0).']);
    }

    $stmt = $conn->prepare(
        'INSERT INTO products (name, price, quantity, category) VALUES (?, ?, ?, ?)'
    );
    $stmt->bind_param('sdis', $name, $price, $quantity, $category);
    $stmt->execute();
    $newId = (int)$conn->insert_id;
    $stmt->close();

    respond(201, [
        'message' => 'Product added',
        'product' => [
            'id' => $newId,
            'name' => $name,
            'price' => round((float)$price, 2),
            'quantity' => (int)$quantity,
            'category' => $category,
        ],
    ]);
}

if ($method === 'DELETE') {
    $id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);
    if ($id === false || $id <= 0) {
        respond(400, ['error' => 'Invalid product id']);
    }

    $stmt = $conn->prepare('DELETE FROM products WHERE id = ?');
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $affected = $stmt->affected_rows;
    $stmt->close();

    if ($affected === 0) {
        respond(404, ['error' => 'Product not found']);
    }

    respond(200, ['message' => 'Product deleted', 'id' => $id]);
}

respond(405, ['error' => 'Method not allowed']);
