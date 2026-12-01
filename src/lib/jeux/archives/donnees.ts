/**
 * DONNÉES DE « CLUEDO : LES ARCHIVES DU TEMPS » : cartes d'enquête, personnages, PNJ et plateau.
 * Le plateau est la carte du monde : les coordonnées sont en % de l'image 1672×941 (public/archives/fond.webp).
 * 14 suspects (10 enquêteurs jouables + 4 suspects non jouables) · 14 artefacts · 12 lieux principaux (+ 5 sites secondaires) · 14 mobiles · 17 PNJ (8 par joueur et par partie) · 54 cartes (les PNJ ne sont pas des cartes).
 */
export type Categorie = 'suspect' | 'artefact' | 'lieu' | 'mobile';

export interface Carte { id: string; nom: string; cat: Categorie }

export const CATEGORIES: { cat: Categorie; titre: string; article: string }[] = [
  { cat: 'suspect', titre: 'Suspects', article: 'le suspect' },
  { cat: 'artefact', titre: 'Artefacts', article: 'l’artefact' },
  { cat: 'lieu', titre: 'Lieux', article: 'le lieu' },
  { cat: 'mobile', titre: 'Mobiles', article: 'le mobile' },
];

// ---------------------------------------------------------------- Personnages (= suspects)

export interface Perso { code: string; nom: string; pouvoir: string; resume: string; actif?: string; role: string }

export const PERSOS: Perso[] = [
  { code: 'archeologue', nom: 'L’Archéologue', role: 'Fouilles & stratigraphie', pouvoir: 'Fouilles', resume: 'À sa première visite de chacun des 3 premiers lieux, elle découvre un artefact innocenté.' },
  { code: 'historienne', nom: 'L’Historienne', role: 'Chroniques & archives', pouvoir: 'Érudition', resume: 'Chaque témoignage de PNJ lui livre 2 indices au lieu d’un.' },
  { code: 'explorateur', nom: 'L’Explorateur', role: 'Expéditions lointaines', pouvoir: 'Grandes enjambées', resume: 'Se déplace de 4 pas au lieu de 3.' },
  { code: 'cartographe', nom: 'Le Cartographe', role: 'Routes & méridiens', pouvoir: 'Raccourci temporel', resume: 'Une fois par partie, se rend instantanément sur n’importe quel site.', actif: 'Raccourci temporel (1 fois)' },
  { code: 'conservateur', nom: 'Le Conservateur', role: 'Collections & scellés', pouvoir: 'Inventaire', resume: 'Commence l’enquête avec un artefact déjà innocenté.' },
  { code: 'agent_temporel', nom: 'L’Agent Temporel', role: 'Sauts de ligne temporelle', pouvoir: 'Détection d’anomalie', resume: 'Une fois par partie, choisit une catégorie et découvre une carte qui n’est pas dans la solution.', actif: 'Détection d’anomalie (1 fois)' },
  { code: 'alchimiste', nom: 'L’Alchimiste', role: 'Transmutation & élixirs', pouvoir: 'Distillation', resume: 'Chaque carte qu’on lui montre en réfutation lui livre un indice de plus dans la même catégorie.' },
  { code: 'linguiste', nom: 'La Linguiste', role: 'Langues mortes & glyphes', pouvoir: 'Glyphes', resume: 'Chacun de ses témoignages de PNJ écarte 3 cartes au lieu de 2.' },
  { code: 'collectionneur', nom: 'Le Collectionneur', role: 'Mécène de pièces rares', pouvoir: 'Cabinet de curiosités', resume: 'Commence l’enquête avec un mobile déjà innocenté.' },
  { code: 'horloger', nom: 'L’Horloger', role: 'Mécanismes de précision', pouvoir: 'Remontage', resume: 'Une fois par partie, après son hypothèse, remonte le temps et se déplace une seconde fois.', actif: 'Remontage (1 fois)' },
];

export const PERSO_PAR_CODE = Object.fromEntries(PERSOS.map((p) => [p.code, p])) as Record<string, Perso>;

// ---------------------------------------------------------------- Cartes

/**
 * Suspects qui ne sont PAS des enquêteurs jouables : ils n'existent que comme cartes (suspect possible du vol).
 * Ils n'ont ni pouvoir ni mécanique de jeu. Portrait : /archives/persos/<code>.webp.
 */
