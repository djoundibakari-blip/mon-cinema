<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>My Cinema - Planning</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 font-sans">
    <nav class="bg-slate-800 p-4 text-white flex justify-center space-x-6">
        <a href="index.html" class="hover:text-red-500">Accueil</a>
        <a href="films.html" class="hover:text-red-500">Films</a>
        <a href="salles.html" class="hover:text-red-500">Salles</a>
        <a href="planning.html" class="text-red-500 font-bold">Planning</a>
    </nav>

    <main class="container mx-auto px-4 py-8">
        <section class="bg-white p-6 rounded-xl shadow-lg mb-8 border-t-4 border-red-600">
            <h2 class="text-xl font-bold mb-4 italic">Programmer une nouvelle séance</h2>
            <form id="screening-form" class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select id="movie_id" class="border p-2 rounded" required>
                    <option value="">-- Charger les films --</option>
                </select>
                <select id="room_id" class="border p-2 rounded" required>
                    <option value="">-- Charger les salles --</option>
                </select>
                <input type="datetime-local" id="start_time" class="border p-2 rounded" required>
                <button type="submit" class="bg-red-600 text-white font-bold rounded hover:bg-red-700 transition">Valider</button>
            </form>
        </section>

        <h1 class="text-2xl font-black mb-6 uppercase tracking-widest">Le Planning</h1>
        <div id="screenings-list" class="space-y-4"></div>
    </main>

    <script>
        const API = '../backend/Database.php';

        // 1. CHARGER LES FILMS ET SALLES DANS LES SELECT
        async function loadFormData() {
            try {
                const [movies, rooms] = await Promise.all([
                    fetch(`${API}?action=list_movies`).then(r => r.json()),
                    fetch(`${API}?action=list_rooms`).then(r => r.json())
                ]);

                document.getElementById('movie_id').innerHTML = '<option value="">Choisir un film</option>' + 
                    movies.map(m => `<option value="${m.id}">${m.title}</option>`).join('');

                document.getElementById('room_id').innerHTML = '<option value="">Choisir une salle</option>' + 
                    rooms.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
            } catch (err) { console.error("Erreur SQL :", err); }
        }

        // 2. AFFICHER LE PLANNING
        async function loadScreenings() {
            const screenings = await fetch(`${API}?action=list_screenings`).then(r => r.json());
            const list = document.getElementById('screenings-list');
            list.innerHTML = screenings.map(s => `
                <div class="bg-white p-4 rounded shadow flex justify-between items-center border-l-4 border-red-600">
                    <div>
                        <span class="font-black text-lg">${s.movie_title}</span>
                        <p class="text-gray-500 text-sm italic">${s.room_name}</p>
                    </div>
                    <div class="text-red-600 font-mono font-bold">${s.start_time.replace('T', ' ')}</div>
                </div>
            `).join('');
        }

        // 3. ENVOYER AU SQL
        document.getElementById('screening-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                movie_id: document.getElementById('movie_id').value,
                room_id: document.getElementById('room_id').value,
                start_time: document.getElementById('start_time').value
            };

            await fetch(`${API}?action=create_screening`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(data)
            });
            
            e.target.reset();
            loadScreenings();
        });

        document.addEventListener('DOMContentLoaded', () => {
            loadFormData();
            loadScreenings();
        });
    </script>
</body>
</html>