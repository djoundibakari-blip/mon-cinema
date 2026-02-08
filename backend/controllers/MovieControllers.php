<?php
// backend/controllers/MovieController.php

use Backend\Repositories\MovieRepository;

require_once __DIR__ . '/../repositories/MovieRepository.php';

class MovieController {
    private $movieRepo;

    public function __construct() {
        // Je prépare mon accès aux films
        $this->movieRepo = new MovieRepository();
    }

    public function listMovies() {
        // Je récupère tout et je l'envoie en JSON
        $movies = $this->movieRepo->findAll();
        header('Content-Type: application/json');
        echo json_encode($movies);
    }

    public function createMovie() {
        // Je lis ce que le formulaire envoie pour créer le film
        $data = json_decode(file_get_contents("php://input"), true);
        $success = $this->movieRepo->create($data);
        echo json_encode(["success" => $success]);
    }

    public function deleteMovie($id) {
        // Je vérifie si on peut supprimer sans casser les séances
        if ($this->movieRepo->hasScreenings($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Suppression impossible : séances en cours"]);
            return;
        }
        $success = $this->movieRepo->delete($id);
        echo json_encode(["success" => $success]);
    }
}