<?php
// backend/controllers/ScreeningController.php

require_once __DIR__ . '/../repositories/ScreeningRepository.php';

class ScreeningController {
    private $screeningRepo;

    public function __construct() {
        // Pour gérer le planning
        $this->screeningRepo = new \Backend\Repositories\ScreeningRepository();
    }

    public function listScreenings() {
        // Voir toutes les séances
        $screenings = $this->screeningRepo->findAll();
        header('Content-Type: application/json');
        echo json_encode($screenings);
    }

    public function createScreening() {
        // Récupère les infos et crée la séance
        $data = json_decode(file_get_contents("php://input"), true);
        
        // Petite sécurité : je vérifie que j'ai tout reçu
        if (!isset($data['movie_id']) || !isset($data['room_id'])) {
            http_response_code(400);
            echo json_encode(["error" => "Il manque des infos"]);
            return;
        }

        $success = $this->screeningRepo->create($data);
        echo json_encode(["success" => $success]);
    }
}