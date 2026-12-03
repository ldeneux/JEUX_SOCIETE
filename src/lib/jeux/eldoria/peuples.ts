/**
 * ELDORIA : L'ÉVEIL DES BIOMES — les 10 peuples (jeu de cartes écologie et gestion des ressources, titre de travail « Peuples et Planète »).
 * Sources : Synopsis_du_jeu_Peuples_et_Planète.pdf (imaginaire, forces, faiblesses, style), Cartes_Peuples_Ecologie.xlsx (mot-clé et règle)
 * et Territoires_Saisons.xlsx (adaptation climatique). Fiche de présentation : pas encore de moteur de jeu derrière.
 */
export type Adaptation = 'chaleur' | 'froid' | 'aucune';

export interface Peuple {
  code: string;
  nom: string;
  /** Surnom d'accroche. */
  titre: string;
  region: string;
  type: 'Sédentaire' | 'Nomade';
  imaginaire: string;
  motCle: string;
  regleMotCle: string;
  adaptation: Adaptation;
  style: string;
  forces: string;
  faiblesses: string;
}

export const ADAPTATION_INFO: Record<Adaptation, { icone: string; libelle: string; detail: string }> = {
  chaleur: { icone: '☀️', libelle: 'Adapté à la chaleur extrême', detail: 'Ignore le surcoût d’Entretien en chaleur ; pénalisé par le froid extrême.' },
  froid: { icone: '❄️', libelle: 'Adapté au froid extrême', detail: 'Ignore le surcoût d’Entretien par grand froid ; pénalisé par la chaleur extrême.' },
  aucune: { icone: '🌿', libelle: 'Aucune adaptation', detail: 'Vit sous un climat tempéré ; pénalisé par la chaleur comme par le froid extrêmes.' },
};

