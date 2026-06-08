# My Cinema — Back-office de gestion

Application web de gestion de cinéma (films, salles, séances) construite en PHP 8.3+ (POO, architecture MVC, API REST) et Vanilla JS.

---

## Prérequis

- PHP 8.3+ (CLI ou serveur web)
- MySQL 8.0+
- Un navigateur moderne

---

## Installation

### 1. Cloner le dépôt

```bash
git clone <url-du-repo>
cd my-cinema
```

### 2. Créer la base de données

Importer le script SQL fourni dans votre client MySQL (phpMyAdmin, DBeaver, ligne de commande) :

```bash
mysql -u root -p < sql.sql
```

Ce script crée la base `my_cinema`, toutes les tables (`movies`, `rooms`, `screenings`) et insère des données de démo (10 films, 3 salles, 2 séances).

### 3. Configurer la connexion à la base de données

Ouvrir `backend/config/Database.php` et adapter les valeurs :

```php
$host     = "127.0.0.1";
$port     = "3306";          // port MySQL (3306 par défaut, 3307 si MAMP/WAMP)
$db_name  = "my_cinema";
$username = "root";
$password = "votre_mot_de_passe";
```

---

## Lancer le projet

### Option A — Serveur PHP intégré (recommandé pour le dev)

Lancer deux terminaux :

**Terminal 1 — Backend (API)**
```bash
cd backend
php -S localhost:8000
```

**Terminal 2 — Frontend**
```bash
cd Frontend
php -S localhost:8080
```

Puis ouvrir [http://localhost:8080](http://localhost:8080) dans le navigateur.

> Le frontend appelle le backend via `../backend/index.php`. Si vous utilisez deux ports différents, modifier `API_URL` dans chaque fichier HTML/JS pour pointer vers `http://localhost:8000/index.php`.

### Option B — Serveur WAMP/MAMP/XAMPP

Placer le dossier `my-cinema` dans le répertoire `www` (ou `htdocs`) et accéder à `http://localhost/my-cinema/Frontend/`.

---

## Structure du projet

```
my-cinema/
├── backend/
│   ├── config/
│   │   └── Database.php          # Connexion PDO
│   ├── controllers/
│   │   ├── MovieControllers.php  # CRUD films
│   │   ├── RoomController.php    # CRUD + soft-delete salles
│   │   └── ScreeningController.php # Séances + contrôle conflits
│   ├── models/
│   │   ├── movie.php
│   │   ├── Room.php
│   │   └── Screening.php
│   ├── repositories/
│   │   ├── MovieRepository.php
│   │   ├── RoomRepository.php
│   │   └── ScreeningRepository.php
│   └── index.php                 # Point d'entrée unique (routeur)
│
├── Frontend/
│   ├── index.html                # Dashboard
│   ├── films.html                # Gestion des films
│   ├── salles.html               # Gestion des salles
│   ├── planning.html             # Planning des séances
│   └── front.js                  # Helper chargement des selects
│
├── sql.sql                       # Script de création BDD + données de démo
└── README.md
```

---

## Fonctionnalités

### Films
- Lister tous les films avec synopsis, genre, réalisateur, durée
- Ajouter un film via formulaire
- Modifier un film (modal)
- Supprimer un film — **impossible si des séances y sont rattachées** (bouton grisé)

### Salles
- Lister toutes les salles (actives et inactives)
- Ajouter une salle (nom, capacité, type)
- **Soft delete** : désactiver/réactiver une salle (l'historique des séances est préservé)

### Planning
- Lister toutes les séances avec film, salle, heure de début et de fin calculée
- Créer une séance — **contrôle anti-chevauchement** : vérifie qu'aucune autre séance n'occupe la même salle sur le même créneau
- Supprimer une séance

---

## Points d'entrée de l'API

Toutes les requêtes passent par `backend/index.php?action=<action>`.

| Action | Méthode | Description |
|---|---|---|
| `list_movies` | GET | Liste tous les films |
| `create_movie` | POST | Crée un film |
| `update_movie&id=N` | POST | Met à jour le film N |
| `delete_movie&id=N` | DELETE | Supprime le film N (si sans séances) |
| `list_rooms` | GET | Liste toutes les salles |
| `create_room` | POST | Crée une salle |
| `update_room&id=N` | POST | Met à jour la salle N |
| `deactivate_room&id=N` | POST | Active/désactive la salle N |
| `list_screenings` | GET | Liste toutes les séances |
| `create_screening` | POST | Crée une séance (avec contrôle conflit) |
| `delete_screening&id=N` | DELETE | Supprime la séance N |
