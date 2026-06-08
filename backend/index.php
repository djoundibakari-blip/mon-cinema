<?php
ob_start();
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');

require_once __DIR__ . '/config/Database.php';
require_once __DIR__ . '/controllers/MovieControllers.php';
require_once __DIR__ . '/controllers/RoomController.php';
require_once __DIR__ . '/controllers/ScreeningController.php';

ob_end_clean();

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$action = $_GET['action'] ?? null;

try {
    switch ($action) {
        // --- FILMS ---
        case 'list_movies':
            (new MovieController())->listMovies();
            break;
        case 'create_movie':
            (new MovieController())->createMovie();
            break;
        case 'update_movie':
            $id = $_GET['id'] ?? null;
            (new MovieController())->updateMovie($id);
            break;
        case 'delete_movie':
            $id = $_GET['id'] ?? null;
            (new MovieController())->deleteMovie($id);
            break;

        // --- SALLES ---
        case 'list_rooms':
            (new RoomController())->listRooms();
            break;
        case 'create_room':
            (new RoomController())->createRoom();
            break;
        case 'update_room':
            $id = $_GET['id'] ?? null;
            (new RoomController())->updateRoom($id);
            break;
        case 'deactivate_room':
            $id = $_GET['id'] ?? null;
            (new RoomController())->deactivateRoom($id);
            break;

        // --- SÉANCES ---
        case 'list_screenings':
            (new ScreeningController())->listScreenings();
            break;
        case 'create_screening':
            (new ScreeningController())->createScreening();
            break;
        case 'delete_screening':
            $id = $_GET['id'] ?? null;
            (new ScreeningController())->deleteScreening($id);
            break;

        default:
            http_response_code(404);
            echo json_encode(["error" => "Action '$action' non reconnue"]);
            break;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
