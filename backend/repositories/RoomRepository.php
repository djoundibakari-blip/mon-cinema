<?php
namespace Repositories;

use Config\Database;
use PDO;

class RoomRepository {
    private $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function findAll() {
        $query = "SELECT * FROM rooms ORDER BY name ASC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        $query = "INSERT INTO rooms (name, capacity, type, active) VALUES (:name, :capacity, :type, 1)";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([
            ':name'     => $data['name'],
            ':capacity' => $data['capacity'],
            ':type'     => $data['type']
        ]);
    }

    public function update($id, $data) {
        $query = "UPDATE rooms SET name = :name, capacity = :capacity, type = :type WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([
            ':id'       => $id,
            ':name'     => $data['name'],
            ':capacity' => $data['capacity'],
            ':type'     => $data['type']
        ]);
    }

    // Soft delete: marks the room as inactive instead of deleting it.
    // This preserves historical screening data linked to this room.
    public function deactivate($id) {
        $query = "UPDATE rooms SET active = 0 WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([':id' => $id]);
    }

    public function activate($id) {
        $query = "UPDATE rooms SET active = 1 WHERE id = :id";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([':id' => $id]);
    }
}
