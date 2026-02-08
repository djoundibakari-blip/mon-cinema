const API_URL = '../backend/Database.php';

async function chargerLesChoixSQL() {
    try {
        // 1. Charger les FILMS
        const resMovies = await fetch(`${API_URL}?action=list_movies`);
        const movies = await resMovies.json();
        
        const movieSelect = document.getElementById('movie_id');
        if (movieSelect) {
            // On initialise avec une option vide par défaut
            movieSelect.innerHTML = '<option value="">-- Sélectionner un film --</option>';
            // On ajoute chaque film de la base de données
            movies.forEach(movie => {
                const option = document.createElement('option');
                option.value = movie.id; // L'ID SQL
                option.textContent = movie.title; // Le titre visible
                movieSelect.appendChild(option);
            });
        }

        // 2. Charger les SALLES
        const resRooms = await fetch(`${API_URL}?action=list_rooms`);
        const rooms = await resRooms.json();
        
        const roomSelect = document.getElementById('room_id');
        if (roomSelect) {
            roomSelect.innerHTML = '<option value="">-- Choisir une salle --</option>';
            rooms.forEach(room => {
                const option = document.createElement('option');
                option.value = room.id;
                option.textContent = `${room.name} (${room.type})`;
                roomSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error("Erreur lors du chargement des données SQL :", error);
    }
}

// Crucial : On attend que le DOM soit prêt
document.addEventListener('DOMContentLoaded', chargerLesChoixSQL);