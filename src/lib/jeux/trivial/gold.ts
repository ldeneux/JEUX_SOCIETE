/**
 * GOLD EDITION : aucune question en propre. Elle reprend les questions de TOUTES les autres éditions,
 * rangées dans 6 grands thèmes grâce à la table CORRESPONDANCE (à modifier pour déplacer un thème).
 */
import type { Banque, ThemeTr } from './banque';

export const GRANDS_THEMES = {
  MONDE: { id: 'TH_GOLD_MONDE', nom: 'Géographie & Monde', emoji: '🌍', couleur: '#3b82f6' },
  SOCIETE: { id: 'TH_GOLD_SOCIETE', nom: 'Histoire & Société', emoji: '🏛️', couleur: '#ec4899' },
  SCIENCES: { id: 'TH_GOLD_SCIENCES', nom: 'Sciences & Nature', emoji: '🔬', couleur: '#facc15' },
  CULTURE: { id: 'TH_GOLD_CULTURE', nom: 'Arts, Lettres & Culture', emoji: '🎨', couleur: '#a855f7' },
  SPORT: { id: 'TH_GOLD_SPORT', nom: 'Sports', emoji: '⚽', couleur: '#22c55e' },
  LOISIRS: { id: 'TH_GOLD_LOISIRS', nom: 'Divertissement & Fêtes', emoji: '🎬', couleur: '#f97316' },
} satisfies Record<string, ThemeTr>;
export type GrandTheme = keyof typeof GRANDS_THEMES;

