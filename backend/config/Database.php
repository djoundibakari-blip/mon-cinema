<?php
namespace Backend\Config;

use PDO;

class Database {
    public static function getConnection(): PDO {
        $host = "localhost";
        $db_name = "my_cinema";
        $username = "root";
        $password = "";

        try {
            $conn = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8", $username, $password);
            $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            return $conn;
        } catch(\PDOException $exception) {
            die("Erreur de connexion : " . $exception->getMessage());
        }
    }
}