<?php
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/utils.php';

$data = read_json_body();
$title  = trim($data['title']  ?? '');
$artist = trim($data['artist'] ?? '');
$price  = $data['price'] ?? null;
$cover  = trim($data['cover'] ?? 'record1.png');

$errors = [];
if ($title === '')  $errors[] = 'title_required';
if ($artist === '') $errors[] = 'artist_required';
if ($price === null || !is_numeric($price)) $errors[] = 'price_numeric_required';
if ($errors) json_response(['error' => 'VALIDATION', 'fields' => $errors], 422);

try {
  $pdo = get_pdo();
  $stmt = $pdo->prepare("INSERT INTO products (title, artist, price, cover) VALUES (:title,:artist,:price,:cover)");
  $stmt->execute([':title'=>$title, ':artist'=>$artist, ':price'=>$price, ':cover'=>$cover]);
  json_response(['ok'=>true, 'id'=>(int)$pdo->lastInsertId()]);
} catch (Throwable $e) {
  json_response(['error'=>'DB_ERROR','message'=>$e->getMessage()], 500);
}
