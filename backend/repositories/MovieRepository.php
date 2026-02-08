<?php
namespace Backend\Repositories;

use Backend\Config\Database; 
use PDO;

class MovieRepository {
    private $db;

    public function __construct() {
        // Je récupère la connexion à la base de données
        $this->db = Database::getConnection(); 
    }

    public function findAll() {
        // Je cherche tous les films du plus récent au plus vieux
        $query = "SELECT * FROM movies ORDER BY id DESC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        // J'ajoute un nouveau film avec toutes ses infos
        $query = "INSERT INTO movies (title, description, duration, release_year, genre, director) 
                  VALUES (:title, :description, :duration, :release_year, :genre, :director)";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([
            ':title'        => $data['title'],
            ':description'  => $data['description'],
            ':duration'     => $data['duration'],
            ':release_year' => $data['release_year'],
            ':genre'        => $data['genre'],
            ':director'     => $data['director']
        ]);
    }

    public function hasScreenings($id) {
        // Je regarde si le film a des séances de prévues
        $query = "SELECT COUNT(*) FROM screenings WHERE movie_id = :id";
        $stmt = $this->db->prepare($query);
        $stmt->execute([':id' => $id]);
        return $stmt->fetchColumn() > 0;
    }

    public function delete($id) {
        // Je supprime le film via son id
        $query = "DELETE FROM movies WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([':id' => $id]);
    }
}