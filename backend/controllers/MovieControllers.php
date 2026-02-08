<?php
// backend/controllers/MovieController.php

use Backend\Repositories\MovieRepository;

require_once __DIR__ . '/../repositories/MovieRepository.php';

class MovieController {
    private $movieRepo;

    public function __construct() {
        $this->movieRepo = new MovieRepository();
    }

    public function listMovies() {
        $movies = $this->movieRepo->findAll();
        header('Content-Type: application/json');
        echo json_encode($movies);
    }

    // CORRECTION : J'utilise les bons noms de méthodes du Repository
    public function createMovie() {
        $data = json_decode(file_get_contents("php://input"), true);
        $success = $this->movieRepo->create($data); // "create" et non "createMovie"
        echo json_encode(["success" => $success]);
    }

    public function deleteMovie($id) {
        // CORRECTION : Ajout de la méthode "hasScreenings" pour la sécurité
        if ($this->movieRepo->hasScreenings($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Ce film possède des séances, suppression impossible."]);
            return;
        }
        $success = $this->movieRepo->delete($id);
        echo json_encode(["success" => $success]);
    }
}