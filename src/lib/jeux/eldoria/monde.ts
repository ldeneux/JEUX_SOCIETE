/**
 * ELDORIA : L'ÉVEIL DES BIOMES — le monde de la console (porté depuis la maquette « eldoria-console-24-territoires.html »).
 * 24 territoires ancrés dans des pays réels (codes ISO numériques, voir public/eldoria/mappemonde.json), 5 biomes, 4 saisons, 10 peuples.
 */
export type BiomeId = 'banquise' | 'falaise' | 'steppe' | 'foret' | 'recif';
export type Ressource = 'eau' | 'energie' | 'terres' | 'minerais';
/** Condition climatique d'un territoire pour une saison : C chaleur extrême, S sécheresse, F froid extrême, P pluies, T tempéré (peut se combiner : « CS », « FS »). */
export type Condition = string;

export interface Biome { libelle: string; icone: string; couleur: string; accent: string }
export interface Territoire { id: string; nom: string; biome: BiomeId; res: Ressource; ressource: string; pays: string[]; saisons: Condition[]; ancre: [number, number] }
export interface PeupleConsole { code: string; nom: string; couleur: string; biomeNatal: BiomeId; territoireNatal: string; missionTitre: string; missionDesc: string }
export interface Saison { id: string; nom: string; icone: string; couleur: string; segment: string; biomesFavorises: BiomeId[] }
export interface EvenementClimat { titre: string; biome: BiomeId; impact: number; texte: string }

