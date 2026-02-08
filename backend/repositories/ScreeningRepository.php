<?php
namespace Backend\Repositories;

use Backend\Config\Database; 
use PDO;

class ScreeningRepository {
    private $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function findAll() {
        $query = "SELECT s.*, m.title as movie_title, r.name as room_name 
                  FROM screenings s
                  JOIN movies m ON s.movie_id = m.id
                  JOIN rooms r ON s.room_id = r.id
                  ORDER BY s.start_time ASC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        try {
            $query = "INSERT INTO screenings (movie_id, room_id, start_time) 
                      VALUES (:movie_id, :room_id, :start_time)";
            $stmt = $this->db->prepare($query);
            return $stmt->execute([
                ':movie_id'   => $data['movie_id'],
                ':room_id'    => $data['room_id'],
                ':start_time' => $data['start_time']
            ]);
        } catch (\PDOException $e) {
            return false;
        }
    }
}