export interface SuspectSeul { code: string; nom: string; role: string; resume: string }
export const SUSPECTS_SEULS: SuspectSeul[] = [
  { code: 'envoye_diplomatique', nom: 'L’Envoyé Diplomatique', role: 'Diplomatie des reliques', resume: 'Utilise les reliques comme leviers d’influence ou passe-droits entre les puissances.' },
  { code: 'cryptographe', nom: 'La Cryptographe', role: 'Codes & fausses pistes', resume: 'Experte en codes, en messages dissimulés et en fausses pistes.' },
  { code: 'medecin_naturaliste', nom: 'Le Médecin Naturaliste', role: 'Préservation du vivant', resume: 'Attiré par la préservation, le vivant et les phénomènes singuliers liés aux sites et aux reliques.' },
  { code: 'financier', nom: 'Le Directeur de Banque', role: 'Financier d’expéditions', resume: 'Finance des expéditions et considère les artefacts comme des actifs stratégiques ou des moyens de pression.' },
];

export const SUSPECTS: Carte[] = [
  ...PERSOS.map((p) => ({ id: p.code, nom: p.nom, cat: 'suspect' as const })),
  ...SUSPECTS_SEULS.map((p) => ({ id: p.code, nom: p.nom, cat: 'suspect' as const })),
];

export const ARTEFACTS: Carte[] = [
  { id: 'sceptre', nom: 'Sceptre des Pharaons', cat: 'artefact' },
  { id: 'cristal', nom: 'Cristal Maya', cat: 'artefact' },
  { id: 'couronne', nom: 'Couronne Impériale', cat: 'artefact' },
  { id: 'boussole', nom: 'Boussole Temporelle', cat: 'artefact' },
  { id: 'cle', nom: 'Clé de Babylone', cat: 'artefact' },
  { id: 'fragment', nom: 'Fragment Atlantéen', cat: 'artefact' },
  { id: 'calice', nom: 'Calice de Camelot', cat: 'artefact' },
  { id: 'perle', nom: 'Perle des Abysses', cat: 'artefact' },
  { id: 'sceau', nom: 'Sceau du Dragon', cat: 'artefact' },
  { id: 'disque', nom: 'Disque Solaire', cat: 'artefact' },
  { id: 'sablier_eclipse', nom: 'Sablier d’Éclipse', cat: 'artefact' },
  { id: 'miroir_obsidienne', nom: 'Miroir d’Obsidienne', cat: 'artefact' },
  { id: 'codex_scelle', nom: 'Codex Scellé', cat: 'artefact' },
  { id: 'anneau_marees', nom: 'Anneau des Marées', cat: 'artefact' },
];

export const MOBILES: Carte[] = [
  { id: 'avarice', nom: 'Appât du gain', cat: 'mobile' },
  { id: 'pouvoir', nom: 'Recherche du pouvoir', cat: 'mobile' },
  { id: 'vengeance', nom: 'Vengeance', cat: 'mobile' },
  { id: 'protection', nom: 'Protection de l’Histoire', cat: 'mobile' },
  { id: 'catastrophe', nom: 'Empêcher une catastrophe temporelle', cat: 'mobile' },
  { id: 'falsification', nom: 'Falsification du passé', cat: 'mobile' },
  { id: 'immortalite', nom: 'Quête d’immortalité', cat: 'mobile' },
  { id: 'proche', nom: 'Sauver un proche', cat: 'mobile' },
  { id: 'modifier', nom: 'Modifier le passé', cat: 'mobile' },
  { id: 'sabotage', nom: 'Sabotage des archives', cat: 'mobile' },
  { id: 'diversion', nom: 'Faire diversion', cat: 'mobile' },
  { id: 'chantage', nom: 'Chantage ou négociation secrète', cat: 'mobile' },
  { id: 'collection_privee', nom: 'Collection privée d’art', cat: 'mobile' },
  { id: 'initie_ordre_sacre', nom: 'Initié d’un ordre sacré', cat: 'mobile' },
];

// ---------------------------------------------------------------- PNJ

export type TypeIndice = 'Fouilles' | 'Artefacts' | 'Suspects' | 'Mobiles' | 'Lieux' | 'Chronologie';
/** Un choix proposé par un témoin : la question posée et le type d'indice (une élimination, jamais la solution). */
export interface ChoixPnj { label: string; type: TypeIndice; detail: string }
export interface Pnj {
  code: string; nom: string; role: string;
  /** Catégorie sur laquelle il renseigne le plus volontiers. */ specialite?: Categorie;
  /** Fiabilité de 1 à 5 : n chances sur 5 que son indice soit vrai (5/5 = toujours vrai). */ confiance: number;
  /** Ce qu'il dit en accueillant l'enquêteur (sa présentation). */ parole: string;
  /** Temps consommé par l'entretien, en jours (1 à 3), indépendant de la fiabilité. */ cout: number;
  /** Accepte un troc : un objet d'échange contre une réponse sûre à 100 %. */ troc: boolean;
  trocNote: string;
  /** 1 à 4 choix (4 pour le seul Gardien du secret). */ choix: ChoixPnj[];
}
type PnjBase = Omit<Pnj, 'cout' | 'troc' | 'trocNote' | 'choix'>;

