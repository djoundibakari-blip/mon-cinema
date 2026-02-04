<?php
require_once '/home/djoundi/W-WEB-102-LYN-1-1-my_cinema-4/backend/config/Database.php';

$action = $_GET['action'] ?? null;

if ($action === 'list_movies') {
    $controller = new MovieController();
    $controller->listMovies();
} else {
    header('Content-Type: application/json');
    http_response_code(404);
    echo json_encode(["message" => "Action non reconnue"]);
}