<?php
header('Content-Type: application/json; charset=utf-8');
require 'db.php';

$id = intval($_POST['id'] ?? 0);
if ($id <= 0) {
    echo json_encode(['success'=>false, 'message'=>'ID inválido']);
    exit;
}
$stmt = $conn->prepare("DELETE FROM reservas WHERE id = ?");
$stmt->bind_param('i', $id);
if ($stmt->execute()) {
    echo json_encode(['success'=>true, 'message'=>'Reserva eliminada.']);
} else {
    echo json_encode(['success'=>false, 'message'=>'No se pudo eliminar.']);
}
$stmt->close();
$conn->close();
