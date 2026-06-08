<?php
require_once __DIR__ . '/../repositories/RoomRepository.php';

class RoomController {
    private $roomRepo;

    public function __construct() {
        $this->roomRepo = new Repositories\RoomRepository();
    }

    public function listRooms() {
        $rooms = $this->roomRepo->findAll();
        echo json_encode($rooms);
    }

    public function createRoom() {
        $data = json_decode(file_get_contents("php://input"), true);
        if (empty($data['name']) || empty($data['capacity'])) {
            http_response_code(400);
            echo json_encode(["error" => "Nom et capacité sont obligatoires"]);
            return;
        }
        $success = $this->roomRepo->create($data);
        echo json_encode(["success" => $success]);
    }

    public function updateRoom($id) {
        if (!$id) {
            http_response_code(400);
            echo json_encode(["error" => "ID manquant"]);
            return;
        }
        $data = json_decode(file_get_contents("php://input"), true);
        $success = $this->roomRepo->update($id, $data);
        echo json_encode(["success" => $success]);
    }

    // Soft delete: sets active = 0 to preserve historical screening data.
    public function deactivateRoom($id) {
        if (!$id) {
            http_response_code(400);
            echo json_encode(["error" => "ID manquant"]);
            return;
        }
        $data = json_decode(file_get_contents("php://input"), true);
        $activate = isset($data['activate']) && $data['activate'] === true;

        $success = $activate
            ? $this->roomRepo->activate($id)
            : $this->roomRepo->deactivate($id);

        echo json_encode(["success" => $success]);
    }
}
