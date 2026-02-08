-- Je commence par créer ma base de données si elle n'existe pas déjà
CREATE DATABASE IF NOT EXISTS my_cinema;
USE my_cinema;

-- Je crée ma table pour stocker les films
-- J'ai ajouté "updated_at" pour suivre les modifications comme demandé
CREATE TABLE IF NOT EXISTS movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration INT NOT NULL,
    release_year INT NOT NULL,
    genre VARCHAR(255),
    director VARCHAR(255),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Je crée ma table pour les salles de cinéma
-- J'inclus la capacité et le type (IMAX, 4DX, etc.)
CREATE TABLE IF NOT EXISTS rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    capacity INT NOT NULL,
    type VARCHAR(255), 
    active BOOLEAN NOT NULL DEFAULT 1, 
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Je crée ma table pour le planning des séances
-- J'ai bien mis les clés étrangères pour lier les séances aux films et aux salles
CREATE TABLE IF NOT EXISTS screenings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    movie_id INT NOT NULL,
    room_id INT NOT NULL,
    start_time DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (movie_id) REFERENCES movies(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
);  

-- J'insère mes 10 films de test pour remplir mon catalogue au démarrage
INSERT INTO movies (title, description, duration, release_year, genre, director) VALUES
('Inception', 'Un voleur qui subtilise des secrets par le biais du rêve.', 148, 2010, 'Sci-Fi', 'Christopher Nolan'),
('Interstellar', 'Un voyage à travers un trou de ver pour sauver l''humanité.', 169, 2014, 'Sci-Fi', 'Christopher Nolan'),
('Parasite', 'Une famille pauvre s''immisce dans le quotidien d''une famille riche.', 132, 2019, 'Thriller', 'Bong Joon-ho'),
('The Dark Knight', 'Batman affronte le Joker à Gotham City.', 152, 2008, 'Action', 'Christopher Nolan'),
('Pulp Fiction', 'Les vies de plusieurs criminels s''entrecroisent à L.A.', 154, 1994, 'Crime', 'Quentin Tarantino'),
('The Matrix', 'Un pirate informatique découvre la vraie nature de la réalité.', 136, 1999, 'Sci-Fi', 'Lana & Lilly Wachowski'),
('Gladiator', 'Un général romain devient gladiateur pour se venger.', 155, 2000, 'Drama', 'Ridley Scott'),
('Le Roi Lion', 'Le jeune lion Simba doit reprendre sa place de roi.', 88, 1994, 'Animation', 'Roger Allers'),
('Seven', 'Deux inspecteurs traquent un tueur utilisant les 7 péchés capitaux.', 127, 1995, 'Thriller', 'David Fincher'),
('Django Unchained', 'Un esclave libéré s''associe à un chasseur de primes.', 165, 2012, 'Western', 'Quentin Tarantino');

-- J'ajoute mes 3 salles de départ
INSERT INTO rooms (name, capacity, type) VALUES
('Salle Prestige', 50, 'IMAX'),
('Salle 2', 120, 'Standard'),
('Salle 3', 80, '3D');

-- Je prévois mes premières séances pour vérifier que mes jointures SQL fonctionnent
INSERT INTO screenings (movie_id, room_id, start_time) VALUES
(1, 1, '2024-05-20 20:00:00'),
(2, 2, '2024-05-20 21:00:00');