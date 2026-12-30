/** Éditions du menu déroulant de la console (grisées tant qu'elles n'ont pas de questions) et leurs catégories. */
// Les 6 couleurs du camembert, toujours dans le même ordre
export const COULEURS_TR = ['#3b82f6', '#ec4899', '#facc15', '#a855f7', '#22c55e', '#f97316'];
export const EDITIONS_TR: { code: string; nom: string; categories: string[]; couleurs?: string[] }[] = [
  { code: 'classique', nom: 'Classique', categories: ['Géographie', 'Histoire', 'Sciences & nature', 'Sport', 'Arts & littérature', 'Divertissement'] },
  { code: 'junior', nom: 'Junior', categories: ['Animaux', 'Dessins animés', 'Contes & histoires', 'Le corps humain', 'Jeux & sports', 'Le monde autour de moi'] },
  { code: 'familiale', nom: 'Familiale', categories: ['Vie quotidienne', 'Animaux', 'Cinéma en famille', 'Chansons connues', 'Jeux & jouets', 'Fêtes & traditions'] },
  { code: 'culture-generale', nom: 'Culture générale', categories: ['Langue française', 'Inventions', 'Monuments', 'Grands personnages', 'Mythologie', 'Économie & société'] },
  { code: 'cinema-series', nom: 'Cinéma & séries', categories: ['Films français', 'Films américains', 'Séries TV', 'Animation', 'Acteurs & réalisateurs', 'Répliques cultes'] },
  { code: 'musique', nom: 'Musique', categories: ['Chanson française', 'Pop & rock', 'Rap & musiques urbaines', 'Musique classique', 'Instruments', 'Musiques de films'] },
  { code: 'histoire', nom: 'Histoire', categories: ['Préhistoire & Antiquité', 'Moyen Âge', 'Rois & Révolution', 'Guerres mondiales', 'Depuis 1945', 'Grandes découvertes'] },
  { code: 'sciences-nature', nom: 'Sciences & nature', categories: ['Animaux', 'Plantes & environnement', 'Corps humain & santé', 'Espace', 'Physique & chimie', 'Technologies'] },
  { code: 'sport-jo', nom: 'Sport & JO', categories: ['Football', 'Sports collectifs', 'Athlétisme & natation', 'Sports d’hiver', 'Histoire des JO', 'Champions'] },
  { code: 'gastronomie', nom: 'Gastronomie', categories: ['Cuisine française', 'Cuisines du monde', 'Fromages & terroir', 'Desserts & pâtisserie', 'Fruits & légumes', 'Techniques de cuisine'] },
  { code: 'voyages', nom: 'Voyages', categories: ['Capitales', 'Drapeaux & pays', 'Merveilles du monde', 'Mers, fleuves & montagnes', 'Coutumes & langues', 'Transports'] },
  { code: 'regions', nom: 'Régions', categories: ['Auvergne-Rhône-Alpes', 'Bretagne & Normandie', 'Hauts-de-France & Grand Est', 'Sud & Corse', 'Paris & Centre', 'Outre-mer'] },
  { code: 'disney-pixar', nom: 'Disney / Pixar', categories: ['Grands classiques', 'Princesses & héros', 'Films Pixar', 'Méchants', 'Compagnons & animaux', 'Chansons & musiques'] },
  { code: 'harry-potter', nom: 'Harry Potter', categories: ['Personnages', 'Poudlard & ses maisons', 'Sorts & potions', 'Créatures magiques', 'Objets magiques', 'Livres & films'] },
  { code: 'noel', nom: 'Noël', categories: ['Traditions', 'Noël dans le monde', 'Repas de fête', 'Chants de Noël', 'Films de Noël', 'Contes & légendes'] },
  { code: 'rhone-alpes', nom: 'Rhône-Alpes', categories: ['Villes & villages', 'Montagnes, lacs & rivières', 'Histoire locale', 'Gastronomie', 'Personnalités', 'Sports & loisirs'] },
  { code: 'sciences-et-vie', nom: 'Sciences & Vie', categories: ['Corps humain & santé', 'Espace', 'Animaux & plantes', 'Physique & chimie', 'Inventions & technologies', 'Planète & climat'] },
  { code: 'basket', nom: 'Basketball', categories: ['Équipe de France M/F', 'NBA et WNBA', 'Clubs français et européens', 'Règles et arbitrage', 'Légendes', 'Culture basket'], couleurs: ['#3b82f6', '#ec4899', '#facc15', '#92400e', '#22c55e', '#f97316'] },
  { code: 'natation', nom: 'Natation', categories: ['Les autres disciplines aquatiques', 'Champions français', 'Jeux olympiques et records', 'Légendes internationales', 'Les nages et la technique', 'Règles, sécurité et culture'], couleurs: ['#22c55e', '#ec4899', '#a855f7', '#facc15', '#3b82f6', '#f97316'] },
  { code: 'eco-planete', nom: 'Éco Planète', categories: ['Océans et eau douce', 'Faune menacée', 'Flore et forêts', 'Climat et énergies', 'Éco-gestes et recyclage', 'Acteurs et dates de l’écologie'], couleurs: ['#3b82f6', '#ec4899', '#facc15', '#b45309', '#22c55e', '#f97316'] },
  { code: 'primaire', nom: 'Les Incollables · Primaire', categories: [] },
  { code: 'college', nom: 'Les Incollables · Collège', categories: ['Français', 'Mathématiques', 'Histoire-Géo & EMC', 'Sciences', 'Langues vivantes', 'Arts & Culture générale'], couleurs: ['#eab308', '#a855f7', '#3b82f6', '#22c55e', '#ec4899', '#f97316'] },
  { code: 'lycee', nom: 'Les Incollables · Lycée', categories: [] },
  { code: 'astronomie', nom: 'Astronomie', categories: ['Système solaire', 'Terre & Lune', 'Étoiles & galaxies', 'Univers & espace profond', 'Conquête spatiale', 'Astronomes & instruments'] },
  { code: 'grands-esprits', nom: 'Les Grands Esprits', categories: ['Inventions & découvertes', 'Savants & pionniers', 'Génies des arts & lettres', 'Leaders & société', 'Explorateurs de l’extrême', 'Visionnaires & tech'] },
  { code: 'age-or-jeu', nom: 'L’Âge d’or du jeu', categories: ['Jeux traditionnels & en bois', 'Société & plateau', 'Cartes, dés & jeux de rôle', 'Rétro & arcade', 'Gaming & esport', 'Jouets & culture pop'] },
  { code: 'halloween', nom: 'Halloween', categories: ['Monstres & créatures', 'Cinéma & séries frisson', 'Origines & traditions', 'Littérature & contes noirs', 'Sciences de la peur', 'Ambiances & pop culture'] },
  { code: 'faune-sauvage', nom: 'Faune & Mondes Sauvages', categories: ['Mammifères & savane', 'Océans & abysses', 'Oiseaux & rapaces', 'Insectes & micro-monde', 'Records & survie', 'Animaux mythiques & disparus'] },
  { code: 'mythes-legendes', nom: 'Mythes, Légendes & Merveilles', categories: ['Mythologie grecque & romaine', 'Nordique, celte & arthurienne', 'Légendes du monde', 'Merveilles & cités perdues', 'Contes & folklore', 'Énigmes & mystères de l’Histoire'] },
  // Toutes les éditions réunies (voir gold.ts) : les noms doivent rester ceux des grands thèmes
  { code: 'gold', nom: 'Gold Edition', categories: ['Géographie & Monde', 'Histoire & Société', 'Sciences & Nature', 'Arts, Lettres & Culture', 'Sports', 'Divertissement & Fêtes'] },
];
/** Les 6 catégories (nom + couleur) d'une édition. */
export const categoriesDe = (code?: string): { nom: string; couleur: string }[] => {
  const e = EDITIONS_TR.find((x) => x.code === (code ?? 'classique')) ?? EDITIONS_TR[0];
  return e.categories.map((nom, i) => ({ nom, couleur: e.couleurs?.[i] ?? COULEURS_TR[i] }));
}