const PNJS_BASE: PnjBase[] = [
  { code: 'ingenieur', nom: 'L’Ingénieur', role: 'Examine les structures et les traces matérielles : écarte artefacts et pistes de fouille.', specialite: 'artefact', confiance: 4, parole: "Je suis ingénieur, façonneur de fer et de calculs précis. Si tu as un artefact à troquer, j’affinerai mon diagnostic au plus juste." },
  { code: 'roi_atlante', nom: 'Le Gardien du secret', role: 'Roi de la cité engloutie : offre l’accès aux vérités cachées d’Atlantide.', confiance: 5, parole: "Tu as réussi à découvrir notre cité. Je suis le Gardien du secret de l’Atlantide : dis-moi ce que tu poursuis, et je te guiderai." },
  { code: 'historien', nom: 'L’Historien', role: 'Garantit un alibi chronologique sur un suspect ou un lieu.', specialite: 'suspect', confiance: 5, parole: "Les chroniques ne mentent pas, voyageur : cette affaire sent la falsification." },
  { code: 'bibliothecaire', nom: 'La Bibliothécaire', role: 'Écarte un mobile incohérent avec les registres anciens.', specialite: 'mobile', confiance: 5, parole: "Chut… Les registres de cette époque racontent une tout autre histoire." },
  { code: 'conservateur_loupe', nom: 'Le Conservateur de musée', role: 'Confirme l’absence d’un artefact dans sa chambre forte.', specialite: 'artefact', confiance: 4, parole: "Rien ne sort de ma chambre forte sans que je le sache. Posez votre question." },
  { code: 'cartographe_globe', nom: 'Le Cartographe', role: 'Connaît les routes : renseigne sur les lieux.', specialite: 'lieu', confiance: 4, parole: "Tous les chemins passent par ici, tôt ou tard. Où vous mènent vos soupçons ?" },
  { code: 'guide', nom: 'Le Guide local', role: 'Indices rapides, parfois partiels.', confiance: 3, parole: "Je connais chaque pierre du coin… et quelques rumeurs, si le cœur vous en dit." },
  { code: 'journaliste', nom: 'La Journaliste', role: 'Rumeurs de terrain qui orientent vers un suspect.', specialite: 'suspect', confiance: 3, parole: "Off the record : j’ai entendu des choses étranges. Mais ne me citez pas !" },
  { code: 'marchand', nom: 'Le Marchand de reliques', role: 'Sait quel artefact change de mains.', specialite: 'artefact', confiance: 2, parole: "Tout s’achète, même un renseignement. Mais je ne suis pas réputé pour ma franchise." },
  { code: 'marin', nom: 'Le Marin', role: 'Les courants mènent droit aux zones d’anomalie.', specialite: 'lieu', confiance: 3, parole: "Les courants ramènent toujours ce qu’on a jeté à l’eau. Écoutez bien." },
  { code: 'gardien', nom: 'Le Gardien de temple', role: 'Protège l’accès aux indices des sites fortifiés.', specialite: 'lieu', confiance: 4, parole: "Nul n’entre sans mon accord. Mais pour la bonne cause, je veux bien parler." },
  { code: 'moine', nom: 'Le Moine érudit', role: 'Un acte dicté par la sauvegarde d’un proche a une signature calme.', specialite: 'mobile', confiance: 5, parole: "La paix soit avec vous. Le silence m’a appris à bien observer." },
  { code: 'antiquaire', nom: 'L’Antiquaire', role: 'Distingue les fausses pistes d’artefacts des vraies reliques.', specialite: 'artefact', confiance: 4, parole: "Ah, un œil averti ! Les vraies reliques se reconnaissent à leur poids d’histoire." },
  { code: 'pilleur_de_tombes', nom: 'Le Pilleur de tombes', role: 'Peu bavard, mais ses souvenirs sont exacts.', confiance: 2, parole: "D’habitude je ne dis rien… mais j’ai vu des choses, dans le noir." },
  { code: 'archiviste', nom: 'Le Grand Archiviste', role: 'Offre une déduction de haut niveau.', confiance: 5, parole: "Les Archives gardent tout. Même ce que certains aimeraient voir disparaître." },
  { code: 'pelerin', nom: 'Le Pèlerin', role: 'Les pierres dressées résonnent quand le passé est menacé.', specialite: 'suspect', confiance: 4, parole: "Les pierres murmurent. Elles disent que quelqu’un a touché au passé." },
  { code: 'conteur', nom: 'Le Conteur', role: 'Chaque légende cache un motif humain.', specialite: 'mobile', confiance: 3, parole: "Il était une fois… un coupable que personne n’a vu venir." },
];
/**
 * Matrice des 17 témoins (fichier matrice_des_pnj_17_t_moins.html) : fiabilité n/5 (= n chances sur 5 que l'indice soit vrai), présentation,
 * choix proposés (1 à 4, jamais de choix vide), coût de l'entretien en jours (1 à 3) et troc accepté ou non.
 */
