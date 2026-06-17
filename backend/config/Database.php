<?php
namespace Config;

use PDO;

class Database {
    public static function getConnection(): PDO {
        $host     = getenv('DB_HOST')     ?: '127.0.0.1';
        $port     = getenv('DB_PORT')     ?: '3307';
        $db_name  = getenv('DB_NAME')     ?: 'my_cinema';
        $username = getenv('DB_USER')     ?: 'root';
        $password = getenv('DB_PASSWORD') ?: 'cinema123';

        try {
            $conn = new PDO("mysql:host=$host;port=$port;dbname=$db_name;charset=utf8", $username, $password);
            $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            return $conn;
        } catch(\PDOException $exception) {
            die("Erreur de connexion : " . $exception->getMessage());
        }
    }
}
