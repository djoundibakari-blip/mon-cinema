<?php
require_once 'controllers/MovieController.php';

$action = $_GET['action'] ?? null;

if ($action === 'list_movies') {
    $controller = new MovieController();
    $controller->listMovies();
} else {
    header('Content-Type: application/json');
    http_response_code(404);
    echo json_encode(["message" => "Action non reconnue"]);
}