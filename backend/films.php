<?php
$apiKey = "9576f3918828313f3c4c5373837ba511";
$baseUrl = "https://api.themoviedb.org/3/";

$params = [
    'api_key'  => $apiKey,
    'language' => 'fr-FR',
    'query'    => 'Interstellar' 
];
$url = $baseUrl . "search/movie?" . http_build_query($params);
$json = file_get_contents($url);
$data = json_decode($json, true);
if (!empty($data['results'])) {
    $film = $data['results'][0];
    echo "<h1>" . $film['title'] . "</h1>";
    echo "<p>" . $film['overview'] . "</p>";
}
?>