const MATRICE_PNJ: Record<string, Pick<Pnj, 'confiance' | 'parole' | 'cout' | 'troc' | 'trocNote' | 'choix'>> = {
  ingenieur: {"confiance": 4, "parole": "Je suis l'ingénieur des structures de fer ; je peux déchiffrer les cotes d'un assemblage ou la provenance d'un métal.", "cout": 2, "troc": true, "trocNote": "Échange contre un plan ou un relevé de terrain", "choix": [{"label": "Analyser l’alliage et la forge", "type": "Artefacts", "detail": "Signature métallurgique liée à un artefact clé"}, {"label": "Sonder les chantiers et soubassements", "type": "Fouilles", "detail": "Zone de fouille probable autour d’un site d’ancrage"}]},
  archiviste: {"confiance": 5, "parole": "Je suis le Grand Archiviste ; je peux recouper les chroniques oubliées et situer une trace dans l'histoire.", "cout": 3, "troc": false, "trocNote": "Refuse le troc : exige la rigueur du protocole", "choix": [{"label": "Consulter les registres d’époque", "type": "Chronologie", "detail": "Fenêtre temporelle précise d’un événement"}, {"label": "Croiser les noms de visiteurs illustres", "type": "Suspects", "detail": "Indice ciblant l’identité ou le profil d’un suspect"}, {"label": "Rechercher les cartes de strates", "type": "Fouilles", "detail": "Indication sur une couche enfouie à explorer"}]},
  roi_atlante: {"confiance": 5, "parole": "Je suis le Gardien du secret atlante ; je peux révéler ce que les marées et les âges n'ont pas effacé.", "cout": 2, "troc": true, "trocNote": "Accepte un troc symbolique ou d’information rare", "choix": [{"label": "Lire l’astrolabe des reliques", "type": "Artefacts", "detail": "Résonance directe avec un artefact majeur"}, {"label": "Interroger les motifs de l’ombre", "type": "Mobiles", "detail": "Mobile profond derrière la conjuration"}, {"label": "Sonder les profondeurs englouties", "type": "Fouilles", "detail": "Point de fouille privilégié / strate enfouie"}, {"label": "Tracer le méridien des sanctuaires", "type": "Lieux", "detail": "Orientation vers un lieu déterminant"}]},
  historien: {"confiance": 4, "parole": "Je suis l'historien des sables et des chambres ; je peux traduire une gravure ou orienter vos recherches.", "cout": 1, "troc": true, "trocNote": "Accepte un troc d’indices ou de notes", "choix": [{"label": "Déchiffrer les cartouches et stèles", "type": "Chronologie", "detail": "Ordre d’apparition ou échéance clé"}, {"label": "Inspecter les galeries ensablées", "type": "Fouilles", "detail": "Piste de fouille sous le sable ou la pierre"}]},
  bibliothecaire: {"confiance": 4, "parole": "Je suis la bibliothécaire des chroniques ; je peux vérifier un alibi, un horaire ou une correspondance.", "cout": 1, "troc": true, "trocNote": "Accepte un troc de documents / pistes", "choix": [{"label": "Vérifier les registres de passage", "type": "Suspects", "detail": "Élimine ou désigne un profil de suspect"}, {"label": "pointer l’horloge des faits", "type": "Chronologie", "detail": "Précision chronologique sur l’affaire"}]},
  conservateur_loupe: {"confiance": 3, "parole": "Je suis le conservateur des collections ; je peux estimer l'authenticité d'une pièce ou l'intérêt d'un lieu.", "cout": 2, "troc": false, "trocNote": "N’accepte pas le troc (règlement muséal strict)", "choix": [{"label": "Examiner l’inventaire des pièces", "type": "Artefacts", "detail": "Indice sur un objet convoité"}, {"label": "Explorer les hypogées", "type": "Fouilles", "detail": "Piste de fouille dans les niveaux inférieurs"}]},
  cartographe_globe: {"confiance": 4, "parole": "Je suis le cartographe des confins ; je peux relier deux points sur la carte ou repérer un terrain à sonder.", "cout": 3, "troc": true, "trocNote": "Accepte le troc contre une info de route/lieu", "choix": [{"label": "Étudier les lignes de triangulation", "type": "Lieux", "detail": "Indice géographique sur un lieu cible"}, {"label": "Repérer les carrières et talus", "type": "Fouilles", "detail": "Zone propice aux fouilles de terrain"}]},
  guide: {"confiance": 2, "parole": "Je suis le guide de ces terres ; je peux raconter ce que j'ai vu, même si tout n'est pas gravé dans la pierre.", "cout": 3, "troc": true, "trocNote": "Très ouvert au troc rapide", "choix": [{"label": "Écouter les rumeurs des sentiers", "type": "Mobiles", "detail": "Piste sur les motivations (fiabilité variable)"}]},
  journaliste: {"confiance": 3, "parole": "Je suis journaliste d'investigation ; je peux recouper des indiscrétions et pointer vers qui agit dans l'ombre.", "cout": 1, "troc": true, "trocNote": "Accepte le troc : \"un scoop contre un autre\"", "choix": [{"label": "Parcourir ses carnets d’enquête", "type": "Suspects", "detail": "Indice sur un suspect ou son entourage"}, {"label": "Vérifier les dépêches et dates", "type": "Chronologie", "detail": "Repère temporel sur une rumeur"}]},
  marchand: {"confiance": 2, "parole": "Je suis marchand de reliques ; je peux faire passer un objet ou vendre un secret, à condition d'y trouver mon compte.", "cout": 2, "troc": true, "trocNote": "Spécialiste du troc (souvent exigeant)", "choix": [{"label": "Marchander l’origine d’une relique", "type": "Artefacts", "detail": "Indice sur un artefact (à recouper)"}, {"label": "S’enquérir des motifs des acheteurs", "type": "Mobiles", "detail": "Indice sur le mobile d’un commanditaire"}]},
  marin: {"confiance": 3, "parole": "Je suis marin au long cours ; je peux dire qui a embarqué, vers quel port et ce que les quais murmurent.", "cout": 1, "troc": true, "trocNote": "Accepte un troc simple entre voyageurs", "choix": [{"label": "Interroger sur les manifestes de bord", "type": "Lieux", "detail": "Indice de destination / lieu portuaire"}, {"label": "Questionner sur les passagers discrets", "type": "Suspects", "detail": "Indice sur un voyageur suspect"}]},
  gardien: {"confiance": 4, "parole": "Je suis gardien de ce poste ancien ; je peux éclairer les intentions de ceux qui franchissent ces murs.", "cout": 2, "troc": false, "trocNote": "N’accepte pas le troc", "choix": [{"label": "Observer les motifs de passage", "type": "Mobiles", "detail": "Éclairage sur le mobile d’un acteur"}, {"label": "Sonder les abords fortifiés", "type": "Fouilles", "detail": "Indication de fouille aux abords du site"}]},
  moine: {"confiance": 5, "parole": "Je suis moine érudit ; je peux discerner la vérité d'un récit et mettre en lumière un lien caché.", "cout": 1, "troc": false, "trocNote": "N’accepte pas le troc matériel", "choix": [{"label": "Méditer sur les motivations cachées", "type": "Mobiles", "detail": "Lecture fine d’un mobile"}, {"label": "Consulter les annales sacrées", "type": "Chronologie", "detail": "Repère de date ou d’enchaînement"}]},
  antiquaire: {"confiance": 3, "parole": "Je suis antiquaire ; je peux identifier l'origine d'un objet rare ou la valeur d'une piste.", "cout": 2, "troc": true, "trocNote": "Accepte le troc contre une autre pièce/info", "choix": [{"label": "Authentifier un ornement ou bijou", "type": "Artefacts", "detail": "Indice lié à un artefact"}, {"label": "Retracer l’ancien propriétaire", "type": "Suspects", "detail": "Piste vers un suspect lié à l’objet"}]},
  pilleur_de_tombes: {"confiance": 2, "parole": "Je suis pilleur de tombes ; je peux te dire ce qui est caché sous les pierres, si tu sais payer le prix.", "cout": 2, "troc": true, "trocNote": "Privilégie le troc / arrangement discret", "choix": [{"label": "Indiquer une cache souterraine", "type": "Fouilles", "detail": "Cible de fouille risquée mais directe"}, {"label": "Dévoiler un butin convoité", "type": "Artefacts", "detail": "Indice d’artefact (à vérifier)"}, {"label": "Signaler un passage dérobé", "type": "Lieux", "detail": "Piste de lieu secret ou reculé"}]},
  pelerin: {"confiance": 3, "parole": "Je suis pèlerin de longue marche ; je peux orienter vos pas vers le bon endroit ou le bon moment.", "cout": 1, "troc": true, "trocNote": "Accepte le troc (vivres / récit / info)", "choix": [{"label": "Suivre l’alignement des étapes", "type": "Lieux", "detail": "Orientation vers un lieu de l’enquête"}]},
  conteur: {"confiance": 3, "parole": "Je suis conteur des cimes ; je peux tisser le fil d'une histoire et révéler ce que les récits cachent.", "cout": 2, "troc": true, "trocNote": "Accepte l’échange de récits ou d’indices", "choix": [{"label": "Écouter la légende du lieu", "type": "Lieux", "detail": "Indice lié à un lieu clé"}, {"label": "Déceler la part d’ombre du récit", "type": "Mobiles", "detail": "Indice sur un mobile d’action"}]},
};
export const PNJS: Pnj[] = PNJS_BASE.map((p) => ({ ...p, ...MATRICE_PNJ[p.code] }));
export const PNJ_PAR_CODE = Object.fromEntries(PNJS.map((p) => [p.code, p])) as Record<string, Pnj>;
/** Dans une partie, chaque joueur n'a que 8 des 17 PNJ : le Gardien d'Atlantide (toujours là) + 7 tirés au hasard pour lui. */
export const NB_PNJ_PAR_PARTIE = 8;

