document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('app');

    fetch('../backend/index.php?action=list_movies')
        .then(res => res.json())
        .then(movies => {
            container.innerHTML = movies.map(m => `
                <div class="card">
                    <h2>${m.title}</h2>
                    <p><strong>Réalisateur:</strong> ${m.director}</p>
                    <p>${m.description}</p>
                    <small>Année: ${m.release_year} | Durée: ${m.duration}min</small>
                </div>
            `).join('');
        })
        .catch(err => console.error("Erreur de chargement", err));
});