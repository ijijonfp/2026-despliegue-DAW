<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/utils.php';

try {
  $pdo = get_pdo();
  $stmt = $pdo->query("SELECT id, title, artist, price, cover, created_at FROM products ORDER BY created_at DESC");
  json_response($stmt->fetchAll());
} catch (Throwable $e) {
  json_response(['error' => 'DB_ERROR', 'message' => $e->getMessage()], 500);
}
