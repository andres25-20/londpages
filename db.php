<?php

$DB_HOST = 'localhost';
$DB_USER = 'root';
$DB_PASS = '';
$DB_NAME = 'db_pages';

$conn = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);
if ($conn->connect_errno) {

    http_response_code(500);
    die("Conexión fallida a la base de datos.");
}
$conn->set_charset('utf8mb4');
