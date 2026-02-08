// On définit l'URL vers ton routeur (ton fichier Database.php à la racine du backend)
const API_URL = '../backend/Database.php';

// Cette fonction va chercher les données en SQL et les injecte dans les menus déroulants
function chargerLesChoixSQL() {
    // 1. Récupération des FILMS
    fetch(`${API_URL}?action=list_movies`)
        .then(res => res.json())
        .then(movies => {
            const movieSelect = document.getElementById('movie_id');
            if (movieSelect) {
                // On remplit le <select> avec les titres et IDs de ta table 'movies'
                movieSelect.innerHTML = '<option value="">-- Sélectionner un film --</option>' + 
                    movies.map(m => `<option value="${m.id}">${m.title}</option>`).join('');
            }
        });

    // 2. Récupération des SALLES
    fetch(`${API_URL}?action=list_rooms`)
        .then(res => res.json())
        .then(rooms => {
            const roomSelect = document.getElementById('room_id');
            if (roomSelect) {
                // On remplit le <select> avec les noms et IDs de ta table 'rooms'
                roomSelect.innerHTML = '<option value="">-- Choisir une salle --</option>' + 
                    rooms.map(r => `<option value="${r.id}">${r.name} (${r.type})</option>`).join('');
            }
        });
}

// On lance la fonction dès que la page est prête
document.addEventListener('DOMContentLoaded', chargerLesChoixSQL);