<?php
require_once __DIR__ . '/repositories/MovieRepository.php';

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
}