export const PEUPLES: Peuple[] = [
  {
    code: 'dogons', nom: 'Dogons', titre: 'Les maîtres de la falaise', region: 'Afrique (Mali)', type: 'Sédentaire',
    imaginaire: 'Villages accrochés aux falaises de Bandiagara, greniers à mil, conseil des anciens (Toguna).',
    motCle: 'Falaise', regleMotCle: 'La Communauté gagne +1 Résilience tant que tu contrôles ce territoire depuis au moins un tour.',
    adaptation: 'chaleur', style: 'Patient et défensif : on s’installe, on fortifie, on laisse les autres s’épuiser.',
    forces: 'Une défense très solide, des territoires en hauteur (Relief) difficiles à prendre, de bonnes réserves grâce aux greniers.',
    faiblesses: 'Un peuple lent qui se déplace peu, très exposé aux sécheresses du Sahel, pénalisé par le froid extrême.',
  },
  {
    code: 'navajo', nom: 'Navajo (Diné)', titre: 'Les peuples du soleil', region: 'Amérique du Nord', type: 'Sédentaire',
    imaginaire: 'Déserts rouges, mesas, canyons, tissage et orfèvrerie.',
    motCle: 'Soleil', regleMotCle: 'La Communauté gagne +1 Pression si tu contrôles un Aménagement qui produit de l’Énergie.',
    adaptation: 'chaleur', style: 'Bâtisseur offensif : on construit vite, on frappe fort pendant la belle saison.',
    forces: 'Une énergie solaire abondante, très rentable en été, qui nourrit une attaque bien plus forte quand les Aménagements sont posés.',
    faiblesses: 'Dépend beaucoup de ses Aménagements, affaibli quand les pluies masquent le soleil, exposé aux hivers froids des plateaux.',
  },
  {
    code: 'yanomami', nom: 'Yanomami', titre: 'Les gardiens de la forêt', region: 'Amérique du Sud', type: 'Sédentaire',
    imaginaire: 'Forêt amazonienne, grandes maisons communes (shabono), jardins de manioc.',
    motCle: 'Canopée', regleMotCle: 'La Communauté gagne +1 Résilience si l’Équilibre de la planète est supérieur à la moitié.',
    adaptation: 'chaleur', style: 'Protecteur de la planète : sa force dépend de la santé du monde, il a donc intérêt à saboter les extracteurs des autres.',
    forces: 'La reforestation fait remonter l’Équilibre plus vite : le peuple idéal pour décrocher l’Harmonie. Quand la planète est saine, ses Communautés sont très difficiles à déloger.',
    faiblesses: 'S’affaiblit dès que l’Équilibre baisse, peu armé pour attaquer, la saison sèche amazonienne lui coûte des ressources.',
  },
  {
    code: 'sherpas', nom: 'Sherpas', titre: 'Les guides de l’altitude', region: 'Asie (Himalaya)', type: 'Sédentaire',
    imaginaire: 'Himalaya, expéditions, villages en terrasses, monastères, yaks.',
    motCle: 'Altitude', regleMotCle: 'La Communauté ignore les obstacles de relief et gagne +1 Pression quand elle attaque.',
    adaptation: 'froid', style: 'Alpiniste malin : on frappe là où les autres ne peuvent pas aller.',
    forces: 'Une attaque efficace en terrain montagneux, une bonne mobilité en altitude, des cartes d’expédition qui font piocher.',
    faiblesses: 'Des territoires pauvres en ressources (hauts plateaux), une dépendance aux saisons de mousson, très fragile face à la chaleur extrême.',
  },
  {
    code: 'samis', nom: 'Samis', titre: 'Les peuples des rennes', region: 'Europe (Laponie)', type: 'Sédentaire',
    imaginaire: 'Toundra et taïga, aurores boréales, troupeaux de rennes, chant du joik.',
    motCle: 'Troupeau', regleMotCle: 'La Communauté gagne +1 Pression pour chaque autre carte Troupeau que tu contrôles.',
    adaptation: 'froid', style: 'Éleveur patient : on rassemble le troupeau avant de frapper.',
    forces: 'Une puissance qui grandit avec le nombre de Communautés, de bonnes ressources renouvelables, une grande résistance au froid.',
    faiblesses: 'Doit rester groupé (un troupeau dispersé perd sa force), très sensible aux dérèglements de la neige et du dégel, mal à l’aise en chaleur extrême.',
  },
  {
    code: 'maoris', nom: 'Maoris', titre: 'Les navigateurs du Pacifique', region: 'Océanie (Nouvelle-Zélande)', type: 'Sédentaire',
    imaginaire: 'Traversées en waka, villages fortifiés (pā), sources chaudes, jade (pounamu).',
    motCle: 'Marée', regleMotCle: 'La Communauté peut être déplacée une fois par tour vers un territoire côtier.',
    adaptation: 'aucune', style: 'Explorateur adaptable : on voyage, on s’installe, on prend les ressources côtières.',
    forces: 'Une mobilité maritime, de l’énergie géothermique, un climat qui évite les extrêmes chez soi.',
    faiblesses: 'Aucune protection contre la chaleur ou le froid extrêmes dès qu’il s’éloigne, et un territoire isolé loin des autres.',
  },
  {
    code: 'inuits', nom: 'Inuits', titre: 'Les survivants de la glace', region: 'Arctique', type: 'Sédentaire',
    imaginaire: 'Banquise, igloos, traîneaux, kayaks, chasse et pêche sur la glace.',
    motCle: 'Banquise', regleMotCle: 'La Communauté n’est pas affectée par les Dérèglements.',
    adaptation: 'froid', style: 'Endurant : on attend que les autres s’épuisent dans les crises, puis on reprend la main.',
    forces: 'Une immunité aux Dérèglements, une survie incomparable dans le froid, une résistance aux catastrophes qui ruinent les autres.',
    faiblesses: 'Des territoires pauvres (peu de Terres fertiles), une faible puissance d’attaque, une fragilité totale à la chaleur extrême.',
  },
  {
    code: 'touareg', nom: 'Touareg', titre: 'Les maîtres des caravanes', region: 'Nomades du Sahara', type: 'Nomade',
    imaginaire: 'Dunes, oasis, caravanes de sel, étoiles pour guides, musique de l’imzad.',
    motCle: 'Mobilité', regleMotCle: 'La Communauté peut être déplacée une fois par tour vers un autre territoire, même sur un autre continent.',
    adaptation: 'chaleur', style: 'Marchand voyageur : on évite le combat frontal, on frappe là où personne ne l’attend, on vit de commerce.',
    forces: 'Une mobilité sans égale entre les continents, un commerce rentable, des cartes qui font piocher et échanger.',
    faiblesses: 'Une Résilience faible, des territoires pauvres en eau, un froid extrême qui les prend de court.',
  },
  {
    code: 'mongols', nom: 'Mongols', titre: 'Les cavaliers de la steppe', region: 'Nomades des steppes', type: 'Nomade',
    imaginaire: 'Steppes sans fin, yourtes, chevaux, grandes assemblées (kurultaï).',
    motCle: 'Galop', regleMotCle: 'La Communauté peut attaquer le tour où elle entre en jeu.',
    adaptation: 'froid', style: 'Conquérant rapide : on frappe avant que l’autre ne soit prêt, mais on paie cher les contre-attaques.',
    forces: 'Une grande Pression, une attaque-surprise qui déjoue les défenses, une résistance aux hivers rudes de la steppe.',
    faiblesses: 'Une Résilience fragile, peu d’Aménagements renouvelables pour l’Harmonie, un besoin d’eau critique dans les saisons sèches ou chaudes.',
  },
  {
    code: 'bajau', nom: 'Bajau', titre: 'Les nomades de la mer', region: 'Nomades des mers d’Asie du Sud-Est', type: 'Nomade',
    imaginaire: 'Récifs, villages sur pilotis, flottilles de lepa, plongée en apnée.',
    motCle: 'Houle', regleMotCle: 'La Communauté peut être déplacée par la mer vers un autre continent, une fois par tour.',
    adaptation: 'chaleur', style: 'Navigateur discret : on construit un empire sur l’eau, loin des combats directs.',
    forces: 'Des ressources marines, une flotte qui relie les continents, une pêche durable qui ménage l’Équilibre.',
    faiblesses: 'Une faible puissance militaire, des territoires dispersés, des typhons qui frappent fort.',
  },
];

export const PEUPLE_PAR_CODE = Object.fromEntries(PEUPLES.map((p) => [p.code, p])) as Record<string, Peuple>;
export const imgPeuple = (code: string) => `/eldoria/peuples/${code}.webp`;

/** Les trois jauges et la victoire, pour la fiche de présentation. */
export const REPERES = [
  { icone: '🗺️', titre: 'Les territoires', texte: 'La « vie » du joueur : sans territoire, on est éliminé. 24 cartes ancrées dans des lieux réels, qui changent avec les 4 saisons et l’hémisphère.' },
  { icone: '💧', titre: 'Les ressources', texte: 'Eau, Énergie, Terres fertiles, Minerais : les Aménagements les produisent, les Communautés les consomment.' },
  { icone: '🌍', titre: 'L’Équilibre de la planète', texte: 'Une jauge commune : le renouvelable la fait monter, l’extractif la fait baisser. À zéro, c’est la catastrophe écologique.' },
] as const;
export const VICTOIRE = 'Pour gagner, il faut deux pièces : la Prospérité (dominer en territoires) et l’Harmonie (maîtriser les Aménagements renouvelables sur une planète en bonne santé). Elles tirent dans des directions opposées.';