// ---------------------------------------------------------------- Plateau

/** 'lieu' = site d'enquête principal (hypothèses possibles) ; 'secondaire' = relais où l'on ne fait que consulter un témoin. */
export interface Noeud {
  id: string; nom: string; type: 'lieu' | 'secondaire'; x: number; y: number; epoque: string; region: string; role: string; pnj?: string;
}

const px = (x: number, y: number) => ({ x: +((x / 1672) * 100).toFixed(2), y: +((y / 941) * 100).toFixed(2) });

export const NOEUDS: Noeud[] = [
  // 12 lieux principaux
  { id: 'eiffel', nom: 'Tour Eiffel', type: 'lieu', epoque: 'Révolution industrielle', region: 'Paris · France', role: 'Nœud central européen : point de départ de l’enquête.', pnj: 'ingenieur', ...px(869, 290) },
  { id: 'colisee', nom: 'Colisée de Rome', type: 'lieu', epoque: 'Empire romain', region: 'Rome · Italie', role: 'Carrefour méditerranéen entre Europe, Orient et Asie.', pnj: 'conservateur_loupe', ...px(1050, 200) },
  { id: 'pyramides', nom: 'Pyramides de Gizeh', type: 'lieu', epoque: 'Égypte antique', region: 'Gizeh · Égypte', role: 'Cœur de l’Afrique du Nord : relie Atlantide, Orient et Amérique.', pnj: 'historien', ...px(781, 455) },
  { id: 'chichen', nom: 'Chichén Itzá', type: 'lieu', epoque: 'Civilisation maya', region: 'Yucatán · Mexique', role: 'Porte des Amériques.', pnj: 'guide', ...px(184, 345) },
  { id: 'muraille', nom: 'Grande Muraille', type: 'lieu', epoque: 'Chine impériale', region: 'Nord · Chine', role: 'Bastion septentrional : trajet long, forte valeur d’enquête.', pnj: 'gardien', ...px(1366, 215) },
  { id: 'taj', nom: 'Taj Mahal', type: 'lieu', epoque: 'Empire moghol', region: 'Agra · Inde', role: 'Pont vers l’Asie du Sud-Est.', pnj: 'antiquaire', ...px(1343, 395) },
  { id: 'petra', nom: 'Petra', type: 'lieu', epoque: 'Royaume nabatéen', region: 'Ma’an · Jordanie', role: 'Cité taillée dans la roche, relais vers l’Asie.', pnj: 'marchand', ...px(1091, 420) },
  { id: 'machu', nom: 'Machu Picchu', type: 'lieu', epoque: 'Empire inca', region: 'Andes · Pérou', role: 'Citadelle d’altitude, accès à l’Atlantide et au Pacifique.', pnj: 'conteur', ...px(367, 555) },
  { id: 'atlantide', nom: 'Atlantide', type: 'lieu', epoque: 'Temps oubliés', region: 'Abîmes · Atlantique', role: 'Cité engloutie, au centre de l’océan.', pnj: 'roi_atlante', ...px(706, 755) },
  { id: 'angkor', nom: 'Angkor Wat', type: 'lieu', epoque: 'Empire khmer', region: 'Siem Reap · Cambodge', role: 'Temple khmer englouti par la jungle.', pnj: 'pilleur_de_tombes', ...px(1251, 545) },
  { id: 'stonehenge', nom: 'Stonehenge', type: 'lieu', epoque: 'Préhistoire', region: 'Wessex · Royaume-Uni', role: 'Cercle mégalithique, accès au Nord.', pnj: 'pelerin', ...px(689, 275) },
  { id: 'alexandrie', nom: 'Bibliothèque d’Alexandrie', type: 'lieu', epoque: 'Antiquité hellénistique', region: 'Delta · Égypte', role: 'Sanctuaire du savoir, riche en recoupements.', pnj: 'archiviste', ...px(947, 415) },
  // 5 sites secondaires
  { id: 'bigben', nom: 'Big Ben', type: 'secondaire', epoque: 'Ère victorienne', region: 'Londres · Royaume-Uni', role: 'Carrefour horloger du Nord.', pnj: 'bibliothecaire', ...px(698, 150) },
  { id: 'liberte', nom: 'Statue de la Liberté', type: 'secondaire', epoque: 'Nouveau Monde', region: 'Côte Est · Amérique', role: 'Relais transatlantique.', pnj: 'marin', ...px(293, 225) },
  { id: 'moai', nom: 'Moaï de l’île de Pâques', type: 'secondaire', epoque: 'Océanie ancienne', region: 'Île de Pâques · Pacifique', role: 'Relais pacifique isolé.', pnj: 'cartographe_globe', ...px(109, 690) },
  { id: 'torii', nom: 'Torii de Miyajima', type: 'secondaire', epoque: 'Japon féodal', region: 'Mer Intérieure · Japon', role: 'Sanctuaire oriental.', pnj: 'moine', ...px(1590, 270) },
  { id: 'opera', nom: 'Opéra de Sydney', type: 'secondaire', epoque: 'Monde moderne', region: 'Port Jackson · Australie', role: 'Avant-poste austral.', pnj: 'journaliste', ...px(1515, 690) },
];

