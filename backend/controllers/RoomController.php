<?php
// backend/controllers/RoomController.php

require_once __DIR__ . '/../repositories/RoomRepository.php';

class RoomController {
    private $roomRepo;

    public function __construct() {
        // Pour gérer les salles
        $this->roomRepo = new \Backend\Repositories\RoomRepository();
    }

    public function listRooms() {
        // Liste de toutes les salles
        $rooms = $this->roomRepo->findAll();
        header('Content-Type: application/json');
        echo json_encode($rooms);
    }

    public function createRoom() {
        // Enregistrer une nouvelle salle
        $data = json_decode(file_get_contents("php://input"), true);
        $success = $this->roomRepo->create($data);
        echo json_encode(["success" => $success]);
    }
}