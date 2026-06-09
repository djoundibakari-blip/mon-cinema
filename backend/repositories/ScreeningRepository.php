<?php
namespace Repositories;

use __PHP_Incomplete_Class;
use Config\Database;
use PDO;

class ScreeningRepository {
    private $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function findAll() {
        $query = "SELECT s.*, m.title AS movie_title, m.duration AS movie_duration,
                         r.name AS room_name
                  FROM screenings s
                  JOIN movies m ON s.movie_id = m.id
                  JOIN rooms r ON s.room_id = r.id
                  ORDER BY s.start_time ASC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Checks if a new screening (movie_id, room_id, start_time) overlaps an existing one in the same room.
    // Two intervals [A, A+dA] and [B, B+dB] overlap when A < B+dB AND B < A+dA.
    public function hasConflict(int $movie_id, int $room_id, string $start_time, ?int $exclude_id = null): bool {
        $stmt = $this->db->prepare("SELECT duration FROM movies WHERE id = :id");
        $stmt->execute([':id' => $movie_id]);
        $duration = (int) $stmt->fetchColumn();

        $excludeClause = $exclude_id !== null ? "AND s.id != :exclude_id" : "";

        $query = "SELECT COUNT(*) FROM screenings s
                  JOIN movies m ON s.movie_id = m.id
                  WHERE s.room_id = :room_id
                  $excludeClause
                  AND :new_start < DATE_ADD(s.start_time, INTERVAL m.duration MINUTE)
                  AND DATE_ADD(:new_start2, INTERVAL :duration MINUTE) > s.start_time";

        $stmt = $this->db->prepare($query);
        $params = [
            ':room_id'    => $room_id,
            ':new_start'  => $start_time,
            ':new_start2' => $start_time,
            ':duration'   => $duration
        ];
        if ($exclude_id !== null) {
            $params[':exclude_id'] = $exclude_id;
        }
        $stmt->execute($params);
        return (int) $stmt->fetchColumn() > 0;
    }

    public function create($data) {
        $query = "INSERT INTO screenings (movie_id, room_id, start_time)
                  VALUES (:movie_id, :room_id, :start_time)";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([
            ':movie_id'   => $data['movie_id'],
            ':room_id'    => $data['room_id'],
            ':start_time' => $data['start_time']
        ]);
    }

    public function delete($id) {
        $query = "DELETE FROM screenings WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([':id' => $id]);
    }
}