<?php
use Repositories\MovieRepository;

require_once __DIR__ . '/../repositories/MovieRepository.php';

class MovieController {
    private $movieRepo;

    public function __construct() {
        $this->movieRepo = new MovieRepository();
    }

    public function listMovies() {
        $movies = $this->movieRepo->findAll();
        echo json_encode($movies);
    }

    public function createMovie() {
        $data = json_decode(file_get_contents("php://input"), true);
        if (empty($data['title']) || empty($data['duration']) || empty($data['release_year'])) {
            http_response_code(400);
            echo json_encode(["error" => "Titre, durée et année sont obligatoires"]);
            return;
        }
        $success = $this->movieRepo->create($data);
        echo json_encode(["success" => $success]);
    }

    public function updateMovie($id) {
        if (!$id) {
            http_response_code(400);
            echo json_encode(["error" => "ID manquant"]);
            return;
        }
        $data = json_decode(file_get_contents("php://input"), true);
        $success = $this->movieRepo->update($id, $data);
        echo json_encode(["success" => $success]);
    }

    public function deleteMovie($id) {
        if (!$id) {
            http_response_code(400);
            echo json_encode(["error" => "ID manquant"]);
            return;
        }
        if ($this->movieRepo->hasScreenings($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Suppression impossible : des séances sont rattachées à ce film"]);
            return;
        }
        $success = $this->movieRepo->delete($id);
        echo json_encode(["success" => $success]);
    }
}
