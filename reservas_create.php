<?php
header('Content-Type: application/json; charset=utf-8');
require 'db.php';

$nombre = trim($_POST['nombre'] ?? '');
$apellido = trim($_POST['apellido'] ?? '');
$telefono = trim($_POST['telefono'] ?? '');
$habitacion = trim($_POST['habitacion'] ?? '');
$fecha_ingreso = trim($_POST['fecha_ingreso'] ?? '');
$fecha_salida = trim($_POST['fecha_salida'] ?? '');
$precio_raw = trim($_POST['precio'] ?? '');
$precio = floatval(str_replace(',', '.', $precio_raw));

function valid_date($d) {
    $dt = DateTime::createFromFormat('Y-m-d', $d);
    return $dt && $dt->format('Y-m-d') === $d;
}
if ($nombre==='' || $apellido==='' || $telefono==='' || $habitacion==='' || !valid_date($fecha_ingreso) || !valid_date($fecha_salida) || $precio<=0) {
    echo json_encode(['success'=>false, 'message'=>'Datos inválidos. Verifica los campos requeridos.']);
    exit;
}
if ($fecha_salida <= $fecha_ingreso) {
    echo json_encode(['success'=>false, 'message'=>'La fecha de salida debe ser posterior a la fecha de ingreso.']);
    exit;
}

$stmt = $conn->prepare("INSERT INTO reservas (nombre, apellido, telefono, habitacion, fecha_ingreso, fecha_salida, precio) VALUES (?, ?, ?, ?, ?, ?, ?)");
if (!$stmt) {
    echo json_encode(['success'=>false, 'message'=>'Error al preparar la consulta.']);
    exit;
}
$stmt->bind_param('ssssssd', $nombre, $apellido, $telefono, $habitacion, $fecha_ingreso, $fecha_salida, $precio);
if ($stmt->execute()) {
    echo json_encode(['success'=>true, 'message'=>'Reserva registrada.', 'id'=>$stmt->insert_id]);
} else {
    echo json_encode(['success'=>false, 'message'=>'Error al guardar la reserva.']);
}
$stmt->close();
$conn->close();
