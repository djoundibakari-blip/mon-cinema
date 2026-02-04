<?php
require_once __DIR__ . '/config/Database.php';

class MovieRepository {
    private $db;

    public function __construct() { 
        $this->db = new Database::getConnection();
    }

    public function findAll() {
        $query = "SELECT * FROM movies ORDER BY id DESC";
        $stmt = $this->db->prepare($query);
        $stmt->execute();
        
        return $stmt->fetchAll();
    }
}