export const NOEUD_PAR_ID = Object.fromEntries(NOEUDS.map((n) => [n.id, n])) as Record<string, Noeud>;
export const pnjDe = (noeudId: string): Pnj | undefined => { const c = NOEUD_PAR_ID[noeudId]?.pnj; return c ? PNJ_PAR_CODE[c] : undefined; };

/**
 * Liaisons directes entre monuments, avec leur durée en JOURS (d'après la maquette « grille des distances »).
 * Un trajet entre deux lieux non reliés est le plus court chemin (somme des jours) : on n'accède donc pas à tout depuis partout.
 * Seuls les trajets de 1 à 4 jours sont permis (5 pour l'Explorateur) ; voir `destinations()` dans regles.ts.
 */
export const LIAISONS: [string, string, number][] = [
  ['liberte', 'bigben', 4], ['liberte', 'chichen', 2], ['liberte', 'stonehenge', 4],
  ['bigben', 'stonehenge', 1], ['bigben', 'eiffel', 2], ['bigben', 'colisee', 4],
  ['stonehenge', 'eiffel', 1], ['stonehenge', 'chichen', 4], ['stonehenge', 'pyramides', 3],
  ['eiffel', 'colisee', 2], ['eiffel', 'alexandrie', 2],
  ['colisee', 'alexandrie', 2], ['colisee', 'muraille', 4],
  ['chichen', 'machu', 3], ['chichen', 'pyramides', 4],
  ['machu', 'moai', 3], ['machu', 'atlantide', 4],
  ['moai', 'atlantide', 4],
  ['atlantide', 'pyramides', 4], ['atlantide', 'angkor', 5], ['atlantide', 'opera', 5],
  ['pyramides', 'alexandrie', 1],
  ['alexandrie', 'petra', 1],
  ['petra', 'taj', 3], ['petra', 'angkor', 3],
  ['taj', 'muraille', 3], ['taj', 'torii', 3], ['taj', 'angkor', 2],
  ['muraille', 'torii', 2],
  ['angkor', 'torii', 4], ['angkor', 'opera', 3],
];

