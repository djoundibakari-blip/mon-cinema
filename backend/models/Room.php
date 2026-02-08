<?php
// backend/models/Room.php

class Room {
    // Les infos d'une salle
    public $id;
    public $name;
    public $capacity;
    public $type;
    public $active;

    public function __construct($data = []) {
        // Je mets les bonnes valeurs pour chaque salle
        $this->id = $data['id'] ?? null;
        $this->name = $data['name'] ?? null;
        $this->capacity = $data['capacity'] ?? null;
        $this->type = $data['type'] ?? null;
        // Par défaut elle est ouverte (active)
        $this->active = $data['active'] ?? true;
    }
}