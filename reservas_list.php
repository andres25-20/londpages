<?php
header('Content-Type: application/json; charset=utf-8');
require 'db.php';

$q = $conn->query("SELECT id, nombre, apellido, telefono, habitacion, fecha_ingreso, fecha_salida, precio, created_at FROM reservas ORDER BY created_at DESC");
$data = [];
if ($q) {
    while ($r = $q->fetch_assoc()) {
        $data[] = $r;
    }
}
echo json_encode(['success'=>true, 'data'=>$data]);
$conn->close();