export const LARGEUR_CARTE = 1376;
export const HAUTEUR_CARTE = 768;
export const TOURS_PAR_SAISON = 3;
export const RESSOURCES: { cle: Ressource; icone: string; nom: string }[] = [
  { cle: 'eau', icone: '💧', nom: 'Eau pure' },
  { cle: 'energie', icone: '⚡', nom: 'Énergie' },
  { cle: 'terres', icone: '🌾', nom: 'Terres fertiles' },
  { cle: 'minerais', icone: '⛏️', nom: 'Minerais' },
];
export const CONDITIONS: Record<string, string> = { C: 'Chaleur extrême', S: 'Sécheresse', F: 'Froid extrême', P: 'Pluies', T: 'Tempéré' };
export const PHASES: string[] = ["1. Récolte & Équilibre", "2. Marché Route de la Soie", "3. Expansion & Aménagements", "4. Fin de tour"];
export const BIOMES: Record<BiomeId, Biome> = {
 "banquise": {
  "libelle": "Banquises & Sommets",
  "icone": "❄️",
  "couleur": "#0ea5e9",
  "accent": "#38bdf8"
 },
 "falaise": {
  "libelle": "Falaises & Déserts",
  "icone": "🏜️",
  "couleur": "#f59e0b",
  "accent": "#fbbf24"
 },
 "steppe": {
  "libelle": "Steppes & Savanes",
  "icone": "🌾",
  "couleur": "#84cc16",
  "accent": "#a3e635"
 },
 "foret": {
  "libelle": "Forêts & Canopée",
  "icone": "🌲",
  "couleur": "#10b981",
  "accent": "#34d399"
 },
 "recif": {
  "libelle": "Récifs & Mers",
  "icone": "🪸",
  "couleur": "#06b6d4",
  "accent": "#22d3ee"
 }
};
export const SAISONS: Saison[] = [
 {
  "id": "spring",
  "nom": "Printemps",
  "icone": "🌸",
  "couleur": "#6ee7b7",
  "segment": "#34d399",
  "biomesFavorises": [
   "foret",
   "steppe"
  ]
 },
 {
  "id": "summer",
  "nom": "Été",
  "icone": "☀️",
  "couleur": "#fcd34d",
  "segment": "#fbbf24",
  "biomesFavorises": [
   "falaise"
  ]
 },
 {
  "id": "autumn",
  "nom": "Automne",
  "icone": "🍂",
  "couleur": "#fdba74",
  "segment": "#fb923c",
  "biomesFavorises": [
   "steppe",
   "recif"
  ]
 },
 {
  "id": "winter",
  "nom": "Hiver",
  "icone": "❄️",
  "couleur": "#7dd3fc",
  "segment": "#38bdf8",
  "biomesFavorises": [
   "banquise"
  ]
 }
];
export const PEUPLES_CONSOLE: PeupleConsole[] = [
 {
  "code": "inuits",
  "nom": "Inuits",
  "couleur": "#38bdf8",
  "biomeNatal": "banquise",
  "territoireNatal": "banquise",
  "missionTitre": "Sentinelle des Glaces",
  "missionDesc": "Reconquérir la Banquise et garder l’Équilibre à 70 % ou plus avec 2 territoires de Banquises & Sommets."
 },
 {
  "code": "samis",
  "nom": "Samis",
  "couleur": "#818cf8",
  "biomeNatal": "banquise",
  "territoireNatal": "laponie",
  "missionTitre": "Gardiens de la Toundra",
  "missionDesc": "Contrôler la Taïga de Laponie et bâtir 2 Aménagements Renouvelables dans le Nord."
 },
 {
  "code": "mongols",
  "nom": "Mongols",
  "couleur": "#a3e635",
  "biomeNatal": "steppe",
  "territoireNatal": "steppes",
  "missionTitre": "Cavaliers des Steppes",
  "missionDesc": "Contrôler 5 territoires sur au moins 3 biomes différents, dont les Steppes."
 },
 {
  "code": "sherpas",
  "nom": "Sherpas",
  "couleur": "#e2e8f0",
  "biomeNatal": "banquise",
  "territoireNatal": "khumbu",
  "missionTitre": "Souffle des Cimes",
  "missionDesc": "Protéger le Col du Khumbu sans Aménagement extractif et atteindre 75 % d’Équilibre."
 },
 {
  "code": "navajo",
  "nom": "Navajo",
  "couleur": "#fb923c",
  "biomeNatal": "falaise",
  "territoireNatal": "mesa",
  "missionTitre": "Harmonie des Mesas",
  "missionDesc": "Reconquérir la Mesa rouge et posséder 3 territoires de Falaises & Déserts."
 },
 {
  "code": "yanomami",
  "nom": "Yanomami",
  "couleur": "#34d399",
  "biomeNatal": "foret",
  "territoireNatal": "amazonie",
  "missionTitre": "Cœur de la Canopée",
  "missionDesc": "Bâtir 3 Aménagements Renouvelables dont un en Forêt amazonienne."
 },
 {
  "code": "touareg",
  "nom": "Touareg",
  "couleur": "#facc15",
  "biomeNatal": "falaise",
  "territoireNatal": "sahara",
  "missionTitre": "Caravaniers des Dunes",
  "missionDesc": "Réussir 3 échanges sur la Route de la Soie et contrôler le Sahara."
 },
 {
  "code": "dogons",
  "nom": "Dogons",
  "couleur": "#f59e0b",
  "biomeNatal": "falaise",
  "territoireNatal": "bandiagara",
  "missionTitre": "Sages des Falaises",
  "missionDesc": "Contrôler le Plateau de Bandiagara et le Sahel sans Aménagement extractif."
 },
 {
  "code": "bajau",
  "nom": "Bajau",
  "couleur": "#22d3ee",
  "biomeNatal": "recif",
  "territoireNatal": "mers",
  "missionTitre": "Nomades des Récifs",
  "missionDesc": "Contrôler Mers et îles et la Côte du Pacifique en préservant les récifs."
 },
 {
  "code": "maoris",
  "nom": "Maoris",
  "couleur": "#2dd4bf",
  "biomeNatal": "recif",
  "territoireNatal": "pacifique",
  "missionTitre": "Navigateurs du Pacifique",
  "missionDesc": "Contrôler la Côte du Pacifique et 4 autres territoires côtiers."
 }
];
export const EVENEMENTS_CLIMAT: EvenementClimat[] = [
 {
  "titre": "Sécheresse Prolongée",
  "biome": "falaise",
  "impact": -7,
  "texte": "Les Falaises & Déserts subissent une vague de chaleur : -1 ressource Eau pour les peuples présents sur ce biome."
 },
 {
  "titre": "Fonte Rapide des Glaces",
  "biome": "banquise",
  "impact": -8,
  "texte": "Les Banquises Arctiques reculent : les aménagements extractifs sur les glaces perdent leur rendement ce tour-ci."
 },
 {
  "titre": "Blanchiment des Récifs",
  "biome": "recif",
  "impact": -7,
  "texte": "Les Récifs & Mers se réchauffent : chaque territoire côtier sans aménagement renouvelable perd 1 Communauté."
 },
 {
  "titre": "Vents Violents sur les Steppes",
  "biome": "steppe",
  "impact": -6,
  "texte": "Des tempêtes de poussière balayent les Steppes : les routes commerciales coûtent 1 ressource supplémentaire."
 },
 {
  "titre": "Méga-Feux de Canopée",
  "biome": "foret",
  "impact": -8,
  "texte": "Les Forêts sont menacées : l’Équilibre Planétaire chute brutalement si aucun aménagement renouvelable ne protège le biome."
 }
];
export const TERRITOIRES: Territoire[] = [
 {
  "id": "bandiagara",
  "nom": "Plateau de Bandiagara (Afrique)",
  "biome": "falaise",
  "res": "minerais",
  "ressource": "Minerais",
  "pays": [
   "466",
   "854",
   "324"
  ],
  "saisons": [
   "CS",
   "P",
   "T",
   "S"
  ],
  "ancre": [
   671,
   365
  ]
 },
 {
  "id": "niger",
  "nom": "Vallée du Niger (Afrique)",
  "biome": "steppe",
  "res": "terres",
  "ressource": "Terres fertiles",
  "pays": [
   "562",
   "566",
   "204",
   "768",
   "288",
   "384",
   "120",
   "140",
   "180",
   "178",
   "266",
   "226"
  ],
  "saisons": [
   "C",
   "P",
   "P",
   "T"
  ],
  "ancre": [
   740,
   413
  ]
 },
 {
  "id": "sahel",
  "nom": "Sahel (Afrique)",
  "biome": "falaise",
  "res": "eau",
  "ressource": "Eau",
  "pays": [
   "478",
   "686",
   "148",
   "729",
   "232",
   "270",
   "624",
   "694",
   "430",
   "231",
   "728",
   "800",
   "404",
   "706",
   "262"
  ],
  "saisons": [
   "CS",
   "P",
   "S",
   "S"
  ],
  "ancre": [
   781,
   383
  ]
 },
 {
  "id": "mesa",
  "nom": "Mesa rouge (Amérique du Nord)",
  "biome": "falaise",
  "res": "energie",
  "ressource": "Énergie",
  "pays": [
   "840"
  ],
  "saisons": [
   "S",
   "CS",
   "T",
   "F"
  ],
  "ancre": [
   262,
   250
  ]
 },
 {
  "id": "canyon",
  "nom": "Canyon (Amérique du Nord)",
  "biome": "falaise",
  "res": "eau",
  "ressource": "Eau",
  "pays": [
   "484",
   "320",
   "340",
   "222",
   "558",
   "188",
   "591",
   "084",
   "192",
   "214",
   "332",
   "388",
   "044",
   "630"
  ],
  "saisons": [
   "T",
   "C",
   "T",
   "T"
  ],
  "ancre": [
   338,
   339
  ]
 },
 {
  "id": "plaines_nord",
  "nom": "Grandes plaines (Amérique du Nord)",
  "biome": "steppe",
  "res": "terres",
  "ressource": "Terres fertiles",
  "pays": [
   "124"
  ],
  "saisons": [
   "P",
   "C",
   "T",
   "F"
  ],
  "ancre": [
   335,
   150
  ]
 },
 {
  "id": "amazonie",
  "nom": "Forêt amazonienne (Amérique du Sud)",
  "biome": "foret",
  "res": "terres",
  "ressource": "Terres fertiles",
  "pays": [
   "076",
   "254"
  ],
  "saisons": [
   "P",
   "S",
   "CS",
   "P"
  ],
  "ancre": [
   487,
   495
  ]
 },
 {
  "id": "haut_fleuve",
  "nom": "Haut du fleuve (Amérique du Sud)",
  "biome": "foret",
  "res": "eau",
  "ressource": "Eau",
  "pays": [
   "862",
   "170",
   "218",
   "328",
   "740"
  ],
  "saisons": [
   "P",
   "P",
   "T",
   "S"
  ],
  "ancre": [
   431,
   414
  ]
 },
 {
  "id": "andes",
  "nom": "Andes (Amérique du Sud)",
  "biome": "banquise",
  "res": "minerais",
  "ressource": "Minerais",
  "pays": [
   "604",
   "068",
   "152",
   "032",
   "600",
   "858",
   "238"
  ],
  "saisons": [
   "T",
   "FS",
   "T",
   "P"
  ],
  "ancre": [
   452,
   555
  ]
 },
 {
  "id": "khumbu",
  "nom": "Col du Khumbu (Asie)",
  "biome": "banquise",
  "res": "eau",
  "ressource": "Eau",
  "pays": [
   "524",
   "064",
   "586",
   "004"
  ],
  "saisons": [
   "T",
   "P",
   "T",
   "F"
  ],
  "ancre": [
   936,
   298
  ]
 },
 {
  "id": "gange",
  "nom": "Plaines du Gange (Asie)",
  "biome": "foret",
  "res": "terres",
  "ressource": "Terres fertiles",
  "pays": [
   "356",
   "050",
   "144",
   "104"
  ],
  "saisons": [
   "C",
   "P",
   "T",
   "T"
  ],
  "ancre": [
   995,
   342
  ]
 },
 {
  "id": "plateaux",
  "nom": "Hauts plateaux (Asie)",
  "biome": "falaise",
  "res": "minerais",
  "ressource": "Minerais",
  "pays": [
   "156"
  ],
  "saisons": [
   "S",
   "T",
   "S",
   "F"
  ],
  "ancre": [
   1037,
   275
  ]
 },
 {
  "id": "laponie",
  "nom": "Taïga de Laponie (Europe)",
  "biome": "banquise",
  "res": "terres",
  "ressource": "Terres fertiles",
  "pays": [
   "246",
   "752",
   "233",
   "428",
   "440",
   "112"
  ],
  "saisons": [
   "F",
   "T",
   "P",
   "F"
  ],
  "ancre": [
   755,
   174
  ]
 },
 {
  "id": "cotes_nord",
  "nom": "Côtes du Nord (Europe)",
  "biome": "recif",
  "res": "energie",
  "ressource": "Énergie",
  "pays": [
   "826",
   "372",
   "208",
   "528",
   "056",
   "442"
  ],
  "saisons": [
   "T",
   "T",
   "P",
   "P"
  ],
  "ancre": [
   685,
   203
  ]
 },
 {
  "id": "montagnes_fer",
  "nom": "Montagnes de fer (Europe)",
  "biome": "banquise",
  "res": "minerais",
  "ressource": "Minerais",
  "pays": [
   "276",
   "616",
   "203",
   "703",
   "040",
   "756",
   "380",
   "804",
   "642",
   "100",
   "348",
   "300",
   "688",
   "191",
   "705",
   "070",
   "807",
   "008",
   "499",
   "724",
   "620",
   "250",
   "498",
   "892"
  ],
  "saisons": [
   "F",
   "T",
   "T",
   "F"
  ],
  "ancre": [
   735,
   237
  ]
 },
 {
  "id": "volcaniques",
  "nom": "Terres volcaniques (Océanie)",
  "biome": "foret",
  "res": "energie",
  "ressource": "Énergie",
  "pays": [
   "554"
  ],
  "saisons": [
   "T",
   "P",
   "P",
   "T"
  ],
  "ancre": [
   1292,
   652
  ]
 },
 {
  "id": "pacifique",
  "nom": "Côte du Pacifique (Océanie)",
  "biome": "recif",
  "res": "eau",
  "ressource": "Eau",
  "pays": [
   "242",
   "548",
   "090",
   "540",
   "598",
   "882",
   "776"
  ],
  "saisons": [
   "P",
   "P",
   "T",
   "T"
  ],
  "ancre": [
   1205,
   565
  ]
 },
 {
  "id": "plaines_fertiles",
  "nom": "Plaines fertiles (Océanie)",
  "biome": "steppe",
  "res": "terres",
  "ressource": "Terres fertiles",
  "pays": [
   "036"
  ],
  "saisons": [
   "P",
   "T",
   "T",
   "S"
  ],
  "ancre": [
   1165,
   540
  ]
 },
 {
  "id": "banquise",
  "nom": "Banquise (Arctique)",
  "biome": "banquise",
  "res": "eau",
  "ressource": "Eau",
  "pays": [
   "304",
   "010"
  ],
  "saisons": [
   "F",
   "T",
   "F",
   "F"
  ],
  "ancre": [
   575,
   92
  ]
 },
 {
  "id": "toundra",
  "nom": "Toundra (Arctique)",
  "biome": "banquise",
  "res": "terres",
  "ressource": "Terres fertiles",
  "pays": [
   "643"
  ],
  "saisons": [
   "F",
   "T",
   "F",
   "F"
  ],
  "ancre": [
   1030,
   150
  ]
 },
 {
  "id": "gisements",
  "nom": "Gisements du Nord (Arctique)",
  "biome": "banquise",
  "res": "minerais",
  "ressource": "Minerais",
  "pays": [
   "578",
   "352",
   "744"
  ],
  "saisons": [
   "F",
   "T",
   "T",
   "F"
  ],
  "ancre": [
   729,
   161
  ]
 },
 {
  "id": "sahara",
  "nom": "Sahara (Terres nomades)",
  "biome": "falaise",
  "res": "energie",
  "ressource": "Énergie",
  "pays": [
   "012",
   "434",
   "818",
   "504",
   "788",
   "732"
  ],
  "saisons": [
   "C",
   "CS",
   "C",
   "T"
  ],
  "ancre": [
   707,
   315
  ]
 },
 {
  "id": "steppes",
  "nom": "Steppes (Terres nomades)",
  "biome": "steppe",
  "res": "terres",
  "ressource": "Terres fertiles",
  "pays": [
   "496",
   "398",
   "417",
   "860",
   "795",
   "762"
  ],
  "saisons": [
   "S",
   "T",
   "S",
   "F"
  ],
  "ancre": [
   940,
   238
  ]
 },
 {
  "id": "mers",
  "nom": "Mers et îles (Terres nomades)",
  "biome": "recif",
  "res": "eau",
  "ressource": "Eau",
  "pays": [
   "360",
   "608",
   "458",
   "764",
   "704",
   "116",
   "418",
   "626",
   "096",
   "702",
   "392",
   "408",
   "410",
   "158"
  ],
  "saisons": [
   "T",
   "P",
   "C",
   "P"
  ],
  "ancre": [
   1090,
   365
  ]
 }
];

export const TERRITOIRE_PAR_ID = Object.fromEntries(TERRITOIRES.map((t) => [t.id, t])) as Record<string, Territoire>;
export const TERRITOIRE_DU_PAYS: Record<string, string> = Object.fromEntries(TERRITOIRES.flatMap((t) => t.pays.map((p) => [p, t.id])));
export const PEUPLE_CONSOLE_PAR_CODE = Object.fromEntries(PEUPLES_CONSOLE.map((p) => [p.code, p])) as Record<string, PeupleConsole>;
/** Libellé d'une condition climatique : « Chaleur extrême + Sécheresse ». */
export const libelleCondition = (c: Condition) => c.split('').map((x) => CONDITIONS[x] ?? x).join(' + ');
