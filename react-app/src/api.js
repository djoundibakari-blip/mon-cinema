const BASE = import.meta.env.VITE_API_URL ?? '/api';

const DEMO_MOVIES = [
  { id:1,  title:'Inception',       description:"Dom Cobb est un voleur d'élite spécialisé dans l'infiltration des rêves pour subtiliser des secrets.", duration:148, release_year:2010, genre:'Sci-Fi',     director:'Christopher Nolan', image_url:'/posters/inception.jpg' },
  { id:2,  title:'Interstellar',    description:"Un groupe d'explorateurs utilise un trou de ver pour dépasser les limites de voyage de l'espace humain.", duration:169, release_year:2014, genre:'Sci-Fi',     director:'Christopher Nolan', image_url:'/posters/interstellar.jpg' },
  { id:3,  title:'Parasite',        description:"La famille Ki-taek, sans emploi, infiltre peu à peu le foyer d'une famille riche.", duration:132, release_year:2019, genre:'Thriller',  director:'Bong Joon-ho',      image_url:'/posters/parasite.jpg' },
  { id:4,  title:'The Dark Knight', description:"Batman affronte le Joker, un criminel anarchiste qui plonge Gotham City dans le chaos.", duration:152, release_year:2008, genre:'Action',    director:'Christopher Nolan', image_url:'/posters/dark-knight.jpg' },
  { id:5,  title:'Pulp Fiction',    description:"Les histoires entremêlées de criminels, gangsters et personnages ordinaires dans Los Angeles.", duration:154, release_year:1994, genre:'Crime',     director:'Quentin Tarantino', image_url:'/posters/pulp-fiction.jpg' },
  { id:6,  title:'The Matrix',      description:"Un hacker découvre que la réalité telle qu'il la perçoit est une simulation informatique.", duration:136, release_year:1999, genre:'Sci-Fi',     director:'Wachowski Sisters', image_url:'/posters/matrix.jpg' },
  { id:7,  title:'Seven',           description:"Deux détectives traquent un tueur en série qui orchestre ses meurtres autour des sept péchés capitaux.", duration:127, release_year:1995, genre:'Thriller',  director:'David Fincher',     image_url:'/posters/seven.jpg' },
  { id:8,  title:'Django Unchained',description:"Un esclave affranchi part à la recherche de sa femme avec l'aide d'un chasseur de primes.", duration:165, release_year:2012, genre:'Western',   director:'Quentin Tarantino', image_url:'/posters/django.jpg' },
  { id:9,  title:'Gladiator',       description:"Un général romain trahi est réduit en esclavage et doit combattre dans l'arène pour se venger.", duration:155, release_year:2000, genre:'Action',    director:'Ridley Scott',      image_url:'/posters/gladiator.jpg' },
  { id:10, title:'Le Roi Lion',     description:"Le jeune Simba doit accepter son destin de roi après la mort de son père.", duration:88,  release_year:1994, genre:'Animation', director:'Roger Allers',      image_url:'/posters/roi-lion.jpg' },
];

const DEMO_ROOMS = [
  { id:1, name:'Salle 1', capacity:120 },
  { id:2, name:'Salle 2', capacity:80  },
  { id:3, name:'Salle IMAX', capacity:200 },
];

async function req(action, opts = {}) {
  try {
    const res = await fetch(`${BASE}?action=${action}`, opts);
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data)) return null;
    return data;
  } catch {
    return null;
  }
}

export const api = {
  getMovies:     async ()     => (await req('list_movies'))     ?? DEMO_MOVIES,
  getRooms:      async ()     => (await req('list_rooms'))      ?? DEMO_ROOMS,
  getScreenings: async ()     => (await req('list_screenings')) ?? [],
  createMovie:   (data) => req('create_movie',    { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) }),
  deleteMovie:   (id)   => req(`delete_movie&id=${id}`, { method:'DELETE' }),
  createRoom:    (data) => req('create_room',     { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) }),
  createScreening:(data)=> req('create_screening',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) }),
};
