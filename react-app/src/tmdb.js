const KEY = import.meta.env.VITE_TMDB_KEY;
const BASE = 'https://api.themoviedb.org/3';

export const tmdbImg = (path, size = 'w185') =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

async function get(url) {
  try {
    const r = await fetch(url);
    if (!r.ok) return null;
    return r.json();
  } catch { return null; }
}

export async function getMovieCredits(title, year) {
  if (!KEY) return null;
  const search = await get(
    `${BASE}/search/movie?api_key=${KEY}&query=${encodeURIComponent(title)}&year=${year}&language=fr-FR`
  );
  const id = search?.results?.[0]?.id;
  if (!id) return null;
  return get(`${BASE}/movie/${id}/credits?api_key=${KEY}`);
}

export const hasTmdbKey = () => Boolean(KEY);