/** Édition → nom du thème → grand thème. */
export const CORRESPONDANCE: Record<string, Record<string, GrandTheme>> = {
  'astronomie': { 'Système solaire': 'SCIENCES', 'Terre & Lune': 'SCIENCES', 'Étoiles & galaxies': 'SCIENCES', 'Univers & espace profond': 'SCIENCES', 'Conquête spatiale': 'SCIENCES', 'Astronomes & instruments': 'SCIENCES' },
  'grands-esprits': { 'Inventions & découvertes': 'SCIENCES', 'Savants & pionniers': 'SCIENCES', 'Génies des arts & lettres': 'CULTURE', 'Leaders & société': 'SOCIETE', 'Explorateurs de l’extrême': 'MONDE', 'Visionnaires & tech': 'SOCIETE' },
  'age-or-jeu': { 'Jeux traditionnels & en bois': 'LOISIRS', 'Société & plateau': 'LOISIRS', 'Cartes, dés & jeux de rôle': 'LOISIRS', 'Rétro & arcade': 'LOISIRS', 'Gaming & esport': 'LOISIRS', 'Jouets & culture pop': 'LOISIRS' },
  'halloween': { 'Monstres & créatures': 'LOISIRS', 'Cinéma & séries frisson': 'LOISIRS', 'Origines & traditions': 'SOCIETE', 'Littérature & contes noirs': 'CULTURE', 'Sciences de la peur': 'SCIENCES', 'Ambiances & pop culture': 'LOISIRS' },
  'sciences-nature': { 'Animaux': 'SCIENCES', 'Plantes & environnement': 'SCIENCES', 'Corps humain & santé': 'SCIENCES', 'Espace': 'SCIENCES', 'Physique & chimie': 'SCIENCES', 'Technologies': 'SCIENCES' },
  'faune-sauvage': { 'Mammifères & savane': 'SCIENCES', 'Océans & abysses': 'SCIENCES', 'Oiseaux & rapaces': 'SCIENCES', 'Insectes & micro-monde': 'SCIENCES', 'Records & survie': 'SCIENCES', 'Animaux mythiques & disparus': 'SCIENCES' },
  'mythes-legendes': { 'Mythologie grecque & romaine': 'CULTURE', 'Nordique, celte & arthurienne': 'CULTURE', 'Légendes du monde': 'CULTURE', 'Merveilles & cités perdues': 'MONDE', 'Contes & folklore': 'CULTURE', 'Énigmes & mystères de l’Histoire': 'SOCIETE' },
  'histoire': { 'Préhistoire & Antiquité': 'SOCIETE', 'Moyen Âge': 'SOCIETE', 'Rois & Révolution': 'SOCIETE', 'Guerres mondiales': 'SOCIETE', 'Depuis 1945': 'SOCIETE', 'Grandes découvertes': 'SOCIETE' },
  'junior': { 'Animaux': 'SCIENCES', 'Le corps humain': 'SCIENCES', 'Le monde autour de moi': 'MONDE', 'Contes & histoires': 'CULTURE', 'Jeux & sports': 'SPORT', 'Dessins animés': 'LOISIRS' },
  'musique': { 'Chanson française': 'CULTURE', 'Pop & rock': 'CULTURE', 'Rap & musiques urbaines': 'CULTURE', 'Musique classique': 'CULTURE', 'Instruments': 'CULTURE', 'Musiques de films': 'LOISIRS' },
  'cinema-series': { 'Films français': 'LOISIRS', 'Films américains': 'LOISIRS', 'Séries TV': 'LOISIRS', 'Animation': 'LOISIRS', 'Acteurs & réalisateurs': 'LOISIRS', 'Répliques cultes': 'LOISIRS' },
  'sport-jo': { 'Athlétisme & natation': 'SPORT', 'Champions': 'SPORT', 'Sports collectifs': 'SPORT', 'Football': 'SPORT', 'Sports d’hiver': 'SPORT', 'Histoire des JO': 'SPORT' },
  classique: { 'Géographie': 'MONDE', 'Histoire': 'SOCIETE', 'Sciences & nature': 'SCIENCES', 'Arts & littérature': 'CULTURE', 'Sport': 'SPORT', 'Divertissement': 'LOISIRS' },
  college: { 'Langues vivantes': 'MONDE', 'Histoire-Géo & EMC': 'SOCIETE', 'Mathématiques': 'SCIENCES', 'Sciences': 'SCIENCES', 'Français': 'CULTURE', 'Arts & Culture générale': 'CULTURE' },
  'eco-planete': { 'Océans et eau douce': 'MONDE', 'Éco-gestes et recyclage': 'SOCIETE', 'Acteurs et dates de l’écologie': 'SOCIETE', 'Climat et énergies': 'SCIENCES', 'Faune menacée': 'SCIENCES', 'Flore et forêts': 'SCIENCES' },
  'sciences-et-vie': { 'Corps humain & santé': 'SCIENCES', 'Espace': 'SCIENCES', 'Animaux & plantes': 'SCIENCES', 'Physique & chimie': 'SCIENCES', 'Inventions & technologies': 'SCIENCES', 'Planète & climat': 'SCIENCES' },
  'rhone-alpes': { 'Villes & villages': 'MONDE', 'Montagnes, lacs & rivières': 'MONDE', 'Histoire locale': 'SOCIETE', 'Personnalités': 'SOCIETE', 'Gastronomie': 'SOCIETE', 'Sports & loisirs': 'SPORT' },
  'gastronomie': { 'Cuisine française': 'SOCIETE', 'Cuisines du monde': 'SOCIETE', 'Fromages & terroir': 'SOCIETE', 'Desserts & pâtisserie': 'SOCIETE', 'Fruits & légumes': 'SOCIETE', 'Techniques de cuisine': 'SOCIETE' },
  'voyages': { 'Capitales': 'MONDE', 'Drapeaux & pays': 'MONDE', 'Merveilles du monde': 'MONDE', 'Mers, fleuves & montagnes': 'MONDE', 'Coutumes & langues': 'MONDE', 'Transports': 'MONDE' },
  noel: { 'Noël dans le monde': 'MONDE', 'Traditions': 'SOCIETE', 'Contes & légendes': 'CULTURE', 'Chants de Noël': 'LOISIRS', 'Films de Noël': 'LOISIRS', 'Repas de fête': 'LOISIRS' },
  basket: { 'Équipe de France M/F': 'SPORT', 'NBA et WNBA': 'SPORT', 'Clubs français et européens': 'SPORT', 'Règles et arbitrage': 'SPORT', 'Légendes': 'SPORT', 'Culture basket': 'SPORT' },
  natation: { 'Les nages et la technique': 'SPORT', 'Champions français': 'SPORT', 'Légendes internationales': 'SPORT', 'Jeux olympiques et records': 'SPORT', 'Les autres disciplines aquatiques': 'SPORT', 'Règles, sécurité et culture': 'SPORT' },
  'disney-pixar': { 'Grands classiques': 'LOISIRS', 'Princesses & héros': 'LOISIRS', 'Films Pixar': 'LOISIRS', 'Méchants': 'LOISIRS', 'Compagnons & animaux': 'LOISIRS', 'Chansons & musiques': 'LOISIRS' },
  'harry-potter': { 'Personnages': 'LOISIRS', 'Poudlard & ses maisons': 'LOISIRS', 'Sorts & potions': 'LOISIRS', 'Créatures magiques': 'LOISIRS', 'Objets magiques': 'LOISIRS', 'Livres & films': 'CULTURE' },
};
/** Thème absent de la table (nouveau lot) : il n'est pas perdu, il rejoint la culture. */
const PAR_DEFAUT: GrandTheme = 'CULTURE';

export function construireGold(banques: Record<string, Banque>): Banque {
  const questions = Object.entries(banques).flatMap(([code, b]) => {
    const vers = new Map(b.themes.map((t) => [t.id, GRANDS_THEMES[CORRESPONDANCE[code]?.[t.nom] ?? PAR_DEFAUT].id]));
    return b.questions.map((q) => ({ ...q, theme: vers.get(q.theme) ?? GRANDS_THEMES[PAR_DEFAUT].id }));
  });
  return { edition: { id: 'ED_GOLD', nom: 'Gold Edition' }, themes: Object.values(GRANDS_THEMES), questions };
}

/** « édition : thème » absents de la table. */
export const themesNonRanges = (banques: Record<string, Banque>): string[] =>
  Object.entries(banques).flatMap(([code, b]) => b.themes.filter((t) => !CORRESPONDANCE[code]?.[t.nom]).map((t) => `${code} : ${t.nom}`));