/** Paires reliées (sans la durée), pour le tracé et les tests. */
const ARETES: [string, string][] = LIAISONS.map(([a, b]) => [a, b]);

export const VOISINS: Record<string, string[]> = Object.fromEntries(NOEUDS.map((n) => [n.id, [] as string[]]));
export const JOURS_LIAISON = new Map<string, number>();
for (const [a, b, j] of LIAISONS) { VOISINS[a].push(b); VOISINS[b].push(a); JOURS_LIAISON.set(`${a}|${b}`, j); JOURS_LIAISON.set(`${b}|${a}`, j); }
export { ARETES };

export const DEPART = 'eiffel';

/**
 * Durée en jours du trajet le plus court depuis `depart` vers chaque monument (Dijkstra), sans traverser les sites fermés.
 * Les lieux inatteignables sont absents du résultat.
 */
export function distances(depart: string, fermes: readonly string[] = []): Map<string, number> {
  const d = new Map<string, number>([[depart, 0]]);
  const fait = new Set<string>();
  for (;;) {
    let cur: string | null = null;
    let min = Infinity;
    for (const [id, v] of d) if (!fait.has(id) && v < min) { min = v; cur = id; }
    if (cur === null) break;
    fait.add(cur);
    for (const v of VOISINS[cur]) {
      if (fermes.includes(v)) continue;
      const nd = min + JOURS_LIAISON.get(`${cur}|${v}`)!;
      if (nd < (d.get(v) ?? Infinity)) d.set(v, nd);
    }
  }
  return d;
}

