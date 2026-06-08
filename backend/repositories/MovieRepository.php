<?php
namespace Repositories;

use Config\Database;
use PDO;

class MovieRepository {
    private $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function findAll() {
        $query = "SELECT m.*,
                    (SELECT COUNT(*) FROM screenings WHERE movie_id = m.id) AS has_screenings
                  FROM movies m ORDER BY m.id DESC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        $query = "INSERT INTO movies (title, description, duration, release_year, genre, director, image_url)
                  VALUES (:title, :description, :duration, :release_year, :genre, :director, :image_url)";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([
            ':title'        => $data['title'],
            ':description'  => $data['description'] ?? '',
            ':duration'     => $data['duration'],
            ':release_year' => $data['release_year'],
            ':genre'        => $data['genre'] ?? '',
            ':director'     => $data['director'] ?? '',
            ':image_url'    => $data['image_url'] ?? null,
        ]);
    }

    public function update($id, $data) {
        $query = "UPDATE movies SET title = :title, description = :description,
                  duration = :duration, release_year = :release_year,
                  genre = :genre, director = :director, image_url = :image_url WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([
            ':id'           => $id,
            ':title'        => $data['title'],
            ':description'  => $data['description'] ?? '',
            ':duration'     => $data['duration'],
            ':release_year' => $data['release_year'],
            ':genre'        => $data['genre'] ?? '',
            ':director'     => $data['director'] ?? '',
            ':image_url'    => $data['image_url'] ?? null,
        ]);
    }

    public function hasScreenings($id) {
        $query = "SELECT COUNT(*) FROM screenings WHERE movie_id = :id";
        $stmt = $this->db->prepare($query);
        $stmt->execute([':id' => $id]);
        return $stmt->fetchColumn() > 0;
    }

    public function delete($id) {
        $query = "DELETE FROM movies WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([':id' => $id]);
    }
}
