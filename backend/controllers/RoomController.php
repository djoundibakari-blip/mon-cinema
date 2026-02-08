<?php
// backend/controllers/RoomController.php

require_once __DIR__ . '/../repositories/RoomRepository.php';

class RoomController {
    private $roomRepo;

    public function __construct() {
        // J'instancie mon repository pour gérer les salles
        $this->roomRepo = new \Backend\Repositories\RoomRepository();
    }

    // Je liste toutes les salles (Standard, IMAX, etc.) [cite: 39]
    public function listRooms() {
        $rooms = $this->roomRepo->findAll(); // Correction du nom
        header('Content-Type: application/json');
        echo json_encode($rooms);
    }

    // Je crée une nouvelle salle via les données du gérant
    public function createRoom() {
        $data = json_decode(file_get_contents("php://input"), true);
        $success = $this->roomRepo->create($data); // Correction du nom
        header('Content-Type: application/json');
        echo json_encode(["success" => $success]);
    }

    // Je mets à jour les informations d'une salle
    public function updateRoom($id) {
        $data = json_decode(file_get_contents("php://input"), true);
        $success = $this->roomRepo->update($id, $data); // Correction du nom
        header('Content-Type: application/json');
        echo json_encode(["success" => $success]);
    }
}