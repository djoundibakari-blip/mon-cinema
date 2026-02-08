<?php
// backend/index.php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS, DELETE");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// 1. On charge la configuration d'abord
require_once __DIR__ . '/config/Database.php';

// 2. On charge les Repositories (ils ont besoin de Database)
require_once __DIR__ . '/repositories/MovieRepository.php';
require_once __DIR__ . '/repositories/RoomRepository.php';
require_once __DIR__ . '/repositories/ScreeningRepository.php';

// 3. On charge les Controllers
require_once __DIR__ . '/controllers/MovieController.php';
require_once __DIR__ . '/controllers/RoomController.php';
require_once __DIR__ . '/controllers/ScreeningController.php';

$action = $_GET['action'] ?? '';
$id = $_GET['id'] ?? null;

switch ($action) {
    case 'list_movies':
        (new MovieController())->listMovies();
        break;
    case 'create_movie':
        (new MovieController())->createMovie();
        break;
    case 'list_rooms':
        (new RoomController())->listRooms();
        break;
    case 'list_screenings':
        (new ScreeningController())->listScreenings();
        break;
    // Ajoute tes autres cases ici...
    default:
        echo json_encode(["message" => "Action non reconnue"]);
        break;
}