// ---------------------------------------------------------------- Index des cartes

export const LIEUX: Carte[] = NOEUDS.filter((n) => n.type === 'lieu').map((n) => ({ id: n.id, nom: n.nom, cat: 'lieu' as const }));
export const CARTES: Carte[] = [...SUSPECTS, ...ARTEFACTS, ...LIEUX, ...MOBILES];
export const CARTE_PAR_ID = Object.fromEntries(CARTES.map((c) => [c.id, c])) as Record<string, Carte>;
export const CARTES_PAR_CAT: Record<Categorie, Carte[]> = {
  suspect: SUSPECTS, artefact: ARTEFACTS, lieu: LIEUX, mobile: MOBILES,
};

// ---------------------------------------------------------------- Objets trouvés en fouille approfondie

export interface Objet { id: string; nom: string; cat: 'relique' | 'echange'; resume: string }

/**
 * 3 reliques d'accès à l'Atlantide (permanentes, jamais cédées) et 5 objets d'échange (monnaie de troc, usage unique).
 * Chacun est caché dans un lieu principal et se trouve par une fouille approfondie.
 */
export const OBJETS: Objet[] = [
  { id: 'relique_sablier', nom: 'Sablier d’Orichalque', cat: 'relique', resume: 'Relique d’accès à l’Atlantide (1/3). Permanente : on ne la cède jamais.' },
  { id: 'relique_cloche', nom: 'Cloche des Abysses', cat: 'relique', resume: 'Relique d’accès à l’Atlantide (2/3). Permanente : on ne la cède jamais.' },
  { id: 'relique_astrolabe', nom: 'Astrolabe Marin', cat: 'relique', resume: 'Relique d’accès à l’Atlantide (3/3). Permanente : on ne la cède jamais.' },
  { id: 'carte_marine', nom: 'Carte Marine Ancienne', cat: 'echange', resume: 'Monnaie de troc, usage unique : un témoin la prend en échange d’une information sûre.' },
  { id: 'piece_ancre', nom: 'Pièce à l’Ancre', cat: 'echange', resume: 'Monnaie de troc, usage unique : un témoin la prend en échange d’une information sûre.' },
  { id: 'longue_vue', nom: 'Longue-Vue de Laiton', cat: 'echange', resume: 'Monnaie de troc, usage unique : un témoin la prend en échange d’une information sûre.' },
  { id: 'lettre_scellee', nom: 'Lettre Scellée au Ruban', cat: 'echange', resume: 'Monnaie de troc, usage unique : un témoin la prend en échange d’une information sûre.' },
  { id: 'cavalier_ivoire', nom: 'Cavalier d’Ivoire & Or', cat: 'echange', resume: 'Monnaie de troc, usage unique : un témoin la prend en échange d’une information sûre.' },
];
export const OBJET_PAR_ID: Record<string, Objet> = Object.fromEntries(OBJETS.map((o) => [o.id, o]));
export const RELIQUES = OBJETS.filter((o) => o.cat === 'relique').map((o) => o.id);
