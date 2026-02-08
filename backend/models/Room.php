<?php
// backend/models/Room.php

class Room {
    public $id;
    public $name;
    public $capacity;
    public $type;
    public $active;

    public function __construct($data = []) {
        // J'initialise les propriétés de ma salle avec les données de la base
        $this->id = $data['id'] ?? null;
        $this->name = $data['name'] ?? null;
        $this->capacity = $data['capacity'] ?? null;
        $this->type = $data['type'] ?? null;
        // Par défaut, je considère la salle comme active
        $this->active = $data['active'] ?? true;
    }
}