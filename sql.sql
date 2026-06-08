-- Je commence par créer ma base de données si elle n'existe pas déjà
CREATE DATABASE IF NOT EXISTS my_cinema;
USE my_cinema;

-- Je crée ma table pour stocker les films
-- J'ai ajouté "updated_at" pour suivre les modifications comme demandé
CREATE TABLE IF NOT EXISTS movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration INT NOT NULL,
    release_year INT NOT NULL,
    genre VARCHAR(255),
    director VARCHAR(255),
    image_url VARCHAR(500) DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Je crée ma table pour les salles de cinéma
-- J'inclus la capacité et le type (IMAX, 4DX, etc.)
CREATE TABLE IF NOT EXISTS rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    capacity INT NOT NULL,
    type VARCHAR(255), 
    active BOOLEAN NOT NULL DEFAULT 1, 
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Je crée ma table pour le planning des séances
-- J'ai bien mis les clés étrangères pour lier les séances aux films et aux salles
CREATE TABLE IF NOT EXISTS screenings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    movie_id INT NOT NULL,
    room_id INT NOT NULL,
    start_time DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (movie_id) REFERENCES movies(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
);  

-- J'insère mes 10 films de test pour remplir mon catalogue au démarrage
INSERT INTO movies (title, description, duration, release_year, genre, director, image_url) VALUES
(
  'Inception',
  'Dom Cobb est un voleur d''élite dont la spécialité consiste à s''infiltrer dans les rêves pour subtiliser des secrets enfouis dans l''inconscient. Cette compétence rare en fait un homme très recherché dans le monde de l''espionnage industriel, mais elle lui a aussi coûté tout ce qu''il aimait. On lui offre une dernière chance de se racheter : au lieu de voler une idée, il doit en planter une — l''inception. S''il réussit, ce sera le crime parfait. Mais pour que le plan fonctionne, Cobb et son équipe devront plonger dans plusieurs niveaux de rêve imbriqués où les règles du temps et de l''espace s''effondrent progressivement.',
  148, 2010, 'Sci-Fi', 'Christopher Nolan',
  'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg'
),
(
  'Interstellar',
  'Dans un futur proche, la Terre se meurt — les récoltes s''épuisent, les tempêtes de poussière ravagent les plaines et l''humanité court à sa perte. Cooper, ancien pilote de la NASA devenu fermier, est recruté pour une mission secrète : traverser un trou de ver apparu près de Saturne et explorer des planètes potentiellement habitables dans une autre galaxie. Guidé par des équations que sa fille Murphy a copiées depuis un phénomène inexplicable, Cooper s''éloigne de sa famille pour peut-être sauver l''espèce humaine. Une course contre le temps où chaque heure passée sur une planète proche du trou noir équivaut à des années sur Terre.',
  169, 2014, 'Sci-Fi', 'Christopher Nolan',
  'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'
),
(
  'Parasite',
  'Ki-taek et sa famille vivent entassés dans un sous-sol misérable de Séoul, sans emploi et sans perspective. Tout bascule quand le fils aîné, Ki-woo, se fait embaucher comme professeur d''anglais chez les Park, une famille opulente vivant dans une villa d''architecte. Avec ruse et audace, chaque membre de la famille Ki-taek infiltre peu à peu le foyer des Park en se faisant passer pour des professionnels sans lien entre eux. Mais derrière les apparences policées et les intérieurs impeccables se cachent des secrets bien plus sombres que prévu. Un thriller social acéré, Palme d''Or et Oscar du meilleur film, sur les inégalités et la lutte des classes.',
  132, 2019, 'Thriller', 'Bong Joon-ho',
  'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg'
),
(
  'The Dark Knight',
  'Gotham City est sous la menace d''un criminel anarchiste et imprévisible connu sous le nom du Joker. Batman, allié du procureur Harvey Dent — l''espoir blanc de la ville — tente de démanteler le crime organisé. Mais le Joker ne cherche ni l''argent ni le pouvoir : il veut simplement regarder le monde brûler et démontrer que tout homme a un prix. Poussé dans ses ultimes retranchements, Bruce Wayne devra choisir entre ses principes et la survie de Gotham. Un film de super-héros qui transcende le genre pour devenir une réflexion intense sur le chaos, la morale et le sacrifice.',
  152, 2008, 'Action', 'Christopher Nolan',
  'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg'
),
(
  'Pulp Fiction',
  'À Los Angeles, plusieurs destins s''entrelacent dans un ballet de violence, d''humour noir et de dialogues cultes. Deux tueurs à gages philosophes sont chargés d''une mission délicate pour leur patron ; la femme de ce dernier doit être divertie pour une soirée sans que rien ne dérape. Un boxeur refuse de perdre le combat qu''on lui a commandé. Et un duo de braqueurs amateurs s''attaque à un restaurant sans imaginer ce qui les attend. Tarantino tisse ces fils narratifs hors chronologie linéaire avec une virtuosité formelle qui a redéfini le cinéma indépendant américain des années 90.',
  154, 1994, 'Crime', 'Quentin Tarantino',
  'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg'
),
(
  'The Matrix',
  'Thomas Anderson mène une double vie : le jour, il est un programmeur anonyme dans une grande entreprise ; la nuit, il est Neo, un hacker d''élite obsédé par une question : qu''est-ce que la Matrice ? Lorsque Morpheus, figure légendaire du monde souterrain, lui tend une pilule rouge, Neo découvre une vérité terrifiante — le monde qu''il croyait réel est une simulation informatique conçue par des machines pour asservir l''humanité. Réveillé dans la réalité, il devra maîtriser ses nouveaux pouvoirs pour mener la résistance humaine contre des ennemis quasiment omnipotents dans un combat pour la survie de l''espèce.',
  136, 1999, 'Sci-Fi', 'Lana & Lilly Wachowski',
  'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg'
),
(
  'Gladiator',
  'Maximus Decimus Meridius est un général romain respecté et victorieux, aimé de ses soldats et de l''Empereur Marc Aurèle qui envisage de lui confier l''avenir de Rome. Mais Commode, fils jaloux et ambitieux de l''Empereur, assassine son père et ordonne l''exécution de Maximus et de sa famille. Le général survit de justesse avant d''être capturé et vendu comme esclave. Entraîné comme gladiateur dans les arènes d''Afrique du Nord, il gravit les échelons jusqu''au Colisée de Rome lui-même, où l''attend l''homme qui a tout détruit. Une épopée de vengeance et d''honneur portée par une performance inoubliable de Russell Crowe.',
  155, 2000, 'Drama', 'Ridley Scott',
  'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg'
),
(
  'Le Roi Lion',
  'Dans les terres africaines du Royaume des Lions, Simba est le jeune héritier du roi Mufasa, élevé dans la fierté et la sagesse des anciens. Mais Scar, l''oncle jaloux et manipulateur, orchestre l''assassinat de Mufasa lors d''une stampède et convainc le lionceau d''en être responsable. Accablé par la culpabilité et la honte, Simba s''exile loin de tout. Des années plus tard, adulte, solitaire et guidé par l''esprit de son père, il devra affronter son passé douloureux, retrouver son identité et reprendre sa place légitime comme roi. Un chef-d''œuvre de l''animation Disney, porté par la musique légendaire de Hans Zimmer et les chansons d''Elton John.',
  88, 1994, 'Animation', 'Roger Allers & Rob Minkoff',
  'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg'
),
(
  'Seven',
  'Dans une ville sans nom, sous une pluie battante et une lumière perpétuellement grise, deux inspecteurs aux antipodes s''associent pour traquer un tueur en série d''une intelligence redoutable. William Somerset, désabusé et à quelques jours de la retraite, s''associe malgré lui au jeune David Mills, impulsif et idéaliste fraîchement débarqué. Ils découvrent que chaque meurtre met en scène l''un des sept péchés capitaux — gourmandise, avarice, paresse, orgueil, luxure, envie, colère — avec une précision macabre et théâtrale. La traque les mène dans les recoins les plus sombres de l''âme humaine, vers un dénouement qui restera gravé dans les mémoires.',
  127, 1995, 'Thriller', 'David Fincher',
  'https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg'
),
(
  'Django Unchained',
  'Deux ans avant la guerre de Sécession dans le Deep South américain, Django est un esclave affranchi par le Dr. King Schultz, chasseur de primes allemand qui a besoin de lui pour identifier ses cibles. Ensemble, ils forment un duo redoutable : Schultz enseigne à Django l''art de la chasse à l''homme tandis que Django se révèle être un tireur d''élite naturel. En échange de ses services, Schultz promet de l''aider à retrouver sa femme Broomhilda, vendue à Calvin Candie, propriétaire d''une plantation du Mississippi aussi charmant que profondément cruel. Une ode tarantinesque explosive à la vengeance qui déconstruit le western spaghetti à travers le prisme douloureux de l''esclavage américain.',
  165, 2012, 'Western', 'Quentin Tarantino',
  'https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg'
);

-- J'ajoute mes 3 salles de départ
INSERT INTO rooms (name, capacity, type) VALUES
('Salle Prestige', 50, 'IMAX'),
('Salle 2', 120, 'Standard'),
('Salle 3', 80, '3D');

-- Je prévois mes premières séances pour vérifier que mes jointures SQL fonctionnent
INSERT INTO screenings (movie_id, room_id, start_time) VALUES
(1, 1, '2024-05-20 20:00:00'),
(2, 2, '2024-05-20 21:00:00');