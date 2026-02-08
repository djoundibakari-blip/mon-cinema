<?php
// backend/controllers/ScreeningController.php

require_once __DIR__ . '/../repositories/ScreeningRepository.php';

class ScreeningController {
    private $screeningRepo;

    public function __construct() {
        $this->screeningRepo = new \Backend\Repositories\ScreeningRepository();
    }

    public function listScreenings() {
        $screenings = $this->screeningRepo->findAll();
        header('Content-Type: application/json');
        echo json_encode($screenings);
    }

    public function createScreening() {
        // On récupère les données envoyées par le formulaire (movie_id, room_id, start_time)
        $data = json_decode(file_get_contents("php://input"), true);
        header('Content-Type: application/json');

        // 1. On vérifie si les données sont complètes
        if (!isset($data['movie_id']) || !isset($data['room_id']) || !isset($data['start_time'])) {
            http_response_code(400);
            echo json_encode(["error" => "Données incomplètes."]);
            return;
        }

        // 2. On appelle la création dans le repository
        $success = $this->screeningRepo->create($data);

        if ($success) {
            echo json_encode(["success" => true]);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Erreur lors de l'insertion en base de données."]);
        }
    }
}