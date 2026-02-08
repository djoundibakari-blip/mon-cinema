<?php
// backend/models/Screening.php

class Screening {
    public $id;
    public $movie_id;
    public $room_id;
    public $start_time;

    public function __construct($data = []) {
        // Je lie l'identifiant du film et de la salle à cette séance précise
        $this->id = $data['id'] ?? null;
        $this->movie_id = $data['movie_id'] ?? null;
        $this->room_id = $data['room_id'] ?? null;
        $this->start_time = $data['start_time'] ?? null;
    }
}