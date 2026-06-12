const BASE = '/api';

async function req(action, opts = {}) {
  try {
    const res = await fetch(`${BASE}?action=${action}`, opts);
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export const api = {
  getMovies:     ()     => req('list_movies'),
  getRooms:      ()     => req('list_rooms'),
  getScreenings: ()     => req('list_screenings'),
  createMovie:   (data) => req('create_movie',   { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) }),
  deleteMovie:   (id)   => req(`delete_movie&id=${id}`, { method:'DELETE' }),
  createRoom:    (data) => req('create_room',    { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) }),
  createScreening:(data)=> req('create_screening',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) }),
};
