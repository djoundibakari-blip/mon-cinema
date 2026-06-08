<?php
require_once __DIR__ . '/../repositories/ScreeningRepository.php';

class ScreeningController {
    private $screeningRepo;

    public function __construct() {
        $this->screeningRepo = new Repositories\ScreeningRepository();
    }

    public function listScreenings() {
        $screenings = $this->screeningRepo->findAll();
        echo json_encode($screenings);
    }

    public function createScreening() {
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['movie_id']) || empty($data['room_id']) || empty($data['start_time'])) {
            http_response_code(400);
            echo json_encode(["error" => "Film, salle et horaire sont obligatoires"]);
            return;
        }

        if ($this->screeningRepo->hasConflict((int)$data['movie_id'], (int)$data['room_id'], $data['start_time'])) {
            http_response_code(409);
            echo json_encode(["error" => "Conflit d'horaires : une autre séance occupe déjà cette salle sur ce créneau"]);
            return;
        }

        $success = $this->screeningRepo->create($data);
        echo json_encode(["success" => $success]);
    }

    public function deleteScreening($id) {
        if (!$id) {
            http_response_code(400);
            echo json_encode(["error" => "ID manquant"]);
            return;
        }
        $success = $this->screeningRepo->delete($id);
        echo json_encode(["success" => $success]);
    }
}
