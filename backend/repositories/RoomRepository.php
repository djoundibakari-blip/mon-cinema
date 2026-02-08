<?php
namespace Backend\Repositories;

use Backend\Config\Database; 
use PDO;

class RoomRepository {
    private $db;

    public function __construct() {
        // Connexion SQL
        $this->db = Database::getConnection();
    }

    public function findAll() {
        // Je récupère les salles par ordre alphabétique
        $query = "SELECT * FROM rooms ORDER BY name ASC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data) {
        // J'enregistre une nouvelle salle dans la table
        $query = "INSERT INTO rooms (name, capacity, type, active) VALUES (:name, :capacity, :type, :active)";
        $stmt = $this->db->prepare($query);
        return $stmt->execute([
            ':name' => $data['name'],
            ':capacity' => $data['capacity'],
            ':type' => $data['type'],
            ':active' => $data['active'] ?? 1
        ]);
    }

    public function update($id, $data) {
        // Pour modifier les infos d'une salle déjà créée
        $query = "UPDATE rooms SET name = :name, capacity = :capacity, type = :type, active = :active WHERE id = :id";
        $stmt = $this->db->prepare($query);
        $data['id'] = $id;
        return $stmt->execute($data);
    }
}