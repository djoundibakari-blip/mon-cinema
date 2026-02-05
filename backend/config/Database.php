<?php
namespace Backend\Config;

use PDO;

class Database {
    public static function getConnection(): PDO {
        return new PDO(
            "mysql:host=localhost;dbname=my_cinema;charset=utf8",
            "root",
            "",
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
            ]
        );
    }
}
