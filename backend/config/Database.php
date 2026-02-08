<?php
namespace Backend\Config;

use PDO;

// Ma classe pour me connecter à la base de données
class Database {
    // Je crée une fonction statique pour pas avoir à recréer l'objet à chaque fois
    public static function getConnection(): PDO {
        // Mes infos pour me connecter à MySQL (sur mon PC c'est root et vide)
        $host = "localhost";
        $db_name = "my_cinema";
        $username = "root";
        $password = ""; // Pas de mot de passe ici

        try {
            // Ici je crée le lien vers la base de données avec PDO
            $conn = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8", $username, $password);
            
            // Ça c'est super important pour voir les erreurs si je me trompe dans mon SQL
            $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            
            // Je demande à ce que les résultats soient toujours des tableaux associatifs (plus simple à lire)
            $conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            
            // Je renvoie la connexion si tout a marché !
            return $conn;
        } catch(\PDOException $exception) {
            // Si ça plante (mauvais mdp ou db pas créée), j'affiche le message d'erreur et j'arrête tout
            die("Mince, ça n'a pas marché : " . $exception->getMessage());
        }
    }
}