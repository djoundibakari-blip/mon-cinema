<?php
class Movie {
    public $id;
    public $title;
    public $description;
    public $duration;
    public $release_year;
    public $genre;
    public $director;

    public function __construct($data = []) {
        $this->id = $data['id'] ?? null;
        $this->title = $data['title'] ?? null;
        $this->description = $data['description'] ?? null;
        $this->duration = $data['duration'] ?? null;
        $this->release_year = $data['release_year'] ?? null;
        $this->genre = $data['genre'] ?? null;
        $this->director = $data['director'] ?? null;
    }
}