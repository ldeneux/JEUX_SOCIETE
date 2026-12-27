/** Banque de questions de l’édition Classique (générée par scripts/importer-trivial.ts depuis les classeurs Excel : ne pas modifier à la main). */
import type { Banque } from '../banque';

export const BANQUE_CLASSIQUE: Banque = {
 "edition": {
  "id": "ED_CLA",
  "nom": "Classique"
 },
 "themes": [
  {
   "id": "TH_CLA_GEO",
   "nom": "Géographie",
   "emoji": "🌍",
   "couleur": "#3b82f6"
  },
  {
   "id": "TH_CLA_HIS",
   "nom": "Histoire",
   "emoji": "🏰",
   "couleur": "#ec4899"
  },
  {
   "id": "TH_CLA_SCI",
   "nom": "Sciences & nature",
   "emoji": "🔬",
   "couleur": "#facc15"
  },
  {
   "id": "TH_CLA_SPO",
   "nom": "Sport",
   "emoji": "⚽",
   "couleur": "#a855f7"
  },
  {
   "id": "TH_CLA_ART",
   "nom": "Arts & littérature",
   "emoji": "🎨",
   "couleur": "#22c55e"
  },
  {
   "id": "TH_CLA_DA",
   "nom": "Divertissement",
   "emoji": "🎬",
   "couleur": "#f97316"
  }
 ],
 "questions": [
  {
   "id": "CLA-GEO-001",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale de la France ?",
   "bonne": "Paris",
   "faux": [
    "Lyon",
    "Marseille",
    "Lille"
   ],
   "explFaux": [
    "Lyon est une grande ville, pas la capitale.",
    "Marseille est un grand port.",
    "Lille est dans le nord."
   ],
   "orale": "Paris est la capitale, traversée par la Seine.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-002",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quelle forme est la Terre ?",
   "bonne": "Presque une boule",
   "faux": [
    "Un carré",
    "Une assiette plate",
    "Un triangle"
   ],
   "explFaux": [
    "La Terre n’a pas de coins.",
    "La Terre n’est pas plate.",
    "La Terre n’a pas de pointes."
   ],
   "orale": "La Terre est presque ronde, comme un ballon.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-003",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville se trouve la tour Eiffel ?",
   "bonne": "Paris",
   "faux": [
    "Londres",
    "Rome",
    "Madrid"
   ],
   "explFaux": [
    "À Londres, on voit Big Ben.",
    "À Rome, on voit le Colisée.",
    "Madrid est en Espagne."
   ],
   "orale": "La tour Eiffel est à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-004",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quel continent vivent les lions en liberté, pour la plupart ?",
   "bonne": "L’Afrique",
   "faux": [
    "L’Europe",
    "L’Antarctique",
    "L’Océanie"
   ],
   "explFaux": [
    "Il n’y a pas de lions sauvages en Europe.",
    "Il y fait bien trop froid.",
    "Il n’y a pas de lions sauvages là-bas."
   ],
   "orale": "La plupart des lions vivent en Afrique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-005",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on une terre entourée d’eau de tous les côtés ?",
   "bonne": "Une île",
   "faux": [
    "Une montagne",
    "Une forêt",
    "Un désert"
   ],
   "explFaux": [
    "Une montagne est un relief élevé.",
    "Une forêt est un ensemble d’arbres.",
    "Un désert est une région très sèche."
   ],
   "orale": "Une île a de l’eau tout autour.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-006",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où vivent les manchots à l’état sauvage ?",
   "bonne": "Surtout dans l’hémisphère Sud",
   "faux": [
    "Au pôle Nord",
    "Dans le Sahara",
    "Dans les Alpes"
   ],
   "explFaux": [
    "Les ours polaires y vivent, pas les manchots.",
    "C’est un désert très chaud.",
    "Il n’y a pas de manchots dans les Alpes."
   ],
   "orale": "Les manchots vivent surtout au sud, notamment en Antarctique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-007",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle couleur représente surtout la mer sur une carte ?",
   "bonne": "Le bleu",
   "faux": [
    "Le rouge",
    "Le vert",
    "Le marron"
   ],
   "explFaux": [
    "Le rouge sert souvent aux routes.",
    "Le vert montre souvent les plaines.",
    "Le marron montre les montagnes."
   ],
   "orale": "Sur les cartes, l’eau est dessinée en bleu.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-008",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouvent les grandes pyramides de Gizeh ?",
   "bonne": "L’Égypte",
   "faux": [
    "La Grèce",
    "La Chine",
    "Le Brésil"
   ],
   "explFaux": [
    "La Grèce est connue pour ses temples.",
    "La Chine a la Grande Muraille.",
    "Le Brésil est en Amérique du Sud."
   ],
   "orale": "Les pyramides de Gizeh sont en Égypte.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-009",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le plus grand désert de sable chaud d’Afrique ?",
   "bonne": "Le Sahara",
   "faux": [
    "L’Amazonie",
    "La banquise",
    "La Camargue"
   ],
   "explFaux": [
    "L’Amazonie est une forêt d’Amérique du Sud.",
    "La banquise est de la glace.",
    "La Camargue est une zone humide française."
   ],
   "orale": "Le Sahara couvre une grande partie du nord de l’Afrique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-010",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays la pizza est-elle originaire ?",
   "bonne": "L’Italie",
   "faux": [
    "Le Japon",
    "Le Mexique",
    "L’Allemagne"
   ],
   "explFaux": [
    "Le Japon est connu pour les sushis.",
    "Le Mexique est connu pour les tacos.",
    "L’Allemagne est connue pour ses bretzels."
   ],
   "orale": "La pizza vient d’Italie, surtout de Naples.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-011",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle l’eau qui coule du haut d’une falaise ?",
   "bonne": "Une cascade",
   "faux": [
    "Un lac",
    "Une plage",
    "Une dune"
   ],
   "explFaux": [
    "Un lac est une eau calme.",
    "La plage est au bord de l’eau.",
    "Une dune est un tas de sable."
   ],
   "orale": "Une cascade est une chute d’eau.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-012",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel pays a pour drapeau un rond rouge sur fond blanc ?",
   "bonne": "Le Japon",
   "faux": [
    "La Suisse",
    "Le Canada",
    "La France"
   ],
   "explFaux": [
    "La Suisse a une croix blanche sur fond rouge.",
    "Le Canada a une feuille d’érable.",
    "La France a trois bandes."
   ],
   "orale": "Le drapeau du Japon représente le soleil.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-013",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelles sont les trois couleurs du drapeau français ?",
   "bonne": "Bleu, blanc, rouge",
   "faux": [
    "Vert, blanc, rouge",
    "Noir, jaune, rouge",
    "Bleu, jaune, rouge"
   ],
   "explFaux": [
    "Ce sont les couleurs de l’Italie.",
    "Ce sont les couleurs de la Belgique.",
    "Ce sont les couleurs de la Roumanie."
   ],
   "orale": "Le drapeau français est bleu, blanc et rouge.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-014",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un volcan peut cracher ?",
   "bonne": "De la lave",
   "faux": [
    "Du chocolat",
    "De la neige",
    "Du lait"
   ],
   "explFaux": [
    "Il n’y a pas de chocolat sous la terre.",
    "La neige tombe des nuages.",
    "Le lait vient des animaux."
   ],
   "orale": "La lave est de la roche fondue très chaude.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-015",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel animal symbolise souvent l’Australie ?",
   "bonne": "Le kangourou",
   "faux": [
    "Le panda",
    "Le tigre",
    "La girafe"
   ],
   "explFaux": [
    "Le panda vient de Chine.",
    "Le tigre vit en Asie.",
    "La girafe vit en Afrique."
   ],
   "orale": "Le kangourou est un emblème de l’Australie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-016",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel côté le soleil se lève-t-il ?",
   "bonne": "À l’est",
   "faux": [
    "À l’ouest",
    "Au nord",
    "Au sud"
   ],
   "explFaux": [
    "À l’ouest, il se couche.",
    "Le nord est la direction de la boussole.",
    "Au sud, on le voit à midi en France."
   ],
   "orale": "Le soleil se lève du côté est.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-017",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’on utilise pour trouver le nord ?",
   "bonne": "Une boussole",
   "faux": [
    "Un thermomètre",
    "Une balance",
    "Une règle"
   ],
   "explFaux": [
    "Il mesure la température.",
    "Elle mesure le poids.",
    "Elle mesure les longueurs."
   ],
   "orale": "L’aiguille de la boussole indique le nord.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-018",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse Paris ?",
   "bonne": "La Seine",
   "faux": [
    "La Loire",
    "Le Rhône",
    "La Garonne"
   ],
   "explFaux": [
    "La Loire passe à Nantes et à Orléans.",
    "Le Rhône passe à Lyon.",
    "La Garonne passe à Toulouse."
   ],
   "orale": "La Seine traverse Paris.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-019",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans quel pays vit-on si l’on habite à Londres ?",
   "bonne": "Le Royaume-Uni",
   "faux": [
    "L’Espagne",
    "L’Italie",
    "L’Allemagne"
   ],
   "explFaux": [
    "Sa capitale est Madrid.",
    "Sa capitale est Rome.",
    "Sa capitale est Berlin."
   ],
   "orale": "Londres est la capitale du Royaume-Uni.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-020",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel océan sépare l’Europe de l’Amérique ?",
   "bonne": "L’océan Atlantique",
   "faux": [
    "L’océan Pacifique",
    "L’océan Indien",
    "L’océan Arctique"
   ],
   "explFaux": [
    "Il sépare l’Asie de l’Amérique.",
    "Il est au sud de l’Asie.",
    "Il entoure le pôle Nord."
   ],
   "orale": "Pour aller de France en Amérique, on traverse l’Atlantique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-021",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale de l’Espagne ?",
   "bonne": "Madrid",
   "faux": [
    "Barcelone",
    "Séville",
    "Valence"
   ],
   "explFaux": [
    "Barcelone est la deuxième ville du pays.",
    "Séville est la grande ville d’Andalousie.",
    "Valence est sur la côte est."
   ],
   "orale": "Madrid est au centre de l’Espagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-022",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale de l’Italie ?",
   "bonne": "Rome",
   "faux": [
    "Milan",
    "Venise",
    "Naples"
   ],
   "explFaux": [
    "Milan est la capitale économique.",
    "Venise est la ville des canaux.",
    "Naples est au sud."
   ],
   "orale": "Rome est la capitale de l’Italie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-023",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel est le plus grand océan du monde ?",
   "bonne": "Le Pacifique",
   "faux": [
    "L’Atlantique",
    "L’Indien",
    "L’Arctique"
   ],
   "explFaux": [
    "Il est le deuxième.",
    "Il est le troisième.",
    "C’est le plus petit."
   ],
   "orale": "Le Pacifique couvre environ un tiers de la planète.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-024",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle chaîne de montagnes sépare la France de l’Espagne ?",
   "bonne": "Les Pyrénées",
   "faux": [
    "Les Alpes",
    "Les Vosges",
    "Le Jura"
   ],
   "explFaux": [
    "Les Alpes séparent la France de l’Italie.",
    "Les Vosges sont dans l’est.",
    "Le Jura borde la Suisse."
   ],
   "orale": "Les Pyrénées forment la frontière avec l’Espagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-025",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel est le plus haut sommet des Alpes ?",
   "bonne": "Le mont Blanc",
   "faux": [
    "Le Cervin",
    "Le mont Ventoux",
    "Le puy de Dôme"
   ],
   "explFaux": [
    "Il est plus bas que le mont Blanc.",
    "Il est beaucoup plus bas.",
    "Il est dans le Massif central."
   ],
   "orale": "Le mont Blanc dépasse 4 800 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-026",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le plus long fleuve de France ?",
   "bonne": "La Loire",
   "faux": [
    "La Seine",
    "Le Rhône",
    "La Garonne"
   ],
   "explFaux": [
    "La Seine est plus courte.",
    "Il commence en Suisse et reste plus court.",
    "Elle est nettement plus courte."
   ],
   "orale": "La Loire mesure environ 1 000 kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-027",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale de l’Allemagne ?",
   "bonne": "Berlin",
   "faux": [
    "Munich",
    "Hambourg",
    "Francfort"
   ],
   "explFaux": [
    "Munich est la capitale de la Bavière.",
    "Hambourg est un grand port.",
    "Francfort est une place financière."
   ],
   "orale": "Berlin est la capitale de l’Allemagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-028",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Portugal ?",
   "bonne": "Lisbonne",
   "faux": [
    "Porto",
    "Faro",
    "Coimbra"
   ],
   "explFaux": [
    "Porto est la deuxième grande ville.",
    "Faro est en Algarve.",
    "Coimbra est connue pour son université."
   ],
   "orale": "Lisbonne est au bord du Tage.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-029",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouve la statue de la Liberté ?",
   "bonne": "Les États-Unis",
   "faux": [
    "Le Canada",
    "La France",
    "L’Angleterre"
   ],
   "explFaux": [
    "La statue est à New York.",
    "Elle fut offerte par la France, mais se dresse à New York.",
    "L’Angleterre n’est pas concernée."
   ],
   "orale": "La statue de la Liberté se dresse à New York.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-030",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle ligne imaginaire partage la Terre en hémisphères Nord et Sud ?",
   "bonne": "L’équateur",
   "faux": [
    "Le méridien de Greenwich",
    "Le tropique du Cancer",
    "Le cercle polaire"
   ],
   "explFaux": [
    "Il sépare l’Est et l’Ouest.",
    "Il est au nord de l’équateur.",
    "Il entoure les régions polaires."
   ],
   "orale": "L’équateur fait le tour de la Terre en son milieu.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-031",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de pays ont une frontière terrestre avec la France métropolitaine ?",
   "bonne": "Huit",
   "faux": [
    "Cinq",
    "Six",
    "Dix"
   ],
   "explFaux": [
    "Il y en a davantage.",
    "Six, c’est oublier les petits États.",
    "C’est trop."
   ],
   "orale": "Belgique, Luxembourg, Allemagne, Suisse, Italie, Espagne, Andorre et Monaco.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-032",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Sur quel continent se trouve le Brésil ?",
   "bonne": "L’Amérique du Sud",
   "faux": [
    "L’Afrique",
    "L’Asie",
    "L’Europe"
   ],
   "explFaux": [
    "Le Brésil est de l’autre côté de l’Atlantique.",
    "Le Brésil n’est pas en Asie.",
    "Le Portugal, dont on y parle la langue, est en Europe."
   ],
   "orale": "Le Brésil est le plus grand pays d’Amérique du Sud.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-033",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle mer borde le sud de la France ?",
   "bonne": "La Méditerranée",
   "faux": [
    "La mer du Nord",
    "La mer Baltique",
    "La mer Noire"
   ],
   "explFaux": [
    "Elle borde le nord.",
    "Elle est en Europe du Nord.",
    "Elle est à l’est de l’Europe."
   ],
   "orale": "La Méditerranée baigne Marseille et Nice.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-034",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Belgique ?",
   "bonne": "Bruxelles",
   "faux": [
    "Anvers",
    "Liège",
    "Bruges"
   ],
   "explFaux": [
    "Anvers est un grand port.",
    "Liège est en Wallonie.",
    "Bruges est connue pour ses canaux."
   ],
   "orale": "Bruxelles accueille aussi des institutions européennes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-035",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand pays du monde en superficie ?",
   "bonne": "La Russie",
   "faux": [
    "Le Canada",
    "La Chine",
    "Les États-Unis"
   ],
   "explFaux": [
    "Le Canada est deuxième.",
    "La Chine est plus petite.",
    "Ils sont plus petits que la Russie."
   ],
   "orale": "La Russie s’étend sur l’Europe et l’Asie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-036",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Grèce ?",
   "bonne": "Athènes",
   "faux": [
    "Thessalonique",
    "Sparte",
    "Olympie"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "Sparte fut une cité antique célèbre.",
    "Olympie est le site des Jeux antiques."
   ],
   "orale": "Athènes abrite l’Acropole.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-037",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel détroit ou bras de mer sépare la France de l’Angleterre ?",
   "bonne": "La Manche",
   "faux": [
    "Le détroit de Gibraltar",
    "Le Bosphore",
    "Le détroit de Béring"
   ],
   "explFaux": [
    "Il sépare l’Espagne du Maroc.",
    "Il est en Turquie.",
    "Il sépare la Russie de l’Alaska."
   ],
   "orale": "La Manche se traverse en bateau ou par un tunnel.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-038",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville italienne circule-t-on en gondole ?",
   "bonne": "Venise",
   "faux": [
    "Florence",
    "Turin",
    "Palerme"
   ],
   "explFaux": [
    "Florence est traversée par l’Arno.",
    "Turin est au pied des Alpes.",
    "Palerme est en Sicile."
   ],
   "orale": "Venise est bâtie sur une lagune.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-039",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Japon ?",
   "bonne": "Tokyo",
   "faux": [
    "Kyoto",
    "Osaka",
    "Hiroshima"
   ],
   "explFaux": [
    "Kyoto fut l’ancienne capitale impériale.",
    "Osaka est une grande ville commerçante.",
    "Hiroshima est à l’ouest."
   ],
   "orale": "Tokyo est l’une des plus grandes métropoles du monde.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-040",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle île française de Méditerranée est surnommée l’île de Beauté ?",
   "bonne": "La Corse",
   "faux": [
    "La Sardaigne",
    "La Réunion",
    "L’île de Ré"
   ],
   "explFaux": [
    "Elle est italienne.",
    "Elle est dans l’océan Indien.",
    "Elle est dans l’Atlantique."
   ],
   "orale": "La Corse est surnommée l’île de Beauté.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-041",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la capitale du Canada ?",
   "bonne": "Ottawa",
   "faux": [
    "Toronto",
    "Montréal",
    "Vancouver"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est la grande ville du Québec.",
    "Elle est sur la côte ouest."
   ],
   "orale": "Ottawa, en Ontario, est la capitale fédérale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-042",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Australie ?",
   "bonne": "Canberra",
   "faux": [
    "Sydney",
    "Melbourne",
    "Perth"
   ],
   "explFaux": [
    "C’est la ville la plus connue.",
    "Elle a été capitale provisoire.",
    "Elle est sur la côte ouest."
   ],
   "orale": "Canberra a été construite pour être la capitale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-043",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse Le Caire ?",
   "bonne": "Le Nil",
   "faux": [
    "Le Niger",
    "Le Congo",
    "Le Jourdain"
   ],
   "explFaux": [
    "Il coule en Afrique de l’Ouest.",
    "Il coule en Afrique centrale.",
    "Il coule au Proche-Orient."
   ],
   "orale": "Le Nil se jette dans la Méditerranée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-044",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouve le Machu Picchu ?",
   "bonne": "Le Pérou",
   "faux": [
    "Le Mexique",
    "Le Chili",
    "La Bolivie"
   ],
   "explFaux": [
    "Le Mexique a des sites mayas et aztèques.",
    "Le Chili est plus au sud.",
    "La Bolivie est voisine."
   ],
   "orale": "Cette cité inca est perchée dans les Andes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-045",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la monnaie du Royaume-Uni ?",
   "bonne": "La livre sterling",
   "faux": [
    "L’euro",
    "Le dollar",
    "Le franc suisse"
   ],
   "explFaux": [
    "Le Royaume-Uni ne l’a pas adopté.",
    "C’est la monnaie des États-Unis.",
    "C’est la monnaie de la Suisse."
   ],
   "orale": "Les Britanniques paient en livres sterling.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-046",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle chaîne de montagnes abrite l’Everest ?",
   "bonne": "L’Himalaya",
   "faux": [
    "Les Andes",
    "Les Rocheuses",
    "Le Caucase"
   ],
   "explFaux": [
    "Elles sont en Amérique du Sud.",
    "Elles sont en Amérique du Nord.",
    "Il est entre mer Noire et Caspienne."
   ],
   "orale": "L’Everest est à la frontière du Népal et de la Chine.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-047",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel canal relie la Méditerranée à la mer Rouge ?",
   "bonne": "Le canal de Suez",
   "faux": [
    "Le canal de Panama",
    "Le canal du Midi",
    "Le canal de Corinthe"
   ],
   "explFaux": [
    "Il relie Atlantique et Pacifique.",
    "Il est en France.",
    "Il est en Grèce."
   ],
   "orale": "Le canal de Suez évite de contourner l’Afrique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-048",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Norvège ?",
   "bonne": "Oslo",
   "faux": [
    "Stockholm",
    "Copenhague",
    "Helsinki"
   ],
   "explFaux": [
    "Capitale de la Suède.",
    "Capitale du Danemark.",
    "Capitale de la Finlande."
   ],
   "orale": "Oslo est au fond d’un fjord.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-049",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a la forme d’une botte ?",
   "bonne": "L’Italie",
   "faux": [
    "La Grèce",
    "Le Portugal",
    "La Croatie"
   ],
   "explFaux": [
    "La Grèce est très découpée.",
    "Il forme une bande rectangulaire.",
    "Elle a une forme de croissant."
   ],
   "orale": "La botte italienne s’avance dans la Méditerranée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-050",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Maroc ?",
   "bonne": "Rabat",
   "faux": [
    "Casablanca",
    "Marrakech",
    "Fès"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est une grande ville touristique.",
    "C’est une ancienne capitale."
   ],
   "orale": "Rabat est la capitale administrative.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-051",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand pays d’Afrique en superficie ?",
   "bonne": "L’Algérie",
   "faux": [
    "Le Soudan",
    "La République démocratique du Congo",
    "La Libye"
   ],
   "explFaux": [
    "Il l’était avant la partition de 2011.",
    "Elle est deuxième.",
    "Elle est plus petite."
   ],
   "orale": "L’Algérie dépasse 2 millions de kilomètres carrés.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-052",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouve la ville de Marrakech ?",
   "bonne": "Le Maroc",
   "faux": [
    "La Tunisie",
    "L’Égypte",
    "La Turquie"
   ],
   "explFaux": [
    "Sa capitale est Tunis.",
    "Sa capitale est Le Caire.",
    "Sa capitale est Ankara."
   ],
   "orale": "Marrakech est célèbre pour sa place Jemaa el-Fna.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-053",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Turquie ?",
   "bonne": "Ankara",
   "faux": [
    "Istanbul",
    "Izmir",
    "Antalya"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est un port égéen.",
    "C’est une station balnéaire."
   ],
   "orale": "Ankara est la capitale depuis 1923.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-054",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel désert s’étend sur la Mongolie et la Chine ?",
   "bonne": "Le désert de Gobi",
   "faux": [
    "Le Kalahari",
    "L’Atacama",
    "Le désert Mojave"
   ],
   "explFaux": [
    "Il est en Afrique australe.",
    "Il est au Chili.",
    "Il est aux États-Unis."
   ],
   "orale": "Le Gobi connaît des hivers glacials.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-055",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville est connue comme la « Grosse Pomme » ?",
   "bonne": "New York",
   "faux": [
    "Los Angeles",
    "Chicago",
    "Boston"
   ],
   "explFaux": [
    "On l’appelle la cité des Anges.",
    "On l’appelle la ville des vents.",
    "Elle n’a pas ce surnom."
   ],
   "orale": "New York est surnommée la Big Apple.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-056",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel est le plus petit État du monde ?",
   "bonne": "Le Vatican",
   "faux": [
    "Monaco",
    "Saint-Marin",
    "Le Liechtenstein"
   ],
   "explFaux": [
    "Monaco est deuxième.",
    "Il est plus grand.",
    "Il est plus grand."
   ],
   "orale": "Le Vatican couvre moins d’un demi-kilomètre carré.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-057",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse Londres ?",
   "bonne": "La Tamise",
   "faux": [
    "La Seine",
    "Le Danube",
    "Le Rhin"
   ],
   "explFaux": [
    "Elle traverse Paris.",
    "Il traverse Vienne et Budapest.",
    "Il passe à Cologne."
   ],
   "orale": "La Tamise passe sous le Tower Bridge.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-058",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve le Taj Mahal ?",
   "bonne": "L’Inde",
   "faux": [
    "Le Pakistan",
    "L’Iran",
    "Le Népal"
   ],
   "explFaux": [
    "Le monument est à Agra, en Inde.",
    "Son architecture inspire, mais il n’y est pas.",
    "Il est voisin de l’Inde."
   ],
   "orale": "Le Taj Mahal est un mausolée à Agra.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-059",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Argentine ?",
   "bonne": "Buenos Aires",
   "faux": [
    "Santiago",
    "Montevideo",
    "Córdoba"
   ],
   "explFaux": [
    "Capitale du Chili.",
    "Capitale de l’Uruguay.",
    "Grande ville argentine."
   ],
   "orale": "Buenos Aires borde le Río de la Plata.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-060",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel détroit sépare l’Espagne du Maroc ?",
   "bonne": "Le détroit de Gibraltar",
   "faux": [
    "Le détroit de Messine",
    "Le détroit d’Ormuz",
    "Le détroit de Magellan"
   ],
   "explFaux": [
    "Il sépare l’Italie de la Sicile.",
    "Il est dans le Golfe.",
    "Il est au sud de l’Amérique."
   ],
   "orale": "Il fait environ 14 kilomètres au plus étroit.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-061",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Nouvelle-Zélande ?",
   "bonne": "Wellington",
   "faux": [
    "Auckland",
    "Christchurch",
    "Queenstown"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "Elle est sur l’île du Sud.",
    "C’est une ville touristique."
   ],
   "orale": "Wellington est au sud de l’île du Nord.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-062",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays compte le plus grand nombre de fuseaux horaires, outre-mer compris ?",
   "bonne": "La France",
   "faux": [
    "La Russie",
    "Les États-Unis",
    "La Chine"
   ],
   "explFaux": [
    "Elle en compte onze.",
    "Ils viennent après la France.",
    "Elle utilise une seule heure officielle."
   ],
   "orale": "Grâce à ses outre-mer, la France en compte douze ou plus.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-063",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Suisse, au sens de ville fédérale ?",
   "bonne": "Berne",
   "faux": [
    "Zurich",
    "Genève",
    "Lausanne"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "Elle accueille des organisations internationales.",
    "Elle accueille le Comité olympique."
   ],
   "orale": "Berne est le siège du gouvernement.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-064",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle mer intérieure est la plus grande étendue d’eau fermée du monde ?",
   "bonne": "La mer Caspienne",
   "faux": [
    "La mer Morte",
    "La mer d’Aral",
    "Le lac Supérieur"
   ],
   "explFaux": [
    "Elle est beaucoup plus petite.",
    "Elle s’est fortement réduite.",
    "Il est bien plus petit."
   ],
   "orale": "La Caspienne borde cinq pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-065",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve le site de Pétra ?",
   "bonne": "La Jordanie",
   "faux": [
    "La Syrie",
    "Le Liban",
    "Israël"
   ],
   "explFaux": [
    "La Syrie abrite Palmyre.",
    "Le Liban abrite Baalbek.",
    "Pétra est à l’est, en Jordanie."
   ],
   "orale": "Pétra est taillée dans la roche rose.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-066",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Kazakhstan ?",
   "bonne": "Astana",
   "faux": [
    "Almaty",
    "Tachkent",
    "Bichkek"
   ],
   "explFaux": [
    "C’est l’ancienne capitale.",
    "Capitale de l’Ouzbékistan.",
    "Capitale du Kirghizistan."
   ],
   "orale": "Astana a repris son nom en 2022.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-067",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays est le plus peuplé du monde depuis 2023, selon l’ONU ?",
   "bonne": "L’Inde",
   "faux": [
    "La Chine",
    "Les États-Unis",
    "L’Indonésie"
   ],
   "explFaux": [
    "Elle est passée deuxième.",
    "Ils sont troisièmes.",
    "Elle est quatrième."
   ],
   "orale": "L’Inde a dépassé la Chine en 2023.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-068",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel lac est le plus profond du monde ?",
   "bonne": "Le lac Baïkal",
   "faux": [
    "Le lac Tanganyika",
    "Le lac Supérieur",
    "Le lac Titicaca"
   ],
   "explFaux": [
    "Il est deuxième.",
    "Il est vaste mais moins profond.",
    "Il est haut perché, pas le plus profond."
   ],
   "orale": "Le Baïkal, en Sibérie, dépasse 1 600 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-069",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Corée du Sud ?",
   "bonne": "Séoul",
   "faux": [
    "Busan",
    "Pyongyang",
    "Incheon"
   ],
   "explFaux": [
    "C’est le grand port.",
    "Capitale de la Corée du Nord.",
    "C’est la ville de l’aéroport."
   ],
   "orale": "Séoul est traversée par le fleuve Han.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-070",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse le plus de capitales européennes ?",
   "bonne": "Le Danube",
   "faux": [
    "Le Rhin",
    "La Volga",
    "L’Elbe"
   ],
   "explFaux": [
    "Il en traverse bien moins.",
    "Elle reste en Russie.",
    "Elle n’en traverse pas autant."
   ],
   "orale": "Le Danube passe à Vienne, Bratislava, Budapest et Belgrade.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-071",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve le désert d’Atacama ?",
   "bonne": "Le Chili",
   "faux": [
    "L’Argentine",
    "Le Mexique",
    "La Namibie"
   ],
   "explFaux": [
    "L’Atacama est à l’ouest des Andes.",
    "Il a d’autres déserts.",
    "Elle abrite le Namib."
   ],
   "orale": "L’Atacama est l’un des lieux les plus secs au monde.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-072",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Éthiopie ?",
   "bonne": "Addis-Abeba",
   "faux": [
    "Nairobi",
    "Khartoum",
    "Asmara"
   ],
   "explFaux": [
    "Capitale du Kenya.",
    "Capitale du Soudan.",
    "Capitale de l’Érythrée."
   ],
   "orale": "Addis-Abeba accueille l’Union africaine.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-073",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus grande île du monde, hors continents ?",
   "bonne": "Le Groenland",
   "faux": [
    "Madagascar",
    "Bornéo",
    "La Nouvelle-Guinée"
   ],
   "explFaux": [
    "Elle est bien plus petite.",
    "Elle est troisième.",
    "Elle est deuxième."
   ],
   "orale": "Le Groenland est un territoire autonome du Danemark.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-074",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays d’Amérique du Sud a le portugais pour langue officielle ?",
   "bonne": "Le Brésil",
   "faux": [
    "L’Argentine",
    "La Colombie",
    "Le Pérou"
   ],
   "explFaux": [
    "On y parle espagnol.",
    "On y parle espagnol.",
    "On y parle espagnol notamment."
   ],
   "orale": "Le Brésil fut colonisé par le Portugal.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-075",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Où se trouve la ville de Dubaï ?",
   "bonne": "Aux Émirats arabes unis",
   "faux": [
    "Au Qatar",
    "En Arabie saoudite",
    "À Oman"
   ],
   "explFaux": [
    "Sa capitale est Doha.",
    "Dubaï n’y est pas.",
    "Sa capitale est Mascate."
   ],
   "orale": "Dubaï est l’un des sept émirats.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-076",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Islande ?",
   "bonne": "Reykjavik",
   "faux": [
    "Nuuk",
    "Tórshavn",
    "Tallinn"
   ],
   "explFaux": [
    "Capitale du Groenland.",
    "Chef-lieu des îles Féroé.",
    "Capitale de l’Estonie."
   ],
   "orale": "Reykjavik est chauffée en grande partie par géothermie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-077",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel canal relie l’Atlantique au Pacifique ?",
   "bonne": "Le canal de Panama",
   "faux": [
    "Le canal de Suez",
    "Le canal de Kiel",
    "Le canal de Corinthe"
   ],
   "explFaux": [
    "Il relie Méditerranée et mer Rouge.",
    "Il relie mer du Nord et Baltique.",
    "Il est en Grèce."
   ],
   "orale": "Il a été inauguré en 1914.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-078",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Colombie ?",
   "bonne": "Bogota",
   "faux": [
    "Medellín",
    "Quito",
    "Caracas"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "Capitale de l’Équateur.",
    "Capitale du Venezuela."
   ],
   "orale": "Bogota est perchée à plus de 2 500 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-079",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle région d’Italie a pour chef-lieu Florence ?",
   "bonne": "La Toscane",
   "faux": [
    "La Lombardie",
    "La Vénétie",
    "La Campanie"
   ],
   "explFaux": [
    "Son chef-lieu est Milan.",
    "Son chef-lieu est Venise.",
    "Son chef-lieu est Naples."
   ],
   "orale": "Florence est la capitale de la Toscane.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-080",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays abrite les fjords de Geiranger ?",
   "bonne": "La Norvège",
   "faux": [
    "La Suède",
    "La Finlande",
    "Le Danemark"
   ],
   "explFaux": [
    "Elle a surtout des côtes basses et des archipels.",
    "Elle est connue pour ses lacs.",
    "Son relief est plat."
   ],
   "orale": "Le Geirangerfjord est classé à l’Unesco.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-081",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture du département du Nord ?",
   "bonne": "Lille",
   "faux": [
    "Dunkerque",
    "Valenciennes",
    "Roubaix"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture.",
    "C’est une grande ville de la métropole."
   ],
   "orale": "Lille est aussi le chef-lieu des Hauts-de-France.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-082",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel département porte le numéro 69 ?",
   "bonne": "Le Rhône",
   "faux": [
    "La Loire",
    "L’Isère",
    "L’Ain"
   ],
   "explFaux": [
    "C’est le 42.",
    "C’est le 38.",
    "C’est le 01."
   ],
   "orale": "Le 69 est le Rhône, avec Lyon.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-083",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le point culminant du Massif central ?",
   "bonne": "Le puy de Sancy",
   "faux": [
    "Le puy de Dôme",
    "Le plomb du Cantal",
    "Le mont Lozère"
   ],
   "explFaux": [
    "Il est plus bas.",
    "Il est un peu moins haut.",
    "Il est moins élevé."
   ],
   "orale": "Le puy de Sancy approche 1 886 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-084",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Slovénie ?",
   "bonne": "Ljubljana",
   "faux": [
    "Bratislava",
    "Zagreb",
    "Sarajevo"
   ],
   "explFaux": [
    "Capitale de la Slovaquie.",
    "Capitale de la Croatie.",
    "Capitale de la Bosnie-Herzégovine."
   ],
   "orale": "Ljubljana est une petite capitale très verte.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-085",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel département d’outre-mer est situé en Amérique du Sud ?",
   "bonne": "La Guyane",
   "faux": [
    "La Guadeloupe",
    "La Martinique",
    "Mayotte"
   ],
   "explFaux": [
    "C’est un archipel des Antilles.",
    "C’est une île des Antilles.",
    "Elle est dans l’océan Indien."
   ],
   "orale": "La Guyane a une longue frontière avec le Brésil.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-086",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel fleuve forme une partie de la frontière entre la France et l’Allemagne ?",
   "bonne": "Le Rhin",
   "faux": [
    "La Meuse",
    "La Moselle",
    "La Saône"
   ],
   "explFaux": [
    "Elle coule vers la Belgique.",
    "Elle rejoint le Rhin en Allemagne.",
    "Elle reste en France."
   ],
   "orale": "Le Rhin longe l’Alsace.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-087",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Vietnam ?",
   "bonne": "Hanoï",
   "faux": [
    "Hô Chi Minh-Ville",
    "Da Nang",
    "Phnom Penh"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est un port du centre.",
    "Capitale du Cambodge."
   ],
   "orale": "Hanoï est au nord du pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-088",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve la région de l’Andalousie ?",
   "bonne": "L’Espagne",
   "faux": [
    "Le Portugal",
    "L’Italie",
    "Le Mexique"
   ],
   "explFaux": [
    "Il est voisin.",
    "L’Andalousie n’y est pas.",
    "On y parle espagnol, mais ce n’est pas là."
   ],
   "orale": "L’Andalousie a pour capitale Séville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-089",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Canton du Valais, en Suisse ?",
   "bonne": "Sion",
   "faux": [
    "Martigny",
    "Brigue",
    "Monthey"
   ],
   "explFaux": [
    "C’est une ville importante du canton.",
    "Elle est dans le Haut-Valais.",
    "C’est une ville du Bas-Valais."
   ],
   "orale": "Sion est dominée par ses deux collines.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-090",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand département de France métropolitaine ?",
   "bonne": "La Gironde",
   "faux": [
    "Les Landes",
    "La Dordogne",
    "La Côte-d’Or"
   ],
   "explFaux": [
    "Elles sont un peu plus petites.",
    "Elle est plus petite.",
    "Elle est plus petite."
   ],
   "orale": "La Gironde couvre près de 10 000 kilomètres carrés.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-091",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle ville est la préfecture de l’Isère ?",
   "bonne": "Grenoble",
   "faux": [
    "Vienne",
    "Chambéry",
    "Valence"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "Préfecture de la Savoie.",
    "Préfecture de la Drôme."
   ],
   "orale": "Grenoble est entourée de trois massifs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-092",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel fleuve se jette dans l’Atlantique à Saint-Nazaire ?",
   "bonne": "La Loire",
   "faux": [
    "La Vilaine",
    "La Charente",
    "La Gironde"
   ],
   "explFaux": [
    "Elle se jette plus au nord.",
    "Elle se jette près de Rochefort.",
    "C’est l’estuaire près de Royan."
   ],
   "orale": "L’estuaire de la Loire accueille le port de Saint-Nazaire.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-093",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Hongrie ?",
   "bonne": "Budapest",
   "faux": [
    "Bucarest",
    "Belgrade",
    "Sofia"
   ],
   "explFaux": [
    "Capitale de la Roumanie.",
    "Capitale de la Serbie.",
    "Capitale de la Bulgarie."
   ],
   "orale": "Budapest réunit Buda et Pest.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-094",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale administrative de la Birmanie ?",
   "bonne": "Naypyidaw",
   "faux": [
    "Rangoun",
    "Mandalay",
    "Vientiane"
   ],
   "explFaux": [
    "C’est l’ancienne capitale.",
    "C’est la deuxième ville.",
    "Capitale du Laos."
   ],
   "orale": "Naypyidaw est devenue capitale au milieu des années 2000.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-095",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel pays est entièrement enclavé dans l’Afrique du Sud ?",
   "bonne": "Le Lesotho",
   "faux": [
    "L’Eswatini",
    "Le Botswana",
    "La Namibie"
   ],
   "explFaux": [
    "Il touche aussi le Mozambique.",
    "Il a d’autres voisins.",
    "Elle a une côte atlantique."
   ],
   "orale": "Le Lesotho est un royaume de montagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-096",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel département se trouve le mont Saint-Michel ?",
   "bonne": "La Manche",
   "faux": [
    "L’Ille-et-Vilaine",
    "Le Calvados",
    "Les Côtes-d’Armor"
   ],
   "explFaux": [
    "Elle borde la baie, sans le mont.",
    "Il est plus à l’est.",
    "Elles sont en Bretagne."
   ],
   "orale": "Le mont est en Normandie, dans la Manche.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-097",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus haute cascade du monde à chute ininterrompue ?",
   "bonne": "Le Salto Ángel",
   "faux": [
    "Les chutes du Niagara",
    "Les chutes Victoria",
    "Les chutes d’Iguazú"
   ],
   "explFaux": [
    "Elles sont larges mais peu hautes.",
    "Elles sont moins hautes.",
    "Elles sont moins hautes."
   ],
   "orale": "Au Venezuela, le Salto Ángel approche 980 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-098",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Lettonie ?",
   "bonne": "Riga",
   "faux": [
    "Vilnius",
    "Tallinn",
    "Minsk"
   ],
   "explFaux": [
    "Capitale de la Lituanie.",
    "Capitale de l’Estonie.",
    "Capitale de la Biélorussie."
   ],
   "orale": "Riga est la plus grande ville des pays baltes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-099",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel massif sépare l’Alsace de la Lorraine ?",
   "bonne": "Les Vosges",
   "faux": [
    "Le Jura",
    "Les Ardennes",
    "Le Morvan"
   ],
   "explFaux": [
    "Il longe la Suisse.",
    "Elles sont au nord.",
    "Il est en Bourgogne."
   ],
   "orale": "Les Vosges dominent la plaine d’Alsace.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-100",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle île de l’océan Indien est un département français avec le Piton de la Fournaise ?",
   "bonne": "La Réunion",
   "faux": [
    "Maurice",
    "Mayotte",
    "Les Seychelles"
   ],
   "explFaux": [
    "C’est un État indépendant.",
    "Elle n’a pas ce volcan.",
    "C’est un État indépendant."
   ],
   "orale": "Le Piton de la Fournaise est très actif.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-101",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est surnommée la Ville rose ?",
   "bonne": "Toulouse",
   "faux": [
    "Albi",
    "Montauban",
    "Perpignan"
   ],
   "explFaux": [
    "Elle est aussi en brique, mais on dit Albi la rouge.",
    "Elle n’a pas ce surnom officiel.",
    "On ne la surnomme pas ainsi."
   ],
   "orale": "Toulouse doit ce surnom à ses briques.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-102",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour son festival de cinéma sur la Croisette ?",
   "bonne": "Cannes",
   "faux": [
    "Nice",
    "Deauville",
    "Biarritz"
   ],
   "explFaux": [
    "Nice est connue pour sa promenade des Anglais.",
    "Son festival est consacré au cinéma américain.",
    "Elle est sur la côte basque."
   ],
   "orale": "Le Festival de Cannes se tient chaque printemps.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-103",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est connue pour ses apparitions et ses pèlerinages dans les Pyrénées ?",
   "bonne": "Lourdes",
   "faux": [
    "Lisieux",
    "Vézelay",
    "Rocamadour"
   ],
   "explFaux": [
    "Elle est en Normandie.",
    "Elle est en Bourgogne.",
    "Elle est dans le Lot."
   ],
   "orale": "Lourdes accueille des millions de visiteurs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-104",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville se trouve le palais des Papes ?",
   "bonne": "Avignon",
   "faux": [
    "Arles",
    "Nîmes",
    "Orange"
   ],
   "explFaux": [
    "Arles est connue pour ses arènes.",
    "Nîmes a la Maison carrée.",
    "Orange a son théâtre antique."
   ],
   "orale": "Les papes ont résidé à Avignon au 14e siècle.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-105",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est la capitale mondiale autoproclamée de la porcelaine française ?",
   "bonne": "Limoges",
   "faux": [
    "Quimper",
    "Gien",
    "Vallauris"
   ],
   "explFaux": [
    "Quimper est connue pour sa faïence.",
    "Gien est connue pour sa faïence.",
    "Vallauris est connue pour sa poterie."
   ],
   "orale": "La porcelaine de Limoges est réputée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-106",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment appelait-on le Sri Lanka autrefois ?",
   "bonne": "Ceylan",
   "faux": [
    "Siam",
    "Formose",
    "Perse"
   ],
   "explFaux": [
    "C’est l’ancien nom de la Thaïlande.",
    "C’est l’ancien nom de Taïwan.",
    "C’est l’ancien nom de l’Iran."
   ],
   "orale": "Le thé de Ceylan garde ce souvenir.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-107",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel nom portait autrefois la Thaïlande ?",
   "bonne": "Le Siam",
   "faux": [
    "Le Tonkin",
    "L’Annam",
    "La Birmanie"
   ],
   "explFaux": [
    "C’était le nord du Vietnam.",
    "C’était le centre du Vietnam.",
    "C’est un pays voisin."
   ],
   "orale": "Le pays a pris le nom de Thaïlande en 1939, puis définitivement en 1949.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-108",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel est le nom actuel de la Perse ?",
   "bonne": "L’Iran",
   "faux": [
    "L’Irak",
    "La Syrie",
    "L’Afghanistan"
   ],
   "explFaux": [
    "C’est l’ancienne Mésopotamie.",
    "Son nom n’a pas ce lien.",
    "C’est un pays voisin."
   ],
   "orale": "Le nom Iran est officiel à l’international depuis 1935.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-109",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est réputée pour ses bêtises, des bonbons à la menthe ?",
   "bonne": "Cambrai",
   "faux": [
    "Arras",
    "Douai",
    "Amiens"
   ],
   "explFaux": [
    "Arras a ses cœurs en pain d’épices.",
    "Douai n’est pas connue pour ce bonbon.",
    "Amiens a ses macarons."
   ],
   "orale": "Les bêtises de Cambrai sont célèbres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-110",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle station thermale a donné son nom à un gouvernement de 1940 à 1944 ?",
   "bonne": "Vichy",
   "faux": [
    "Évian",
    "Vittel",
    "Aix-les-Bains"
   ],
   "explFaux": [
    "Évian est connue pour son eau et les accords de 1962.",
    "Vittel est connue pour son eau.",
    "C’est une station savoyarde."
   ],
   "orale": "Le gouvernement s’était installé à Vichy.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-111",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville accueille la cathédrale où furent sacrés de nombreux rois de France ?",
   "bonne": "Reims",
   "faux": [
    "Chartres",
    "Amiens",
    "Saint-Denis"
   ],
   "explFaux": [
    "Chartres est célèbre pour ses vitraux.",
    "Sa cathédrale est la plus vaste de France.",
    "C’est la nécropole des rois."
   ],
   "orale": "De nombreux sacres ont eu lieu à Reims.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-112",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Sur quelle côte se trouve Saint-Tropez ?",
   "bonne": "La Côte d’Azur",
   "faux": [
    "La Côte d’Opale",
    "La Côte d’Argent",
    "La Côte d’Émeraude"
   ],
   "explFaux": [
    "Elle est dans le Pas-de-Calais et le Nord.",
    "Elle longe l’Aquitaine.",
    "Elle est en Bretagne."
   ],
   "orale": "Saint-Tropez est dans le Var.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-113",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de la Creuse ?",
   "bonne": "Guéret",
   "faux": [
    "Aubusson",
    "Tulle",
    "Aurillac"
   ],
   "explFaux": [
    "Célèbre pour ses tapisseries, c’est une sous-préfecture.",
    "Préfecture de la Corrèze.",
    "Préfecture du Cantal."
   ],
   "orale": "Guéret est la préfecture de la Creuse.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-114",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour sa moutarde ?",
   "bonne": "Dijon",
   "faux": [
    "Beaune",
    "Mâcon",
    "Besançon"
   ],
   "explFaux": [
    "Beaune est connue pour ses hospices et ses vins.",
    "Mâcon est connue pour ses vins.",
    "Besançon est connue pour l’horlogerie."
   ],
   "orale": "La moutarde de Dijon est connue dans le monde entier.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-115",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville bretonne est entourée de remparts et liée aux corsaires ?",
   "bonne": "Saint-Malo",
   "faux": [
    "Brest",
    "Vannes",
    "Lorient"
   ],
   "explFaux": [
    "Brest est un grand port militaire.",
    "Elle a des remparts mais n’est pas la cité des corsaires.",
    "Lorient est liée à la Compagnie des Indes."
   ],
   "orale": "Surcouf est né à Saint-Malo.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-116",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pays s’appelait autrefois la Haute-Volta ?",
   "bonne": "Le Burkina Faso",
   "faux": [
    "Le Bénin",
    "Le Mali",
    "Le Ghana"
   ],
   "explFaux": [
    "Il s’appelait le Dahomey.",
    "Il s’appelait le Soudan français.",
    "Il s’appelait la Côte-de-l’Or."
   ],
   "orale": "La Haute-Volta a changé de nom en 1984.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-117",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle région produit-on le champagne ?",
   "bonne": "La Champagne",
   "faux": [
    "La Bourgogne",
    "L’Alsace",
    "Le Bordelais"
   ],
   "explFaux": [
    "Elle produit d’autres vins.",
    "Elle produit notamment du crémant.",
    "Il produit les vins de Bordeaux."
   ],
   "orale": "Seul le vin de Champagne porte ce nom.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-118",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est réputée pour ses nougats ?",
   "bonne": "Montélimar",
   "faux": [
    "Valence",
    "Privas",
    "Carpentras"
   ],
   "explFaux": [
    "Valence est voisine.",
    "Privas est connue pour ses marrons.",
    "Carpentras est connue pour ses berlingots."
   ],
   "orale": "Le nougat de Montélimar est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-119",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle principauté est célèbre pour son casino de Monte-Carlo ?",
   "bonne": "Monaco",
   "faux": [
    "Andorre",
    "Le Liechtenstein",
    "Le Luxembourg"
   ],
   "explFaux": [
    "Elle est dans les Pyrénées.",
    "Il est entre Suisse et Autriche.",
    "C’est un grand-duché."
   ],
   "orale": "Monte-Carlo est un quartier de Monaco.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-120",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel était le nom de Saint-Pétersbourg à l’époque soviétique, après 1924 ?",
   "bonne": "Leningrad",
   "faux": [
    "Stalingrad",
    "Kaliningrad",
    "Gorki"
   ],
   "explFaux": [
    "C’est aujourd’hui Volgograd.",
    "C’est l’ancienne Königsberg.",
    "C’est Nijni Novgorod."
   ],
   "orale": "La ville a retrouvé son nom en 1991.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-121",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on une étendue d’eau douce entourée de terre ?",
   "bonne": "Un lac",
   "faux": [
    "Un océan",
    "Une colline",
    "Une plaine"
   ],
   "explFaux": [
    "L’océan est salé et immense.",
    "C’est un relief.",
    "C’est une terre plate."
   ],
   "orale": "Un lac est entouré de terre.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-122",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le bord de la mer couvert de sable ?",
   "bonne": "La plage",
   "faux": [
    "La forêt",
    "La montagne",
    "Le pré"
   ],
   "explFaux": [
    "C’est un ensemble d’arbres.",
    "C’est un relief.",
    "C’est une prairie."
   ],
   "orale": "On joue avec le sable sur la plage.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-123",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’on voit sur un globe ?",
   "bonne": "La Terre en miniature",
   "faux": [
    "Le menu de la cantine",
    "L’heure",
    "La température"
   ],
   "explFaux": [
    "Ce n’est pas une carte du monde.",
    "C’est le rôle d’une horloge.",
    "C’est le rôle du thermomètre."
   ],
   "orale": "Un globe est une Terre en petit.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-124",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quelle région très froide vit l’ours polaire ?",
   "bonne": "L’Arctique",
   "faux": [
    "Le Sahara",
    "L’Amazonie",
    "La savane"
   ],
   "explFaux": [
    "C’est un désert chaud.",
    "C’est une forêt chaude.",
    "Elle est chaude."
   ],
   "orale": "L’ours polaire vit près du pôle Nord.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-125",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel pays est célèbre pour les pandas ?",
   "bonne": "La Chine",
   "faux": [
    "La France",
    "Le Canada",
    "L’Égypte"
   ],
   "explFaux": [
    "Les pandas n’y vivent pas à l’état sauvage.",
    "Ils n’y vivent pas.",
    "Ils n’y vivent pas."
   ],
   "orale": "Les pandas sauvages vivent en Chine.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-126",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on une très grande étendue d’arbres ?",
   "bonne": "Une forêt",
   "faux": [
    "Un désert",
    "Un port",
    "Une banquise"
   ],
   "explFaux": [
    "Il a très peu de végétation.",
    "Il accueille les bateaux.",
    "C’est de la glace de mer."
   ],
   "orale": "Une forêt rassemble beaucoup d’arbres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-127",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où vont les bateaux pour s’arrêter à l’abri ?",
   "bonne": "Au port",
   "faux": [
    "À la gare",
    "À l’aéroport",
    "Au garage"
   ],
   "explFaux": [
    "C’est pour les trains.",
    "C’est pour les avions.",
    "C’est pour les voitures."
   ],
   "orale": "Le port abrite les bateaux.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-128",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel endroit prend-on le train ?",
   "bonne": "À la gare",
   "faux": [
    "Au port",
    "À l’aérodrome",
    "Au phare"
   ],
   "explFaux": [
    "On y prend le bateau.",
    "On y prend l’avion.",
    "Il guide les bateaux."
   ],
   "orale": "Les trains s’arrêtent en gare.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-129",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que trouve-t-on au sommet des très hautes montagnes ?",
   "bonne": "De la neige",
   "faux": [
    "Des palmiers",
    "Des plages",
    "Des bateaux"
   ],
   "explFaux": [
    "Ils aiment la chaleur.",
    "Elles sont au bord de l’eau.",
    "Ils sont sur l’eau."
   ],
   "orale": "Il fait froid en altitude.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-130",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "À quoi sert un phare ?",
   "bonne": "À guider les bateaux",
   "faux": [
    "À faire du pain",
    "À arrêter la pluie",
    "À faire pousser les fleurs"
   ],
   "explFaux": [
    "C’est le four du boulanger.",
    "Rien ne l’arrête ainsi.",
    "C’est le travail du jardinier."
   ],
   "orale": "Sa lumière se voit la nuit.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-131",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel pays vivent des koalas sauvages ?",
   "bonne": "L’Australie",
   "faux": [
    "Le Brésil",
    "La Russie",
    "Le Maroc"
   ],
   "explFaux": [
    "On y trouve des paresseux.",
    "On y trouve des ours.",
    "On n’y trouve pas de koalas."
   ],
   "orale": "Les koalas mangent de l’eucalyptus.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-132",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle un endroit très sec où il pleut rarement ?",
   "bonne": "Un désert",
   "faux": [
    "Un marais",
    "Une rivière",
    "Une mangrove"
   ],
   "explFaux": [
    "Il est plein d’eau.",
    "C’est de l’eau qui coule.",
    "C’est une forêt les pieds dans l’eau."
   ],
   "orale": "Dans un désert, l’eau est rare.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-133",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui dirige une commune en France ?",
   "bonne": "Le maire",
   "faux": [
    "Le capitaine",
    "Le directeur d’école",
    "Le facteur"
   ],
   "explFaux": [
    "Il dirige un bateau ou une équipe.",
    "Il dirige l’école.",
    "Il distribue le courrier."
   ],
   "orale": "Le maire travaille à la mairie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-134",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle direction est l’opposé du nord ?",
   "bonne": "Le sud",
   "faux": [
    "L’est",
    "L’ouest",
    "Le haut"
   ],
   "explFaux": [
    "Il est à droite sur une carte.",
    "Il est à gauche sur une carte.",
    "Ce n’est pas un point cardinal."
   ],
   "orale": "Nord et sud sont opposés.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-135",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel pays est connu pour ses kangourous et la ville de Sydney ?",
   "bonne": "L’Australie",
   "faux": [
    "L’Autriche",
    "L’Inde",
    "Le Pérou"
   ],
   "explFaux": [
    "Elle est en Europe, sans kangourous sauvages.",
    "Sydney n’y est pas.",
    "Sydney n’y est pas."
   ],
   "orale": "Sydney a un célèbre opéra.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-136",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve la ville de Rome ?",
   "bonne": "L’Italie",
   "faux": [
    "La Roumanie",
    "L’Espagne",
    "La Grèce"
   ],
   "explFaux": [
    "Sa capitale est Bucarest.",
    "Sa capitale est Madrid.",
    "Sa capitale est Athènes."
   ],
   "orale": "Rome est la capitale de l’Italie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-137",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel drapeau porte une feuille d’érable rouge ?",
   "bonne": "Le Canada",
   "faux": [
    "Le Liban",
    "Le Japon",
    "La Turquie"
   ],
   "explFaux": [
    "Son drapeau porte un cèdre.",
    "Il porte un disque rouge.",
    "Il porte un croissant et une étoile."
   ],
   "orale": "L’érable est un symbole du Canada.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-138",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Combien de continents compte-t-on souvent à l’école en France, avec l’Antarctique ?",
   "bonne": "Six",
   "faux": [
    "Deux",
    "Dix",
    "Trois"
   ],
   "explFaux": [
    "Il y en a davantage.",
    "C’est trop.",
    "Il en manque."
   ],
   "orale": "Afrique, Amérique, Antarctique, Asie, Europe et Océanie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-139",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays viennent traditionnellement les sushis ?",
   "bonne": "Le Japon",
   "faux": [
    "L’Italie",
    "Le Mexique",
    "La Grèce"
   ],
   "explFaux": [
    "Elle est connue pour les pâtes.",
    "Il est connu pour les tacos.",
    "Elle est connue pour la moussaka."
   ],
   "orale": "Les sushis sont une spécialité japonaise.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-140",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel grand pays se trouve juste au sud des États-Unis ?",
   "bonne": "Le Mexique",
   "faux": [
    "Le Canada",
    "Le Brésil",
    "L’Espagne"
   ],
   "explFaux": [
    "Il est au nord.",
    "Il est en Amérique du Sud.",
    "Elle est en Europe."
   ],
   "orale": "Le Mexique a une longue frontière avec les États-Unis.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-141",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Autriche ?",
   "bonne": "Vienne",
   "faux": [
    "Salzbourg",
    "Innsbruck",
    "Graz"
   ],
   "explFaux": [
    "C’est la ville de Mozart.",
    "C’est une ville du Tyrol.",
    "C’est la deuxième ville."
   ],
   "orale": "Vienne est traversée par le Danube.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-142",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Suède ?",
   "bonne": "Stockholm",
   "faux": [
    "Göteborg",
    "Oslo",
    "Malmö"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "Capitale de la Norvège.",
    "Ville du sud."
   ],
   "orale": "Stockholm est bâtie sur des îles.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-143",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Danemark ?",
   "bonne": "Copenhague",
   "faux": [
    "Aarhus",
    "Odense",
    "Oslo"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "C’est la ville d’Andersen.",
    "Capitale de la Norvège."
   ],
   "orale": "La Petite Sirène est à Copenhague.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-144",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Irlande ?",
   "bonne": "Dublin",
   "faux": [
    "Belfast",
    "Cork",
    "Galway"
   ],
   "explFaux": [
    "C’est la capitale de l’Irlande du Nord.",
    "C’est une ville du sud.",
    "C’est une ville de l’ouest."
   ],
   "orale": "Dublin est traversée par la Liffey.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-145",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Pologne ?",
   "bonne": "Varsovie",
   "faux": [
    "Cracovie",
    "Gdansk",
    "Wroclaw"
   ],
   "explFaux": [
    "C’est l’ancienne capitale.",
    "C’est un port.",
    "C’est une grande ville de l’ouest."
   ],
   "orale": "Varsovie est sur la Vistule.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-146",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouve la tour penchée de Pise ?",
   "bonne": "L’Italie",
   "faux": [
    "La France",
    "L’Espagne",
    "La Suisse"
   ],
   "explFaux": [
    "Pise n’y est pas.",
    "Pise n’y est pas.",
    "Pise n’y est pas."
   ],
   "orale": "La tour penche à cause d’un sol meuble.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-147",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Sur quel continent se trouve la Chine ?",
   "bonne": "L’Asie",
   "faux": [
    "L’Europe",
    "L’Afrique",
    "L’Océanie"
   ],
   "explFaux": [
    "La Chine n’y est pas.",
    "La Chine n’y est pas.",
    "La Chine n’y est pas."
   ],
   "orale": "La Chine est un géant d’Asie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-148",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse Lyon avec la Saône ?",
   "bonne": "Le Rhône",
   "faux": [
    "La Loire",
    "La Seine",
    "L’Isère"
   ],
   "explFaux": [
    "Elle passe plus à l’ouest.",
    "Elle traverse Paris.",
    "Elle passe à Grenoble."
   ],
   "orale": "Rhône et Saône se rejoignent à Lyon.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-149",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel fleuve passe à Toulouse et à Bordeaux ?",
   "bonne": "La Garonne",
   "faux": [
    "La Dordogne",
    "L’Adour",
    "La Loire"
   ],
   "explFaux": [
    "Elle ne passe pas à Toulouse.",
    "Il passe à Bayonne.",
    "Elle passe à Nantes."
   ],
   "orale": "La Garonne rejoint l’estuaire de la Gironde.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-150",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus grande ville des États-Unis par la population ?",
   "bonne": "New York",
   "faux": [
    "Washington",
    "Los Angeles",
    "Chicago"
   ],
   "explFaux": [
    "C’est la capitale.",
    "Elle est deuxième.",
    "Elle est troisième."
   ],
   "orale": "New York compte plus de huit millions d’habitants.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-151",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale des États-Unis ?",
   "bonne": "Washington",
   "faux": [
    "New York",
    "Boston",
    "Philadelphie"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est la capitale du Massachusetts.",
    "Elle le fut provisoirement."
   ],
   "orale": "Washington abrite la Maison-Blanche.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-152",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle île britannique regroupe l’Angleterre, l’Écosse et le pays de Galles ?",
   "bonne": "La Grande-Bretagne",
   "faux": [
    "L’Irlande",
    "L’Islande",
    "Malte"
   ],
   "explFaux": [
    "C’est une autre île.",
    "Elle est bien plus au nord.",
    "Elle est en Méditerranée."
   ],
   "orale": "La Grande-Bretagne est la plus grande île d’Europe.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-153",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Égypte ?",
   "bonne": "Le Caire",
   "faux": [
    "Alexandrie",
    "Louxor",
    "Assouan"
   ],
   "explFaux": [
    "C’est le grand port.",
    "C’est la ville des temples.",
    "C’est la ville du haut barrage."
   ],
   "orale": "Le Caire borde le Nil.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-154",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays est surnommé le pays du Soleil-Levant ?",
   "bonne": "Le Japon",
   "faux": [
    "La Chine",
    "La Thaïlande",
    "La Corée"
   ],
   "explFaux": [
    "On l’appelle l’empire du Milieu.",
    "On l’appelle le pays du sourire.",
    "On l’appelle le pays du Matin calme."
   ],
   "orale": "Le mot Japon évoque l’origine du soleil.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-155",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle chaîne de montagnes longe l’ouest de l’Amérique du Sud ?",
   "bonne": "Les Andes",
   "faux": [
    "Les Rocheuses",
    "L’Atlas",
    "L’Oural"
   ],
   "explFaux": [
    "Elles sont en Amérique du Nord.",
    "Il est en Afrique du Nord.",
    "Il est en Russie."
   ],
   "orale": "Les Andes s’étirent sur des milliers de kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-156",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville se trouve Big Ben ?",
   "bonne": "Londres",
   "faux": [
    "Édimbourg",
    "Dublin",
    "Liverpool"
   ],
   "explFaux": [
    "Elle a son château.",
    "Elle est en Irlande.",
    "Elle est connue pour les Beatles."
   ],
   "orale": "Big Ben est le surnom de la grande cloche.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-157",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays possède la ville d’Amsterdam ?",
   "bonne": "Les Pays-Bas",
   "faux": [
    "La Belgique",
    "Le Danemark",
    "L’Allemagne"
   ],
   "explFaux": [
    "Sa capitale est Bruxelles.",
    "Sa capitale est Copenhague.",
    "Sa capitale est Berlin."
   ],
   "orale": "Amsterdam est célèbre pour ses canaux.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-158",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel est le point le plus au sud de la Terre ?",
   "bonne": "Le pôle Sud",
   "faux": [
    "L’équateur",
    "Le cap Horn",
    "Le cap de Bonne-Espérance"
   ],
   "explFaux": [
    "Il est au milieu.",
    "Il est au bout de l’Amérique du Sud.",
    "Il est en Afrique du Sud."
   ],
   "orale": "Il se trouve en Antarctique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-159",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel volcan italien a enseveli Pompéi ?",
   "bonne": "Le Vésuve",
   "faux": [
    "L’Etna",
    "Le Stromboli",
    "Le Vulcano"
   ],
   "explFaux": [
    "Il est en Sicile.",
    "C’est une île volcanique.",
    "C’est une autre île."
   ],
   "orale": "L’éruption date de l’an 79.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-160",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Russie ?",
   "bonne": "Moscou",
   "faux": [
    "Saint-Pétersbourg",
    "Kazan",
    "Vladivostok"
   ],
   "explFaux": [
    "C’est l’ancienne capitale impériale.",
    "Ville sur la Volga.",
    "Port du Pacifique."
   ],
   "orale": "Le Kremlin est à Moscou.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-161",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Pérou ?",
   "bonne": "Lima",
   "faux": [
    "Cuzco",
    "La Paz",
    "Arequipa"
   ],
   "explFaux": [
    "C’est l’ancienne capitale inca.",
    "Siège du gouvernement bolivien.",
    "C’est la ville blanche."
   ],
   "orale": "Lima borde le Pacifique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-162",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Chili ?",
   "bonne": "Santiago",
   "faux": [
    "Valparaíso",
    "Concepción",
    "Mendoza"
   ],
   "explFaux": [
    "Elle accueille le Congrès.",
    "Ville du centre-sud.",
    "Elle est en Argentine."
   ],
   "orale": "Santiago est au pied des Andes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-163",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Thaïlande ?",
   "bonne": "Bangkok",
   "faux": [
    "Chiang Mai",
    "Phuket",
    "Hanoï"
   ],
   "explFaux": [
    "Grande ville du nord.",
    "C’est une île.",
    "Capitale du Vietnam."
   ],
   "orale": "Bangkok est traversée par le Chao Phraya.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-164",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Kenya ?",
   "bonne": "Nairobi",
   "faux": [
    "Mombasa",
    "Kampala",
    "Dodoma"
   ],
   "explFaux": [
    "C’est le grand port.",
    "Capitale de l’Ouganda.",
    "Capitale de la Tanzanie."
   ],
   "orale": "Nairobi a un parc national à ses portes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-165",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a pour capitale Téhéran ?",
   "bonne": "L’Iran",
   "faux": [
    "L’Irak",
    "La Syrie",
    "La Jordanie"
   ],
   "explFaux": [
    "Sa capitale est Bagdad.",
    "Sa capitale est Damas.",
    "Sa capitale est Amman."
   ],
   "orale": "Téhéran est au pied de l’Elbourz.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-166",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de Cuba ?",
   "bonne": "La Havane",
   "faux": [
    "Santiago de Cuba",
    "Kingston",
    "Port-au-Prince"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "Capitale de la Jamaïque.",
    "Capitale d’Haïti."
   ],
   "orale": "La Havane est célèbre pour son front de mer.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-167",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve la Grande Barrière de corail ?",
   "bonne": "L’Australie",
   "faux": [
    "Les Philippines",
    "L’Indonésie",
    "Les Maldives"
   ],
   "explFaux": [
    "Elles ont d’autres récifs.",
    "Elle a d’autres récifs.",
    "Ce sont des atolls."
   ],
   "orale": "Elle longe le Queensland.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-168",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel fleuve est souvent cité comme ayant le plus grand débit du monde ?",
   "bonne": "L’Amazone",
   "faux": [
    "Le Nil",
    "Le Congo",
    "Le Yangzi"
   ],
   "explFaux": [
    "Il est long mais de débit bien moindre.",
    "Il est deuxième.",
    "Son débit est plus faible."
   ],
   "orale": "L’Amazone déverse une énorme quantité d’eau.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-169",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle mer très salée borde Israël et la Jordanie ?",
   "bonne": "La mer Morte",
   "faux": [
    "La mer Noire",
    "La mer d’Aral",
    "La mer Rouge"
   ],
   "explFaux": [
    "Elle borde la Turquie.",
    "Elle est en Asie centrale.",
    "Elle s’ouvre sur l’océan Indien."
   ],
   "orale": "Sa surface est très en dessous du niveau de la mer.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-170",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays nordique est connu pour ses geysers et ses volcans ?",
   "bonne": "L’Islande",
   "faux": [
    "La Finlande",
    "Le Danemark",
    "La Suède"
   ],
   "explFaux": [
    "Elle est connue pour ses lacs.",
    "Il est très plat.",
    "Elle a peu de volcans actifs."
   ],
   "orale": "Le mot geyser vient de l’islandais.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-171",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Croatie ?",
   "bonne": "Zagreb",
   "faux": [
    "Split",
    "Dubrovnik",
    "Ljubljana"
   ],
   "explFaux": [
    "C’est une ville côtière.",
    "Elle est connue pour ses remparts.",
    "Capitale de la Slovénie."
   ],
   "orale": "Zagreb est dans l’intérieur du pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-172",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Roumanie ?",
   "bonne": "Bucarest",
   "faux": [
    "Budapest",
    "Cluj-Napoca",
    "Sofia"
   ],
   "explFaux": [
    "Capitale de la Hongrie.",
    "Grande ville de Transylvanie.",
    "Capitale de la Bulgarie."
   ],
   "orale": "Bucarest a un immense palais du Parlement.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-173",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Bulgarie ?",
   "bonne": "Sofia",
   "faux": [
    "Plovdiv",
    "Varna",
    "Skopje"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "C’est un port.",
    "Capitale de la Macédoine du Nord."
   ],
   "orale": "Sofia est au pied du mont Vitocha.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-174",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le point culminant de l’Afrique ?",
   "bonne": "Le Kilimandjaro",
   "faux": [
    "Le mont Kenya",
    "Le Toubkal",
    "Le mont Cameroun"
   ],
   "explFaux": [
    "Il est deuxième.",
    "C’est le sommet de l’Atlas.",
    "Il est plus bas."
   ],
   "orale": "Le Kilimandjaro est en Tanzanie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-175",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve la ville de Barcelone ?",
   "bonne": "L’Espagne",
   "faux": [
    "Le Portugal",
    "L’Italie",
    "La France"
   ],
   "explFaux": [
    "Barcelone n’y est pas.",
    "Barcelone n’y est pas.",
    "Elle est proche, mais pas en France."
   ],
   "orale": "Barcelone est la capitale de la Catalogne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-176",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle grande île se trouve au sud-est de l’Afrique ?",
   "bonne": "Madagascar",
   "faux": [
    "Zanzibar",
    "Le Sri Lanka",
    "La Sicile"
   ],
   "explFaux": [
    "C’est une petite île de Tanzanie.",
    "Il est au sud de l’Inde.",
    "Elle est en Méditerranée."
   ],
   "orale": "Madagascar abrite les lémuriens.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-177",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a la forme d’un long ruban entre les Andes et le Pacifique ?",
   "bonne": "Le Chili",
   "faux": [
    "L’Équateur",
    "La Bolivie",
    "Le Paraguay"
   ],
   "explFaux": [
    "Sa forme est plus trapue.",
    "Elle n’a pas de côte.",
    "Il n’a pas de côte."
   ],
   "orale": "Le Chili s’étire sur plus de 4 000 kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-178",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Ukraine ?",
   "bonne": "Kyiv",
   "faux": [
    "Odessa",
    "Lviv",
    "Minsk"
   ],
   "explFaux": [
    "C’est un port sur la mer Noire.",
    "Grande ville de l’ouest.",
    "Capitale de la Biélorussie."
   ],
   "orale": "Kyiv est traversée par le Dniepr.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-179",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Tunisie ?",
   "bonne": "Tunis",
   "faux": [
    "Sfax",
    "Sousse",
    "Alger"
   ],
   "explFaux": [
    "C’est une grande ville du sud-est.",
    "C’est une ville balnéaire.",
    "Capitale de l’Algérie."
   ],
   "orale": "Tunis est proche du site de Carthage.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-180",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel océan baigne les côtes de Bretagne, avec la Manche ?",
   "bonne": "L’Atlantique",
   "faux": [
    "Le Pacifique",
    "L’Indien",
    "L’Arctique"
   ],
   "explFaux": [
    "Il est à l’autre bout du monde.",
    "Il est au sud de l’Asie.",
    "Il est au pôle Nord."
   ],
   "orale": "La Bretagne est tournée vers l’Atlantique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-181",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Uruguay ?",
   "bonne": "Montevideo",
   "faux": [
    "Asunción",
    "Buenos Aires",
    "Punta del Este"
   ],
   "explFaux": [
    "Capitale du Paraguay.",
    "Capitale de l’Argentine.",
    "C’est une station balnéaire."
   ],
   "orale": "Montevideo borde le Río de la Plata.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-182",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Équateur ?",
   "bonne": "Quito",
   "faux": [
    "Guayaquil",
    "Bogota",
    "Cuenca"
   ],
   "explFaux": [
    "C’est le grand port.",
    "Capitale de la Colombie.",
    "Ville historique du sud."
   ],
   "orale": "Quito est tout près de la ligne équatoriale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-183",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale des Philippines ?",
   "bonne": "Manille",
   "faux": [
    "Cebu",
    "Jakarta",
    "Davao"
   ],
   "explFaux": [
    "Grande ville d’une autre île.",
    "Ville d’Indonésie.",
    "Grande ville du sud."
   ],
   "orale": "Manille est sur l’île de Luçon.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-184",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Sénégal ?",
   "bonne": "Dakar",
   "faux": [
    "Saint-Louis",
    "Bamako",
    "Abidjan"
   ],
   "explFaux": [
    "C’est une ancienne capitale.",
    "Capitale du Mali.",
    "Ville de Côte d’Ivoire."
   ],
   "orale": "Dakar est à la pointe ouest de l’Afrique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-185",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale politique de la Côte d’Ivoire ?",
   "bonne": "Yamoussoukro",
   "faux": [
    "Abidjan",
    "Bouaké",
    "Accra"
   ],
   "explFaux": [
    "C’est la capitale économique.",
    "C’est la deuxième ville.",
    "Capitale du Ghana."
   ],
   "orale": "Yamoussoukro a une immense basilique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-186",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays abrite le temple d’Angkor Vat ?",
   "bonne": "Le Cambodge",
   "faux": [
    "La Thaïlande",
    "Le Laos",
    "La Birmanie"
   ],
   "explFaux": [
    "Elle est voisine.",
    "Il est voisin.",
    "Elle abrite Bagan."
   ],
   "orale": "Angkor Vat figure sur le drapeau cambodgien.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-187",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouvent les chutes d’Iguazú, côté Puerto Iguazú ?",
   "bonne": "L’Argentine",
   "faux": [
    "Le Venezuela",
    "Le Pérou",
    "La Colombie"
   ],
   "explFaux": [
    "Il a le Salto Ángel.",
    "Les chutes n’y sont pas.",
    "Les chutes n’y sont pas."
   ],
   "orale": "Elles sont partagées entre Argentine et Brésil.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-188",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la principale langue officielle au Québec ?",
   "bonne": "Le français",
   "faux": [
    "L’anglais",
    "L’espagnol",
    "L’inuktitut"
   ],
   "explFaux": [
    "Il est majoritaire ailleurs au Canada.",
    "Il n’a pas ce statut.",
    "C’est une langue autochtone du Nord."
   ],
   "orale": "Montréal est une grande ville francophone.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-189",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays est traversé par les régions de Toscane et d’Ombrie ?",
   "bonne": "L’Italie",
   "faux": [
    "L’Espagne",
    "La Grèce",
    "La Croatie"
   ],
   "explFaux": [
    "Ces régions n’y sont pas.",
    "Ces régions n’y sont pas.",
    "Ces régions n’y sont pas."
   ],
   "orale": "L’Ombrie n’a pas d’accès à la mer.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-190",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel détroit sépare l’Asie de l’Amérique ?",
   "bonne": "Le détroit de Béring",
   "faux": [
    "Le détroit de Malacca",
    "Le détroit de Davis",
    "Le Bosphore"
   ],
   "explFaux": [
    "Il est en Asie du Sud-Est.",
    "Il est entre Canada et Groenland.",
    "Il est en Turquie."
   ],
   "orale": "Il relie l’Arctique au Pacifique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-191",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle ville est à cheval sur l’Europe et l’Asie ?",
   "bonne": "Istanbul",
   "faux": [
    "Athènes",
    "Le Caire",
    "Moscou"
   ],
   "explFaux": [
    "Elle est en Europe.",
    "Il est en Afrique.",
    "Elle est en Europe."
   ],
   "orale": "Le Bosphore la traverse.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-192",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel est le plus long fleuve d’Asie ?",
   "bonne": "Le Yangzi",
   "faux": [
    "Le Gange",
    "Le Mékong",
    "L’Indus"
   ],
   "explFaux": [
    "Il est plus court.",
    "Il est plus court.",
    "Il est plus court."
   ],
   "orale": "Le Yangzi dépasse 6 000 kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-193",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle monnaie utilise-t-on au Japon ?",
   "bonne": "Le yen",
   "faux": [
    "Le yuan",
    "Le won",
    "Le baht"
   ],
   "explFaux": [
    "C’est la monnaie chinoise.",
    "C’est la monnaie coréenne.",
    "C’est la monnaie thaïlandaise."
   ],
   "orale": "Le symbole du yen ressemble à un Y barré.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-194",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Écosse ?",
   "bonne": "Édimbourg",
   "faux": [
    "Glasgow",
    "Aberdeen",
    "Cardiff"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "Ville du nord-est.",
    "Capitale du pays de Galles."
   ],
   "orale": "Son château domine la ville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-195",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays est célèbre pour le mont Fuji ?",
   "bonne": "Le Japon",
   "faux": [
    "La Chine",
    "Le Népal",
    "L’Indonésie"
   ],
   "explFaux": [
    "Le Fuji n’y est pas.",
    "Il abrite une partie de l’Himalaya.",
    "Elle a d’autres volcans."
   ],
   "orale": "Le Fuji culmine à 3 776 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-196",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Mongolie ?",
   "bonne": "Oulan-Bator",
   "faux": [
    "Astana",
    "Lhassa",
    "Bichkek"
   ],
   "explFaux": [
    "Capitale du Kazakhstan.",
    "Ville du Tibet.",
    "Capitale du Kirghizistan."
   ],
   "orale": "C’est l’une des capitales les plus froides.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-197",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays possède les îles Galápagos ?",
   "bonne": "L’Équateur",
   "faux": [
    "Le Pérou",
    "Le Chili",
    "Le Costa Rica"
   ],
   "explFaux": [
    "Elles ne lui appartiennent pas.",
    "Il possède l’île de Pâques.",
    "Il possède l’île Cocos."
   ],
   "orale": "Darwin y a fait des observations célèbres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-198",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "À quel pays appartient l’île de Pâques ?",
   "bonne": "Le Chili",
   "faux": [
    "Le Pérou",
    "La France",
    "La Nouvelle-Zélande"
   ],
   "explFaux": [
    "Elle ne lui appartient pas.",
    "Elle n’est pas française.",
    "Elle n’en dépend pas."
   ],
   "orale": "Ses statues sont appelées moaï.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-199",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel désert couvre une grande partie du Botswana ?",
   "bonne": "Le Kalahari",
   "faux": [
    "Le Sahara",
    "Le Namib",
    "Le Thar"
   ],
   "explFaux": [
    "Il est en Afrique du Nord.",
    "Il longe la côte namibienne.",
    "Il est en Inde et au Pakistan."
   ],
   "orale": "Le Kalahari est une vaste savane semi-aride.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-200",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Népal ?",
   "bonne": "Katmandou",
   "faux": [
    "Pokhara",
    "Thimphou",
    "Dacca"
   ],
   "explFaux": [
    "C’est une ville au pied de l’Annapurna.",
    "Capitale du Bhoutan.",
    "Capitale du Bangladesh."
   ],
   "orale": "Katmandou est dans une vallée de montagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-201",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture du Pas-de-Calais ?",
   "bonne": "Arras",
   "faux": [
    "Calais",
    "Lens",
    "Boulogne-sur-Mer"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture."
   ],
   "orale": "Arras est connue pour ses places.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-202",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de la Somme ?",
   "bonne": "Amiens",
   "faux": [
    "Abbeville",
    "Péronne",
    "Beauvais"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture.",
    "Préfecture de l’Oise."
   ],
   "orale": "Amiens a une immense cathédrale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-203",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture du Finistère ?",
   "bonne": "Quimper",
   "faux": [
    "Brest",
    "Morlaix",
    "Vannes"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est une sous-préfecture.",
    "Préfecture du Morbihan."
   ],
   "orale": "Quimper est connue pour sa faïence.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-204",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de la Manche ?",
   "bonne": "Saint-Lô",
   "faux": [
    "Cherbourg",
    "Avranches",
    "Caen"
   ],
   "explFaux": [
    "C’est la plus grande agglomération.",
    "C’est une sous-préfecture.",
    "Préfecture du Calvados."
   ],
   "orale": "Saint-Lô a été très détruite en 1944.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-205",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de la Vendée ?",
   "bonne": "La Roche-sur-Yon",
   "faux": [
    "Les Sables-d’Olonne",
    "Fontenay-le-Comte",
    "Niort"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture.",
    "Préfecture des Deux-Sèvres."
   ],
   "orale": "Napoléon a fait développer la ville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-206",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de l’Ardèche ?",
   "bonne": "Privas",
   "faux": [
    "Aubenas",
    "Annonay",
    "Valence"
   ],
   "explFaux": [
    "C’est une ville importante.",
    "C’est la plus peuplée selon les périodes.",
    "Préfecture de la Drôme."
   ],
   "orale": "Privas est connue pour les marrons glacés.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-207",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture des Alpes-de-Haute-Provence ?",
   "bonne": "Digne-les-Bains",
   "faux": [
    "Manosque",
    "Gap",
    "Sisteron"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "Préfecture des Hautes-Alpes.",
    "C’est une ville avec citadelle."
   ],
   "orale": "Digne est une ville thermale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-208",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture du Jura ?",
   "bonne": "Lons-le-Saunier",
   "faux": [
    "Dole",
    "Saint-Claude",
    "Besançon"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est une sous-préfecture.",
    "Préfecture du Doubs."
   ],
   "orale": "La Vache qui rit y est née.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-209",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel département porte le numéro 33 ?",
   "bonne": "La Gironde",
   "faux": [
    "La Haute-Garonne",
    "Le Gers",
    "L’Hérault"
   ],
   "explFaux": [
    "C’est le 31.",
    "C’est le 32.",
    "C’est le 34."
   ],
   "orale": "La Gironde a pour préfecture Bordeaux.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-210",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel département porte le numéro 74 ?",
   "bonne": "La Haute-Savoie",
   "faux": [
    "La Savoie",
    "Paris",
    "La Seine-Maritime"
   ],
   "explFaux": [
    "C’est le 73.",
    "C’est le 75.",
    "C’est le 76."
   ],
   "orale": "Annecy en est la préfecture.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-211",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel petit fleuve côtier traverse le centre de Nice ?",
   "bonne": "Le Paillon",
   "faux": [
    "La Durance",
    "L’Argens",
    "La Roya"
   ],
   "explFaux": [
    "Elle rejoint le Rhône.",
    "Il coule dans le Var.",
    "Elle passe près de la frontière."
   ],
   "orale": "Le Paillon est en partie couvert en centre-ville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-212",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel lac naturel est le plus grand entièrement situé en France ?",
   "bonne": "Le lac du Bourget",
   "faux": [
    "Le lac Léman",
    "Le lac d’Annecy",
    "Le lac de Serre-Ponçon"
   ],
   "explFaux": [
    "Il est partagé avec la Suisse.",
    "Il est plus petit.",
    "C’est un lac artificiel."
   ],
   "orale": "Le Bourget est en Savoie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-213",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus haute dune d’Europe, en Gironde ?",
   "bonne": "La dune du Pilat",
   "faux": [
    "La dune Marchand",
    "La dune de Keremma",
    "La dune de Biville"
   ],
   "explFaux": [
    "Elle est près de Dunkerque.",
    "Elle est en Bretagne.",
    "Elle est dans la Manche."
   ],
   "orale": "La dune domine le bassin d’Arcachon.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-214",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle ville est le premier port de pêche français en tonnage débarqué, sur la Côte d’Opale ?",
   "bonne": "Boulogne-sur-Mer",
   "faux": [
    "Le Touquet",
    "Wissant",
    "Berck"
   ],
   "explFaux": [
    "C’est une station balnéaire.",
    "C’est un village de la côte.",
    "C’est une station balnéaire."
   ],
   "orale": "Boulogne est aussi connue pour Nausicaá.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-215",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle ville du Nord est connue pour son carnaval avec jet de harengs ?",
   "bonne": "Dunkerque",
   "faux": [
    "Douai",
    "Cambrai",
    "Maubeuge"
   ],
   "explFaux": [
    "Elle est connue pour ses géants Gayant.",
    "Elle est connue pour ses bêtises.",
    "Elle n’a pas cette tradition."
   ],
   "orale": "Les harengs sont lancés depuis l’hôtel de ville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-216",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel massif culmine au crêt de la Neige ?",
   "bonne": "Le Jura",
   "faux": [
    "Les Vosges",
    "Le Morvan",
    "La Chartreuse"
   ],
   "explFaux": [
    "Leur sommet est le Grand Ballon.",
    "Il est bien plus bas.",
    "Son sommet est Chamechaude."
   ],
   "orale": "Il dépasse 1 700 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-217",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel département se trouvent les gorges du Tarn les plus célèbres ?",
   "bonne": "La Lozère",
   "faux": [
    "Le Cantal",
    "La Haute-Loire",
    "L’Ariège"
   ],
   "explFaux": [
    "Elles n’y sont pas.",
    "Elles n’y sont pas.",
    "Elles n’y sont pas."
   ],
   "orale": "Elles séparent des causses calcaires.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-218",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel viaduc très haut franchit la vallée du Tarn ?",
   "bonne": "Le viaduc de Millau",
   "faux": [
    "Le viaduc de Garabit",
    "Le pont de Normandie",
    "Le pont de Saint-Nazaire"
   ],
   "explFaux": [
    "Il franchit la Truyère.",
    "Il franchit la Seine.",
    "Il franchit la Loire."
   ],
   "orale": "Il a été inauguré en 2004.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-219",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la préfecture du Territoire de Belfort ?",
   "bonne": "Belfort",
   "faux": [
    "Montbéliard",
    "Delle",
    "Héricourt"
   ],
   "explFaux": [
    "Elle est dans le Doubs.",
    "C’est une commune près de la Suisse.",
    "Elle est en Haute-Saône."
   ],
   "orale": "Le Lion de Bartholdi veille sur la ville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-220",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel fleuve a son embouchure au Havre ?",
   "bonne": "La Seine",
   "faux": [
    "L’Orne",
    "La Somme",
    "La Vire"
   ],
   "explFaux": [
    "Elle rejoint la mer près de Caen.",
    "Elle se jette en baie de Somme.",
    "Elle se jette en baie des Veys."
   ],
   "orale": "L’estuaire de la Seine sépare Le Havre d’Honfleur.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-221",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour ses calissons ?",
   "bonne": "Aix-en-Provence",
   "faux": [
    "Arles",
    "Toulon",
    "Grasse"
   ],
   "explFaux": [
    "Elle est connue pour son saucisson.",
    "Elle n’est pas connue pour ce bonbon.",
    "Elle est connue pour ses parfums."
   ],
   "orale": "Le calisson est à base de melon confit et d’amandes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-222",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est la capitale du parfum sur la Côte d’Azur ?",
   "bonne": "Grasse",
   "faux": [
    "Menton",
    "Antibes",
    "Vence"
   ],
   "explFaux": [
    "Elle est connue pour ses citrons.",
    "Elle est connue pour ses remparts.",
    "Elle est connue pour sa vieille ville."
   ],
   "orale": "Grasse cultive des fleurs à parfum.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-223",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville de l’Allier est connue pour ses pastilles ?",
   "bonne": "Vichy",
   "faux": [
    "Moulins",
    "Montluçon",
    "Gannat"
   ],
   "explFaux": [
    "Elle est la préfecture.",
    "Elle n’est pas connue pour cela.",
    "Elle n’est pas connue pour cela."
   ],
   "orale": "Les pastilles de Vichy sont célèbres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-224",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville est célèbre pour sa dentelle au fuseau en Haute-Loire ?",
   "bonne": "Le Puy-en-Velay",
   "faux": [
    "Alençon",
    "Calais",
    "Caudry"
   ],
   "explFaux": [
    "Sa dentelle est à l’aiguille, dans l’Orne.",
    "Sa dentelle est mécanique.",
    "Sa dentelle est mécanique, dans le Nord."
   ],
   "orale": "Le Puy est aussi connu pour ses lentilles.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-225",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville bretonne est célèbre pour ses menhirs alignés tout près ?",
   "bonne": "Carnac",
   "faux": [
    "Dinan",
    "Concarneau",
    "Fougères"
   ],
   "explFaux": [
    "Elle est connue pour ses maisons anciennes.",
    "Elle est connue pour sa ville close.",
    "Elle est connue pour son château."
   ],
   "orale": "Les alignements comptent des milliers de pierres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-226",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pays s’appelait autrefois le Dahomey ?",
   "bonne": "Le Bénin",
   "faux": [
    "Le Togo",
    "Le Niger",
    "La Guinée"
   ],
   "explFaux": [
    "Il est voisin.",
    "Il n’avait pas ce nom.",
    "Elle n’avait pas ce nom."
   ],
   "orale": "Le changement date de 1975.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-227",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pays africain s’est appelé le Zaïre ?",
   "bonne": "La République démocratique du Congo",
   "faux": [
    "La Zambie",
    "Le Zimbabwe",
    "La Tanzanie"
   ],
   "explFaux": [
    "C’était la Rhodésie du Nord.",
    "C’était la Rhodésie du Sud.",
    "Elle réunit Tanganyika et Zanzibar."
   ],
   "orale": "Le nom Zaïre a été utilisé jusqu’en 1997.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-228",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment appelait-on autrefois Istanbul ?",
   "bonne": "Constantinople",
   "faux": [
    "Alexandrie",
    "Antioche",
    "Smyrne"
   ],
   "explFaux": [
    "C’est une ville d’Égypte.",
    "C’est une autre ville.",
    "C’est l’ancien nom d’Izmir."
   ],
   "orale": "La ville s’appelait aussi Byzance.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-229",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel nom portait Hô Chi Minh-Ville auparavant ?",
   "bonne": "Saïgon",
   "faux": [
    "Hanoï",
    "Hué",
    "Haïphong"
   ],
   "explFaux": [
    "C’est la capitale.",
    "C’est l’ancienne cité impériale.",
    "C’est un port du nord."
   ],
   "orale": "La ville fut rebaptisée en 1976.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-230",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle station des Alpes a accueilli les premiers Jeux olympiques d’hiver ?",
   "bonne": "Chamonix",
   "faux": [
    "Megève",
    "Val-d’Isère",
    "Tignes"
   ],
   "explFaux": [
    "Elle n’a pas accueilli ces Jeux.",
    "Elle a accueilli des épreuves bien plus tard.",
    "Elle n’a pas accueilli ces premiers Jeux."
   ],
   "orale": "C’était en 1924.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-231",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle île de l’Atlantique est reliée à La Rochelle par un pont ?",
   "bonne": "L’île de Ré",
   "faux": [
    "L’île d’Oléron",
    "L’île d’Yeu",
    "Belle-Île"
   ],
   "explFaux": [
    "Son pont part près de Marennes.",
    "Elle n’a pas de pont.",
    "Elle n’a pas de pont."
   ],
   "orale": "Le pont a été ouvert en 1988.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-232",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle île vendéenne est connue pour le passage du Gois ?",
   "bonne": "Noirmoutier",
   "faux": [
    "L’île d’Yeu",
    "Groix",
    "Bréhat"
   ],
   "explFaux": [
    "Elle n’a pas de passage à pied.",
    "Elle est en Bretagne.",
    "Elle est dans les Côtes-d’Armor."
   ],
   "orale": "Le Gois est recouvert à marée haute.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-233",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour sa grande braderie début septembre ?",
   "bonne": "Lille",
   "faux": [
    "Metz",
    "Nancy",
    "Reims"
   ],
   "explFaux": [
    "Sa fête célèbre est la mirabelle.",
    "Sa fête célèbre est la Saint-Nicolas.",
    "Elle est connue pour le champagne."
   ],
   "orale": "La braderie attire des foules.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-234",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est connue pour son marché de Noël, l’un des plus anciens de France ?",
   "bonne": "Strasbourg",
   "faux": [
    "Rennes",
    "Pau",
    "Limoges"
   ],
   "explFaux": [
    "Ce n’est pas sa réputation.",
    "Ce n’est pas sa réputation.",
    "Ce n’est pas sa réputation."
   ],
   "orale": "Il remonte au 16e siècle.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-235",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle abbaye bourguignonne romane fut un centre immense de la chrétienté ?",
   "bonne": "Cluny",
   "faux": [
    "Sénanque",
    "Jumièges",
    "Fontevraud"
   ],
   "explFaux": [
    "Elle est en Provence.",
    "Elle est en Normandie.",
    "Elle est en Anjou."
   ],
   "orale": "Cluny rayonnait au Moyen Âge.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-236",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel château de la Loire enjambe le Cher ?",
   "bonne": "Chenonceau",
   "faux": [
    "Chambord",
    "Amboise",
    "Azay-le-Rideau"
   ],
   "explFaux": [
    "Il est connu pour son double escalier.",
    "Il domine la Loire.",
    "Il se reflète dans l’Indre."
   ],
   "orale": "On l’appelle le château des Dames.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-237",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel château de la Loire a un célèbre escalier à double révolution ?",
   "bonne": "Chambord",
   "faux": [
    "Chenonceau",
    "Blois",
    "Cheverny"
   ],
   "explFaux": [
    "Il enjambe le Cher.",
    "Son escalier célèbre est différent.",
    "Il n’a pas cet escalier."
   ],
   "orale": "Deux personnes peuvent monter sans se croiser.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-238",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour sa cathédrale au vitrail bleu ?",
   "bonne": "Chartres",
   "faux": [
    "Orléans",
    "Évreux",
    "Le Mans"
   ],
   "explFaux": [
    "Ce n’est pas sa renommée.",
    "Ce n’est pas sa renommée.",
    "Sa cathédrale est belle, mais le bleu célèbre est ailleurs."
   ],
   "orale": "On parle du bleu de Chartres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-239",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel cirque naturel des Pyrénées est célèbre près de Lourdes ?",
   "bonne": "Gavarnie",
   "faux": [
    "Navacelles",
    "Mafate",
    "Sixt-Fer-à-Cheval"
   ],
   "explFaux": [
    "Il est entre Gard et Hérault.",
    "Il est à La Réunion.",
    "Il est en Haute-Savoie."
   ],
   "orale": "Victor Hugo le comparait à un colosseum naturel.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-240",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle région est célèbre pour le cidre et le camembert ?",
   "bonne": "La Normandie",
   "faux": [
    "La Provence",
    "L’Alsace",
    "Le Pays basque"
   ],
   "explFaux": [
    "Elle est connue pour l’huile d’olive.",
    "Elle est connue pour la choucroute.",
    "Il est connu pour le piment d’Espelette."
   ],
   "orale": "Pommiers et vaches font la Normandie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-241",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel goût a l’eau de mer ?",
   "bonne": "Salé",
   "faux": [
    "Sucré",
    "Acide comme le citron",
    "Aucun goût"
   ],
   "explFaux": [
    "La mer n’est pas sucrée.",
    "Ce n’est pas son goût.",
    "L’eau de mer a un goût marqué."
   ],
   "orale": "L’eau de mer contient du sel.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-242",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où commence une rivière ?",
   "bonne": "À sa source",
   "faux": [
    "À la mer",
    "À la gare",
    "Au bout d’un pont"
   ],
   "explFaux": [
    "C’est souvent là que l’eau finit.",
    "Aucun rapport.",
    "Le pont passe au-dessus."
   ],
   "orale": "La source est le point de départ.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-243",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la maison faite de blocs de neige ?",
   "bonne": "Un igloo",
   "faux": [
    "Une yourte",
    "Un tipi",
    "Un chalet"
   ],
   "explFaux": [
    "C’est une tente ronde de la steppe.",
    "C’est une tente d’Amérique du Nord.",
    "C’est une maison en bois."
   ],
   "orale": "Les Inuits construisaient des igloos.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-244",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal à bosses traverse le désert ?",
   "bonne": "Le dromadaire",
   "faux": [
    "La vache",
    "Le pingouin",
    "L’hippopotame"
   ],
   "explFaux": [
    "Elle n’a pas de bosse au désert.",
    "Il aime le froid.",
    "Il aime l’eau."
   ],
   "orale": "Le dromadaire a une seule bosse.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-245",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on une petite ville à la campagne ?",
   "bonne": "Un village",
   "faux": [
    "Un continent",
    "Un océan",
    "Une planète"
   ],
   "explFaux": [
    "C’est une très grande terre.",
    "C’est une grande mer.",
    "C’est un astre."
   ],
   "orale": "Un village a peu d’habitants.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-246",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que montre une carte routière ?",
   "bonne": "Les routes",
   "faux": [
    "Les recettes",
    "Les notes de musique",
    "Les dents"
   ],
   "explFaux": [
    "C’est un livre de cuisine.",
    "C’est une partition.",
    "Aucun rapport."
   ],
   "orale": "La carte aide à trouver son chemin.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-247",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on le bord d’une rivière ?",
   "bonne": "La rive",
   "faux": [
    "La cime",
    "La dune",
    "La grotte"
   ],
   "explFaux": [
    "C’est le sommet.",
    "C’est un tas de sable.",
    "C’est un creux dans la roche."
   ],
   "orale": "On pêche depuis la rive.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-248",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qui permet de traverser une rivière à pied sec ?",
   "bonne": "Un pont",
   "faux": [
    "Un phare",
    "Un moulin",
    "Un puits"
   ],
   "explFaux": [
    "Il guide les bateaux.",
    "Il moud le grain.",
    "Il sert à puiser l’eau."
   ],
   "orale": "Le pont enjambe l’eau.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-249",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel pays est célèbre pour ses tulipes ?",
   "bonne": "Les Pays-Bas",
   "faux": [
    "Le Maroc",
    "Le Canada",
    "Le Japon"
   ],
   "explFaux": [
    "Il est connu pour d’autres choses.",
    "Il est connu pour l’érable.",
    "Il est connu pour les cerisiers."
   ],
   "orale": "Les champs de tulipes sont aux Pays-Bas.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-250",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel arbre en fleurs est célèbre au Japon ?",
   "bonne": "Le cerisier",
   "faux": [
    "Le baobab",
    "Le sapin",
    "Le cocotier"
   ],
   "explFaux": [
    "Il pousse en Afrique.",
    "Il ne fleurit pas ainsi.",
    "Il aime les tropiques."
   ],
   "orale": "Les Japonais fêtent les cerisiers en fleurs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-251",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on une ouverture creusée dans la roche ?",
   "bonne": "Une grotte",
   "faux": [
    "Une plaine",
    "Une île",
    "Un champ"
   ],
   "explFaux": [
    "C’est une étendue plate.",
    "C’est une terre dans l’eau.",
    "C’est une terre cultivée."
   ],
   "orale": "On visite certaines grottes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-252",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel pays est née la paella ?",
   "bonne": "L’Espagne",
   "faux": [
    "La Chine",
    "L’Angleterre",
    "La Russie"
   ],
   "explFaux": [
    "Elle a d’autres plats de riz.",
    "Elle est connue pour le fish and chips.",
    "Elle est connue pour le bortsch."
   ],
   "orale": "La paella vient de la région de Valence.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-253",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel pays est connu pour le chocolat, les montres et les montagnes ?",
   "bonne": "La Suisse",
   "faux": [
    "L’Égypte",
    "Le Sénégal",
    "Les Maldives"
   ],
   "explFaux": [
    "Elle est connue pour ses pyramides.",
    "Il n’a pas de hautes montagnes.",
    "Ce sont des îles plates."
   ],
   "orale": "La Suisse est dans les Alpes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-254",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel monument pointu et célèbre trouve-t-on en Égypte ?",
   "bonne": "La pyramide",
   "faux": [
    "La tour Eiffel",
    "Big Ben",
    "Le Colisée"
   ],
   "explFaux": [
    "Elle est à Paris.",
    "Il est à Londres.",
    "Il est à Rome."
   ],
   "orale": "Les pyramides ont des faces triangulaires.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-255",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on les gens qui habitent la France ?",
   "bonne": "Les Français",
   "faux": [
    "Les Belges",
    "Les Suisses",
    "Les Italiens"
   ],
   "explFaux": [
    "Ils habitent la Belgique.",
    "Ils habitent la Suisse.",
    "Ils habitent l’Italie."
   ],
   "orale": "On habite la France, on est Français.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-256",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle forme donne-t-on souvent à la France métropolitaine ?",
   "bonne": "Un hexagone",
   "faux": [
    "Un cercle",
    "Un triangle",
    "Un carré"
   ],
   "explFaux": [
    "La France n’est pas ronde.",
    "Elle a plus de côtés.",
    "Elle a plus de côtés."
   ],
   "orale": "Un hexagone a six côtés.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-257",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quelle grande ville française a un vieux port et la Bonne Mère ?",
   "bonne": "Marseille",
   "faux": [
    "Lyon",
    "Strasbourg",
    "Nantes"
   ],
   "explFaux": [
    "Elle n’est pas au bord de la mer.",
    "Elle est près de l’Allemagne.",
    "Elle n’a pas la Bonne Mère."
   ],
   "orale": "Notre-Dame de la Garde domine Marseille.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-258",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans quel pays parle-t-on surtout l’allemand ?",
   "bonne": "L’Allemagne",
   "faux": [
    "L’Espagne",
    "L’Angleterre",
    "L’Italie"
   ],
   "explFaux": [
    "On y parle espagnol.",
    "On y parle anglais.",
    "On y parle italien."
   ],
   "orale": "L’allemand se parle aussi en Autriche.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-259",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel pays a un drapeau vert, blanc et rouge à bandes verticales, sans emblème au centre ?",
   "bonne": "L’Italie",
   "faux": [
    "La France",
    "L’Irlande",
    "La Belgique"
   ],
   "explFaux": [
    "Son drapeau est bleu, blanc, rouge.",
    "Son drapeau est vert, blanc, orange.",
    "Il est noir, jaune, rouge."
   ],
   "orale": "C’est le drapeau italien.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-260",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel est le nom de la grande forêt tropicale d’Amérique du Sud ?",
   "bonne": "L’Amazonie",
   "faux": [
    "La taïga",
    "La savane",
    "La toundra"
   ],
   "explFaux": [
    "C’est la forêt froide du Nord.",
    "C’est une étendue herbeuse.",
    "Elle n’a presque pas d’arbres."
   ],
   "orale": "L’Amazonie est immense et très humide.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-261",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Algérie ?",
   "bonne": "Alger",
   "faux": [
    "Oran",
    "Constantine",
    "Annaba"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "C’est la ville des ponts.",
    "C’est une ville côtière."
   ],
   "orale": "Alger est surnommée la Blanche.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-262",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Finlande ?",
   "bonne": "Helsinki",
   "faux": [
    "Turku",
    "Tampere",
    "Oslo"
   ],
   "explFaux": [
    "C’est l’ancienne capitale.",
    "C’est une grande ville de l’intérieur.",
    "Capitale de la Norvège."
   ],
   "orale": "Helsinki est au bord de la Baltique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-263",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Chine ?",
   "bonne": "Pékin",
   "faux": [
    "Shanghai",
    "Hong Kong",
    "Canton"
   ],
   "explFaux": [
    "C’est la grande métropole économique.",
    "C’est une région administrative spéciale.",
    "C’est une grande ville du sud."
   ],
   "orale": "La Cité interdite est à Pékin.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-264",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Inde ?",
   "bonne": "New Delhi",
   "faux": [
    "Bombay",
    "Calcutta",
    "Bangalore"
   ],
   "explFaux": [
    "C’est la capitale économique.",
    "Elle fut capitale sous les Britanniques.",
    "C’est un pôle technologique."
   ],
   "orale": "New Delhi est au nord du pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-265",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Mexique ?",
   "bonne": "Mexico",
   "faux": [
    "Guadalajara",
    "Cancún",
    "Monterrey"
   ],
   "explFaux": [
    "C’est une grande ville de l’ouest.",
    "C’est une station balnéaire.",
    "C’est une ville industrielle."
   ],
   "orale": "Mexico est située en altitude.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-266",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Brésil ?",
   "bonne": "Brasilia",
   "faux": [
    "Rio de Janeiro",
    "São Paulo",
    "Salvador"
   ],
   "explFaux": [
    "Elle l’était jusqu’en 1960.",
    "C’est la plus grande ville.",
    "Elle fut la première capitale."
   ],
   "orale": "Brasilia a été construite pour cela.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-267",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se trouve le célèbre Opéra en forme de voiles ?",
   "bonne": "L’Australie",
   "faux": [
    "La Nouvelle-Zélande",
    "Le Canada",
    "Le Japon"
   ],
   "explFaux": [
    "L’Opéra de Sydney n’y est pas.",
    "Il n’y est pas.",
    "Il n’y est pas."
   ],
   "orale": "C’est l’Opéra de Sydney.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-268",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le principal fleuve de Rome ?",
   "bonne": "Le Tibre",
   "faux": [
    "L’Arno",
    "Le Pô",
    "L’Adige"
   ],
   "explFaux": [
    "Il traverse Florence.",
    "Il coule au nord.",
    "Il traverse Vérone."
   ],
   "orale": "Rome s’est développée au bord du Tibre.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-269",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel fleuve traverse Florence ?",
   "bonne": "L’Arno",
   "faux": [
    "Le Tibre",
    "Le Pô",
    "Le Rhône"
   ],
   "explFaux": [
    "Il traverse Rome.",
    "Il passe à Turin.",
    "Il est en France et en Suisse."
   ],
   "orale": "Le Ponte Vecchio enjambe l’Arno.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-270",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays partage la péninsule Ibérique avec l’Espagne ?",
   "bonne": "Le Portugal",
   "faux": [
    "L’Italie",
    "La Grèce",
    "La Suisse"
   ],
   "explFaux": [
    "Elle occupe une autre péninsule.",
    "Elle est dans les Balkans.",
    "Elle n’a pas de mer."
   ],
   "orale": "Andorre et Gibraltar sont aussi dans les environs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-271",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel pays se trouve au nord des États-Unis ?",
   "bonne": "Le Canada",
   "faux": [
    "Le Mexique",
    "Cuba",
    "Le Groenland"
   ],
   "explFaux": [
    "Il est au sud.",
    "C’est une île au sud-est.",
    "C’est un territoire sans frontière terrestre avec eux."
   ],
   "orale": "La frontière est très longue.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-272",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle île est au sud de l’Italie, près de la pointe de la botte ?",
   "bonne": "La Sicile",
   "faux": [
    "La Corse",
    "La Sardaigne",
    "La Crète"
   ],
   "explFaux": [
    "Elle est plus au nord-ouest.",
    "Elle est à l’ouest.",
    "Elle est grecque."
   ],
   "orale": "La Sicile abrite l’Etna.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-273",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle grande île grecque abrite le palais de Cnossos ?",
   "bonne": "La Crète",
   "faux": [
    "Rhodes",
    "Chypre",
    "Santorin"
   ],
   "explFaux": [
    "Elle est connue pour son colosse antique.",
    "C’est un autre État.",
    "C’est une petite île volcanique."
   ],
   "orale": "Cnossos est lié au Minotaure.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-274",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays est traversé par le Nil avant d’arriver à la Méditerranée ?",
   "bonne": "L’Égypte",
   "faux": [
    "La Libye",
    "La Jordanie",
    "Le Maroc"
   ],
   "explFaux": [
    "Le Nil n’y coule pas.",
    "Le Nil n’y coule pas.",
    "Le Nil n’y coule pas."
   ],
   "orale": "Le delta du Nil est au nord de l’Égypte.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-275",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle la chaîne qui marque une limite entre Europe et Asie en Russie ?",
   "bonne": "L’Oural",
   "faux": [
    "Les Carpates",
    "Les Balkans",
    "L’Altaï"
   ],
   "explFaux": [
    "Elles sont en Europe centrale.",
    "Ils sont en Europe du Sud-Est.",
    "Il est en Asie centrale."
   ],
   "orale": "L’Oural court du nord au sud.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-276",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le fleuve le plus long d’Europe ?",
   "bonne": "La Volga",
   "faux": [
    "Le Danube",
    "Le Rhin",
    "La Loire"
   ],
   "explFaux": [
    "Il est deuxième.",
    "Il est bien plus court.",
    "Elle est bien plus courte."
   ],
   "orale": "La Volga coule en Russie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-277",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville se trouve le Parthénon ?",
   "bonne": "Athènes",
   "faux": [
    "Rome",
    "Sparte",
    "Istanbul"
   ],
   "explFaux": [
    "Elle a le Colisée.",
    "Le Parthénon n’y est pas.",
    "Elle a Sainte-Sophie."
   ],
   "orale": "Le Parthénon domine l’Acropole.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-278",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Sur quel continent se trouve le Sénégal ?",
   "bonne": "L’Afrique",
   "faux": [
    "L’Asie",
    "L’Amérique du Sud",
    "L’Océanie"
   ],
   "explFaux": [
    "Le Sénégal n’y est pas.",
    "Il est de l’autre côté de l’Atlantique.",
    "Il n’y est pas."
   ],
   "orale": "Le Sénégal est en Afrique de l’Ouest.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-279",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle mer sépare l’Europe de l’Afrique ?",
   "bonne": "La Méditerranée",
   "faux": [
    "La mer Rouge",
    "La mer Noire",
    "La mer Baltique"
   ],
   "explFaux": [
    "Elle sépare l’Afrique de l’Arabie.",
    "Elle est entre Europe et Asie.",
    "Elle est au nord de l’Europe."
   ],
   "orale": "Elle communique avec l’Atlantique à Gibraltar.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-280",
   "theme": "TH_CLA_GEO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays nordique est surnommé le pays des mille lacs ?",
   "bonne": "La Finlande",
   "faux": [
    "La Norvège",
    "Le Danemark",
    "L’Islande"
   ],
   "explFaux": [
    "Elle est connue pour ses fjords.",
    "Il est connu pour ses îles.",
    "Elle est connue pour ses volcans."
   ],
   "orale": "La Finlande compte bien plus de mille lacs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-281",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Serbie ?",
   "bonne": "Belgrade",
   "faux": [
    "Novi Sad",
    "Sarajevo",
    "Skopje"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "Capitale de la Bosnie-Herzégovine.",
    "Capitale de la Macédoine du Nord."
   ],
   "orale": "Belgrade est au confluent de la Save et du Danube.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-282",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Albanie ?",
   "bonne": "Tirana",
   "faux": [
    "Durrës",
    "Pristina",
    "Podgorica"
   ],
   "explFaux": [
    "C’est le grand port.",
    "Capitale du Kosovo.",
    "Capitale du Monténégro."
   ],
   "orale": "Tirana a des façades très colorées.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-283",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Estonie ?",
   "bonne": "Tallinn",
   "faux": [
    "Tartu",
    "Riga",
    "Vilnius"
   ],
   "explFaux": [
    "C’est la ville universitaire.",
    "Capitale de la Lettonie.",
    "Capitale de la Lituanie."
   ],
   "orale": "La vieille ville de Tallinn est médiévale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-284",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Lituanie ?",
   "bonne": "Vilnius",
   "faux": [
    "Kaunas",
    "Riga",
    "Minsk"
   ],
   "explFaux": [
    "C’est la deuxième ville.",
    "Capitale de la Lettonie.",
    "Capitale de la Biélorussie."
   ],
   "orale": "Vilnius est la plus au sud des capitales baltes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-285",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Sur quelle île indonésienne se trouve la ville de Jakarta ?",
   "bonne": "Java",
   "faux": [
    "Bornéo",
    "Sumatra",
    "Bali"
   ],
   "explFaux": [
    "La future capitale Nusantara y est construite.",
    "Jakarta n’y est pas.",
    "C’est une île plus à l’est."
   ],
   "orale": "Jakarta est sur l’île de Java.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-286",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Liban ?",
   "bonne": "Beyrouth",
   "faux": [
    "Tripoli",
    "Damas",
    "Amman"
   ],
   "explFaux": [
    "C’est une ville du nord du Liban, pas la capitale.",
    "Capitale de la Syrie.",
    "Capitale de la Jordanie."
   ],
   "orale": "Beyrouth est au bord de la Méditerranée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-287",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Irak ?",
   "bonne": "Bagdad",
   "faux": [
    "Bassorah",
    "Mossoul",
    "Téhéran"
   ],
   "explFaux": [
    "C’est le grand port du sud.",
    "C’est une ville du nord.",
    "Capitale de l’Iran."
   ],
   "orale": "Bagdad est traversée par le Tigre.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-288",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de l’Arabie saoudite ?",
   "bonne": "Riyad",
   "faux": [
    "La Mecque",
    "Djeddah",
    "Médine"
   ],
   "explFaux": [
    "C’est la ville sainte.",
    "C’est le grand port.",
    "C’est une ville sainte."
   ],
   "orale": "Riyad est au centre du pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-289",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale du Venezuela ?",
   "bonne": "Caracas",
   "faux": [
    "Maracaibo",
    "Valencia",
    "Bogota"
   ],
   "explFaux": [
    "C’est la ville pétrolière.",
    "C’est une grande ville.",
    "Capitale de la Colombie."
   ],
   "orale": "Caracas est dans une vallée près de la mer.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-290",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Nigeria ?",
   "bonne": "Abuja",
   "faux": [
    "Lagos",
    "Kano",
    "Accra"
   ],
   "explFaux": [
    "C’est la plus grande ville et l’ancienne capitale.",
    "C’est une ville du nord.",
    "Capitale du Ghana."
   ],
   "orale": "Abuja est au centre du pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-291",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a la plus grande population d’Afrique ?",
   "bonne": "Le Nigeria",
   "faux": [
    "L’Égypte",
    "L’Éthiopie",
    "L’Afrique du Sud"
   ],
   "explFaux": [
    "Elle est moins peuplée.",
    "Elle est moins peuplée.",
    "Elle est bien moins peuplée."
   ],
   "orale": "Le Nigeria dépasse 200 millions d’habitants.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-292",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le point le plus bas des terres émergées ?",
   "bonne": "Les rives de la mer Morte",
   "faux": [
    "La vallée de la Mort",
    "La dépression de Qattara",
    "La Camargue"
   ],
   "explFaux": [
    "Elle est moins basse.",
    "Elle est moins basse.",
    "Elle est proche du niveau de la mer."
   ],
   "orale": "La mer Morte est à plus de 400 mètres sous la mer.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-293",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la fosse océanique la plus profonde ?",
   "bonne": "La fosse des Mariannes",
   "faux": [
    "La fosse de Porto Rico",
    "La fosse de Java",
    "La fosse des Tonga"
   ],
   "explFaux": [
    "C’est la plus profonde de l’Atlantique.",
    "Elle est dans l’océan Indien.",
    "Elle est deuxième."
   ],
   "orale": "Elle approche 11 000 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-294",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle ligne imaginaire sert d’origine aux longitudes ?",
   "bonne": "Le méridien de Greenwich",
   "faux": [
    "L’équateur",
    "La ligne de changement de date",
    "Le tropique du Capricorne"
   ],
   "explFaux": [
    "Il sert aux latitudes.",
    "Elle est à l’opposé environ.",
    "C’est une latitude."
   ],
   "orale": "Il passe près de Londres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-295",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve le Grand Canyon ?",
   "bonne": "Les États-Unis",
   "faux": [
    "Le Mexique",
    "Le Canada",
    "L’Australie"
   ],
   "explFaux": [
    "Il a ses propres canyons.",
    "Il n’y est pas.",
    "Il n’y est pas."
   ],
   "orale": "Le Colorado l’a creusé.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-296",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays est formé d’un archipel de plus de 17 000 îles ?",
   "bonne": "L’Indonésie",
   "faux": [
    "Le Japon",
    "La Grèce",
    "Cuba"
   ],
   "explFaux": [
    "Il en compte aussi beaucoup, mais ce chiffre est celui d’un autre pays.",
    "Elle en compte bien moins.",
    "C’est une grande île avec des îlots."
   ],
   "orale": "L’Indonésie s’étend sur des milliers de kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-297",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle grande baie borde le Canada au nord-est, fermée par des détroits ?",
   "bonne": "La baie d’Hudson",
   "faux": [
    "Le golfe du Mexique",
    "La baie du Bengale",
    "Le golfe de Gascogne"
   ],
   "explFaux": [
    "Il est au sud des États-Unis.",
    "Elle est dans l’océan Indien.",
    "Il est entre France et Espagne."
   ],
   "orale": "Elle gèle en grande partie l’hiver.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-298",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel golfe borde la côte atlantique entre la France et l’Espagne ?",
   "bonne": "Le golfe de Gascogne",
   "faux": [
    "Le golfe du Lion",
    "Le golfe de Gênes",
    "Le golfe Persique"
   ],
   "explFaux": [
    "Il est en Méditerranée.",
    "Il est en Italie.",
    "Il est au Moyen-Orient."
   ],
   "orale": "Les anglophones l’appellent baie de Biscaye.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-299",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand lac d’Afrique par sa superficie ?",
   "bonne": "Le lac Victoria",
   "faux": [
    "Le lac Tanganyika",
    "Le lac Malawi",
    "Le lac Tchad"
   ],
   "explFaux": [
    "Il est plus profond mais moins étendu.",
    "Il est plus petit.",
    "Il s’est beaucoup réduit."
   ],
   "orale": "Le Victoria touche trois pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-300",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel petit pays est enclavé entre la France et l’Espagne ?",
   "bonne": "Andorre",
   "faux": [
    "Monaco",
    "Saint-Marin",
    "Le Liechtenstein"
   ],
   "explFaux": [
    "Il est sur la Côte d’Azur.",
    "Il est en Italie.",
    "Il est entre Suisse et Autriche."
   ],
   "orale": "Andorre est dans les Pyrénées.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-301",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Bosnie-Herzégovine ?",
   "bonne": "Sarajevo",
   "faux": [
    "Mostar",
    "Banja Luka",
    "Zagreb"
   ],
   "explFaux": [
    "Elle est célèbre pour son vieux pont.",
    "C’est la deuxième ville.",
    "Capitale de la Croatie."
   ],
   "orale": "Sarajevo a accueilli les Jeux d’hiver de 1984.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-302",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Géorgie ?",
   "bonne": "Tbilissi",
   "faux": [
    "Erevan",
    "Bakou",
    "Batoumi"
   ],
   "explFaux": [
    "Capitale de l’Arménie.",
    "Capitale de l’Azerbaïdjan.",
    "C’est une ville côtière."
   ],
   "orale": "Tbilissi est connue pour ses bains.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-303",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Arménie ?",
   "bonne": "Erevan",
   "faux": [
    "Tbilissi",
    "Bakou",
    "Gyumri"
   ],
   "explFaux": [
    "Capitale de la Géorgie.",
    "Capitale de l’Azerbaïdjan.",
    "C’est la deuxième ville."
   ],
   "orale": "Par temps clair, on y voit le mont Ararat.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-304",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Azerbaïdjan ?",
   "bonne": "Bakou",
   "faux": [
    "Gandja",
    "Erevan",
    "Achgabat"
   ],
   "explFaux": [
    "C’est une autre grande ville.",
    "Capitale de l’Arménie.",
    "Capitale du Turkménistan."
   ],
   "orale": "Bakou est au bord de la Caspienne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-305",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Qatar ?",
   "bonne": "Doha",
   "faux": [
    "Abou Dhabi",
    "Manama",
    "Mascate"
   ],
   "explFaux": [
    "Capitale des Émirats.",
    "Capitale de Bahreïn.",
    "Capitale d’Oman."
   ],
   "orale": "Doha a accueilli des matchs du Mondial 2022.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-306",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Pakistan ?",
   "bonne": "Islamabad",
   "faux": [
    "Karachi",
    "Lahore",
    "Kaboul"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est une ville culturelle.",
    "Capitale de l’Afghanistan."
   ],
   "orale": "Islamabad a été construite dans les années 1960.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-307",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Bangladesh ?",
   "bonne": "Dacca",
   "faux": [
    "Chittagong",
    "Calcutta",
    "Colombo"
   ],
   "explFaux": [
    "C’est le grand port.",
    "Elle est en Inde.",
    "Ville du Sri Lanka."
   ],
   "orale": "Dacca est très densément peuplée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-308",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la capitale de la Malaisie ?",
   "bonne": "Kuala Lumpur",
   "faux": [
    "Singapour",
    "George Town",
    "Bangkok"
   ],
   "explFaux": [
    "C’est un État distinct.",
    "Ville de l’île de Penang.",
    "Capitale de la Thaïlande."
   ],
   "orale": "Les tours Petronas y sont célèbres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-309",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Guatemala ?",
   "bonne": "Guatemala",
   "faux": [
    "Antigua",
    "Tegucigalpa",
    "Managua"
   ],
   "explFaux": [
    "C’est une ancienne capitale.",
    "Capitale du Honduras.",
    "Capitale du Nicaragua."
   ],
   "orale": "La ville porte le nom du pays.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-310",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Costa Rica ?",
   "bonne": "San José",
   "faux": [
    "San Juan",
    "San Salvador",
    "Panama"
   ],
   "explFaux": [
    "Capitale de Porto Rico.",
    "Capitale du Salvador.",
    "Capitale du Panama."
   ],
   "orale": "San José est dans une vallée centrale.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-311",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Jamaïque ?",
   "bonne": "Kingston",
   "faux": [
    "Montego Bay",
    "Nassau",
    "Bridgetown"
   ],
   "explFaux": [
    "C’est une ville touristique.",
    "Capitale des Bahamas.",
    "Capitale de la Barbade."
   ],
   "orale": "Kingston est la ville du reggae.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-312",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays partage l’île d’Hispaniola avec la République dominicaine ?",
   "bonne": "Haïti",
   "faux": [
    "Cuba",
    "La Jamaïque",
    "Porto Rico"
   ],
   "explFaux": [
    "C’est une autre île.",
    "C’est une autre île.",
    "C’est une autre île."
   ],
   "orale": "L’île est divisée en deux États.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-313",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la République démocratique du Congo ?",
   "bonne": "Kinshasa",
   "faux": [
    "Brazzaville",
    "Lubumbashi",
    "Luanda"
   ],
   "explFaux": [
    "C’est la capitale de la République du Congo.",
    "C’est une grande ville du sud.",
    "Capitale de l’Angola."
   ],
   "orale": "Kinshasa fait face à Brazzaville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-314",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de Madagascar ?",
   "bonne": "Antananarivo",
   "faux": [
    "Toamasina",
    "Port-Louis",
    "Moroni"
   ],
   "explFaux": [
    "C’est le grand port.",
    "Capitale de Maurice.",
    "Capitale des Comores."
   ],
   "orale": "On l’appelle souvent Tana.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-315",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale du Mali ?",
   "bonne": "Bamako",
   "faux": [
    "Tombouctou",
    "Niamey",
    "Ouagadougou"
   ],
   "explFaux": [
    "C’est une ville historique.",
    "Capitale du Niger.",
    "Capitale du Burkina Faso."
   ],
   "orale": "Bamako est sur le fleuve Niger.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-316",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de l’Angola ?",
   "bonne": "Luanda",
   "faux": [
    "Huambo",
    "Maputo",
    "Windhoek"
   ],
   "explFaux": [
    "C’est une ville de l’intérieur.",
    "Capitale du Mozambique.",
    "Capitale de la Namibie."
   ],
   "orale": "Luanda est un port atlantique.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-317",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle est la capitale de la Namibie ?",
   "bonne": "Windhoek",
   "faux": [
    "Swakopmund",
    "Gaborone",
    "Harare"
   ],
   "explFaux": [
    "C’est une ville côtière.",
    "Capitale du Botswana.",
    "Capitale du Zimbabwe."
   ],
   "orale": "La Namibie a un passé colonial allemand.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-318",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel détroit relie la mer Noire à la mer de Marmara ?",
   "bonne": "Le Bosphore",
   "faux": [
    "Les Dardanelles",
    "Le détroit d’Ormuz",
    "Le détroit de Kertch"
   ],
   "explFaux": [
    "Elles relient Marmara à l’Égée.",
    "Il est dans le Golfe.",
    "Il relie la mer d’Azov."
   ],
   "orale": "Istanbul le borde.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-319",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel détroit à l’entrée du golfe Persique est stratégique pour le pétrole ?",
   "bonne": "Le détroit d’Ormuz",
   "faux": [
    "Le détroit de Bab-el-Mandeb",
    "Le détroit de Malacca",
    "Le détroit de Gibraltar"
   ],
   "explFaux": [
    "Il est à l’entrée de la mer Rouge.",
    "Il est en Asie du Sud-Est.",
    "Il est à l’entrée de la Méditerranée."
   ],
   "orale": "Il borde l’Iran et Oman.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-320",
   "theme": "TH_CLA_GEO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle région polaire est un continent recouvert de glace ?",
   "bonne": "L’Antarctique",
   "faux": [
    "L’Arctique",
    "Le Groenland",
    "La Sibérie"
   ],
   "explFaux": [
    "C’est surtout un océan couvert de banquise.",
    "C’est une île.",
    "C’est une région d’Asie."
   ],
   "orale": "L’Antarctique entoure le pôle Sud.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-321",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture du Cantal ?",
   "bonne": "Aurillac",
   "faux": [
    "Saint-Flour",
    "Mauriac",
    "Tulle"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture.",
    "Préfecture de la Corrèze."
   ],
   "orale": "Aurillac est connue pour son festival de rue.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-322",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de la Haute-Marne ?",
   "bonne": "Chaumont",
   "faux": [
    "Saint-Dizier",
    "Langres",
    "Bar-le-Duc"
   ],
   "explFaux": [
    "C’est la ville la plus peuplée.",
    "C’est une ville fortifiée.",
    "Préfecture de la Meuse."
   ],
   "orale": "Chaumont a un célèbre viaduc.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-323",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de l’Aisne ?",
   "bonne": "Laon",
   "faux": [
    "Saint-Quentin",
    "Soissons",
    "Beauvais"
   ],
   "explFaux": [
    "C’est la plus grande ville.",
    "C’est une sous-préfecture.",
    "Préfecture de l’Oise."
   ],
   "orale": "Laon est perchée sur une butte.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-324",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de la Meurthe-et-Moselle ?",
   "bonne": "Nancy",
   "faux": [
    "Metz",
    "Lunéville",
    "Toul"
   ],
   "explFaux": [
    "Préfecture de la Moselle.",
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture."
   ],
   "orale": "La place Stanislas est à Nancy.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-325",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture du Gers ?",
   "bonne": "Auch",
   "faux": [
    "Condom",
    "Mirande",
    "Agen"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture.",
    "Préfecture du Lot-et-Garonne."
   ],
   "orale": "D’Artagnan a sa statue à Auch.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-326",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture du Lot ?",
   "bonne": "Cahors",
   "faux": [
    "Figeac",
    "Gourdon",
    "Montauban"
   ],
   "explFaux": [
    "C’est une sous-préfecture.",
    "C’est une sous-préfecture.",
    "Préfecture du Tarn-et-Garonne."
   ],
   "orale": "Le pont Valentré est à Cahors.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-327",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la préfecture de l’Ariège ?",
   "bonne": "Foix",
   "faux": [
    "Pamiers",
    "Saint-Girons",
    "Tarbes"
   ],
   "explFaux": [
    "C’est la ville la plus peuplée.",
    "C’est une sous-préfecture.",
    "Préfecture des Hautes-Pyrénées."
   ],
   "orale": "Le château de Foix domine la ville.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-328",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel département porte le numéro 29 ?",
   "bonne": "Le Finistère",
   "faux": [
    "Les Côtes-d’Armor",
    "Le Morbihan",
    "L’Ille-et-Vilaine"
   ],
   "explFaux": [
    "C’est le 22.",
    "C’est le 56.",
    "C’est le 35."
   ],
   "orale": "Le Finistère est à la pointe de la Bretagne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-329",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel département porte le numéro 13 ?",
   "bonne": "Les Bouches-du-Rhône",
   "faux": [
    "Le Var",
    "Le Vaucluse",
    "Le Gard"
   ],
   "explFaux": [
    "C’est le 83.",
    "C’est le 84.",
    "C’est le 30."
   ],
   "orale": "Marseille est sa préfecture.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-330",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le point culminant des Vosges ?",
   "bonne": "Le Grand Ballon",
   "faux": [
    "Le Hohneck",
    "Le Ballon d’Alsace",
    "Le Donon"
   ],
   "explFaux": [
    "Il est un peu plus bas.",
    "Il est plus bas.",
    "Il est plus bas."
   ],
   "orale": "Il dépasse 1 400 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-331",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sommet des Pyrénées françaises est entièrement en France et culmine près de 3 300 m ?",
   "bonne": "Le Vignemale",
   "faux": [
    "L’Aneto",
    "Le Canigou",
    "Le pic du Midi de Bigorre"
   ],
   "explFaux": [
    "Il est en Espagne.",
    "Il est bien moins haut.",
    "Il est moins haut."
   ],
   "orale": "La Pique Longue est son sommet.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-332",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel parc national français abrite des calanques près de Marseille ?",
   "bonne": "Le parc des Calanques",
   "faux": [
    "Le Mercantour",
    "Port-Cros",
    "La Vanoise"
   ],
   "explFaux": [
    "Il est dans les Alpes du Sud.",
    "Il est autour d’îles varoises.",
    "Elle est en Savoie."
   ],
   "orale": "Créé en 2012.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-333",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel fut le premier parc national créé en France, en 1963 ?",
   "bonne": "La Vanoise",
   "faux": [
    "Les Écrins",
    "Les Cévennes",
    "Le Mercantour"
   ],
   "explFaux": [
    "Il date de 1973.",
    "Il date de 1970.",
    "Il date de 1979."
   ],
   "orale": "Il est en Savoie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-334",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel marais de Charente-Maritime et Vendée est surnommé la « Venise verte » ?",
   "bonne": "Le Marais poitevin",
   "faux": [
    "La Brière",
    "La Sologne",
    "La Dombes"
   ],
   "explFaux": [
    "Elle est près de Saint-Nazaire.",
    "C’est une région d’étangs.",
    "Elle est dans l’Ain."
   ],
   "orale": "On s’y promène en barque.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-335",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle région d’étangs de l’Ain est réputée pour les oiseaux ?",
   "bonne": "La Dombes",
   "faux": [
    "La Brenne",
    "La Sologne",
    "La Camargue"
   ],
   "explFaux": [
    "Elle est dans l’Indre.",
    "Elle est dans le Loir-et-Cher et environs.",
    "Elle est au delta du Rhône."
   ],
   "orale": "La Dombes compte plus de mille étangs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-336",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel delta du sud de la France abrite des flamants roses ?",
   "bonne": "La Camargue",
   "faux": [
    "La Crau",
    "Le Lauragais",
    "Le Roussillon"
   ],
   "explFaux": [
    "C’est une plaine caillouteuse.",
    "C’est une région agricole.",
    "C’est une plaine du sud-ouest méditerranéen."
   ],
   "orale": "Il est formé par le Rhône.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-337",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel fleuve forme l’estuaire de la Gironde avec la Garonne ?",
   "bonne": "La Dordogne",
   "faux": [
    "La Charente",
    "L’Adour",
    "Le Lot"
   ],
   "explFaux": [
    "Elle a son propre estuaire.",
    "Il se jette à Bayonne.",
    "C’est un affluent de la Garonne."
   ],
   "orale": "Les deux se rejoignent au bec d’Ambès.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-338",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle île est la plus grande des îles françaises d’Atlantique ?",
   "bonne": "Oléron",
   "faux": [
    "Ré",
    "Belle-Île",
    "Noirmoutier"
   ],
   "explFaux": [
    "Elle est plus petite.",
    "Elle est plus petite.",
    "Elle est plus petite."
   ],
   "orale": "Oléron est en Charente-Maritime.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-339",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel archipel français est situé près du Canada ?",
   "bonne": "Saint-Pierre-et-Miquelon",
   "faux": [
    "Wallis-et-Futuna",
    "Les Kerguelen",
    "Les Marquises"
   ],
   "explFaux": [
    "Il est dans le Pacifique.",
    "Elles sont dans l’océan Austral.",
    "Elles sont en Polynésie."
   ],
   "orale": "C’est au sud de Terre-Neuve.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-340",
   "theme": "TH_CLA_GEO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel chef-lieu est celui de la Martinique ?",
   "bonne": "Fort-de-France",
   "faux": [
    "Pointe-à-Pitre",
    "Basse-Terre",
    "Cayenne"
   ],
   "explFaux": [
    "C’est la grande ville de Guadeloupe.",
    "Préfecture de la Guadeloupe.",
    "Chef-lieu de la Guyane."
   ],
   "orale": "Fort-de-France a une grande baie.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-341",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville de la Creuse est célèbre pour ses tapisseries ?",
   "bonne": "Aubusson",
   "faux": [
    "Bayeux",
    "Beauvais",
    "Guéret"
   ],
   "explFaux": [
    "Elle est en Normandie, avec sa célèbre broderie.",
    "Elle a une manufacture, mais dans l’Oise.",
    "C’est la préfecture de la Creuse."
   ],
   "orale": "La tapisserie d’Aubusson est réputée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-342",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour ses couteaux dans le Puy-de-Dôme ?",
   "bonne": "Thiers",
   "faux": [
    "Vichy",
    "Ambert",
    "Riom"
   ],
   "explFaux": [
    "Elle est connue pour ses eaux.",
    "Elle est connue pour sa fourme.",
    "Elle n’est pas la capitale du couteau."
   ],
   "orale": "Thiers forge des lames depuis des siècles.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-343",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville d’Aveyron est associée à un couteau avec une abeille ?",
   "bonne": "Laguiole",
   "faux": [
    "Roquefort",
    "Millau",
    "Conques"
   ],
   "explFaux": [
    "On l’associe au fromage.",
    "On l’associe aux gants et au viaduc.",
    "On l’associe à son abbatiale."
   ],
   "orale": "Le village donne son nom au couteau.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-344",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel village aveyronnais est célèbre pour son fromage affiné en caves ?",
   "bonne": "Roquefort",
   "faux": [
    "Laguiole",
    "Cantal",
    "Saint-Nectaire"
   ],
   "explFaux": [
    "On y produit une tomme.",
    "C’est un département.",
    "Il est en Auvergne."
   ],
   "orale": "Le roquefort est au lait de brebis.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-345",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour ses santons avec la foire de décembre ?",
   "bonne": "Marseille",
   "faux": [
    "Bordeaux",
    "Brest",
    "Amiens"
   ],
   "explFaux": [
    "Ce n’est pas sa tradition.",
    "Ce n’est pas sa tradition.",
    "Ce n’est pas sa tradition."
   ],
   "orale": "La foire aux santons est ancienne.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-346",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Pour quel produit la ville vosgienne de Gérardmer est-elle connue ?",
   "bonne": "Le linge de maison",
   "faux": [
    "La porcelaine",
    "La dentelle",
    "Les parfums"
   ],
   "explFaux": [
    "Ce n’est pas sa spécialité.",
    "Ce n’est pas sa spécialité.",
    "Ce n’est pas sa spécialité."
   ],
   "orale": "Gérardmer est connue pour son linge et son lac.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-347",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville normande est célèbre pour ses tripes ?",
   "bonne": "Caen",
   "faux": [
    "Rouen",
    "Vire",
    "Honfleur"
   ],
   "explFaux": [
    "Elle est connue pour son canard.",
    "Elle est surtout connue pour l’andouille.",
    "Elle est connue pour son port."
   ],
   "orale": "Les tripes à la mode de Caen.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-348",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville du Sud-Ouest est connue pour son jambon ?",
   "bonne": "Bayonne",
   "faux": [
    "Toulouse",
    "Castelnaudary",
    "Agen"
   ],
   "explFaux": [
    "Elle est connue pour la saucisse.",
    "Elle est connue pour le cassoulet.",
    "Elle est connue pour les pruneaux."
   ],
   "orale": "Le jambon de Bayonne est réputé.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-349",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville est célèbre pour son cassoulet, entre Toulouse et Carcassonne ?",
   "bonne": "Castelnaudary",
   "faux": [
    "Albi",
    "Pamiers",
    "Moissac"
   ],
   "explFaux": [
    "Elle n’est pas sur ce trajet.",
    "Elle est en Ariège.",
    "Elle est connue pour son chasselas."
   ],
   "orale": "On y sert le cassoulet en cassole.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-350",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle cité fortifiée de l’Aude a de doubles remparts ?",
   "bonne": "Carcassonne",
   "faux": [
    "Aigues-Mortes",
    "Provins",
    "Saint-Malo"
   ],
   "explFaux": [
    "Elle est dans le Gard.",
    "Elle est en Seine-et-Marne.",
    "Elle est en Bretagne."
   ],
   "orale": "La cité est classée à l’Unesco.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-351",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville du Gard vit saint Louis partir pour la croisade ?",
   "bonne": "Aigues-Mortes",
   "faux": [
    "Nîmes",
    "Beaucaire",
    "Sommières"
   ],
   "explFaux": [
    "Elle n’est pas le port de départ.",
    "Elle est connue pour sa foire.",
    "Elle n’est pas un port."
   ],
   "orale": "Ses remparts sont bien conservés.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-352",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel rocher sacré du Lot accroche ses sanctuaires à la falaise ?",
   "bonne": "Rocamadour",
   "faux": [
    "Cordes-sur-Ciel",
    "Domme",
    "Les Baux"
   ],
   "explFaux": [
    "Elle est dans le Tarn.",
    "Elle est en Dordogne.",
    "Ils sont en Provence."
   ],
   "orale": "Rocamadour est un lieu de pèlerinage.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-353",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle abbaye perchée sur un îlot attire des foules en Normandie ?",
   "bonne": "Le Mont-Saint-Michel",
   "faux": [
    "Jumièges",
    "Fontevraud",
    "Sénanque"
   ],
   "explFaux": [
    "Elle est au bord de la Seine, en ruines.",
    "Elle est en Anjou.",
    "Elle est dans la lavande en Provence."
   ],
   "orale": "Les grandes marées l’entourent d’eau.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-354",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle abbaye de Provence est célèbre avec ses champs de lavande ?",
   "bonne": "Sénanque",
   "faux": [
    "Fontenay",
    "Cluny",
    "Royaumont"
   ],
   "explFaux": [
    "Elle est en Bourgogne.",
    "Elle est en Bourgogne.",
    "Elle est dans le Val-d’Oise."
   ],
   "orale": "Elle est près de Gordes.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-355",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle colline de Bourgogne porte une basilique sur le chemin de Compostelle ?",
   "bonne": "Vézelay",
   "faux": [
    "Solutré",
    "Sion-Vaudémont",
    "Fourvière"
   ],
   "explFaux": [
    "C’est une roche célèbre pour la préhistoire.",
    "Elle est en Lorraine.",
    "Elle est à Lyon."
   ],
   "orale": "La basilique Sainte-Madeleine y domine.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-356",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville est le point de départ célèbre de la voie du Puy vers Compostelle ?",
   "bonne": "Le Puy-en-Velay",
   "faux": [
    "Arles",
    "Tours",
    "Vézelay"
   ],
   "explFaux": [
    "C’est une autre voie.",
    "C’est une autre voie.",
    "C’est une autre voie."
   ],
   "orale": "La voie du Puy est très fréquentée.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-357",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel gouffre du Lot se visite en barque sur une rivière souterraine ?",
   "bonne": "Le gouffre de Padirac",
   "faux": [
    "L’aven Armand",
    "Les grottes de Bétharram",
    "La grotte Chauvet"
   ],
   "explFaux": [
    "Il est en Lozère et sans barque.",
    "Elles sont dans les Pyrénées.",
    "On visite sa réplique."
   ],
   "orale": "Padirac attire de nombreux visiteurs.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-358",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelles gorges profondes de Provence ont une eau vert émeraude ?",
   "bonne": "Les gorges du Verdon",
   "faux": [
    "Les gorges de l’Ardèche",
    "Les gorges du Tarn",
    "Les gorges de la Loire"
   ],
   "explFaux": [
    "Elles sont connues pour le Pont d’Arc.",
    "Elles sont en Lozère.",
    "Elles ne sont pas en Provence."
   ],
   "orale": "On les surnomme le grand canyon français.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-359",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle arche naturelle enjambe une rivière dans le sud-est ?",
   "bonne": "Le Pont d’Arc",
   "faux": [
    "Le pont du Gard",
    "L’aiguille d’Étretat",
    "La roche Percée de Biarritz"
   ],
   "explFaux": [
    "C’est un aqueduc construit.",
    "C’est un rocher en mer.",
    "Elle est au bord de l’océan."
   ],
   "orale": "Il est à l’entrée des gorges de l’Ardèche.",
   "detail": ""
  },
  {
   "id": "CLA-GEO-360",
   "theme": "TH_CLA_GEO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville alsacienne a un quartier surnommé la « Petite Venise » ?",
   "bonne": "Colmar",
   "faux": [
    "Mulhouse",
    "Sélestat",
    "Haguenau"
   ],
   "explFaux": [
    "Elle n’a pas ce quartier célèbre.",
    "Elle n’a pas ce quartier.",
    "Elle n’a pas ce quartier."
   ],
   "orale": "Les maisons à colombages bordent la Lauch.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-001",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui habitait dans les châteaux forts au Moyen Âge ?",
   "bonne": "Les seigneurs",
   "faux": [
    "Les astronautes",
    "Les dinosaures",
    "Les pompiers d’aujourd’hui"
   ],
   "explFaux": [
    "Il n’y avait pas de fusées à cette époque.",
    "Ils avaient disparu depuis très longtemps.",
    "Ce métier moderne n’existait pas ainsi."
   ],
   "orale": "Le seigneur vivait au château avec sa famille.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-002",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que portait un chevalier pour se protéger ?",
   "bonne": "Une armure",
   "faux": [
    "Un pyjama",
    "Un maillot de bain",
    "Une blouse de docteur"
   ],
   "explFaux": [
    "Un pyjama sert à dormir.",
    "Il ne protège pas des coups.",
    "Elle sert à soigner."
   ],
   "orale": "L’armure protégeait le corps au combat.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-003",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quels animaux géants ont vécu bien avant les humains ?",
   "bonne": "Les dinosaures",
   "faux": [
    "Les éléphants",
    "Les baleines",
    "Les girafes"
   ],
   "explFaux": [
    "Il y en a encore aujourd’hui.",
    "Elles vivent toujours dans les océans.",
    "Elles vivent toujours en Afrique."
   ],
   "orale": "Les grands dinosaures ont disparu il y a environ 66 millions d’années.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-004",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où les hommes préhistoriques s’abritaient-ils parfois ?",
   "bonne": "À l’entrée des grottes",
   "faux": [
    "Dans des gratte-ciel",
    "Dans des caravanes",
    "Dans des châteaux"
   ],
   "explFaux": [
    "Ils n’existaient pas encore.",
    "La roue n’était pas inventée.",
    "Les châteaux sont venus bien plus tard."
   ],
   "orale": "Ils utilisaient des grottes, des abris et des huttes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-005",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que les hommes préhistoriques ont appris à maîtriser ?",
   "bonne": "Le feu",
   "faux": [
    "L’électricité",
    "L’internet",
    "Le moteur"
   ],
   "explFaux": [
    "Elle est utilisée depuis peu dans l’histoire.",
    "C’est très récent.",
    "Il date de l’époque moderne."
   ],
   "orale": "Le feu servait à se chauffer et à cuire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-006",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui dirigeait un royaume ?",
   "bonne": "Le roi ou la reine",
   "faux": [
    "Le facteur",
    "Le boulanger",
    "Le jardinier"
   ],
   "explFaux": [
    "Il distribue le courrier.",
    "Il fait le pain.",
    "Il s’occupe des plantes."
   ],
   "orale": "Un royaume est dirigé par un roi ou une reine.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-007",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelait le chef des Gaulois qui affronta Jules César ?",
   "bonne": "Vercingétorix",
   "faux": [
    "Astérix",
    "Napoléon",
    "Charlemagne"
   ],
   "explFaux": [
    "C’est un héros de bande dessinée.",
    "Il a vécu bien plus tard.",
    "Il a vécu plusieurs siècles après."
   ],
   "orale": "Vercingétorix s’est rendu à Alésia.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-008",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que construisaient les Égyptiens pour certains de leurs pharaons ?",
   "bonne": "Des pyramides",
   "faux": [
    "Des igloos",
    "Des gares",
    "Des stades de football"
   ],
   "explFaux": [
    "Ce sont des abris de neige.",
    "Il n’y avait pas de trains.",
    "Le football moderne n’existait pas."
   ],
   "orale": "Les pyramides étaient des tombeaux.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-009",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelait-on les rois de l’Égypte ancienne ?",
   "bonne": "Les pharaons",
   "faux": [
    "Les tsars",
    "Les samouraïs",
    "Les vikings"
   ],
   "explFaux": [
    "C’était en Russie.",
    "C’étaient des guerriers japonais.",
    "C’étaient des navigateurs du Nord."
   ],
   "orale": "Le pharaon dirigeait l’Égypte.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-010",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi les chevaliers combattaient-ils souvent ?",
   "bonne": "Une épée",
   "faux": [
    "Une raquette",
    "Un parapluie",
    "Une cuillère"
   ],
   "explFaux": [
    "Elle sert au tennis.",
    "Il protège de la pluie.",
    "Elle sert à manger."
   ],
   "orale": "L’épée était l’arme typique du chevalier.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-011",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quoi se déplaçaient les chevaliers ?",
   "bonne": "Sur un cheval",
   "faux": [
    "À vélo",
    "En voiture",
    "En avion"
   ],
   "explFaux": [
    "Le vélo n’existait pas.",
    "La voiture n’existait pas.",
    "L’avion n’existait pas."
   ],
   "orale": "Le mot chevalier vient du cheval.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-012",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Qui étaient les Vikings ?",
   "bonne": "Des navigateurs venus du nord",
   "faux": [
    "Des bâtisseurs de pyramides",
    "Des empereurs de Chine",
    "Des cow-boys"
   ],
   "explFaux": [
    "C’étaient les Égyptiens.",
    "Ils vivaient très loin de la Chine.",
    "Les cow-boys sont bien plus récents."
   ],
   "orale": "Les Vikings venaient de Scandinavie.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-013",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment voyageait-on loin sur la mer autrefois ?",
   "bonne": "En bateau à voiles",
   "faux": [
    "En hélicoptère",
    "En métro",
    "En fusée"
   ],
   "explFaux": [
    "Il n’existait pas.",
    "Il n’existait pas.",
    "Elle sert à aller dans l’espace."
   ],
   "orale": "Le vent poussait les voiles.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-014",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Qui fut l’un des rois de France surnommé le Roi-Soleil ?",
   "bonne": "Louis XIV",
   "faux": [
    "Louis XVI",
    "Henri IV",
    "François Ier"
   ],
   "explFaux": [
    "Il régnait lors de la Révolution.",
    "On parle de lui pour la poule au pot.",
    "Il est lié à la Renaissance."
   ],
   "orale": "Louis XIV a fait agrandir Versailles.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-015",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle fête nationale célèbre-t-on le 14 juillet en France ?",
   "bonne": "La fête nationale",
   "faux": [
    "Noël",
    "Halloween",
    "Le Nouvel An"
   ],
   "explFaux": [
    "C’est le 25 décembre.",
    "C’est le 31 octobre.",
    "C’est le 1er janvier."
   ],
   "orale": "On fête le 14 juillet avec défilé et feux d’artifice.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-016",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi écrivait-on souvent autrefois avant le stylo ?",
   "bonne": "Une plume",
   "faux": [
    "Un clavier",
    "Une tablette tactile",
    "Un téléphone portable"
   ],
   "explFaux": [
    "Il est moderne.",
    "Elle est très récente.",
    "Il est récent."
   ],
   "orale": "On trempait la plume dans l’encre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-017",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un musée d’histoire montre ?",
   "bonne": "Des objets du passé",
   "faux": [
    "Des inventions du futur",
    "Seulement des jouets neufs",
    "Des légumes à vendre"
   ],
   "explFaux": [
    "Le futur n’existe pas encore.",
    "Ils ne racontent pas le passé.",
    "C’est un marché."
   ],
   "orale": "Les objets anciens racontent comment on vivait.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-018",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans les grottes de quel site voit-on des peintures préhistoriques célèbres ?",
   "bonne": "Lascaux",
   "faux": [
    "Versailles",
    "Carnac",
    "Alésia"
   ],
   "explFaux": [
    "C’est un château.",
    "On y voit des menhirs alignés.",
    "C’est un site de bataille gauloise."
   ],
   "orale": "Lascaux est en Dordogne.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-019",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier homme à marcher sur la Lune ?",
   "bonne": "Neil Armstrong",
   "faux": [
    "Christophe Colomb",
    "Youri Gagarine",
    "Thomas Pesquet"
   ],
   "explFaux": [
    "Il a navigué vers l’Amérique.",
    "Il fut le premier dans l’espace.",
    "Cet astronaute français n’a pas marché sur la Lune."
   ],
   "orale": "Neil Armstrong y a marché en 1969.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-020",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui travaillait la terre au Moyen Âge ?",
   "bonne": "Les paysans",
   "faux": [
    "Les informaticiens",
    "Les pilotes",
    "Les cinéastes"
   ],
   "explFaux": [
    "Ce métier n’existait pas.",
    "Il n’y avait pas d’avions.",
    "Le cinéma n’existait pas."
   ],
   "orale": "La plupart des gens étaient des paysans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-021",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "En quelle année a commencé la Révolution française ?",
   "bonne": "1789",
   "faux": [
    "1515",
    "1914",
    "1492"
   ],
   "explFaux": [
    "C’est la bataille de Marignan.",
    "C’est le début de la Première Guerre mondiale.",
    "C’est le voyage de Christophe Colomb."
   ],
   "orale": "La prise de la Bastille date de 1789.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-022",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a atteint l’Amérique en 1492 pour le compte de l’Espagne ?",
   "bonne": "Christophe Colomb",
   "faux": [
    "Magellan",
    "Marco Polo",
    "Vasco de Gama"
   ],
   "explFaux": [
    "Son expédition a fait le tour du monde plus tard.",
    "Il a voyagé en Asie.",
    "Il a rejoint l’Inde."
   ],
   "orale": "Colomb a traversé l’Atlantique en 1492.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-023",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel roi des Francs fut couronné empereur en l’an 800 ?",
   "bonne": "Charlemagne",
   "faux": [
    "Clovis",
    "Hugues Capet",
    "Saint Louis"
   ],
   "explFaux": [
    "Il a vécu environ trois siècles plus tôt.",
    "Il fut roi en 987.",
    "Il régna au 13e siècle."
   ],
   "orale": "Charlemagne fut couronné à Rome à Noël 800.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-024",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle prison parisienne fut prise le 14 juillet 1789 ?",
   "bonne": "La Bastille",
   "faux": [
    "La Conciergerie",
    "Le château d’If",
    "La Santé"
   ],
   "explFaux": [
    "Elle servit sous la Terreur.",
    "Il est à Marseille.",
    "Elle fut construite au 19e siècle."
   ],
   "orale": "La prise de la Bastille est un symbole de la Révolution.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-025",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier empereur des Français ?",
   "bonne": "Napoléon Bonaparte",
   "faux": [
    "Napoléon III",
    "Louis XVI",
    "Charles de Gaulle"
   ],
   "explFaux": [
    "Il fut le second empereur.",
    "Il était roi.",
    "Il fut président."
   ],
   "orale": "Napoléon fut sacré en 1804.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-026",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "En quelle année a commencé la Première Guerre mondiale ?",
   "bonne": "1914",
   "faux": [
    "1939",
    "1870",
    "1918"
   ],
   "explFaux": [
    "C’est le début de la Seconde.",
    "C’est la guerre franco-prussienne.",
    "C’est la fin de la Première."
   ],
   "orale": "La guerre a duré de 1914 à 1918.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-027",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel jour commémore l’armistice de 1918 en France ?",
   "bonne": "Le 11 novembre",
   "faux": [
    "Le 8 mai",
    "Le 14 juillet",
    "Le 1er mai"
   ],
   "explFaux": [
    "Il marque la victoire de 1945.",
    "C’est la fête nationale.",
    "C’est la fête du Travail."
   ],
   "orale": "L’armistice a été signé le 11 novembre 1918.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-028",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle jeune femme a aidé à libérer Orléans en 1429 ?",
   "bonne": "Jeanne d’Arc",
   "faux": [
    "Marie-Antoinette",
    "Catherine de Médicis",
    "Aliénor d’Aquitaine"
   ],
   "explFaux": [
    "Elle vécut au 18e siècle.",
    "Elle vécut au 16e siècle.",
    "Elle vécut au 12e siècle."
   ],
   "orale": "Jeanne d’Arc a fait lever le siège d’Orléans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-029",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel peuple de l’Antiquité a construit le Colisée ?",
   "bonne": "Les Romains",
   "faux": [
    "Les Grecs",
    "Les Égyptiens",
    "Les Gaulois"
   ],
   "explFaux": [
    "Ils ont bâti le Parthénon.",
    "Ils ont bâti les pyramides.",
    "Ils n’ont pas construit ce monument."
   ],
   "orale": "Le Colisée fut inauguré vers l’an 80.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-030",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelait l’écriture de l’Égypte ancienne faite de signes dessinés ?",
   "bonne": "Les hiéroglyphes",
   "faux": [
    "L’alphabet latin",
    "Le braille",
    "Le morse"
   ],
   "explFaux": [
    "C’est le nôtre.",
    "Il est destiné à la lecture tactile.",
    "Il sert à transmettre des signaux."
   ],
   "orale": "Champollion les a déchiffrés en 1822.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-031",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel inventeur a mis au point l’imprimerie à caractères mobiles en Europe ?",
   "bonne": "Gutenberg",
   "faux": [
    "Edison",
    "Pasteur",
    "Léonard de Vinci"
   ],
   "explFaux": [
    "Il est connu pour l’ampoule.",
    "Il est connu pour la vaccination contre la rage.",
    "Il n’a pas inventé ce procédé."
   ],
   "orale": "Gutenberg travaillait à Mayence vers 1450.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-032",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel roi de France est lié à la victoire de Marignan en 1515 ?",
   "bonne": "François Ier",
   "faux": [
    "Louis XIV",
    "Henri IV",
    "Louis XI"
   ],
   "explFaux": [
    "Il naquit plus d’un siècle après.",
    "Il naquit en 1553.",
    "Il mourut en 1483."
   ],
   "orale": "Marignan eut lieu la première année de son règne.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-033",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel mur séparait une ville allemande jusqu’en 1989 ?",
   "bonne": "Le mur de Berlin",
   "faux": [
    "La Grande Muraille",
    "Le mur d’Hadrien",
    "La ligne Maginot"
   ],
   "explFaux": [
    "Elle est en Chine.",
    "Il est en Grande-Bretagne.",
    "Ce sont des fortifications françaises."
   ],
   "orale": "Le mur de Berlin est tombé en novembre 1989.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-034",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle civilisation a inventé les Jeux olympiques antiques ?",
   "bonne": "La Grèce antique",
   "faux": [
    "Rome",
    "L’Égypte",
    "La Perse"
   ],
   "explFaux": [
    "Les Romains sont venus ensuite dans l’histoire des Jeux.",
    "Ils n’y sont pas nés.",
    "Ils n’y sont pas nés."
   ],
   "orale": "Ils se tenaient à Olympie.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-035",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a mis au point le premier vaccin contre la rage ?",
   "bonne": "Louis Pasteur",
   "faux": [
    "Marie Curie",
    "Alexander Fleming",
    "Gustave Eiffel"
   ],
   "explFaux": [
    "Elle a étudié la radioactivité.",
    "Il a découvert la pénicilline.",
    "Il était ingénieur."
   ],
   "orale": "Pasteur a soigné Joseph Meister en 1885.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-036",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel était le nom de la route commerciale entre la Chine et l’Europe ?",
   "bonne": "La route de la soie",
   "faux": [
    "La route du rhum",
    "La route 66",
    "La voie Appienne"
   ],
   "explFaux": [
    "C’est une course à la voile.",
    "Elle est aux États-Unis.",
    "C’est une route romaine."
   ],
   "orale": "On y échangeait soie, épices et idées.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-037",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui fut la dernière reine de France avant la chute de la monarchie en 1792 ?",
   "bonne": "Marie-Antoinette",
   "faux": [
    "Catherine de Médicis",
    "Anne d’Autriche",
    "Marie de Médicis"
   ],
   "explFaux": [
    "Elle vécut au 16e siècle.",
    "Elle était la mère de Louis XIV.",
    "Elle était la femme d’Henri IV."
   ],
   "orale": "Marie-Antoinette était l’épouse de Louis XVI.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-038",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la période avant l’invention de l’écriture ?",
   "bonne": "La Préhistoire",
   "faux": [
    "L’Antiquité",
    "Le Moyen Âge",
    "La Renaissance"
   ],
   "explFaux": [
    "Elle commence avec l’écriture.",
    "Il vient après l’Antiquité.",
    "Elle est bien plus tardive."
   ],
   "orale": "L’écriture marque le début de l’Histoire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-039",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel navigateur a lancé la première expédition qui fit le tour du monde ?",
   "bonne": "Magellan",
   "faux": [
    "Colomb",
    "Jacques Cartier",
    "James Cook"
   ],
   "explFaux": [
    "Il n’a pas fait le tour du monde.",
    "Il a exploré le Canada.",
    "Il vécut au 18e siècle."
   ],
   "orale": "Magellan mourut en route, Elcano termina le voyage.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-040",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel chef militaire a franchi les Alpes avec des éléphants ?",
   "bonne": "Hannibal",
   "faux": [
    "Jules César",
    "Attila",
    "Alexandre le Grand"
   ],
   "explFaux": [
    "Il n’est pas connu pour cet exploit.",
    "Il dirigeait les Huns.",
    "Ses campagnes allaient vers l’Orient."
   ],
   "orale": "Hannibal venait de Carthage.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-041",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année Napoléon a-t-il été vaincu à Waterloo ?",
   "bonne": "1815",
   "faux": [
    "1805",
    "1812",
    "1821"
   ],
   "explFaux": [
    "C’est la victoire d’Austerlitz.",
    "C’est la campagne de Russie.",
    "C’est l’année de sa mort."
   ],
   "orale": "Waterloo est en Belgique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-042",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel événement déclencha l’entrée des États-Unis dans la Seconde Guerre mondiale ?",
   "bonne": "L’attaque de Pearl Harbor",
   "faux": [
    "Le débarquement de Normandie",
    "L’invasion de la Pologne",
    "La bataille de Stalingrad"
   ],
   "explFaux": [
    "Il eut lieu en 1944.",
    "Elle déclencha la guerre en Europe en 1939.",
    "Elle opposa Allemands et Soviétiques."
   ],
   "orale": "L’attaque eut lieu en décembre 1941.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-043",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "À quelle date eut lieu le débarquement de Normandie ?",
   "bonne": "Le 6 juin 1944",
   "faux": [
    "Le 8 mai 1945",
    "Le 18 juin 1940",
    "Le 25 août 1944"
   ],
   "explFaux": [
    "C’est la capitulation allemande.",
    "C’est l’appel du général de Gaulle.",
    "C’est la libération de Paris."
   ],
   "orale": "On l’appelle le Jour J.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-044",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui lança un appel à continuer le combat le 18 juin 1940 ?",
   "bonne": "Charles de Gaulle",
   "faux": [
    "Philippe Pétain",
    "Jean Moulin",
    "Winston Churchill"
   ],
   "explFaux": [
    "Il demanda l’arrêt des combats.",
    "Il unifia la Résistance plus tard.",
    "Il dirigeait le Royaume-Uni."
   ],
   "orale": "L’appel fut diffusé par la BBC.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-045",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle loi de 1905 concerne les rapports entre l’État et les religions ?",
   "bonne": "La séparation des Églises et de l’État",
   "faux": [
    "La loi Jules Ferry sur l’école",
    "L’abolition de la peine de mort",
    "Le droit de vote des femmes"
   ],
   "explFaux": [
    "Elle date des années 1880.",
    "Elle date de 1981.",
    "Il date de 1944."
   ],
   "orale": "Cette loi est un pilier de la laïcité.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-046",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année les Françaises ont-elles obtenu le droit de vote ?",
   "bonne": "1944",
   "faux": [
    "1789",
    "1936",
    "1968"
   ],
   "explFaux": [
    "Les femmes n’ont pas obtenu le vote alors.",
    "Des femmes entrèrent au gouvernement, sans droit de vote.",
    "C’est plus de vingt ans trop tard."
   ],
   "orale": "Elles ont voté pour la première fois en 1945.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-047",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a aboli définitivement l’esclavage dans les colonies françaises en 1848 ?",
   "bonne": "La Deuxième République",
   "faux": [
    "Napoléon Ier",
    "Louis XIV",
    "La Troisième République"
   ],
   "explFaux": [
    "Il l’avait rétabli en 1802.",
    "Le Code noir date de son règne.",
    "Elle commence en 1870."
   ],
   "orale": "Victor Schœlcher a porté ce décret.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-048",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle bataille de 1916 est devenue le symbole de la Grande Guerre en France ?",
   "bonne": "Verdun",
   "faux": [
    "Austerlitz",
    "Azincourt",
    "Diên Biên Phu"
   ],
   "explFaux": [
    "C’est une bataille de Napoléon.",
    "Elle date de 1415.",
    "Elle date de 1954."
   ],
   "orale": "La bataille de Verdun a duré dix mois.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-049",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la confrontation entre les États-Unis et l’URSS après 1945 ?",
   "bonne": "La guerre froide",
   "faux": [
    "La guerre de Cent Ans",
    "La guerre de Sécession",
    "La guerre éclair"
   ],
   "explFaux": [
    "Elle opposa France et Angleterre.",
    "Elle divisa les États-Unis au 19e siècle.",
    "C’est une tactique militaire."
   ],
   "orale": "Les deux blocs ne se sont pas combattus directement.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-050",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel empire avait pour capitale Constantinople jusqu’en 1453 ?",
   "bonne": "L’Empire byzantin",
   "faux": [
    "L’Empire aztèque",
    "L’Empire mongol",
    "L’Empire carolingien"
   ],
   "explFaux": [
    "Sa capitale était Tenochtitlan.",
    "Constantinople n’était pas sa capitale.",
    "Son centre était à Aix-la-Chapelle."
   ],
   "orale": "Les Ottomans ont pris la ville en 1453.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-051",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier président des États-Unis ?",
   "bonne": "George Washington",
   "faux": [
    "Abraham Lincoln",
    "Thomas Jefferson",
    "Benjamin Franklin"
   ],
   "explFaux": [
    "Il fut le seizième.",
    "Il fut le troisième.",
    "Il ne fut jamais président."
   ],
   "orale": "Washington prit ses fonctions en 1789.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-052",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle guerre opposa principalement la France et l’Angleterre de 1337 à 1453 ?",
   "bonne": "La guerre de Cent Ans",
   "faux": [
    "La guerre de Trente Ans",
    "La guerre de Sept Ans",
    "Les guerres de Religion"
   ],
   "explFaux": [
    "Elle eut lieu au 17e siècle.",
    "Elle eut lieu au 18e siècle.",
    "Elles divisèrent la France au 16e siècle."
   ],
   "orale": "Elle a en réalité duré 116 ans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-053",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel texte fut proclamé en août 1789 ?",
   "bonne": "La Déclaration des droits de l’homme et du citoyen",
   "faux": [
    "Le Code civil",
    "L’édit de Nantes",
    "La Constitution de la Ve République"
   ],
   "explFaux": [
    "Il date de 1804.",
    "Il date de 1598.",
    "Elle date de 1958."
   ],
   "orale": "Ce texte affirme la liberté et l’égalité en droits.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-054",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel roi signa l’édit de Nantes en 1598 ?",
   "bonne": "Henri IV",
   "faux": [
    "Louis XIV",
    "François Ier",
    "Charles IX"
   ],
   "explFaux": [
    "Il le révoqua en 1685.",
    "Il mourut en 1547.",
    "Il mourut en 1574."
   ],
   "orale": "L’édit accordait des droits aux protestants.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-055",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année a eu lieu la révolution russe qui porta les bolcheviks au pouvoir ?",
   "bonne": "1917",
   "faux": [
    "1905",
    "1924",
    "1945"
   ],
   "explFaux": [
    "La révolution de 1905 ne les porta pas au pouvoir.",
    "C’est la mort de Lénine.",
    "C’est la fin de la Seconde Guerre mondiale."
   ],
   "orale": "Les bolcheviks ont pris le pouvoir en octobre 1917.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-056",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel leader sud-africain fut emprisonné 27 ans avant de devenir président ?",
   "bonne": "Nelson Mandela",
   "faux": [
    "Desmond Tutu",
    "Martin Luther King",
    "Gandhi"
   ],
   "explFaux": [
    "Il était archevêque.",
    "Il était américain.",
    "Il a mené la lutte en Inde."
   ],
   "orale": "Mandela fut élu en 1994.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-057",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui mena la marche du sel en 1930 ?",
   "bonne": "Gandhi",
   "faux": [
    "Nehru",
    "Mao Zedong",
    "Hô Chi Minh"
   ],
   "explFaux": [
    "Il devint Premier ministre plus tard.",
    "Il est lié à la Longue Marche.",
    "Il est lié au Vietnam."
   ],
   "orale": "La marche contestait un impôt britannique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-058",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville japonaise reçut la première bombe atomique ?",
   "bonne": "Hiroshima",
   "faux": [
    "Nagasaki",
    "Tokyo",
    "Kyoto"
   ],
   "explFaux": [
    "Elle fut touchée trois jours après.",
    "Elle subit d’autres bombardements.",
    "Elle fut épargnée."
   ],
   "orale": "C’était le 6 août 1945.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-059",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle République est en place en France depuis 1958 ?",
   "bonne": "La Cinquième",
   "faux": [
    "La Quatrième",
    "La Troisième",
    "La Sixième"
   ],
   "explFaux": [
    "Elle prit fin en 1958.",
    "Elle prit fin en 1940.",
    "Elle n’existe pas."
   ],
   "orale": "La Constitution de 1958 a fondé la Ve République.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-060",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel traité de 1919 fut signé avec l’Allemagne après la Grande Guerre ?",
   "bonne": "Le traité de Versailles",
   "faux": [
    "Le traité de Rome",
    "Le traité de Maastricht",
    "Le traité de Verdun"
   ],
   "explFaux": [
    "Il date de 1957.",
    "Il date de 1992.",
    "Il date de 843."
   ],
   "orale": "Il fut signé dans la galerie des Glaces.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-061",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel traité de 1992 a créé l’Union européenne ?",
   "bonne": "Le traité de Maastricht",
   "faux": [
    "Le traité de Rome",
    "Le traité de Lisbonne",
    "Le traité de Versailles"
   ],
   "explFaux": [
    "Il créa la Communauté économique européenne.",
    "Il a réformé l’Union plus tard.",
    "Il date de 1919."
   ],
   "orale": "Il a aussi préparé la monnaie unique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-062",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En quelle année l’euro est-il arrivé en pièces et billets ?",
   "bonne": "2002",
   "faux": [
    "1999",
    "1992",
    "2005"
   ],
   "explFaux": [
    "L’euro existait alors sans pièces ni billets.",
    "C’est le traité de Maastricht.",
    "C’est trop tard."
   ],
   "orale": "Les billets ont circulé le 1er janvier 2002.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-063",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle catastrophe nucléaire eut lieu en 1986 ?",
   "bonne": "Tchernobyl",
   "faux": [
    "Fukushima",
    "Three Mile Island",
    "Hiroshima"
   ],
   "explFaux": [
    "Elle date de 2011.",
    "Elle date de 1979.",
    "C’est un bombardement de 1945."
   ],
   "orale": "Tchernobyl est en Ukraine.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-064",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui fut le dernier dirigeant de l’Union soviétique ?",
   "bonne": "Mikhaïl Gorbatchev",
   "faux": [
    "Boris Eltsine",
    "Léonid Brejnev",
    "Nikita Khrouchtchev"
   ],
   "explFaux": [
    "Il présida la Russie.",
    "Il mourut en 1982.",
    "Il quitta le pouvoir en 1964."
   ],
   "orale": "Gorbatchev démissionna fin 1991.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-065",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel président français fut élu en 1981 ?",
   "bonne": "François Mitterrand",
   "faux": [
    "Valéry Giscard d’Estaing",
    "Jacques Chirac",
    "Georges Pompidou"
   ],
   "explFaux": [
    "Il fut battu cette année-là.",
    "Il fut élu en 1995.",
    "Il fut élu en 1969."
   ],
   "orale": "Mitterrand resta quatorze ans à l’Élysée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-066",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui porta la loi abolissant la peine de mort en France en 1981 ?",
   "bonne": "Robert Badinter",
   "faux": [
    "Simone Veil",
    "Jack Lang",
    "Pierre Mauroy"
   ],
   "explFaux": [
    "Elle porta la loi sur l’IVG.",
    "Il était ministre de la Culture.",
    "Il était Premier ministre, pas garde des Sceaux."
   ],
   "orale": "Badinter était ministre de la Justice.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-067",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle guerre s’acheva avec les accords d’Évian en 1962 ?",
   "bonne": "La guerre d’Algérie",
   "faux": [
    "La guerre d’Indochine",
    "La guerre de Corée",
    "La guerre du Vietnam"
   ],
   "explFaux": [
    "Elle finit avec les accords de Genève en 1954.",
    "L’armistice date de 1953.",
    "Elle finit dans les années 1970."
   ],
   "orale": "L’Algérie devint indépendante en 1962.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-068",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel mouvement secoua la France au printemps 1968 ?",
   "bonne": "Mai 68",
   "faux": [
    "La Commune",
    "Le Front populaire",
    "La Fronde"
   ],
   "explFaux": [
    "Elle date de 1871.",
    "Il date de 1936.",
    "Elle date du 17e siècle."
   ],
   "orale": "Étudiants et salariés ont manifesté et fait grève.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-069",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En quelle année l’Allemagne fut-elle réunifiée ?",
   "bonne": "1990",
   "faux": [
    "1989",
    "1991",
    "1985"
   ],
   "explFaux": [
    "C’est la chute du mur.",
    "C’est la fin de l’URSS.",
    "L’Allemagne était encore divisée."
   ],
   "orale": "La réunification date du 3 octobre 1990.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-070",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel gouvernement lança les premiers congés payés en France en 1936 ?",
   "bonne": "Le Front populaire",
   "faux": [
    "Le Cartel des gauches",
    "Le régime de Vichy",
    "Le Gouvernement provisoire"
   ],
   "explFaux": [
    "Il date de 1924.",
    "Il date de 1940.",
    "Il date de 1944."
   ],
   "orale": "Léon Blum dirigeait le gouvernement.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-071",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier humain dans l’espace ?",
   "bonne": "Youri Gagarine",
   "faux": [
    "Neil Armstrong",
    "Alan Shepard",
    "John Glenn"
   ],
   "explFaux": [
    "Il marcha sur la Lune en 1969.",
    "Il vola quelques semaines après.",
    "Il fit une orbite en 1962."
   ],
   "orale": "Gagarine vola le 12 avril 1961.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-072",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle civilisation précolombienne avait Tenochtitlan pour capitale ?",
   "bonne": "Les Aztèques",
   "faux": [
    "Les Incas",
    "Les Mayas",
    "Les Olmèques"
   ],
   "explFaux": [
    "Leur capitale était Cuzco.",
    "Ils avaient plusieurs cités.",
    "Ils sont bien plus anciens."
   ],
   "orale": "Mexico est bâtie sur ce site.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-073",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel roi des Francs fut baptisé à Reims ?",
   "bonne": "Clovis",
   "faux": [
    "Pépin le Bref",
    "Charles Martel",
    "Dagobert"
   ],
   "explFaux": [
    "Il devint roi en 751.",
    "Il était maire du palais.",
    "Il n’est pas connu pour ce baptême."
   ],
   "orale": "Le baptême eut lieu autour de l’an 500.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-074",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle épidémie ravagea l’Europe au milieu du 14e siècle ?",
   "bonne": "La peste noire",
   "faux": [
    "La grippe espagnole",
    "Le choléra de 1832",
    "La variole de Boston"
   ],
   "explFaux": [
    "Elle date de 1918.",
    "Il est bien plus tardif.",
    "Elle n’a pas ravagé l’Europe médiévale."
   ],
   "orale": "Elle tua une grande partie de la population.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-075",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "En quelle année commença la prise de pouvoir de Fidel Castro à Cuba ?",
   "bonne": "1959",
   "faux": [
    "1949",
    "1962",
    "1969"
   ],
   "explFaux": [
    "C’est la proclamation de la Chine populaire.",
    "C’est la crise des missiles.",
    "C’est le premier pas sur la Lune."
   ],
   "orale": "La révolution cubaine triompha en janvier 1959.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-076",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays lança le premier satellite artificiel, Spoutnik ?",
   "bonne": "L’URSS",
   "faux": [
    "Les États-Unis",
    "La France",
    "La Chine"
   ],
   "explFaux": [
    "Ils ont suivi en 1958.",
    "Son premier satellite date de 1965.",
    "Son premier satellite date de 1970."
   ],
   "orale": "Spoutnik fut lancé en 1957.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-077",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel ministre français donna son nom à la déclaration du 9 mai 1950 ?",
   "bonne": "Robert Schuman",
   "faux": [
    "Jean Monnet",
    "Aristide Briand",
    "Jacques Delors"
   ],
   "explFaux": [
    "Il inspira le projet mais n’était pas ministre.",
    "Il mourut en 1932.",
    "Il agit bien plus tard."
   ],
   "orale": "La déclaration Schuman est célébrée chaque 9 mai.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-078",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel événement du 11 septembre 2001 marqua le début du 21e siècle ?",
   "bonne": "Des attentats aux États-Unis",
   "faux": [
    "La chute du mur de Berlin",
    "La création de l’euro",
    "La fin de l’URSS"
   ],
   "explFaux": [
    "Elle date de 1989.",
    "Elle n’a pas eu lieu ce jour-là.",
    "Elle date de 1991."
   ],
   "orale": "Les tours jumelles de New York furent détruites.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-079",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui fit la première traversée de la Manche en avion, en 1909 ?",
   "bonne": "Louis Blériot",
   "faux": [
    "Charles Lindbergh",
    "Roland Garros",
    "Clément Ader"
   ],
   "explFaux": [
    "Il traversa l’Atlantique en 1927.",
    "Il traversa la Méditerranée.",
    "Il fit des essais de vol plus tôt."
   ],
   "orale": "Blériot relia Calais à Douvres.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-080",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle résistante et ethnologue entra au Panthéon en 2015 avec trois autres résistants ?",
   "bonne": "Germaine Tillion",
   "faux": [
    "Lucie Aubrac",
    "Joséphine Baker",
    "Marie Curie"
   ],
   "explFaux": [
    "Elle n’y est pas entrée.",
    "Elle y entra en 2021.",
    "Elle y entra en 1995."
   ],
   "orale": "Germaine Tillion fut déportée à Ravensbrück.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-081",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "En quelle année mourut Louis XIV ?",
   "bonne": "1715",
   "faux": [
    "1643",
    "1685",
    "1774"
   ],
   "explFaux": [
    "C’est le début de son règne.",
    "C’est la révocation de l’édit de Nantes.",
    "C’est la mort de Louis XV."
   ],
   "orale": "Il régna 72 ans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-082",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle bataille de 1415 fut une lourde défaite française ?",
   "bonne": "Azincourt",
   "faux": [
    "Bouvines",
    "Marignan",
    "Rocroi"
   ],
   "explFaux": [
    "C’est une victoire de 1214.",
    "C’est une victoire de 1515.",
    "C’est une victoire de 1643."
   ],
   "orale": "Les archers anglais y jouèrent un grand rôle.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-083",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel roi remporta la bataille de Bouvines en 1214 ?",
   "bonne": "Philippe Auguste",
   "faux": [
    "Saint Louis",
    "Philippe le Bel",
    "Louis VII"
   ],
   "explFaux": [
    "Il naquit cette année-là.",
    "Il régna à la fin du siècle.",
    "Il mourut en 1180."
   ],
   "orale": "Cette victoire renforça le pouvoir royal.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-084",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui fut le principal ministre de Louis XIII ?",
   "bonne": "Richelieu",
   "faux": [
    "Mazarin",
    "Colbert",
    "Sully"
   ],
   "explFaux": [
    "Il servit surtout Anne d’Autriche et Louis XIV.",
    "Il servit Louis XIV.",
    "Il servit Henri IV."
   ],
   "orale": "Richelieu fonda aussi l’Académie française.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-085",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel coup d’État porta Bonaparte au pouvoir en 1799 ?",
   "bonne": "Le 18 Brumaire",
   "faux": [
    "Le 9 Thermidor",
    "Le 2 Décembre",
    "Les Trois Glorieuses"
   ],
   "explFaux": [
    "Il fit tomber Robespierre.",
    "C’est le coup d’État de 1851.",
    "C’est la révolution de 1830."
   ],
   "orale": "Le Consulat succéda au Directoire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-086",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel texte de 1804 organise le droit des personnes et des biens ?",
   "bonne": "Le Code civil",
   "faux": [
    "La Charte de 1814",
    "Le Concordat",
    "Le Code noir"
   ],
   "explFaux": [
    "C’est une constitution royale.",
    "Il règle les rapports avec l’Église.",
    "Il concernait l’esclavage."
   ],
   "orale": "On l’appelle aussi Code Napoléon.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-087",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui dirigea la France comme empereur de 1852 à 1870 ?",
   "bonne": "Napoléon III",
   "faux": [
    "Napoléon II",
    "Louis-Philippe",
    "Adolphe Thiers"
   ],
   "explFaux": [
    "Il ne régna pas réellement.",
    "Il fut roi de 1830 à 1848.",
    "Il présida après 1871."
   ],
   "orale": "Son règne s’acheva après Sedan.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-088",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel baron transforma Paris sous le Second Empire ?",
   "bonne": "Haussmann",
   "faux": [
    "Eiffel",
    "Le Corbusier",
    "Vauban"
   ],
   "explFaux": [
    "Il construisit des ouvrages métalliques.",
    "Il vécut au 20e siècle.",
    "Il fortifia des villes sous Louis XIV."
   ],
   "orale": "Haussmann perça de grands boulevards.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-089",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle insurrection parisienne eut lieu au printemps 1871 ?",
   "bonne": "La Commune",
   "faux": [
    "La Fronde",
    "La Terreur",
    "Juillet 1830"
   ],
   "explFaux": [
    "Elle date du 17e siècle.",
    "Elle date de la Révolution.",
    "Ce fut en été et plus tôt."
   ],
   "orale": "Elle fut écrasée pendant la Semaine sanglante.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-090",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel officier fut au cœur d’une affaire judiciaire célèbre à la fin du 19e siècle ?",
   "bonne": "Alfred Dreyfus",
   "faux": [
    "Ferdinand Foch",
    "Georges Boulanger",
    "Philippe Pétain"
   ],
   "explFaux": [
    "Il devint maréchal.",
    "C’est une autre crise politique.",
    "Il est connu pour Verdun et Vichy."
   ],
   "orale": "Zola prit sa défense avec « J’accuse ».",
   "detail": ""
  },
  {
   "id": "CLA-HIS-091",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelles lois des années 1880 ont rendu l’école primaire gratuite et obligatoire ?",
   "bonne": "Les lois Ferry",
   "faux": [
    "La loi Guizot",
    "La loi Falloux",
    "La loi Haby"
   ],
   "explFaux": [
    "Elle date de 1833 et n’impose pas l’obligation.",
    "Elle date de 1850.",
    "Elle date de 1975."
   ],
   "orale": "L’enseignement public devint aussi laïque.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-092",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui fut assassiné à la veille de la mobilisation de 1914 ?",
   "bonne": "Jean Jaurès",
   "faux": [
    "Georges Clemenceau",
    "Aristide Briand",
    "Léon Blum"
   ],
   "explFaux": [
    "Il dirigea le gouvernement en 1917.",
    "Il mourut en 1932.",
    "Il mourut en 1950."
   ],
   "orale": "Jaurès plaidait pour la paix.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-093",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel homme d’État surnommé le Tigre dirigea la France à la fin de la Grande Guerre ?",
   "bonne": "Georges Clemenceau",
   "faux": [
    "Raymond Poincaré",
    "Aristide Briand",
    "Ferdinand Foch"
   ],
   "explFaux": [
    "Il était président de la République.",
    "Il n’avait pas ce surnom.",
    "Il commandait les armées."
   ],
   "orale": "Clemenceau devint aussi le Père la Victoire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-094",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui unifia la Résistance et fut arrêté à Caluire en 1943 ?",
   "bonne": "Jean Moulin",
   "faux": [
    "Pierre Brossolette",
    "Henri Frenay",
    "Guy Môquet"
   ],
   "explFaux": [
    "Il fut arrêté en 1944.",
    "Il dirigea le mouvement Combat.",
    "Il fut fusillé en 1941."
   ],
   "orale": "Il présida le Conseil national de la Résistance.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-095",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle défaite de 1954 précéda la fin de la guerre d’Indochine ?",
   "bonne": "Diên Biên Phu",
   "faux": [
    "Mers el-Kébir",
    "Sedan",
    "Suez"
   ],
   "explFaux": [
    "C’est une attaque de 1940.",
    "C’est en 1870 et en 1940.",
    "C’est une crise de 1956."
   ],
   "orale": "La défaite ouvrit la voie aux accords de Genève.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-096",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui devint le premier président de la Ve République ?",
   "bonne": "Charles de Gaulle",
   "faux": [
    "René Coty",
    "Vincent Auriol",
    "Georges Pompidou"
   ],
   "explFaux": [
    "Il fut le dernier de la IVe.",
    "Il fut président de la IVe.",
    "Il lui succéda en 1969."
   ],
   "orale": "De Gaulle entra en fonction en janvier 1959.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-097",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle loi de 1975 est associée à Simone Veil ?",
   "bonne": "La légalisation de l’IVG",
   "faux": [
    "L’abolition de la peine de mort",
    "La majorité à 18 ans",
    "La semaine de 35 heures"
   ],
   "explFaux": [
    "Elle date de 1981.",
    "Elle date de 1974.",
    "Elle date des années 1998 à 2000."
   ],
   "orale": "La loi fut promulguée en janvier 1975.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-098",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel traité de 843 partagea l’empire de Charlemagne ?",
   "bonne": "Le traité de Verdun",
   "faux": [
    "Le traité de Troyes",
    "Le traité de Westphalie",
    "Le traité d’Utrecht"
   ],
   "explFaux": [
    "Il date de 1420.",
    "Il date de 1648.",
    "Il date de 1713."
   ],
   "orale": "Trois petits-fils se partagèrent l’empire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-099",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle reine fut successivement reine de France puis d’Angleterre ?",
   "bonne": "Aliénor d’Aquitaine",
   "faux": [
    "Blanche de Castille",
    "Anne de Bretagne",
    "Isabeau de Bavière"
   ],
   "explFaux": [
    "Elle fut reine de France seulement.",
    "Elle fut deux fois reine de France.",
    "Elle fut reine de France."
   ],
   "orale": "Aliénor épousa Louis VII puis Henri II.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-100",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel mur construit à partir de 1961 symbolisa la division de l’Europe ?",
   "bonne": "Le mur de Berlin",
   "faux": [
    "La ligne Maginot",
    "Le mur de l’Atlantique",
    "La ligne Siegfried"
   ],
   "explFaux": [
    "Elle date des années 1930.",
    "Il date de l’Occupation.",
    "Ce sont des fortifications allemandes d’avant 1961."
   ],
   "orale": "Il resta debout 28 ans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-101",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel président français est mort en fonction en 1974 ?",
   "bonne": "Georges Pompidou",
   "faux": [
    "Charles de Gaulle",
    "René Coty",
    "François Mitterrand"
   ],
   "explFaux": [
    "Il avait démissionné en 1969.",
    "Il avait quitté le pouvoir en 1959.",
    "Il fut élu en 1981."
   ],
   "orale": "Une élection anticipée suivit sa mort.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-102",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle nouvelle monnaie la France mit-elle en circulation en 1960 ?",
   "bonne": "Le nouveau franc",
   "faux": [
    "L’euro",
    "L’écu",
    "La livre tournois"
   ],
   "explFaux": [
    "Il arriva bien plus tard.",
    "C’était une unité de compte européenne plus tardive.",
    "C’est une monnaie ancienne."
   ],
   "orale": "Un nouveau franc valait cent anciens francs.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-103",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle actrice a prêté ses traits au buste de Marianne à la fin des années 1960 ?",
   "bonne": "Brigitte Bardot",
   "faux": [
    "Édith Piaf",
    "Simone Signoret",
    "Romy Schneider"
   ],
   "explFaux": [
    "Elle était chanteuse et mourut en 1963.",
    "Elle n’est pas connue pour ce buste.",
    "Elle n’a pas été ce modèle."
   ],
   "orale": "Le buste fut sculpté par Aslan.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-104",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel paquebot français, lancé en 1960, fut un symbole national ?",
   "bonne": "Le France",
   "faux": [
    "Le Normandie",
    "Le Titanic",
    "Le Liberté"
   ],
   "explFaux": [
    "Il datait des années 1930.",
    "Il était britannique.",
    "C’était un ancien navire allemand rebaptisé."
   ],
   "orale": "Le paquebot France reliait Le Havre à New York.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-105",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel avion supersonique franco-britannique vola pour la première fois en 1969 ?",
   "bonne": "Le Concorde",
   "faux": [
    "La Caravelle",
    "Le Mirage",
    "L’Airbus A300"
   ],
   "explFaux": [
    "C’est un avion moyen-courrier plus ancien.",
    "C’est un avion militaire.",
    "Il n’est pas supersonique."
   ],
   "orale": "Le Concorde vola commercialement jusqu’en 2003.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-106",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel tunnel fut inauguré en 1994 entre la France et l’Angleterre ?",
   "bonne": "Le tunnel sous la Manche",
   "faux": [
    "Le tunnel du Mont-Blanc",
    "Le tunnel du Fréjus",
    "Le tunnel du Saint-Gothard"
   ],
   "explFaux": [
    "Il relie la France à l’Italie.",
    "Il relie aussi la France à l’Italie.",
    "Il est en Suisse."
   ],
   "orale": "La reine Élisabeth II et François Mitterrand l’inaugurèrent.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-107",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel roi des Belges abdiqua en 1951 ?",
   "bonne": "Léopold III",
   "faux": [
    "Baudouin",
    "Albert Ier",
    "Albert II"
   ],
   "explFaux": [
    "Il lui succéda.",
    "Il mourut en 1934.",
    "Il régna à partir de 1993."
   ],
   "orale": "Sa conduite pendant la guerre avait divisé le pays.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-108",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle souveraine fut couronnée à Londres en 1953 ?",
   "bonne": "Élisabeth II",
   "faux": [
    "Victoria",
    "Margaret",
    "Juliana"
   ],
   "explFaux": [
    "Elle régna au 19e siècle.",
    "C’était la sœur de la reine.",
    "Elle était reine des Pays-Bas."
   ],
   "orale": "La cérémonie fut suivie à la télévision.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-109",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui lança en 1954 un appel en faveur des sans-abri pendant un hiver très froid ?",
   "bonne": "L’abbé Pierre",
   "faux": [
    "Sœur Emmanuelle",
    "Coluche",
    "Le père Joseph Wresinski"
   ],
   "explFaux": [
    "Son action est surtout connue au Caire.",
    "Il lança les Restos du Cœur en 1985.",
    "Il fonda ATD Quart Monde sans cet appel radio."
   ],
   "orale": "L’abbé Pierre a fondé Emmaüs.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-110",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel président américain fut assassiné à Dallas en 1963 ?",
   "bonne": "John F. Kennedy",
   "faux": [
    "Richard Nixon",
    "Dwight Eisenhower",
    "Robert Kennedy"
   ],
   "explFaux": [
    "Il démissionna en 1974.",
    "Il mourut de maladie en 1969.",
    "Il n’était pas président."
   ],
   "orale": "L’attentat eut lieu le 22 novembre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-111",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel plan américain aida à reconstruire l’Europe après 1945 ?",
   "bonne": "Le plan Marshall",
   "faux": [
    "Le plan Monnet",
    "Le New Deal",
    "Le plan Schuman"
   ],
   "explFaux": [
    "C’est un plan français.",
    "Il visait la crise des années 1930.",
    "Il concerne le charbon et l’acier."
   ],
   "orale": "Il fut annoncé en 1947.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-112",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle conférence de février 1945 réunit Roosevelt, Churchill et Staline ?",
   "bonne": "Yalta",
   "faux": [
    "Potsdam",
    "Téhéran",
    "Munich"
   ],
   "explFaux": [
    "Elle eut lieu en été, sans Roosevelt.",
    "Elle date de 1943.",
    "Elle date de 1938."
   ],
   "orale": "Yalta est en Crimée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-113",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dirigeant mort en 1975 précéda Juan Carlos à la tête de l’Espagne ?",
   "bonne": "Franco",
   "faux": [
    "Salazar",
    "Mussolini",
    "Alphonse XIII"
   ],
   "explFaux": [
    "Il dirigeait le Portugal.",
    "Il dirigeait l’Italie.",
    "Il quitta le trône en 1931."
   ],
   "orale": "Juan Carlos devint roi à la mort de Franco.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-114",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle révolution renversa la dictature au Portugal en 1974 ?",
   "bonne": "La révolution des Œillets",
   "faux": [
    "La révolution de Velours",
    "La révolution orange",
    "Le printemps de Prague"
   ],
   "explFaux": [
    "Elle eut lieu à Prague en 1989.",
    "Elle eut lieu en Ukraine.",
    "Il date de 1968 en Tchécoslovaquie."
   ],
   "orale": "Des œillets fleurissaient les fusils.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-115",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel nom porte le mouvement réformateur écrasé à Prague en 1968 ?",
   "bonne": "Le printemps de Prague",
   "faux": [
    "La révolution de Velours",
    "Solidarność",
    "L’insurrection de Budapest"
   ],
   "explFaux": [
    "Elle date de 1989.",
    "C’est un syndicat polonais.",
    "Elle date de 1956."
   ],
   "orale": "Les chars du pacte de Varsovie y mirent fin.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-116",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel syndicat polonais Lech Wałęsa dirigea-t-il ?",
   "bonne": "Solidarność",
   "faux": [
    "La Pravda",
    "Le Komintern",
    "La Stasi"
   ],
   "explFaux": [
    "C’est un journal soviétique.",
    "C’est une internationale communiste.",
    "C’est la police politique est-allemande."
   ],
   "orale": "Wałęsa devint ensuite président.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-117",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chancelier allemand signa le traité de l’Élysée avec de Gaulle en 1963 ?",
   "bonne": "Konrad Adenauer",
   "faux": [
    "Willy Brandt",
    "Helmut Schmidt",
    "Helmut Kohl"
   ],
   "explFaux": [
    "Il devint chancelier en 1969.",
    "Il devint chancelier en 1974.",
    "Il devint chancelier en 1982."
   ],
   "orale": "Ce traité scella la réconciliation franco-allemande.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-118",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "En quelle année la majorité est-elle passée de 21 à 18 ans en France ?",
   "bonne": "1974",
   "faux": [
    "1968",
    "1981",
    "1958"
   ],
   "explFaux": [
    "La réforme n’était pas encore votée.",
    "Elle était déjà faite.",
    "La majorité était à 21 ans."
   ],
   "orale": "La loi fut votée sous Giscard d’Estaing.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-119",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui fut la première femme Premier ministre en France ?",
   "bonne": "Édith Cresson",
   "faux": [
    "Simone Veil",
    "Élisabeth Borne",
    "Françoise Giroud"
   ],
   "explFaux": [
    "Elle fut ministre et présidente du Parlement européen.",
    "Elle fut la deuxième, en 2022.",
    "Elle fut secrétaire d’État."
   ],
   "orale": "Édith Cresson fut nommée en 1991.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-120",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la période de forte croissance après 1945 en France ?",
   "bonne": "Les Trente Glorieuses",
   "faux": [
    "Les Années folles",
    "La Belle Époque",
    "Le Grand Siècle"
   ],
   "explFaux": [
    "Ce sont les années 1920.",
    "Elle précède 1914.",
    "C’est le 17e siècle."
   ],
   "orale": "L’expression vient de Jean Fourastié.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-121",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on le fossé rempli d’eau autour d’un château ?",
   "bonne": "Les douves",
   "faux": [
    "Les remparts",
    "Le donjon",
    "La herse"
   ],
   "explFaux": [
    "Ce sont les murailles.",
    "C’est la grande tour.",
    "C’est la grille de l’entrée."
   ],
   "orale": "Les douves empêchaient d’approcher des murs.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-122",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la plus haute tour d’un château fort ?",
   "bonne": "Le donjon",
   "faux": [
    "La cave",
    "L’écurie",
    "Le pont-levis"
   ],
   "explFaux": [
    "Elle est sous le sol.",
    "Elle abrite les chevaux.",
    "Il permet de franchir le fossé."
   ],
   "orale": "Le donjon servait de refuge.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-123",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel pont se relève à l’entrée d’un château ?",
   "bonne": "Le pont-levis",
   "faux": [
    "Le pont suspendu",
    "La passerelle d’avion",
    "Le viaduc"
   ],
   "explFaux": [
    "Il ne se relève pas pour fermer un château.",
    "Il n’y avait pas d’avions.",
    "Il sert aux routes ou aux trains."
   ],
   "orale": "On le relevait pour se protéger.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-124",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi les hommes préhistoriques taillaient-ils des outils ?",
   "bonne": "De la pierre",
   "faux": [
    "Du plastique",
    "De l’aluminium",
    "Du carton"
   ],
   "explFaux": [
    "Il est moderne.",
    "Il est récent.",
    "Il est récent et fragile."
   ],
   "orale": "Le silex permettait de fabriquer des outils.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-125",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel grand animal poilu aux longues défenses vivait à l’époque préhistorique ?",
   "bonne": "Le mammouth",
   "faux": [
    "Le kangourou",
    "La girafe",
    "Le crocodile"
   ],
   "explFaux": [
    "Il n’a pas de défenses.",
    "Elle n’a pas de défenses.",
    "Il n’a pas de poils."
   ],
   "orale": "Le mammouth était un cousin de l’éléphant.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-126",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui portait une couronne ?",
   "bonne": "Le roi",
   "faux": [
    "Le cuisinier",
    "Le pompier",
    "Le marin"
   ],
   "explFaux": [
    "Il porte une toque.",
    "Il porte un casque.",
    "Il porte un bonnet ou une casquette."
   ],
   "orale": "La couronne montrait le pouvoir royal.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-127",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quoi un roi s’asseyait-il dans la salle d’honneur ?",
   "bonne": "Un trône",
   "faux": [
    "Un tabouret de traite",
    "Une balançoire",
    "Un banc d’école"
   ],
   "explFaux": [
    "C’est pour traire les vaches.",
    "C’est un jeu.",
    "C’est pour les élèves."
   ],
   "orale": "Le trône est le siège du souverain.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-128",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui chantait et racontait des histoires au Moyen Âge de château en château ?",
   "bonne": "Le troubadour",
   "faux": [
    "Le présentateur télé",
    "Le facteur",
    "L’astronaute"
   ],
   "explFaux": [
    "La télé n’existait pas.",
    "Il porte le courrier.",
    "Il n’y en avait pas."
   ],
   "orale": "Le troubadour composait des poèmes chantés.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-129",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelaient les habitants de la Gaule ?",
   "bonne": "Les Gaulois",
   "faux": [
    "Les Incas",
    "Les Japonais",
    "Les Mayas"
   ],
   "explFaux": [
    "Ils vivaient en Amérique du Sud.",
    "Ils vivent en Asie.",
    "Ils vivaient en Amérique centrale."
   ],
   "orale": "La Gaule couvrait notamment la France actuelle.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-130",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel peuple venu de Rome conquit la Gaule ?",
   "bonne": "Les Romains",
   "faux": [
    "Les Vikings",
    "Les Égyptiens",
    "Les Chinois"
   ],
   "explFaux": [
    "Ils sont venus bien après.",
    "Ils n’ont pas conquis la Gaule.",
    "Ils n’ont pas conquis la Gaule."
   ],
   "orale": "Jules César mena la conquête.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-131",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que portaient souvent les Romains pour certaines cérémonies ?",
   "bonne": "Une toge",
   "faux": [
    "Un jean",
    "Un anorak",
    "Un tee-shirt imprimé"
   ],
   "explFaux": [
    "Il est moderne.",
    "Il est moderne.",
    "Il est moderne."
   ],
   "orale": "La toge était un grand drapé.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-132",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que faisaient les gladiateurs ?",
   "bonne": "Des combats dans une arène",
   "faux": [
    "Du pain",
    "Des vitraux",
    "Des cartes du ciel"
   ],
   "explFaux": [
    "C’est le boulanger.",
    "C’est le verrier.",
    "C’est l’astronome."
   ],
   "orale": "Ils combattaient devant le public.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-133",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Qui a peint sur les murs des grottes il y a très longtemps ?",
   "bonne": "Des hommes préhistoriques",
   "faux": [
    "Des dinosaures",
    "Des chevaliers",
    "Des pirates"
   ],
   "explFaux": [
    "Ils ne peignaient pas.",
    "Ils sont venus bien plus tard.",
    "Ils sont venus bien plus tard."
   ],
   "orale": "On voit souvent des animaux dans ces peintures.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-134",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel drapeau les pirates des histoires hissent-ils ?",
   "bonne": "Un drapeau noir à tête de mort",
   "faux": [
    "Un drapeau olympique",
    "Un drapeau blanc",
    "Un drapeau à damier"
   ],
   "explFaux": [
    "C’est le sport.",
    "Il signale la paix ou la reddition.",
    "Il termine les courses."
   ],
   "orale": "C’est le célèbre pavillon pirate.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-135",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’éclairait-on avant l’électricité ?",
   "bonne": "Avec des bougies",
   "faux": [
    "Avec des néons",
    "Avec des lampes à piles",
    "Avec des écrans"
   ],
   "explFaux": [
    "Ils sont électriques.",
    "Les piles sont récentes.",
    "Ils sont électriques."
   ],
   "orale": "On utilisait aussi des lampes à huile.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-136",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où gardait-on le trésor dans les histoires de pirates ?",
   "bonne": "Dans un coffre",
   "faux": [
    "Dans un nuage",
    "Dans un ballon",
    "Dans une théière de poupée"
   ],
   "explFaux": [
    "Rien ne tient dans un nuage.",
    "Ce n’est pas fait pour cela.",
    "Elle est trop petite."
   ],
   "orale": "Le coffre protège les pièces d’or.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-137",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel monument en pierre à corps de lion garde les pyramides de Gizeh ?",
   "bonne": "Le Sphinx",
   "faux": [
    "La tour de Pise",
    "L’Arc de Triomphe",
    "Le Colisée"
   ],
   "explFaux": [
    "Elle est en Italie.",
    "Il est à Paris.",
    "Il est à Rome."
   ],
   "orale": "Le Sphinx a une tête humaine.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-138",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel empereur français portait souvent un chapeau à deux cornes ?",
   "bonne": "Napoléon",
   "faux": [
    "Jules César",
    "Charlemagne",
    "Louis XIV"
   ],
   "explFaux": [
    "Il portait une couronne de laurier.",
    "On l’imagine avec une barbe et une couronne.",
    "Il portait une grande perruque."
   ],
   "orale": "Le bicorne est son emblème.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-139",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment voyageait-on souvent avant les voitures ?",
   "bonne": "En calèche ou à cheval",
   "faux": [
    "En TGV",
    "En trottinette électrique",
    "En avion"
   ],
   "explFaux": [
    "Il est très récent.",
    "Elle est très récente.",
    "Il date du 20e siècle."
   ],
   "orale": "Les chevaux tiraient les voitures.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-140",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui fait des fouilles pour retrouver des objets anciens ?",
   "bonne": "L’archéologue",
   "faux": [
    "Le plombier",
    "Le coiffeur",
    "Le pâtissier"
   ],
   "explFaux": [
    "Il répare les tuyaux.",
    "Il coupe les cheveux.",
    "Il fait des gâteaux."
   ],
   "orale": "L’archéologue étudie les traces du passé.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-141",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui était le père de Charlemagne ?",
   "bonne": "Pépin le Bref",
   "faux": [
    "Charles Martel",
    "Clovis",
    "Louis le Pieux"
   ],
   "explFaux": [
    "C’était son grand-père.",
    "Il vécut environ trois siècles plus tôt.",
    "C’était son fils."
   ],
   "orale": "Pépin devint roi des Francs en 751.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-142",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "En quelle année Hugues Capet devint-il roi ?",
   "bonne": "987",
   "faux": [
    "800",
    "1066",
    "1214"
   ],
   "explFaux": [
    "C’est le couronnement de Charlemagne.",
    "C’est la bataille d’Hastings.",
    "C’est la bataille de Bouvines."
   ],
   "orale": "Il fonde la dynastie capétienne.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-143",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel duc de Normandie conquit l’Angleterre en 1066 ?",
   "bonne": "Guillaume le Conquérant",
   "faux": [
    "Richard Cœur de Lion",
    "Rollon",
    "Robert le Diable"
   ],
   "explFaux": [
    "Il régna plus tard.",
    "Il fut le premier chef normand, bien avant.",
    "C’était son père."
   ],
   "orale": "La tapisserie de Bayeux raconte cette conquête.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-144",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Que raconte la tapisserie de Bayeux ?",
   "bonne": "La conquête de l’Angleterre",
   "faux": [
    "La prise de la Bastille",
    "La bataille de Verdun",
    "La découverte de l’Amérique"
   ],
   "explFaux": [
    "Elle date de 1789.",
    "Elle date de 1916.",
    "Elle date de 1492."
   ],
   "orale": "C’est une longue broderie du 11e siècle.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-145",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les expéditions chrétiennes vers Jérusalem au Moyen Âge ?",
   "bonne": "Les croisades",
   "faux": [
    "Les grandes invasions",
    "La Reconquista seulement",
    "Les guerres puniques"
   ],
   "explFaux": [
    "Elles sont plus anciennes.",
    "Elle concerne la péninsule ibérique.",
    "Elles opposaient Rome à Carthage."
   ],
   "orale": "La première croisade partit en 1096.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-146",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel roi de France rendait la justice sous un chêne, selon la tradition ?",
   "bonne": "Saint Louis",
   "faux": [
    "Louis XIV",
    "Henri IV",
    "François Ier"
   ],
   "explFaux": [
    "Il vivait à Versailles.",
    "La tradition ne parle pas de lui.",
    "La tradition ne parle pas de lui."
   ],
   "orale": "Joinville a raconté cette scène à Vincennes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-147",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel roi de France épousa Marie de Médicis ?",
   "bonne": "Henri IV",
   "faux": [
    "Louis XIII",
    "Louis XIV",
    "François Ier"
   ],
   "explFaux": [
    "C’est son fils.",
    "C’est son petit-fils.",
    "Il mourut avant sa naissance."
   ],
   "orale": "Elle devint régente à sa mort.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-148",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel château Louis XIV installa-t-il la cour en 1682 ?",
   "bonne": "Versailles",
   "faux": [
    "Chambord",
    "Fontainebleau",
    "Vincennes"
   ],
   "explFaux": [
    "La cour n’y fut pas installée ainsi.",
    "La cour y séjournait, sans s’y fixer.",
    "C’est un château plus ancien."
   ],
   "orale": "La galerie des Glaces y est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-149",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel roi fut guillotiné en janvier 1793 ?",
   "bonne": "Louis XVI",
   "faux": [
    "Louis XIV",
    "Louis XV",
    "Charles X"
   ],
   "explFaux": [
    "Il mourut de maladie en 1715.",
    "Il mourut de maladie en 1774.",
    "Il mourut en exil."
   ],
   "orale": "Marie-Antoinette fut exécutée en octobre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-150",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle île fut le dernier lieu d’exil de Napoléon ?",
   "bonne": "Sainte-Hélène",
   "faux": [
    "L’île d’Elbe",
    "La Corse",
    "L’île de Ré"
   ],
   "explFaux": [
    "Ce fut son premier exil.",
    "C’est son île natale.",
    "Il n’y fut pas exilé."
   ],
   "orale": "Il y mourut en 1821.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-151",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Sur quelle île est né Napoléon Bonaparte ?",
   "bonne": "La Corse",
   "faux": [
    "La Sardaigne",
    "La Sicile",
    "Malte"
   ],
   "explFaux": [
    "Il n’y est pas né.",
    "Il n’y est pas né.",
    "Il n’y est pas né."
   ],
   "orale": "Il est né à Ajaccio en 1769.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-152",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les soldats français de 1914-1918 ?",
   "bonne": "Les poilus",
   "faux": [
    "Les grognards",
    "Les mousquetaires",
    "Les croisés"
   ],
   "explFaux": [
    "Ce sont des soldats de Napoléon.",
    "Ils servaient les rois.",
    "Ils sont médiévaux."
   ],
   "orale": "Les poilus vivaient dans les tranchées.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-153",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on les longs fossés où les soldats se protégeaient en 1914-1918 ?",
   "bonne": "Les tranchées",
   "faux": [
    "Les douves",
    "Les catacombes",
    "Les aqueducs"
   ],
   "explFaux": [
    "Elles entourent les châteaux.",
    "Ce sont des ossuaires souterrains.",
    "Ils transportent l’eau."
   ],
   "orale": "Les tranchées formaient de longues lignes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-154",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays envahit la Pologne le 1er septembre 1939 ?",
   "bonne": "L’Allemagne",
   "faux": [
    "L’Italie",
    "La France",
    "Le Royaume-Uni"
   ],
   "explFaux": [
    "Elle n’a pas lancé cette invasion.",
    "Elle déclara la guerre à l’Allemagne.",
    "Il déclara la guerre à l’Allemagne."
   ],
   "orale": "La Seconde Guerre mondiale commença en Europe.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-155",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on ceux qui luttaient en secret contre l’occupant en France ?",
   "bonne": "Les résistants",
   "faux": [
    "Les croisés",
    "Les sans-culottes",
    "Les gladiateurs"
   ],
   "explFaux": [
    "Ils sont médiévaux.",
    "Ils datent de la Révolution.",
    "Ils datent de Rome."
   ],
   "orale": "La Résistance agissait dans l’ombre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-156",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel explorateur français remonta le Saint-Laurent au 16e siècle ?",
   "bonne": "Jacques Cartier",
   "faux": [
    "La Pérouse",
    "Bougainville",
    "Charcot"
   ],
   "explFaux": [
    "Il explora le Pacifique au 18e siècle.",
    "Il navigua au 18e siècle.",
    "Il explora les pôles au 20e siècle."
   ],
   "orale": "Cartier partit de Saint-Malo.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-157",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville romaine fut ensevelie par le Vésuve ?",
   "bonne": "Pompéi",
   "faux": [
    "Carthage",
    "Athènes",
    "Alésia"
   ],
   "explFaux": [
    "Elle était en Afrique du Nord.",
    "C’est une cité grecque.",
    "C’est un site gaulois."
   ],
   "orale": "Ses ruines sont remarquablement conservées.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-158",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel conquérant macédonien créa un immense empire jusqu’à l’Inde ?",
   "bonne": "Alexandre le Grand",
   "faux": [
    "Jules César",
    "Gengis Khan",
    "Attila"
   ],
   "explFaux": [
    "Il était romain.",
    "Il était mongol.",
    "Il était chef des Huns."
   ],
   "orale": "Alexandre mourut à Babylone à 32 ans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-159",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel peuple d’Amérique du Sud avait Cuzco pour capitale ?",
   "bonne": "Les Incas",
   "faux": [
    "Les Aztèques",
    "Les Sioux",
    "Les Mayas"
   ],
   "explFaux": [
    "Ils étaient au Mexique.",
    "Ils étaient en Amérique du Nord.",
    "Ils étaient surtout en Amérique centrale."
   ],
   "orale": "L’Empire inca suivait la cordillère des Andes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-160",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle reine d’Égypte est liée à Jules César et Marc Antoine ?",
   "bonne": "Cléopâtre",
   "faux": [
    "Néfertiti",
    "Hatchepsout",
    "Zénobie"
   ],
   "explFaux": [
    "Elle vécut bien avant.",
    "Elle vécut bien avant.",
    "Elle régna à Palmyre."
   ],
   "orale": "Cléopâtre mourut en 30 avant notre ère.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-161",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel événement de 476 marque traditionnellement la fin de l’Antiquité ?",
   "bonne": "La chute de l’Empire romain d’Occident",
   "faux": [
    "La prise de Constantinople",
    "La découverte de l’Amérique",
    "La naissance de l’islam"
   ],
   "explFaux": [
    "Elle date de 1453.",
    "Elle date de 1492.",
    "Elle est du 7e siècle."
   ],
   "orale": "Le dernier empereur d’Occident fut déposé.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-162",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel roi de France fit face aux Anglais avec Jeanne d’Arc ?",
   "bonne": "Charles VII",
   "faux": [
    "Charles V",
    "Louis XI",
    "Philippe VI"
   ],
   "explFaux": [
    "Il mourut en 1380.",
    "C’est son fils.",
    "Il régna au début du conflit."
   ],
   "orale": "Jeanne le fit sacrer à Reims en 1429.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-163",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel massacre de 1572 visa les protestants à Paris ?",
   "bonne": "La Saint-Barthélemy",
   "faux": [
    "La Terreur",
    "Les Vêpres siciliennes",
    "La Semaine sanglante"
   ],
   "explFaux": [
    "Elle date de la Révolution.",
    "Elles datent de 1282.",
    "Elle date de 1871."
   ],
   "orale": "Il se produisit sous Charles IX.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-164",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel moine allemand lança la Réforme en 1517 ?",
   "bonne": "Martin Luther",
   "faux": [
    "Jean Calvin",
    "Érasme",
    "Ignace de Loyola"
   ],
   "explFaux": [
    "Il agit un peu plus tard, à Genève.",
    "Il resta catholique.",
    "Il fonda les jésuites."
   ],
   "orale": "Luther publia ses 95 thèses.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-165",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel astronome défendit que la Terre tourne autour du Soleil et fut condamné en 1633 ?",
   "bonne": "Galilée",
   "faux": [
    "Copernic",
    "Kepler",
    "Ptolémée"
   ],
   "explFaux": [
    "Il mourut en 1543 sans procès.",
    "Il ne fut pas jugé à Rome.",
    "Il plaçait la Terre au centre."
   ],
   "orale": "Galilée finit sa vie assigné à résidence.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-166",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel ministre de Louis XIV développa manufactures et marine ?",
   "bonne": "Colbert",
   "faux": [
    "Richelieu",
    "Sully",
    "Turgot"
   ],
   "explFaux": [
    "Il servit Louis XIII.",
    "Il servit Henri IV.",
    "Il servit Louis XVI."
   ],
   "orale": "Colbert fut contrôleur général des finances.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-167",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel texte américain fut adopté le 4 juillet 1776 ?",
   "bonne": "La Déclaration d’indépendance",
   "faux": [
    "La Constitution",
    "La Déclaration des droits",
    "La proclamation d’émancipation"
   ],
   "explFaux": [
    "Elle date de 1787.",
    "Le Bill of Rights date de 1791.",
    "Elle date de 1863."
   ],
   "orale": "C’est la fête nationale américaine.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-168",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel révolutionnaire est associé à la Terreur et tomba en Thermidor ?",
   "bonne": "Robespierre",
   "faux": [
    "Danton",
    "Marat",
    "Mirabeau"
   ],
   "explFaux": [
    "Il fut exécuté avant sa chute.",
    "Il fut assassiné en 1793.",
    "Il mourut en 1791."
   ],
   "orale": "Robespierre fut guillotiné en juillet 1794.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-169",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle victoire de Napoléon est surnommée la bataille des Trois Empereurs ?",
   "bonne": "Austerlitz",
   "faux": [
    "Iéna",
    "Wagram",
    "Borodino"
   ],
   "explFaux": [
    "Elle opposa surtout la Prusse.",
    "Elle date de 1809.",
    "Elle eut lieu en Russie."
   ],
   "orale": "Elle eut lieu le 2 décembre 1805.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-170",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle guerre opposa le Nord et le Sud des États-Unis de 1861 à 1865 ?",
   "bonne": "La guerre de Sécession",
   "faux": [
    "La guerre d’indépendance",
    "La guerre de Corée",
    "La guerre hispano-américaine"
   ],
   "explFaux": [
    "Elle eut lieu au 18e siècle.",
    "Elle eut lieu en Asie.",
    "Elle date de 1898."
   ],
   "orale": "L’esclavage était au cœur du conflit.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-171",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel chancelier réalisa l’unité allemande en 1871 ?",
   "bonne": "Bismarck",
   "faux": [
    "Metternich",
    "Guillaume II",
    "Adenauer"
   ],
   "explFaux": [
    "Il était autrichien.",
    "Il devint empereur en 1888.",
    "Il dirigea après 1949."
   ],
   "orale": "L’Empire fut proclamé à Versailles.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-172",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel attentat à Sarajevo précéda la guerre de 1914 ?",
   "bonne": "Celui contre François-Ferdinand",
   "faux": [
    "Celui contre Jaurès",
    "Celui contre Henri IV",
    "Celui contre Sissi"
   ],
   "explFaux": [
    "Il eut lieu à Paris.",
    "Il date de 1610.",
    "Elle mourut à Genève en 1898."
   ],
   "orale": "L’archiduc héritier d’Autriche fut tué le 28 juin.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-173",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel dirigeant fasciste gouverna l’Italie à partir de 1922 ?",
   "bonne": "Mussolini",
   "faux": [
    "Franco",
    "Salazar",
    "Garibaldi"
   ],
   "explFaux": [
    "Il dirigea l’Espagne.",
    "Il dirigea le Portugal.",
    "Il est un héros du 19e siècle."
   ],
   "orale": "Mussolini se faisait appeler le Duce.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-174",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel krach boursier déclencha une grande crise mondiale ?",
   "bonne": "Celui de 1929",
   "faux": [
    "Celui de 1973",
    "Celui de 1914",
    "Celui de 1945"
   ],
   "explFaux": [
    "C’est un choc pétrolier.",
    "La guerre commença, ce n’est pas ce krach.",
    "La guerre finissait."
   ],
   "orale": "Il débuta à Wall Street en octobre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-175",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle rafle parisienne de juillet 1942 visa les Juifs ?",
   "bonne": "La rafle du Vél’ d’Hiv",
   "faux": [
    "La rafle de Marseille",
    "La rafle d’Izieu",
    "La Saint-Barthélemy"
   ],
   "explFaux": [
    "Elle date de janvier 1943.",
    "Elle date de 1944.",
    "Elle date de 1572."
   ],
   "orale": "Plus de 13 000 personnes furent arrêtées.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-176",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle organisation internationale fut créée en 1945 pour préserver la paix ?",
   "bonne": "L’ONU",
   "faux": [
    "La SDN",
    "L’OTAN",
    "L’Union européenne"
   ],
   "explFaux": [
    "Elle fut créée après 1918.",
    "Elle date de 1949.",
    "Elle date de 1993."
   ],
   "orale": "Sa charte fut signée à San Francisco.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-177",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle alliance militaire occidentale fut créée en 1949 ?",
   "bonne": "L’OTAN",
   "faux": [
    "Le pacte de Varsovie",
    "L’ONU",
    "La CECA"
   ],
   "explFaux": [
    "C’est le bloc de l’Est, en 1955.",
    "Elle n’est pas une alliance militaire occidentale.",
    "C’est une union du charbon et de l’acier."
   ],
   "orale": "Le traité fut signé à Washington.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-178",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui proclama la République populaire de Chine en 1949 ?",
   "bonne": "Mao Zedong",
   "faux": [
    "Tchang Kaï-chek",
    "Sun Yat-sen",
    "Deng Xiaoping"
   ],
   "explFaux": [
    "Il se replia à Taïwan.",
    "Il mourut en 1925.",
    "Il dirigea plus tard."
   ],
   "orale": "La proclamation eut lieu à Pékin.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-179",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pasteur prononça le discours « I have a dream » ?",
   "bonne": "Martin Luther King",
   "faux": [
    "Malcolm X",
    "Jesse Jackson",
    "Desmond Tutu"
   ],
   "explFaux": [
    "Il n’était pas pasteur.",
    "Il n’a pas prononcé ce discours.",
    "Il était sud-africain."
   ],
   "orale": "Ce fut à Washington en 1963.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-180",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays colonial quitta l’Inde en 1947 ?",
   "bonne": "Le Royaume-Uni",
   "faux": [
    "La France",
    "Le Portugal",
    "Les Pays-Bas"
   ],
   "explFaux": [
    "Elle avait seulement quelques comptoirs.",
    "Il gardait Goa.",
    "Ils quittaient l’Indonésie."
   ],
   "orale": "L’Inde et le Pakistan devinrent indépendants.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-181",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel empereur romain autorisa le culte chrétien au début du 4e siècle ?",
   "bonne": "Constantin",
   "faux": [
    "Néron",
    "Auguste",
    "Trajan"
   ],
   "explFaux": [
    "Il persécuta des chrétiens.",
    "Il mourut en 14.",
    "Il régna au 2e siècle."
   ],
   "orale": "L’édit de Milan date de 313.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-182",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle bataille d’environ 732 est associée à Charles Martel ?",
   "bonne": "Poitiers",
   "faux": [
    "Tolbiac",
    "Roncevaux",
    "Bouvines"
   ],
   "explFaux": [
    "Elle est liée à Clovis.",
    "Elle est liée à Roland.",
    "Elle date de 1214."
   ],
   "orale": "Il repoussa une armée venue d’Espagne.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-183",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel roi de France fit arrêter les Templiers en 1307 ?",
   "bonne": "Philippe le Bel",
   "faux": [
    "Saint Louis",
    "Charles V",
    "Philippe Auguste"
   ],
   "explFaux": [
    "Il mourut en 1270.",
    "Il régna plus tard.",
    "Il mourut en 1223."
   ],
   "orale": "L’ordre fut supprimé en 1312.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-184",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle ordonnance de 1539 imposa le français dans les actes officiels ?",
   "bonne": "Villers-Cotterêts",
   "faux": [
    "Nantes",
    "Moulins",
    "Blois"
   ],
   "explFaux": [
    "C’est un édit de 1598.",
    "Elle date de 1566.",
    "Elle date de 1579."
   ],
   "orale": "François Ier la signa.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-185",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle révolution eut lieu en Angleterre en 1688 ?",
   "bonne": "La Glorieuse Révolution",
   "faux": [
    "La révolution industrielle",
    "La guerre des Deux-Roses",
    "La Grande Charte"
   ],
   "explFaux": [
    "Elle commence au siècle suivant.",
    "Elle date du 15e siècle.",
    "Elle date de 1215."
   ],
   "orale": "Guillaume d’Orange prit le pouvoir.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-186",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel roi fut renversé par la révolution de juillet 1830 ?",
   "bonne": "Charles X",
   "faux": [
    "Louis XVIII",
    "Louis-Philippe",
    "Napoléon III"
   ],
   "explFaux": [
    "Il mourut en 1824.",
    "Il prit alors le pouvoir.",
    "Il n’était pas roi."
   ],
   "orale": "Les Trois Glorieuses mirent fin à son règne.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-187",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel congrès réorganisa l’Europe en 1814-1815 ?",
   "bonne": "Le congrès de Vienne",
   "faux": [
    "Le congrès de Berlin",
    "La conférence de Yalta",
    "Le congrès de Tours"
   ],
   "explFaux": [
    "Il date de 1878.",
    "Elle date de 1945.",
    "Il date de 1920."
   ],
   "orale": "Metternich y joua un grand rôle.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-188",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel écrivain publia « J’accuse » en 1898 ?",
   "bonne": "Émile Zola",
   "faux": [
    "Victor Hugo",
    "Anatole France",
    "Charles Péguy"
   ],
   "explFaux": [
    "Il mourut en 1885.",
    "Il soutint Dreyfus sans signer ce texte.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "La lettre parut dans « L’Aurore ».",
   "detail": ""
  },
  {
   "id": "CLA-HIS-189",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel traité de 1957 fonda la Communauté économique européenne ?",
   "bonne": "Le traité de Rome",
   "faux": [
    "Le traité de Paris",
    "Le traité de Maastricht",
    "L’Acte unique"
   ],
   "explFaux": [
    "Il créa la CECA en 1951.",
    "Il date de 1992.",
    "Il date de 1986."
   ],
   "orale": "Six pays le signèrent.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-190",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle crise de 1962 opposa les États-Unis et l’URSS à propos de missiles ?",
   "bonne": "La crise de Cuba",
   "faux": [
    "La crise de Suez",
    "Le blocus de Berlin",
    "La guerre du Kippour"
   ],
   "explFaux": [
    "Elle date de 1956.",
    "Il date de 1948.",
    "Elle date de 1973."
   ],
   "orale": "Le monde craignit une guerre nucléaire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-191",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel président américain démissionna en 1974 après le Watergate ?",
   "bonne": "Richard Nixon",
   "faux": [
    "Gerald Ford",
    "Lyndon Johnson",
    "Jimmy Carter"
   ],
   "explFaux": [
    "Il lui succéda.",
    "Il quitta le pouvoir en 1969.",
    "Il fut élu en 1976."
   ],
   "orale": "C’est le seul président américain à avoir démissionné.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-192",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel dictateur chilien prit le pouvoir en 1973 ?",
   "bonne": "Pinochet",
   "faux": [
    "Allende",
    "Perón",
    "Videla"
   ],
   "explFaux": [
    "Il fut le président renversé.",
    "Il était argentin.",
    "Il était argentin."
   ],
   "orale": "Le coup d’État eut lieu le 11 septembre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-193",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel dirigeant iranien religieux prit le pouvoir en 1979 ?",
   "bonne": "L’ayatollah Khomeiny",
   "faux": [
    "Le shah Mohammad Reza",
    "Mossadegh",
    "L’ayatollah Khamenei"
   ],
   "explFaux": [
    "Il fut renversé.",
    "Il fut écarté en 1953.",
    "Il devint guide en 1989."
   ],
   "orale": "La monarchie fut remplacée par une République islamique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-194",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle femme dirigea le gouvernement britannique de 1979 à 1990 ?",
   "bonne": "Margaret Thatcher",
   "faux": [
    "Theresa May",
    "Élisabeth II",
    "Indira Gandhi"
   ],
   "explFaux": [
    "Elle gouverna à partir de 2016.",
    "Elle était la reine.",
    "Elle dirigeait l’Inde."
   ],
   "orale": "On la surnommait la Dame de fer.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-195",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel génocide eut lieu en Afrique au printemps 1994 ?",
   "bonne": "Celui des Tutsi au Rwanda",
   "faux": [
    "La guerre du Biafra",
    "La guerre d’Angola",
    "La crise du Congo de 1960"
   ],
   "explFaux": [
    "Elle date de la fin des années 1960.",
    "C’est un autre conflit.",
    "Elle est bien antérieure."
   ],
   "orale": "Des centaines de milliers de personnes furent tuées.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-196",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel accord signé à la Maison-Blanche en 1993 concernait Israël et les Palestiniens ?",
   "bonne": "Les accords d’Oslo",
   "faux": [
    "Les accords de Camp David",
    "Les accords de Dayton",
    "Les accords d’Évian"
   ],
   "explFaux": [
    "Ils datent de 1978.",
    "Ils concernaient la Bosnie.",
    "Ils concernaient l’Algérie."
   ],
   "orale": "Rabin et Arafat se serrèrent la main.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-197",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle guerre des années 1990 déchira la Bosnie avant les accords de Dayton ?",
   "bonne": "La guerre de Bosnie-Herzégovine",
   "faux": [
    "La guerre du Golfe",
    "La guerre des Malouines",
    "La guerre de Tchétchénie"
   ],
   "explFaux": [
    "Elle eut lieu en Irak et au Koweït.",
    "Elle date de 1982.",
    "Elle eut lieu en Russie."
   ],
   "orale": "Les accords furent signés fin 1995.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-198",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel président français reconnut en 1995 la responsabilité de l’État dans la rafle du Vél’ d’Hiv ?",
   "bonne": "Jacques Chirac",
   "faux": [
    "François Mitterrand",
    "Charles de Gaulle",
    "Nicolas Sarkozy"
   ],
   "explFaux": [
    "Il ne fit pas cette reconnaissance.",
    "Il ne fit pas cette reconnaissance.",
    "Il fut élu en 2007."
   ],
   "orale": "Ce discours marqua un tournant.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-199",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En quelle année le Royaume-Uni a-t-il quitté officiellement l’Union européenne ?",
   "bonne": "2020",
   "faux": [
    "2016",
    "2019",
    "2023"
   ],
   "explFaux": [
    "C’est le référendum.",
    "La sortie fut reportée.",
    "Elle était déjà effective."
   ],
   "orale": "La sortie eut lieu le 31 janvier.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-200",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel mouvement de 2010-2011 secoua la Tunisie, l’Égypte et d’autres pays ?",
   "bonne": "Le Printemps arabe",
   "faux": [
    "La révolution de Velours",
    "Le mouvement des non-alignés",
    "La révolution des Œillets"
   ],
   "explFaux": [
    "Elle date de 1989.",
    "Il date de la guerre froide.",
    "Elle date de 1974."
   ],
   "orale": "La Tunisie en fut le point de départ.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-201",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel roi de France fut fait prisonnier à Pavie en 1525 ?",
   "bonne": "François Ier",
   "faux": [
    "Jean le Bon",
    "Saint Louis",
    "Louis XII"
   ],
   "explFaux": [
    "Il fut pris à Poitiers en 1356.",
    "Il fut pris en Égypte.",
    "Il mourut en 1515."
   ],
   "orale": "Il fut détenu à Madrid.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-202",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel traité de 1648 mit fin à la guerre de Trente Ans ?",
   "bonne": "Les traités de Westphalie",
   "faux": [
    "Le traité des Pyrénées",
    "Le traité d’Utrecht",
    "La paix d’Augsbourg"
   ],
   "explFaux": [
    "Il date de 1659.",
    "Il date de 1713.",
    "Elle date de 1555."
   ],
   "orale": "Ils redessinèrent l’Europe.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-203",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la révolte contre Mazarin pendant la minorité de Louis XIV ?",
   "bonne": "La Fronde",
   "faux": [
    "La Jacquerie",
    "La Chouannerie",
    "La Ligue"
   ],
   "explFaux": [
    "Elle date de 1358.",
    "Elle date de la Révolution.",
    "Elle date des guerres de Religion."
   ],
   "orale": "Le jeune roi en garda un mauvais souvenir.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-204",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle assemblée se proclama Assemblée nationale en juin 1789 ?",
   "bonne": "Le tiers état",
   "faux": [
    "La noblesse",
    "Le clergé seul",
    "Le Sénat"
   ],
   "explFaux": [
    "Elle n’en prit pas l’initiative.",
    "Une partie rejoignit ensuite le mouvement.",
    "Il n’existait pas."
   ],
   "orale": "Vint ensuite le serment du Jeu de paume.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-205",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle bataille de 1792 précéda la proclamation de la République ?",
   "bonne": "Valmy",
   "faux": [
    "Jemmapes",
    "Fleurus",
    "Marengo"
   ],
   "explFaux": [
    "Elle eut lieu en novembre.",
    "Elle date de 1794.",
    "Elle date de 1800."
   ],
   "orale": "La victoire de Valmy date du 20 septembre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-206",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel accord de 1801 régla les rapports entre Bonaparte et le pape ?",
   "bonne": "Le Concordat",
   "faux": [
    "Le traité d’Amiens",
    "Le Code civil",
    "La paix de Lunéville"
   ],
   "explFaux": [
    "Il date de 1802 avec l’Angleterre.",
    "Il date de 1804.",
    "Elle concerne l’Autriche."
   ],
   "orale": "Il resta en vigueur jusqu’en 1905, sauf en Alsace-Moselle.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-207",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Comment appelle-t-on le retour de Napoléon au pouvoir en 1815 ?",
   "bonne": "Les Cent-Jours",
   "faux": [
    "La Restauration",
    "Le Consulat",
    "La Monarchie de Juillet"
   ],
   "explFaux": [
    "C’est le retour des Bourbons.",
    "Il date de 1799.",
    "Elle date de 1830."
   ],
   "orale": "L’épisode s’acheva après Waterloo.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-208",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel poète fut une figure du gouvernement provisoire de 1848 ?",
   "bonne": "Lamartine",
   "faux": [
    "Musset",
    "Vigny",
    "Baudelaire"
   ],
   "explFaux": [
    "Il ne joua pas ce rôle.",
    "Il ne fut pas au gouvernement.",
    "Il n’y siégea pas."
   ],
   "orale": "Lamartine défendit le drapeau tricolore.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-209",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle loi de 1884 autorisa les syndicats ?",
   "bonne": "La loi Waldeck-Rousseau",
   "faux": [
    "La loi Le Chapelier",
    "La loi Ollivier",
    "La loi Ferry"
   ],
   "explFaux": [
    "Elle les interdisait en 1791.",
    "Elle concerne la grève en 1864.",
    "Elle concerne l’école."
   ],
   "orale": "C’est une date clé du droit du travail.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-210",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle crise de 1898 opposa la France et l’Angleterre au Soudan ?",
   "bonne": "Fachoda",
   "faux": [
    "Agadir",
    "Tanger",
    "Suez"
   ],
   "explFaux": [
    "Elle opposa la France à l’Allemagne en 1911.",
    "Elle date de 1905 avec l’Allemagne.",
    "Elle date de 1956."
   ],
   "orale": "La France se retira.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-211",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle bataille de septembre 1914 est associée aux taxis parisiens ?",
   "bonne": "La Marne",
   "faux": [
    "La Somme",
    "Le Chemin des Dames",
    "Verdun"
   ],
   "explFaux": [
    "Elle date de 1916.",
    "Elle date de 1917.",
    "Elle date de 1916."
   ],
   "orale": "Des taxis transportèrent des soldats au front.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-212",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel général mena l’offensive du Chemin des Dames en 1917 ?",
   "bonne": "Nivelle",
   "faux": [
    "Foch",
    "Joffre",
    "Pétain"
   ],
   "explFaux": [
    "Il devint généralissime en 1918.",
    "Il avait été écarté.",
    "Il remplaça Nivelle."
   ],
   "orale": "L’échec provoqua des mutineries.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-213",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quels accords de 1938 cédèrent les Sudètes à l’Allemagne ?",
   "bonne": "Les accords de Munich",
   "faux": [
    "Le pacte germano-soviétique",
    "Les accords de Locarno",
    "Les accords Matignon"
   ],
   "explFaux": [
    "Il date de 1939.",
    "Ils datent de 1925.",
    "Ils concernent le travail en 1936."
   ],
   "orale": "Daladier et Chamberlain les signèrent.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-214",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "À quelle date Paris fut-il libéré ?",
   "bonne": "Août 1944",
   "faux": [
    "Juin 1944",
    "Mai 1945",
    "Novembre 1944"
   ],
   "explFaux": [
    "C’est le débarquement.",
    "C’est la capitulation.",
    "C’est la libération de Strasbourg."
   ],
   "orale": "La 2e division blindée de Leclerc y entra.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-215",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel général commandait la 2e division blindée en 1944 ?",
   "bonne": "Leclerc",
   "faux": [
    "De Lattre de Tassigny",
    "Juin",
    "Giraud"
   ],
   "explFaux": [
    "Il commandait la 1re armée.",
    "Il commanda en Italie.",
    "Il ne commandait pas cette division."
   ],
   "orale": "Leclerc avait juré de libérer Strasbourg.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-216",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle conférence de 1944 posa les bases du FMI ?",
   "bonne": "Bretton Woods",
   "faux": [
    "Dumbarton Oaks",
    "Yalta",
    "Potsdam"
   ],
   "explFaux": [
    "Elle prépara l’ONU.",
    "Elle date de 1945.",
    "Elle date de 1945."
   ],
   "orale": "Elle organisa le système monétaire d’après-guerre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-217",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel président du Conseil négocia la paix en Indochine en 1954 ?",
   "bonne": "Pierre Mendès France",
   "faux": [
    "Guy Mollet",
    "Antoine Pinay",
    "Edgar Faure"
   ],
   "explFaux": [
    "Il gouverna en 1956.",
    "Il gouverna en 1952.",
    "Il gouverna en 1955."
   ],
   "orale": "Les accords furent signés à Genève.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-218",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel canal fut nationalisé par Nasser en 1956 ?",
   "bonne": "Le canal de Suez",
   "faux": [
    "Le canal de Panama",
    "Le canal de Kiel",
    "Le canal de Corinthe"
   ],
   "explFaux": [
    "Il n’est pas en Égypte.",
    "Il est en Allemagne.",
    "Il est en Grèce."
   ],
   "orale": "Cela déclencha une crise internationale.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-219",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel président fut élu en 1995 après deux septennats de Mitterrand ?",
   "bonne": "Jacques Chirac",
   "faux": [
    "Lionel Jospin",
    "Édouard Balladur",
    "Valéry Giscard d’Estaing"
   ],
   "explFaux": [
    "Il fut battu au second tour.",
    "Il fut éliminé au premier tour.",
    "Il ne se présentait pas."
   ],
   "orale": "Chirac fut réélu en 2002.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-220",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel référendum français de 2000 modifia la durée du mandat présidentiel ?",
   "bonne": "Il instaura le quinquennat",
   "faux": [
    "Il créa l’euro",
    "Il abolit la peine de mort",
    "Il abaissa la majorité"
   ],
   "explFaux": [
    "Ce n’était pas l’objet.",
    "C’était fait depuis 1981.",
    "C’était fait en 1974."
   ],
   "orale": "Le mandat passa de sept à cinq ans.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-221",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel président de la IVe République fut élu en 1954 ?",
   "bonne": "René Coty",
   "faux": [
    "Vincent Auriol",
    "Charles de Gaulle",
    "Gaston Doumergue"
   ],
   "explFaux": [
    "Il fut élu en 1947.",
    "Il fut élu en 1958.",
    "Il présida avant la guerre."
   ],
   "orale": "Coty appela de Gaulle en 1958.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-222",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel papetier lança un mouvement de défense des commerçants dans les années 1950 ?",
   "bonne": "Pierre Poujade",
   "faux": [
    "Antoine Pinay",
    "Jean Lecanuet",
    "Pierre Mendès France"
   ],
   "explFaux": [
    "Il était industriel et ministre.",
    "Il fut candidat en 1965.",
    "Il n’a pas lancé ce mouvement."
   ],
   "orale": "On parle encore de poujadisme.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-223",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle formule de Gaulle lança-t-il à Montréal en 1967 ?",
   "bonne": "Vive le Québec libre !",
   "faux": [
    "Je vous ai compris !",
    "Paris libéré !",
    "Aidez-moi !"
   ],
   "explFaux": [
    "Il la prononça à Alger en 1958.",
    "Il la prononça en 1944.",
    "Il la prononça lors du putsch de 1961."
   ],
   "orale": "La phrase provoqua un incident diplomatique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-224",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Où de Gaulle prononça-t-il « Je vous ai compris » en 1958 ?",
   "bonne": "À Alger",
   "faux": [
    "À Oran seulement",
    "À Paris",
    "À Londres"
   ],
   "explFaux": [
    "La formule célèbre fut dite à Alger.",
    "Ce n’était pas à Paris.",
    "C’est là qu’il parla en 1940."
   ],
   "orale": "La foule était massée devant le gouvernement général.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-225",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel président succéda à de Gaulle en 1969 ?",
   "bonne": "Georges Pompidou",
   "faux": [
    "Alain Poher",
    "Valéry Giscard d’Estaing",
    "Jacques Chaban-Delmas"
   ],
   "explFaux": [
    "Il assura l’intérim.",
    "Il fut élu en 1974.",
    "Il devint Premier ministre."
   ],
   "orale": "De Gaulle démissionna après un référendum.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-226",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel aéroport parisien ouvrit à Roissy en 1974 ?",
   "bonne": "Charles-de-Gaulle",
   "faux": [
    "Orly",
    "Le Bourget",
    "Beauvais"
   ],
   "explFaux": [
    "Il est plus ancien.",
    "Il est plus ancien.",
    "Ce n’est pas Roissy."
   ],
   "orale": "Son premier terminal est circulaire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-227",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel train à grande vitesse fut mis en service entre Paris et Lyon en 1981 ?",
   "bonne": "Le TGV",
   "faux": [
    "L’Aérotrain",
    "Le Mistral",
    "L’Eurostar"
   ],
   "explFaux": [
    "Il ne fut jamais exploité commercialement.",
    "C’était un train classique.",
    "Il date de 1994."
   ],
   "orale": "Il raccourcit beaucoup le trajet.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-228",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chanteur et humoriste lança les Restos du Cœur en 1985 ?",
   "bonne": "Coluche",
   "faux": [
    "Daniel Balavoine",
    "Jean-Jacques Goldman",
    "Thierry Le Luron"
   ],
   "explFaux": [
    "Il s’engagea aussi, sans les fonder.",
    "Il écrivit leur chanson.",
    "Il était imitateur."
   ],
   "orale": "La première campagne débuta en hiver.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-229",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle fusée européenne fit son premier vol en 1979 ?",
   "bonne": "Ariane",
   "faux": [
    "Véronique",
    "Diamant",
    "Hermès"
   ],
   "explFaux": [
    "C’est une fusée plus ancienne.",
    "C’est un lanceur français plus ancien.",
    "Cette navette ne vola jamais."
   ],
   "orale": "Ariane décolle de Kourou.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-230",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel fut le premier Français dans l’espace, en 1982 ?",
   "bonne": "Jean-Loup Chrétien",
   "faux": [
    "Patrick Baudry",
    "Claudie Haigneré",
    "Thomas Pesquet"
   ],
   "explFaux": [
    "Il vola en 1985.",
    "Elle vola en 1996.",
    "Il vola en 2016."
   ],
   "orale": "Il vola avec les Soviétiques.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-231",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel grand incendie de 2019 frappa un monument de Paris ?",
   "bonne": "Celui de Notre-Dame",
   "faux": [
    "Celui de l’Opéra",
    "Celui du Louvre",
    "Celui du Panthéon"
   ],
   "explFaux": [
    "Ce n’est pas cet événement.",
    "Ce n’est pas cet événement.",
    "Ce n’est pas cet événement."
   ],
   "orale": "La cathédrale a rouvert fin 2024.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-232",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville eut lieu en 1998 la première greffe d’une main ?",
   "bonne": "Lyon",
   "faux": [
    "Paris",
    "Amiens",
    "Lille"
   ],
   "explFaux": [
    "Elle ne s’y est pas déroulée.",
    "C’est la greffe de visage de 2005.",
    "Elle ne s’y est pas déroulée."
   ],
   "orale": "L’équipe internationale comptait Jean-Michel Dubernard.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-233",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pape polonais fut élu en 1978 ?",
   "bonne": "Jean-Paul II",
   "faux": [
    "Jean XXIII",
    "Paul VI",
    "Benoît XVI"
   ],
   "explFaux": [
    "Il était italien.",
    "Il était italien.",
    "Il était allemand."
   ],
   "orale": "Il s’appelait Karol Wojtyla.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-234",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle reine des Pays-Bas abdiqua en 2013 ?",
   "bonne": "Beatrix",
   "faux": [
    "Juliana",
    "Wilhelmine",
    "Máxima"
   ],
   "explFaux": [
    "Elle abdiqua en 1980.",
    "Elle abdiqua en 1948.",
    "Elle est l’épouse du roi."
   ],
   "orale": "Son fils Willem-Alexander lui succéda.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-235",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel prince monégasque épousa Grace Kelly en 1956 ?",
   "bonne": "Rainier III",
   "faux": [
    "Albert II",
    "Louis II",
    "Pierre de Polignac"
   ],
   "explFaux": [
    "C’est leur fils.",
    "C’était son grand-père.",
    "C’était son père."
   ],
   "orale": "Le mariage fit rêver le monde.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-236",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel écrivain fut ministre des Affaires culturelles sous de Gaulle ?",
   "bonne": "André Malraux",
   "faux": [
    "François Mauriac",
    "Maurice Druon",
    "Albert Camus"
   ],
   "explFaux": [
    "Il fut un soutien sans être ce ministre.",
    "Il fut ministre sous Pompidou.",
    "Il ne fut pas ministre."
   ],
   "orale": "Malraux créa les maisons de la culture.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-237",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pays fit la révolution de 1956 écrasée par les chars soviétiques ?",
   "bonne": "La Hongrie",
   "faux": [
    "La Tchécoslovaquie",
    "La Pologne",
    "La Yougoslavie"
   ],
   "explFaux": [
    "C’est en 1968.",
    "La révolte de 1956 n’y finit pas ainsi.",
    "Elle n’était pas dans le pacte de Varsovie."
   ],
   "orale": "Budapest fut le cœur du soulèvement.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-238",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel était le nom du premier sous-marin nucléaire lanceur d’engins français ?",
   "bonne": "Le Redoutable",
   "faux": [
    "Le Triomphant",
    "La Jeanne d’Arc",
    "Le Clemenceau"
   ],
   "explFaux": [
    "C’est une génération suivante.",
    "C’était un porte-hélicoptères.",
    "C’était un porte-avions."
   ],
   "orale": "On peut le visiter à Cherbourg.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-239",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui tenta un putsch à Alger en 1961 ?",
   "bonne": "Des généraux opposés à la politique algérienne",
   "faux": [
    "Des syndicats d’étudiants",
    "Le FLN",
    "Des députés communistes"
   ],
   "explFaux": [
    "Ils ne menèrent pas ce putsch.",
    "Il combattait l’armée française.",
    "Ils n’en étaient pas les auteurs."
   ],
   "orale": "De Gaulle parla d’un quarteron de généraux en retraite.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-240",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Imaginée par Maurice Lauré, la TVA fut étendue au commerce de détail dans quelle décennie ?",
   "bonne": "Les années 1960",
   "faux": [
    "Les années 1930",
    "Les années 1980",
    "Les années 2000"
   ],
   "explFaux": [
    "La TVA n’existait pas.",
    "Elle était déjà en place.",
    "Elle était très ancienne."
   ],
   "orale": "La généralisation date de 1968.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-241",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on l’homme qui ferrait les chevaux et travaillait le métal ?",
   "bonne": "Le forgeron",
   "faux": [
    "Le meunier",
    "Le tisserand",
    "Le potier"
   ],
   "explFaux": [
    "Il moud le grain.",
    "Il fabrique du tissu.",
    "Il travaille l’argile."
   ],
   "orale": "Le forgeron chauffait et frappait le métal.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-242",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui faisait la farine dans un moulin ?",
   "bonne": "Le meunier",
   "faux": [
    "Le forgeron",
    "Le berger",
    "Le menuisier"
   ],
   "explFaux": [
    "Il travaille le fer.",
    "Il garde les moutons.",
    "Il travaille le bois."
   ],
   "orale": "Le meunier moulait le grain.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-243",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi tournait un moulin au bord d’une rivière ?",
   "bonne": "Avec l’eau",
   "faux": [
    "Avec une pile",
    "Avec de l’essence",
    "Avec un moteur électrique"
   ],
   "explFaux": [
    "Elle n’existait pas.",
    "Elle n’était pas utilisée.",
    "Il n’existait pas."
   ],
   "orale": "La roue tournait grâce au courant.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-244",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le bateau long des Vikings ?",
   "bonne": "Le drakkar",
   "faux": [
    "Le paquebot",
    "Le sous-marin",
    "Le pédalo"
   ],
   "explFaux": [
    "C’est un grand navire moderne.",
    "Il va sous l’eau.",
    "C’est un jeu de plage."
   ],
   "orale": "Le drakkar avançait à voile et à rames.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-245",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que construisait-on autour d’une ville pour la protéger ?",
   "bonne": "Des remparts",
   "faux": [
    "Des toboggans",
    "Des piscines",
    "Des autoroutes"
   ],
   "explFaux": [
    "Ils servent à jouer.",
    "Elles ne protègent pas.",
    "Elles sont modernes."
   ],
   "orale": "Les remparts sont de hautes murailles.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-246",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle une grande église avec un évêque ?",
   "bonne": "Une cathédrale",
   "faux": [
    "Une chaumière",
    "Une grange",
    "Une auberge"
   ],
   "explFaux": [
    "C’est une maison au toit de paille.",
    "Elle abrite les récoltes.",
    "On y loge les voyageurs."
   ],
   "orale": "Les cathédrales sont très grandes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-247",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quoi était fait le toit d’une chaumière ?",
   "bonne": "De paille",
   "faux": [
    "De verre",
    "De plastique",
    "D’acier"
   ],
   "explFaux": [
    "Il coûtait trop cher.",
    "Il n’existait pas.",
    "Ce n’était pas l’usage."
   ],
   "orale": "Le chaume est de la paille séchée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-248",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui apprenait à devenir chevalier en servant un seigneur ?",
   "bonne": "L’écuyer",
   "faux": [
    "Le bouffon",
    "Le moine",
    "Le marchand"
   ],
   "explFaux": [
    "Il amusait la cour.",
    "Il priait au monastère.",
    "Il vendait des produits."
   ],
   "orale": "L’écuyer aidait le chevalier.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-249",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui amusait le roi avec des blagues et un bonnet à grelots ?",
   "bonne": "Le bouffon",
   "faux": [
    "Le bourreau",
    "Le greffier",
    "Le garde"
   ],
   "explFaux": [
    "Il n’amusait personne.",
    "Il écrivait des actes.",
    "Il surveillait."
   ],
   "orale": "Le bouffon faisait rire la cour.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-250",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelaient les combats de chevaliers organisés pour le spectacle ?",
   "bonne": "Des tournois",
   "faux": [
    "Des marchés",
    "Des moissons",
    "Des carnavals"
   ],
   "explFaux": [
    "On y vend des produits.",
    "On y récolte.",
    "On s’y déguise."
   ],
   "orale": "Les chevaliers joutaient avec des lances.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-251",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quoi les Égyptiens écrivaient-ils souvent ?",
   "bonne": "Sur du papyrus",
   "faux": [
    "Sur des écrans",
    "Sur du plastique",
    "Sur des ardoises électroniques"
   ],
   "explFaux": [
    "Ils n’existaient pas.",
    "Il n’existait pas.",
    "Elles sont modernes."
   ],
   "orale": "Le papyrus vient d’une plante.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-252",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on un corps conservé de l’Égypte ancienne ?",
   "bonne": "Une momie",
   "faux": [
    "Une statue",
    "Un fantôme",
    "Un robot"
   ],
   "explFaux": [
    "Elle est sculptée.",
    "Il est dans les histoires.",
    "Il est moderne."
   ],
   "orale": "Les momies étaient entourées de bandelettes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-253",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel fleuve faisait vivre l’Égypte ancienne ?",
   "bonne": "Le Nil",
   "faux": [
    "La Seine",
    "L’Amazone",
    "La Tamise"
   ],
   "explFaux": [
    "Elle est en France.",
    "Elle est en Amérique.",
    "Elle est en Angleterre."
   ],
   "orale": "Les crues du Nil fertilisaient la terre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-254",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelait la grande barrière construite en Chine pour se défendre ?",
   "bonne": "La Grande Muraille",
   "faux": [
    "Le mur de Berlin",
    "La ligne Maginot",
    "Le Colisée"
   ],
   "explFaux": [
    "Il était en Allemagne.",
    "Elle est en France.",
    "C’est une arène à Rome."
   ],
   "orale": "La Grande Muraille est très longue.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-255",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que les Romains construisaient pour transporter l’eau ?",
   "bonne": "Des aqueducs",
   "faux": [
    "Des phares",
    "Des pyramides",
    "Des igloos"
   ],
   "explFaux": [
    "Ils guident les bateaux.",
    "Elles sont égyptiennes.",
    "Ce sont des abris de neige."
   ],
   "orale": "Le pont du Gard en faisait partie.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-256",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la voiture tirée par des chevaux pour les courses romaines ?",
   "bonne": "Un char",
   "faux": [
    "Un tracteur",
    "Un wagon",
    "Une luge"
   ],
   "explFaux": [
    "Il est moderne.",
    "Il roule sur des rails.",
    "Elle glisse sur la neige."
   ],
   "orale": "Les courses de chars attiraient les foules.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-257",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’utilisaient les chevaliers pour se protéger des coups, au bras ?",
   "bonne": "Un bouclier",
   "faux": [
    "Un oreiller",
    "Un panier",
    "Un éventail"
   ],
   "explFaux": [
    "Il ne protège pas au combat.",
    "Il sert à porter.",
    "Il fait de l’air."
   ],
   "orale": "Le bouclier portait souvent un blason.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-258",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on le dessin qui représente une famille noble sur un bouclier ?",
   "bonne": "Un blason",
   "faux": [
    "Un timbre",
    "Un badge de super-héros",
    "Un panneau routier"
   ],
   "explFaux": [
    "Il sert au courrier.",
    "Il est moderne.",
    "Il sert à la circulation."
   ],
   "orale": "Le blason permettait de se reconnaître.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-259",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Qui est le géant de l’histoire française, roi à la « barbe fleurie » dans les légendes ?",
   "bonne": "Charlemagne",
   "faux": [
    "Louis XIV",
    "Napoléon",
    "Vercingétorix"
   ],
   "explFaux": [
    "Il portait une perruque.",
    "Il ne portait pas de barbe.",
    "Il n’avait pas ce surnom."
   ],
   "orale": "La légende lui donne une grande barbe.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-260",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel roi voulait que chacun ait la poule au pot ?",
   "bonne": "Henri IV",
   "faux": [
    "Louis XVI",
    "Clovis",
    "Saint Louis"
   ],
   "explFaux": [
    "La formule ne lui est pas attribuée.",
    "La formule ne lui est pas attribuée.",
    "La formule ne lui est pas attribuée."
   ],
   "orale": "C’est une tradition liée à Henri IV.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-261",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "À quelle période les hommes ont-ils commencé l’agriculture ?",
   "bonne": "Le Néolithique",
   "faux": [
    "Le Paléolithique",
    "Le Moyen Âge",
    "L’Antiquité"
   ],
   "explFaux": [
    "Les hommes y chassaient et cueillaient.",
    "L’agriculture existait depuis longtemps.",
    "Elle commence après."
   ],
   "orale": "Au Néolithique, on cultive et on élève.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-262",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quels monuments de pierres dressées date-t-on du Néolithique en Bretagne ?",
   "bonne": "Les menhirs",
   "faux": [
    "Les donjons",
    "Les aqueducs",
    "Les beffrois"
   ],
   "explFaux": [
    "Ils sont médiévaux.",
    "Ils sont romains.",
    "Ils sont médiévaux."
   ],
   "orale": "Menhir signifie pierre longue.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-263",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on une table de pierre préhistorique ?",
   "bonne": "Un dolmen",
   "faux": [
    "Un menhir",
    "Un obélisque",
    "Un totem"
   ],
   "explFaux": [
    "C’est une pierre debout.",
    "Il est égyptien.",
    "C’est un mât sculpté."
   ],
   "orale": "Les dolmens servaient de sépultures.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-264",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel peuple antique a diffusé l’alphabet depuis le Levant ?",
   "bonne": "Les Phéniciens",
   "faux": [
    "Les Vikings",
    "Les Aztèques",
    "Les Huns"
   ],
   "explFaux": [
    "Ils sont bien plus tardifs.",
    "Ils étaient en Amérique.",
    "Ils n’ont pas diffusé d’alphabet."
   ],
   "orale": "L’alphabet grec en dérive.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-265",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle cité grecque est célèbre pour ses guerriers ?",
   "bonne": "Sparte",
   "faux": [
    "Athènes",
    "Delphes",
    "Olympie"
   ],
   "explFaux": [
    "Elle est connue pour la démocratie.",
    "Elle est connue pour son oracle.",
    "Elle est connue pour les Jeux."
   ],
   "orale": "L’éducation spartiate était rude.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-266",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Où est née la démocratie antique la plus célèbre ?",
   "bonne": "À Athènes",
   "faux": [
    "À Sparte",
    "À Rome",
    "À Babylone"
   ],
   "explFaux": [
    "Elle avait un autre régime.",
    "Elle était une république.",
    "C’était une monarchie."
   ],
   "orale": "Les citoyens votaient à l’assemblée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-267",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Selon la légende, qui fonda Rome ?",
   "bonne": "Romulus",
   "faux": [
    "Jules César",
    "Hercule",
    "Ulysse"
   ],
   "explFaux": [
    "Il vécut bien plus tard.",
    "La légende de Rome ne lui revient pas.",
    "Il est le héros de l’Odyssée."
   ],
   "orale": "Romulus et Rémus furent nourris par une louve.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-268",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville d’Afrique du Nord fut la grande rivale de Rome ?",
   "bonne": "Carthage",
   "faux": [
    "Alexandrie",
    "Athènes",
    "Sparte"
   ],
   "explFaux": [
    "Elle était en Égypte.",
    "Elle est en Grèce.",
    "Elle est en Grèce."
   ],
   "orale": "Les guerres puniques les opposèrent.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-269",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelait la ville de Paris à l’époque romaine ?",
   "bonne": "Lutèce",
   "faux": [
    "Lugdunum",
    "Massilia",
    "Burdigala"
   ],
   "explFaux": [
    "C’est Lyon.",
    "C’est Marseille.",
    "C’est Bordeaux."
   ],
   "orale": "Les Parisii vivaient à cet endroit.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-270",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelait Lyon à l’époque romaine ?",
   "bonne": "Lugdunum",
   "faux": [
    "Lutèce",
    "Tolosa",
    "Nemausus"
   ],
   "explFaux": [
    "C’est Paris.",
    "C’est Toulouse.",
    "C’est Nîmes."
   ],
   "orale": "Lyon était la capitale des Gaules.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-271",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel chef des Huns envahit la Gaule au 5e siècle ?",
   "bonne": "Attila",
   "faux": [
    "Gengis Khan",
    "Alaric",
    "Tamerlan"
   ],
   "explFaux": [
    "Il vécut au 13e siècle.",
    "Il dirigeait les Wisigoths.",
    "Il vécut au 14e siècle."
   ],
   "orale": "Attila fut arrêté aux champs Catalauniques.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-272",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel neveu de Charlemagne selon la légende mourut à Roncevaux ?",
   "bonne": "Roland",
   "faux": [
    "Olivier de Clisson",
    "Lancelot",
    "Bayard"
   ],
   "explFaux": [
    "Il vécut au 14e siècle.",
    "C’est un chevalier du roi Arthur.",
    "Il mourut en 1524."
   ],
   "orale": "La « Chanson de Roland » le célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-273",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel chevalier fut surnommé « sans peur et sans reproche » ?",
   "bonne": "Bayard",
   "faux": [
    "Du Guesclin",
    "Roland",
    "Richard"
   ],
   "explFaux": [
    "On le surnommait le Dogue noir.",
    "Il n’a pas cette formule.",
    "On le surnommait Cœur de Lion."
   ],
   "orale": "Il aurait adoubé François Ier.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-274",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel connétable breton combattit les Anglais sous Charles V ?",
   "bonne": "Du Guesclin",
   "faux": [
    "Bayard",
    "Jeanne d’Arc",
    "Surcouf"
   ],
   "explFaux": [
    "Il vécut plus tard.",
    "Elle n’était pas connétable.",
    "C’était un corsaire."
   ],
   "orale": "Il reconquit de nombreuses places.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-275",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la période de renouveau artistique aux 15e et 16e siècles ?",
   "bonne": "La Renaissance",
   "faux": [
    "Les Lumières",
    "Le romantisme",
    "L’Antiquité"
   ],
   "explFaux": [
    "C’est le 18e siècle.",
    "C’est le 19e siècle.",
    "Elle est bien plus ancienne."
   ],
   "orale": "Elle partit d’Italie.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-276",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel artiste et savant italien mourut en France en 1519 ?",
   "bonne": "Léonard de Vinci",
   "faux": [
    "Michel-Ange",
    "Raphaël",
    "Galilée"
   ],
   "explFaux": [
    "Il mourut à Rome.",
    "Il mourut à Rome.",
    "Il mourut en Italie bien plus tard."
   ],
   "orale": "François Ier l’avait invité à Amboise.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-277",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le commerce d’êtres humains entre l’Afrique, l’Europe et les Amériques ?",
   "bonne": "La traite atlantique",
   "faux": [
    "La route de la soie",
    "La Hanse",
    "Le troc viking"
   ],
   "explFaux": [
    "Elle relie Asie et Europe.",
    "C’est une association de marchands du Nord.",
    "Ce n’est pas cela."
   ],
   "orale": "Des millions d’Africains furent déportés.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-278",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel roi donna son nom à la Louisiane ?",
   "bonne": "Louis XIV",
   "faux": [
    "Louis XVI",
    "Saint Louis",
    "Louis XIII"
   ],
   "explFaux": [
    "La colonie fut nommée avant sa naissance.",
    "Elle ne fut pas nommée pour lui.",
    "Il était mort lors de l’exploration."
   ],
   "orale": "Cavelier de La Salle la nomma en 1682.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-279",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel chant devint l’hymne national français ?",
   "bonne": "La Marseillaise",
   "faux": [
    "Le Chant du départ",
    "La Carmagnole",
    "L’Internationale"
   ],
   "explFaux": [
    "C’est un autre chant révolutionnaire.",
    "C’est une chanson révolutionnaire.",
    "C’est un chant du mouvement ouvrier."
   ],
   "orale": "Rouget de Lisle la composa en 1792.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-280",
   "theme": "TH_CLA_HIS",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle machine servit aux exécutions pendant la Révolution ?",
   "bonne": "La guillotine",
   "faux": [
    "La catapulte",
    "La herse",
    "La charrue"
   ],
   "explFaux": [
    "C’est une arme de siège.",
    "C’est une grille de château.",
    "C’est un outil agricole."
   ],
   "orale": "Son nom vient du docteur Guillotin.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-281",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel code de lois babylonien est l’un des plus anciens connus ?",
   "bonne": "Le code d’Hammurabi",
   "faux": [
    "Le code Napoléon",
    "La loi des Douze Tables",
    "Le code Justinien"
   ],
   "explFaux": [
    "Il date de 1804.",
    "Elle est romaine et plus tardive.",
    "Il date du 6e siècle."
   ],
   "orale": "Il est conservé au Louvre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-282",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle bataille de 490 avant notre ère opposa Athéniens et Perses ?",
   "bonne": "Marathon",
   "faux": [
    "Salamine",
    "Les Thermopyles",
    "Platées"
   ],
   "explFaux": [
    "Elle eut lieu dix ans plus tard sur mer.",
    "Elle eut lieu en 480.",
    "Elle eut lieu en 479."
   ],
   "orale": "La course du marathon s’en inspire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-283",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier empereur de Rome ?",
   "bonne": "Auguste",
   "faux": [
    "Jules César",
    "Néron",
    "Marc Aurèle"
   ],
   "explFaux": [
    "Il ne fut pas empereur.",
    "Il régna plus tard.",
    "Il régna au 2e siècle."
   ],
   "orale": "Octave reçut le titre d’Auguste en 27 avant notre ère.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-284",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année Jules César fut-il assassiné ?",
   "bonne": "44 avant notre ère",
   "faux": [
    "52 avant notre ère",
    "14 après notre ère",
    "476"
   ],
   "explFaux": [
    "C’est la bataille d’Alésia.",
    "C’est la mort d’Auguste.",
    "C’est la fin de l’Empire d’Occident."
   ],
   "orale": "Il fut tué aux ides de mars.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-285",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel événement de 622 marque le début du calendrier musulman ?",
   "bonne": "L’Hégire",
   "faux": [
    "La prise de Jérusalem",
    "La bataille de Poitiers",
    "La première croisade"
   ],
   "explFaux": [
    "Elle n’est pas le point de départ.",
    "Elle est plus tardive.",
    "Elle date de 1096."
   ],
   "orale": "C’est le départ de Mahomet pour Médine.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-286",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel empereur byzantin fit bâtir Sainte-Sophie ?",
   "bonne": "Justinien",
   "faux": [
    "Constantin",
    "Héraclius",
    "Charlemagne"
   ],
   "explFaux": [
    "Il fonda Constantinople, mais l’édifice actuel est plus tardif.",
    "Il régna au 7e siècle.",
    "Il était empereur en Occident."
   ],
   "orale": "L’édifice fut achevé en 537.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-287",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel conquérant mongol fonda un immense empire au 13e siècle ?",
   "bonne": "Gengis Khan",
   "faux": [
    "Attila",
    "Soliman",
    "Saladin"
   ],
   "explFaux": [
    "Il vécut au 5e siècle.",
    "Il était ottoman.",
    "Il était sultan au 12e siècle."
   ],
   "orale": "L’empire s’étendit de la Chine à l’Europe.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-288",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel voyageur vénitien raconta son séjour en Chine au 13e siècle ?",
   "bonne": "Marco Polo",
   "faux": [
    "Christophe Colomb",
    "Magellan",
    "Amerigo Vespucci"
   ],
   "explFaux": [
    "Il était génois et plus tardif.",
    "Il était portugais.",
    "Il était florentin et plus tardif."
   ],
   "orale": "Son livre décrit la cour de Kubilaï Khan.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-289",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel pape lança l’appel à la première croisade en 1095 ?",
   "bonne": "Urbain II",
   "faux": [
    "Grégoire VII",
    "Innocent III",
    "Jean-Paul II"
   ],
   "explFaux": [
    "Il mourut en 1085.",
    "Il fut pape vers 1200.",
    "Il est du 20e siècle."
   ],
   "orale": "L’appel fut lancé à Clermont.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-290",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel sultan reprit Jérusalem en 1187 ?",
   "bonne": "Saladin",
   "faux": [
    "Soliman",
    "Mehmet II",
    "Haroun al-Rachid"
   ],
   "explFaux": [
    "Il régna au 16e siècle.",
    "Il prit Constantinople.",
    "Il régna vers 800."
   ],
   "orale": "Il battit les croisés à Hattin.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-291",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel navigateur portugais atteignit l’Inde par la mer en 1498 ?",
   "bonne": "Vasco de Gama",
   "faux": [
    "Magellan",
    "Bartolomeu Dias",
    "Cabral"
   ],
   "explFaux": [
    "Il partit en 1519.",
    "Il doubla le cap de Bonne-Espérance sans atteindre l’Inde.",
    "Il atteignit le Brésil puis l’Inde ensuite."
   ],
   "orale": "Il contourna l’Afrique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-292",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel conquistador soumit l’Empire aztèque ?",
   "bonne": "Cortés",
   "faux": [
    "Pizarro",
    "Colomb",
    "Balboa"
   ],
   "explFaux": [
    "Il soumit les Incas.",
    "Il n’a pas conquis le Mexique.",
    "Il aperçut le Pacifique."
   ],
   "orale": "Tenochtitlan tomba en 1521.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-293",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel conquistador soumit l’Empire inca ?",
   "bonne": "Pizarro",
   "faux": [
    "Cortés",
    "Magellan",
    "Cartier"
   ],
   "explFaux": [
    "Il conquit le Mexique.",
    "Il était navigateur.",
    "Il explora le Canada."
   ],
   "orale": "Atahualpa fut capturé en 1532.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-294",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel roi d’Angleterre rompit avec Rome et eut six épouses ?",
   "bonne": "Henri VIII",
   "faux": [
    "Richard III",
    "George III",
    "Charles Ier"
   ],
   "explFaux": [
    "Il mourut en 1485.",
    "Il régna au 18e siècle.",
    "Il fut exécuté en 1649."
   ],
   "orale": "Il fonda l’Église anglicane.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-295",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle reine d’Angleterre vit la défaite de l’Invincible Armada ?",
   "bonne": "Élisabeth Ire",
   "faux": [
    "Marie Tudor",
    "Victoria",
    "Anne"
   ],
   "explFaux": [
    "Elle mourut avant.",
    "Elle régna au 19e siècle.",
    "Elle régna au début du 18e siècle."
   ],
   "orale": "La flotte espagnole échoua en 1588.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-296",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel tsar russe modernisa son pays et fonda Saint-Pétersbourg ?",
   "bonne": "Pierre le Grand",
   "faux": [
    "Ivan le Terrible",
    "Nicolas II",
    "Alexandre II"
   ],
   "explFaux": [
    "Il régna au 16e siècle.",
    "Il fut le dernier tsar.",
    "Il abolit le servage."
   ],
   "orale": "La ville fut fondée en 1703.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-297",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le mouvement d’idées du 18e siècle avec Voltaire et Diderot ?",
   "bonne": "Les Lumières",
   "faux": [
    "La Renaissance",
    "La Réforme",
    "Le romantisme"
   ],
   "explFaux": [
    "Elle précède de deux siècles.",
    "C’est un mouvement religieux du 16e.",
    "Il vient après."
   ],
   "orale": "L’« Encyclopédie » en est l’emblème.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-298",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle grande transformation débuta en Grande-Bretagne au 18e siècle ?",
   "bonne": "La révolution industrielle",
   "faux": [
    "La révolution agricole du Néolithique",
    "La révolution numérique",
    "La Glorieuse Révolution"
   ],
   "explFaux": [
    "Elle est préhistorique.",
    "Elle est du 20e siècle.",
    "Elle est politique."
   ],
   "orale": "La machine à vapeur y joua un grand rôle.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-299",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel inventeur écossais perfectionna la machine à vapeur ?",
   "bonne": "James Watt",
   "faux": [
    "George Stephenson",
    "Edison",
    "Denis Papin"
   ],
   "explFaux": [
    "Il est connu pour la locomotive.",
    "Il est américain.",
    "Il fit des essais bien avant et était français."
   ],
   "orale": "L’unité de puissance porte son nom.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-300",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays vendit la Louisiane aux États-Unis en 1803 ?",
   "bonne": "La France",
   "faux": [
    "L’Espagne",
    "Le Royaume-Uni",
    "La Russie"
   ],
   "explFaux": [
    "Elle avait rendu le territoire à la France.",
    "Il ne la possédait pas.",
    "Elle vendit l’Alaska."
   ],
   "orale": "Bonaparte conclut la vente.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-301",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle défaite navale française de 1805 assura la maîtrise des mers aux Britanniques ?",
   "bonne": "Trafalgar",
   "faux": [
    "Aboukir",
    "La Hougue",
    "Lépante"
   ],
   "explFaux": [
    "Elle date de 1798.",
    "Elle date de 1692.",
    "Elle opposa Ottomans et coalition en 1571."
   ],
   "orale": "Nelson y mourut.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-302",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En quelle année la campagne de Russie de Napoléon eut-elle lieu ?",
   "bonne": "1812",
   "faux": [
    "1805",
    "1809",
    "1815"
   ],
   "explFaux": [
    "C’est Austerlitz.",
    "C’est Wagram.",
    "C’est Waterloo."
   ],
   "orale": "La retraite fut désastreuse.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-303",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel libérateur donna son nom à la Bolivie ?",
   "bonne": "Simón Bolívar",
   "faux": [
    "San Martín",
    "Miranda",
    "Sucre"
   ],
   "explFaux": [
    "Il libéra l’Argentine, le Chili et le Pérou en partie.",
    "Il est un précurseur.",
    "Il donna son nom à une ville."
   ],
   "orale": "On l’appelle le Libertador.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-304",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays fut unifié autour de 1861 avec Cavour et Garibaldi ?",
   "bonne": "L’Italie",
   "faux": [
    "L’Allemagne",
    "La Grèce",
    "La Belgique"
   ],
   "explFaux": [
    "Son unité date de 1871 avec Bismarck.",
    "Son indépendance est plus ancienne.",
    "Elle naquit en 1830."
   ],
   "orale": "Victor-Emmanuel II devint roi.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-305",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel président américain abolit l’esclavage pendant la guerre de Sécession ?",
   "bonne": "Abraham Lincoln",
   "faux": [
    "George Washington",
    "Ulysses Grant",
    "Theodore Roosevelt"
   ],
   "explFaux": [
    "Il vécut bien avant.",
    "Il fut général puis président ensuite.",
    "Il gouverna vers 1900."
   ],
   "orale": "Lincoln fut assassiné en 1865.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-306",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle ère japonaise, à partir de 1868, lança la modernisation ?",
   "bonne": "L’ère Meiji",
   "faux": [
    "L’ère Edo",
    "L’ère Showa",
    "L’ère Heisei"
   ],
   "explFaux": [
    "Elle précède.",
    "Elle débute en 1926.",
    "Elle débute en 1989."
   ],
   "orale": "L’empereur reprit le pouvoir.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-307",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle guerre de 1870 entraîna la chute du Second Empire ?",
   "bonne": "La guerre franco-prussienne",
   "faux": [
    "La guerre de Crimée",
    "La guerre du Mexique",
    "La guerre d’Italie"
   ],
   "explFaux": [
    "Elle date des années 1850.",
    "Elle ne renversa pas le régime.",
    "Elle date de 1859."
   ],
   "orale": "L’empereur fut capturé à Sedan.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-308",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui présidait la République lors de l’Exposition de 1889 et de la tour Eiffel ?",
   "bonne": "Sadi Carnot",
   "faux": [
    "Jules Grévy",
    "Félix Faure",
    "Émile Loubet"
   ],
   "explFaux": [
    "Il démissionna en 1887.",
    "Il fut élu en 1895.",
    "Il fut élu en 1899."
   ],
   "orale": "1889 marquait le centenaire de la Révolution.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-309",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel paquebot coula en avril 1912 ?",
   "bonne": "Le Titanic",
   "faux": [
    "Le Lusitania",
    "Le Normandie",
    "Le France"
   ],
   "explFaux": [
    "Il fut torpillé en 1915.",
    "Il brûla en 1942.",
    "Il n’a pas coulé."
   ],
   "orale": "Il avait heurté un iceberg.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-310",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays entra dans la Première Guerre mondiale en 1917 aux côtés de l’Entente ?",
   "bonne": "Les États-Unis",
   "faux": [
    "L’Italie",
    "La Russie",
    "La Turquie"
   ],
   "explFaux": [
    "Elle entra en 1915.",
    "Elle en sortit alors.",
    "Elle était dans l’autre camp."
   ],
   "orale": "Leur arrivée pesa sur l’issue.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-311",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel traité de 1918 fit sortir la Russie de la guerre ?",
   "bonne": "Brest-Litovsk",
   "faux": [
    "Sèvres",
    "Trianon",
    "Saint-Germain"
   ],
   "explFaux": [
    "Il concernait l’Empire ottoman.",
    "Il concernait la Hongrie.",
    "Il concernait l’Autriche."
   ],
   "orale": "Les bolcheviks le signèrent.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-312",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel dirigeant soviétique gouverna de la fin des années 1920 à 1953 ?",
   "bonne": "Staline",
   "faux": [
    "Lénine",
    "Trotski",
    "Khrouchtchev"
   ],
   "explFaux": [
    "Il mourut en 1924.",
    "Il fut écarté.",
    "Il lui succéda."
   ],
   "orale": "Son régime fit des millions de victimes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-313",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle guerre civile ravagea l’Espagne de 1936 à 1939 ?",
   "bonne": "La guerre d’Espagne",
   "faux": [
    "La guerre carliste",
    "La guerre d’indépendance espagnole",
    "La guerre hispano-américaine"
   ],
   "explFaux": [
    "Elle date du 19e siècle.",
    "Elle date de Napoléon.",
    "Elle date de 1898."
   ],
   "orale": "Franco en sortit vainqueur.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-314",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En quelle année l’Allemagne attaqua-t-elle l’URSS ?",
   "bonne": "1941",
   "faux": [
    "1939",
    "1943",
    "1944"
   ],
   "explFaux": [
    "C’est le pacte puis l’invasion de la Pologne.",
    "C’est la fin de Stalingrad.",
    "C’est le débarquement."
   ],
   "orale": "L’opération fut appelée Barbarossa.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-315",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle bataille sur la Volga fut un tournant de la Seconde Guerre mondiale ?",
   "bonne": "Stalingrad",
   "faux": [
    "Koursk",
    "El-Alamein",
    "Midway"
   ],
   "explFaux": [
    "C’est une autre bataille de 1943.",
    "Elle eut lieu en Égypte.",
    "Elle eut lieu dans le Pacifique."
   ],
   "orale": "L’armée allemande capitula début 1943.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-316",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel tribunal jugea les principaux dirigeants nazis après 1945 ?",
   "bonne": "Le tribunal de Nuremberg",
   "faux": [
    "La Cour de La Haye actuelle",
    "Le tribunal de Tokyo",
    "Le tribunal de Versailles"
   ],
   "explFaux": [
    "La Cour pénale internationale date de 2002.",
    "Il jugea des Japonais.",
    "Il n’existe pas."
   ],
   "orale": "La notion de crime contre l’humanité y fut appliquée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-317",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel État fut proclamé en mai 1948 au Proche-Orient ?",
   "bonne": "Israël",
   "faux": [
    "La Jordanie",
    "Le Liban",
    "La Syrie"
   ],
   "explFaux": [
    "Son indépendance date de 1946.",
    "Son indépendance date de 1943.",
    "Son indépendance date des années 1940 avant."
   ],
   "orale": "David Ben Gourion lut la proclamation.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-318",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle conférence de 1955 réunit les pays d’Asie et d’Afrique ?",
   "bonne": "Bandung",
   "faux": [
    "Brazzaville",
    "Belgrade",
    "Berlin"
   ],
   "explFaux": [
    "Elle date de 1944.",
    "Elle fonda les non-alignés en 1961.",
    "Elle partagea l’Afrique en 1885."
   ],
   "orale": "Elle affirma le tiers-monde.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-319",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel homme politique ivoirien devint le premier président de son pays ?",
   "bonne": "Félix Houphouët-Boigny",
   "faux": [
    "Léopold Sédar Senghor",
    "Modibo Keïta",
    "Sékou Touré"
   ],
   "explFaux": [
    "Il présida le Sénégal.",
    "Il présida le Mali.",
    "Il présida la Guinée."
   ],
   "orale": "Il gouverna de 1960 à 1993.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-320",
   "theme": "TH_CLA_HIS",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel poète fut le premier président du Sénégal ?",
   "bonne": "Léopold Sédar Senghor",
   "faux": [
    "Aimé Césaire",
    "Houphouët-Boigny",
    "Cheikh Anta Diop"
   ],
   "explFaux": [
    "Il fut maire de Fort-de-France.",
    "Il présida la Côte d’Ivoire.",
    "Il était historien."
   ],
   "orale": "Il entra à l’Académie française.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-321",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle bataille de 1346 vit la victoire des Anglais au début de la guerre de Cent Ans ?",
   "bonne": "Crécy",
   "faux": [
    "Castillon",
    "Patay",
    "Bouvines"
   ],
   "explFaux": [
    "Elle termina la guerre en 1453.",
    "C’est une victoire française de 1429.",
    "Elle date de 1214."
   ],
   "orale": "Les archers anglais dominèrent.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-322",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel traité de 1420 désigna le roi d’Angleterre héritier de France ?",
   "bonne": "Le traité de Troyes",
   "faux": [
    "Le traité de Brétigny",
    "Le traité d’Arras",
    "Le traité de Picquigny"
   ],
   "explFaux": [
    "Il date de 1360.",
    "Il date de 1435.",
    "Il date de 1475."
   ],
   "orale": "Le dauphin fut déshérité.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-323",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel roi de France agrandit le royaume face à Charles le Téméraire ?",
   "bonne": "Louis XI",
   "faux": [
    "Charles VII",
    "Louis XII",
    "Charles VIII"
   ],
   "explFaux": [
    "Il mourut en 1461.",
    "Il régna après.",
    "Il lança les guerres d’Italie."
   ],
   "orale": "La Bourgogne revint en partie à la couronne.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-324",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle reine gouverna pendant la minorité de Charles IX ?",
   "bonne": "Catherine de Médicis",
   "faux": [
    "Marie de Médicis",
    "Anne d’Autriche",
    "Blanche de Castille"
   ],
   "explFaux": [
    "Elle gouverna pour Louis XIII.",
    "Elle gouverna pour Louis XIV.",
    "Elle gouverna pour Saint Louis."
   ],
   "orale": "Elle affronta les guerres de Religion.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-325",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui assassina Henri IV en 1610 ?",
   "bonne": "Ravaillac",
   "faux": [
    "Damiens",
    "Jacques Clément",
    "Louvel"
   ],
   "explFaux": [
    "Il frappa Louis XV.",
    "Il tua Henri III.",
    "Il tua le duc de Berry."
   ],
   "orale": "Le roi fut frappé dans son carrosse.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-326",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel surintendant de Louis XIV fut arrêté en 1661 ?",
   "bonne": "Fouquet",
   "faux": [
    "Colbert",
    "Louvois",
    "Le Tellier"
   ],
   "explFaux": [
    "Il lui succéda dans les finances.",
    "Il était chargé de la guerre.",
    "Il fut chancelier."
   ],
   "orale": "La fête de Vaux-le-Vicomte est restée célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-327",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel ingénieur fortifia de nombreuses villes sous Louis XIV ?",
   "bonne": "Vauban",
   "faux": [
    "Le Nôtre",
    "Mansart",
    "Le Vau"
   ],
   "explFaux": [
    "Il dessinait les jardins.",
    "Il était architecte de palais.",
    "Il était architecte."
   ],
   "orale": "Plusieurs de ses ouvrages sont à l’Unesco.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-328",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel contrôleur général tenta de libéraliser le commerce des grains sous Louis XVI ?",
   "bonne": "Turgot",
   "faux": [
    "Necker",
    "Calonne",
    "Law"
   ],
   "explFaux": [
    "Il mena une autre politique.",
    "Il vint plus tard.",
    "Il agit sous la Régence."
   ],
   "orale": "Il fut renvoyé en 1776.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-329",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle nuit d’août 1789 abolit les privilèges ?",
   "bonne": "La nuit du 4 août",
   "faux": [
    "La nuit du 10 août",
    "La nuit de Varennes",
    "La nuit du 9 thermidor"
   ],
   "explFaux": [
    "Le 10 août 1792 renversa la monarchie.",
    "Elle date de juin 1791.",
    "Elle date de 1794."
   ],
   "orale": "L’Assemblée vota dans l’enthousiasme.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-330",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Où Louis XVI fut-il arrêté lors de sa fuite en 1791 ?",
   "bonne": "À Varennes",
   "faux": [
    "À Valmy",
    "À Vincennes",
    "À Versailles"
   ],
   "explFaux": [
    "C’est une bataille de 1792.",
    "Il n’y fut pas arrêté.",
    "Il avait quitté Paris."
   ],
   "orale": "Il fut ramené à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-331",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel roi fut surnommé le « roi citoyen » ?",
   "bonne": "Louis-Philippe",
   "faux": [
    "Charles X",
    "Louis XVIII",
    "Louis XVI"
   ],
   "explFaux": [
    "Il défendait l’ancienne monarchie.",
    "Il n’avait pas ce surnom.",
    "Il n’avait pas ce surnom."
   ],
   "orale": "Il régna de 1830 à 1848.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-332",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel ministre fit voter une grande loi sur l’instruction primaire en 1833 ?",
   "bonne": "Guizot",
   "faux": [
    "Ferry",
    "Falloux",
    "Duruy"
   ],
   "explFaux": [
    "Ses lois datent des années 1880.",
    "Sa loi date de 1850.",
    "Il agit sous le Second Empire."
   ],
   "orale": "Chaque commune devait avoir une école de garçons.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-333",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui fit voter en 1901 la loi sur les associations ?",
   "bonne": "Waldeck-Rousseau",
   "faux": [
    "Combes",
    "Briand",
    "Jaurès"
   ],
   "explFaux": [
    "Il l’appliqua avec rigueur ensuite.",
    "Il porta la loi de 1905.",
    "Il n’en fut pas l’auteur."
   ],
   "orale": "La loi de 1901 reste en vigueur.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-334",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel rapporteur porta la loi de séparation de 1905 ?",
   "bonne": "Aristide Briand",
   "faux": [
    "Jules Ferry",
    "Émile Combes",
    "Poincaré"
   ],
   "explFaux": [
    "Il mourut en 1893.",
    "Il n’était plus au pouvoir lors du vote.",
    "Il n’en fut pas le rapporteur."
   ],
   "orale": "Briand chercha l’apaisement.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-335",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel président de la République fut assassiné à Lyon en 1894 ?",
   "bonne": "Sadi Carnot",
   "faux": [
    "Paul Doumer",
    "Félix Faure",
    "Jean Casimir-Perier"
   ],
   "explFaux": [
    "Il fut tué en 1932 à Paris.",
    "Il mourut à l’Élysée en 1899.",
    "Il démissionna en 1895."
   ],
   "orale": "Un anarchiste le poignarda.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-336",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel ministre organisa la Sécurité sociale en 1945 avec Pierre Laroque ?",
   "bonne": "Ambroise Croizat",
   "faux": [
    "Léon Blum",
    "Jean Zay",
    "Pierre Mendès France"
   ],
   "explFaux": [
    "Il dirigea le Front populaire.",
    "Il était mort en 1944.",
    "Il s’occupait d’économie."
   ],
   "orale": "Les ordonnances datent d’octobre 1945.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-337",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel accord de juin 1936 augmenta les salaires et reconnut les droits syndicaux ?",
   "bonne": "Les accords Matignon",
   "faux": [
    "Les accords de Grenelle",
    "Les accords de Munich",
    "Les accords d’Évian"
   ],
   "explFaux": [
    "Ils datent de mai 1968.",
    "Ils concernent les Sudètes en 1938.",
    "Ils concernent l’Algérie."
   ],
   "orale": "Ils furent signés sous le Front populaire.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-338",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel projet européen l’Assemblée française rejeta-t-elle en 1954 ?",
   "bonne": "La communauté de défense",
   "faux": [
    "La CECA",
    "Le Marché commun",
    "L’euro"
   ],
   "explFaux": [
    "Elle avait été ratifiée.",
    "Il fut adopté en 1957.",
    "Il est bien plus tardif."
   ],
   "orale": "On l’appelait la CED.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-339",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel référendum français de 1962 instaura l’élection du président au suffrage universel direct ?",
   "bonne": "Celui d’octobre 1962",
   "faux": [
    "Celui de 1958",
    "Celui de 1969",
    "Celui de 1972"
   ],
   "explFaux": [
    "Il approuva la Constitution.",
    "Il entraîna le départ de de Gaulle.",
    "Il portait sur l’Europe."
   ],
   "orale": "La première élection eut lieu en 1965.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-340",
   "theme": "TH_CLA_HIS",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui affronta de Gaulle au second tour de 1965 ?",
   "bonne": "François Mitterrand",
   "faux": [
    "Jean Lecanuet",
    "Georges Pompidou",
    "Gaston Defferre"
   ],
   "explFaux": [
    "Il fut éliminé au premier tour.",
    "Il ne se présentait pas.",
    "Il n’était pas candidat au final."
   ],
   "orale": "De Gaulle l’emporta.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-341",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel président du Conseil fit distribuer du lait dans les écoles en 1954 ?",
   "bonne": "Pierre Mendès France",
   "faux": [
    "Guy Mollet",
    "Antoine Pinay",
    "Joseph Laniel"
   ],
   "explFaux": [
    "Il gouverna en 1956.",
    "Il est lié au franc.",
    "Il le précéda."
   ],
   "orale": "La mesure marqua les écoliers.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-342",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "En 1956, à combien de semaines les congés payés sont-ils passés ?",
   "bonne": "Trois semaines",
   "faux": [
    "Deux semaines",
    "Quatre semaines",
    "Cinq semaines"
   ],
   "explFaux": [
    "C’était avant 1956.",
    "Elle vint en 1969.",
    "Elle vint en 1982."
   ],
   "orale": "La troisième semaine date de 1956.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-343",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "En quelle année la cinquième semaine de congés payés fut-elle instaurée ?",
   "bonne": "1982",
   "faux": [
    "1936",
    "1969",
    "1998"
   ],
   "explFaux": [
    "C’est la création des deux semaines.",
    "C’est la quatrième semaine.",
    "C’est la loi sur les 35 heures."
   ],
   "orale": "Elle accompagna les 39 heures.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-344",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle loi de 1965 permit aux femmes mariées de travailler sans l’accord du mari ?",
   "bonne": "La réforme des régimes matrimoniaux",
   "faux": [
    "La loi Veil",
    "La loi Roudy",
    "La loi Neuwirth"
   ],
   "explFaux": [
    "Elle concerne l’IVG.",
    "Elle date de 1983.",
    "Elle concerne la contraception."
   ],
   "orale": "Elles purent aussi ouvrir un compte librement.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-345",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle loi de 1967 autorisa la contraception ?",
   "bonne": "La loi Neuwirth",
   "faux": [
    "La loi Veil",
    "La loi Badinter",
    "La loi Evin"
   ],
   "explFaux": [
    "Elle concerne l’IVG.",
    "Elle abolit la peine de mort.",
    "Elle vise le tabac."
   ],
   "orale": "Lucien Neuwirth la défendit.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-346",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel ministre donna son nom à la loi de 1991 sur le tabac et l’alcool ?",
   "bonne": "Claude Évin",
   "faux": [
    "Bernard Kouchner",
    "Simone Veil",
    "Jack Lang"
   ],
   "explFaux": [
    "Il est lié à l’humanitaire.",
    "Elle porta une première loi antitabac en 1976.",
    "Il était à la Culture."
   ],
   "orale": "La publicité fut très encadrée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-347",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "En quelle année Jack Lang lança-t-il la Fête de la musique ?",
   "bonne": "1982",
   "faux": [
    "1968",
    "1989",
    "1975"
   ],
   "explFaux": [
    "Elle n’existait pas.",
    "C’est le bicentenaire.",
    "Elle n’existait pas."
   ],
   "orale": "Elle a lieu chaque 21 juin.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-348",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel anniversaire la France célébra-t-elle en 1989 ?",
   "bonne": "Le bicentenaire de la Révolution",
   "faux": [
    "Le centenaire de 1914",
    "Les mille ans de Clovis",
    "Le centenaire de Napoléon"
   ],
   "explFaux": [
    "Il fut célébré en 2014.",
    "Ce n’est pas le cas.",
    "Ce n’est pas l’événement."
   ],
   "orale": "Un grand défilé eut lieu à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-349",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel monument moderne fut inauguré à la Défense en 1989 ?",
   "bonne": "La Grande Arche",
   "faux": [
    "La pyramide du Louvre seulement",
    "Le Centre Pompidou",
    "La tour Montparnasse"
   ],
   "explFaux": [
    "Elle est au Louvre.",
    "Il date de 1977.",
    "Elle date de 1973."
   ],
   "orale": "Elle prolonge l’axe historique.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-350",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pont ouvert en 1995 franchit l’estuaire de la Seine ?",
   "bonne": "Le pont de Normandie",
   "faux": [
    "Le pont de Tancarville",
    "Le viaduc de Millau",
    "Le pont de l’île de Ré"
   ],
   "explFaux": [
    "Il date de 1959.",
    "Il franchit le Tarn.",
    "Il date de 1988."
   ],
   "orale": "Il relie Le Havre à Honfleur.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-351",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle monnaie a remplacé le franc en 2002 ?",
   "bonne": "L’euro",
   "faux": [
    "L’écu",
    "Le nouveau franc",
    "La livre"
   ],
   "explFaux": [
    "Il ne fut pas une monnaie en circulation.",
    "Il date de 1960.",
    "Ce n’est pas une monnaie française actuelle."
   ],
   "orale": "1 euro valait 6,55957 francs.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-352",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pape visita la France à Lourdes en 2004 ?",
   "bonne": "Jean-Paul II",
   "faux": [
    "Benoît XVI",
    "François",
    "Paul VI"
   ],
   "explFaux": [
    "Il vint à Lourdes en 2008.",
    "Il fut élu en 2013.",
    "Il mourut en 1978."
   ],
   "orale": "Ce fut l’un de ses derniers voyages.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-353",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel fut le premier secrétaire général de l’ONU ?",
   "bonne": "Trygve Lie",
   "faux": [
    "Dag Hammarskjöld",
    "U Thant",
    "Kofi Annan"
   ],
   "explFaux": [
    "Il fut le deuxième.",
    "Il fut le troisième.",
    "Il fut bien plus tardif."
   ],
   "orale": "Il était norvégien.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-354",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pont aérien ravitailla une ville en 1948-1949 ?",
   "bonne": "Celui de Berlin",
   "faux": [
    "Celui de Sarajevo",
    "Celui de Budapest",
    "Celui de Saïgon"
   ],
   "explFaux": [
    "Il date des années 1990.",
    "Il n’y en eut pas ainsi.",
    "Il n’est pas ce cas."
   ],
   "orale": "Les Soviétiques bloquaient les routes.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-355",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle guerre en Asie dura de 1950 à 1953 ?",
   "bonne": "La guerre de Corée",
   "faux": [
    "La guerre du Vietnam",
    "La guerre d’Indochine",
    "La guerre sino-japonaise"
   ],
   "explFaux": [
    "Elle est plus tardive pour les Américains.",
    "Elle commença en 1946.",
    "Elle est antérieure."
   ],
   "orale": "La péninsule reste divisée.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-356",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dirigeant soviétique dénonça les crimes de Staline en 1956 ?",
   "bonne": "Khrouchtchev",
   "faux": [
    "Brejnev",
    "Molotov",
    "Gorbatchev"
   ],
   "explFaux": [
    "Il vint ensuite.",
    "Il était proche de Staline.",
    "Il arriva en 1985."
   ],
   "orale": "Le rapport fut présenté au congrès du parti.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-357",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle reine d’Iran, épouse du shah, était très suivie par la presse dans les années 1950 ?",
   "bonne": "Soraya",
   "faux": [
    "Farah Diba",
    "Fawzia",
    "Noor"
   ],
   "explFaux": [
    "Son mariage date de 1959.",
    "Elle fut la première épouse dans les années 1940.",
    "Elle fut reine de Jordanie."
   ],
   "orale": "Son divorce émut les lecteurs.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-358",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel roi du Maroc régna de 1961 à 1999 ?",
   "bonne": "Hassan II",
   "faux": [
    "Mohammed V",
    "Mohammed VI",
    "Youssef"
   ],
   "explFaux": [
    "Il mourut en 1961.",
    "Il règne depuis 1999.",
    "Il régna au début du siècle."
   ],
   "orale": "Il succéda à son père.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-359",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle première ministre indienne fut assassinée en 1984 ?",
   "bonne": "Indira Gandhi",
   "faux": [
    "Benazir Bhutto",
    "Golda Meir",
    "Sirimavo Bandaranaike"
   ],
   "explFaux": [
    "Elle était pakistanaise, tuée en 2007.",
    "Elle dirigea Israël.",
    "Elle dirigea le Sri Lanka."
   ],
   "orale": "Elle était la fille de Nehru.",
   "detail": ""
  },
  {
   "id": "CLA-HIS-360",
   "theme": "TH_CLA_HIS",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel président égyptien signa la paix avec Israël et fut assassiné en 1981 ?",
   "bonne": "Sadate",
   "faux": [
    "Nasser",
    "Moubarak",
    "Néguib"
   ],
   "explFaux": [
    "Il mourut en 1970.",
    "Il lui succéda.",
    "Il fut le premier président."
   ],
   "orale": "Il avait reçu le Nobel de la paix.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-001",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de pattes a une araignée ?",
   "bonne": "Huit",
   "faux": [
    "Six",
    "Quatre",
    "Dix"
   ],
   "explFaux": [
    "Six pattes, ce sont les insectes.",
    "C’est le cas du chien ou du chat.",
    "Le crabe en a dix."
   ],
   "orale": "L’araignée a huit pattes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-002",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fabriquent les abeilles ?",
   "bonne": "Du miel",
   "faux": [
    "Du lait",
    "De la soie",
    "Du beurre"
   ],
   "explFaux": [
    "Le lait vient des mammifères.",
    "La soie vient surtout d’un ver.",
    "Le beurre vient du lait."
   ],
   "orale": "Les abeilles fabriquent le miel avec le nectar.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-003",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel organe bat dans ta poitrine ?",
   "bonne": "Le cœur",
   "faux": [
    "L’estomac",
    "Le cerveau",
    "Le rein"
   ],
   "explFaux": [
    "Il sert à digérer.",
    "Il est dans la tête.",
    "Il filtre le sang."
   ],
   "orale": "Le cœur envoie le sang dans tout le corps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-004",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que devient une chenille ?",
   "bonne": "Un papillon",
   "faux": [
    "Une grenouille",
    "Un escargot",
    "Un oiseau"
   ],
   "explFaux": [
    "La grenouille vient d’un têtard.",
    "L’escargot naît déjà escargot.",
    "L’oiseau sort d’un œuf."
   ],
   "orale": "La chenille se transforme en papillon.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-005",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le petit de la grenouille ?",
   "bonne": "Le têtard",
   "faux": [
    "Le poussin",
    "Le veau",
    "Le faon"
   ],
   "explFaux": [
    "C’est le petit de la poule.",
    "C’est le petit de la vache.",
    "C’est le petit du cerf."
   ],
   "orale": "Le têtard grandit puis devient grenouille.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-006",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel astre nous éclaire le jour ?",
   "bonne": "Le Soleil",
   "faux": [
    "La Lune",
    "Mars",
    "Une comète"
   ],
   "explFaux": [
    "On la voit surtout la nuit.",
    "C’est une planète.",
    "On en voit rarement."
   ],
   "orale": "Le Soleil est une étoile.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-007",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que faut-il à une plante pour pousser ?",
   "bonne": "De l’eau et de la lumière",
   "faux": [
    "Du chocolat",
    "Le noir complet",
    "Du sable sec seulement"
   ],
   "explFaux": [
    "Les plantes n’en mangent pas.",
    "Sans lumière elle s’abîme.",
    "Sans eau elle meurt."
   ],
   "orale": "L’eau et la lumière aident la plante à grandir.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-008",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi respirons-nous ?",
   "bonne": "Les poumons",
   "faux": [
    "Les genoux",
    "Les oreilles",
    "Les cheveux"
   ],
   "explFaux": [
    "Ce sont des articulations.",
    "Elles servent à entendre.",
    "Ils ne respirent pas."
   ],
   "orale": "L’air entre dans les poumons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-009",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est le plus grand du monde ?",
   "bonne": "La baleine bleue",
   "faux": [
    "L’éléphant",
    "La girafe",
    "Le requin blanc"
   ],
   "explFaux": [
    "C’est le plus gros animal terrestre.",
    "C’est le plus haut animal terrestre.",
    "Il est bien plus petit."
   ],
   "orale": "La baleine bleue peut dépasser 25 mètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-010",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que l’eau devient quand elle gèle ?",
   "bonne": "De la glace",
   "faux": [
    "De la vapeur",
    "Du sable",
    "De l’huile"
   ],
   "explFaux": [
    "Cela arrive quand elle chauffe.",
    "Le sable vient des roches.",
    "L’eau ne devient pas de l’huile."
   ],
   "orale": "Le froid transforme l’eau en glace.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-011",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal pond des œufs ?",
   "bonne": "La poule",
   "faux": [
    "La vache",
    "Le chien",
    "Le lapin"
   ],
   "explFaux": [
    "Elle met au monde un veau.",
    "Il met au monde des chiots.",
    "Il met au monde des lapereaux."
   ],
   "orale": "La poule pond des œufs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-012",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quoi est faite la pluie ?",
   "bonne": "D’eau",
   "faux": [
    "De lait",
    "De jus",
    "De sable"
   ],
   "explFaux": [
    "Le lait ne tombe pas du ciel.",
    "Ce n’est pas du jus.",
    "Le sable reste au sol."
   ],
   "orale": "La pluie est faite de gouttes d’eau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-013",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sens utilise-t-on avec le nez ?",
   "bonne": "L’odorat",
   "faux": [
    "La vue",
    "L’ouïe",
    "Le goût"
   ],
   "explFaux": [
    "Elle utilise les yeux.",
    "Elle utilise les oreilles.",
    "Il utilise surtout la langue."
   ],
   "orale": "Le nez sert à sentir les odeurs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-014",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel arbre donne des glands ?",
   "bonne": "Le chêne",
   "faux": [
    "Le sapin",
    "Le pommier",
    "Le palmier"
   ],
   "explFaux": [
    "Il donne des cônes.",
    "Il donne des pommes.",
    "Il donne par exemple des dattes."
   ],
   "orale": "Les glands poussent sur le chêne.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-015",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle planète habitons-nous ?",
   "bonne": "La Terre",
   "faux": [
    "Mars",
    "Vénus",
    "Jupiter"
   ],
   "explFaux": [
    "Aucun humain n’y habite.",
    "Il y fait bien trop chaud.",
    "C’est une géante gazeuse."
   ],
   "orale": "Nous vivons sur la Terre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-016",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal dort la tête en bas ?",
   "bonne": "La chauve-souris",
   "faux": [
    "Le cheval",
    "La vache",
    "Le hérisson"
   ],
   "explFaux": [
    "Il dort souvent debout.",
    "Elle dort couchée.",
    "Il dort en boule."
   ],
   "orale": "La chauve-souris s’accroche par les pattes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-017",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quelle saison vient après l’hiver ?",
   "bonne": "Le printemps",
   "faux": [
    "L’automne",
    "L’été",
    "La saison des pluies"
   ],
   "explFaux": [
    "Il vient avant l’hiver.",
    "Il vient après le printemps.",
    "Ce n’est pas une de nos quatre saisons."
   ],
   "orale": "Après l’hiver vient le printemps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-018",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on un animal qui mange seulement des plantes ?",
   "bonne": "Un herbivore",
   "faux": [
    "Un carnivore",
    "Un omnivore",
    "Un insectivore"
   ],
   "explFaux": [
    "Il mange de la viande.",
    "Il mange de tout.",
    "Il mange des insectes."
   ],
   "orale": "La vache est un herbivore.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-019",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Combien de couleurs cite-t-on d’habitude dans l’arc-en-ciel ?",
   "bonne": "Sept",
   "faux": [
    "Trois",
    "Cinq",
    "Douze"
   ],
   "explFaux": [
    "Il y en a davantage.",
    "On en cite plus.",
    "C’est trop."
   ],
   "orale": "Du rouge au violet, on en cite sept.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-020",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que mange surtout le panda géant ?",
   "bonne": "Du bambou",
   "faux": [
    "Du poisson",
    "Des bananes",
    "Du fromage"
   ],
   "explFaux": [
    "Ce n’est pas sa nourriture habituelle.",
    "Ce sont surtout les singes qu’on imagine avec.",
    "Il n’en mange pas."
   ],
   "orale": "Le panda passe des heures à manger du bambou.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-021",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de planètes compte le système solaire ?",
   "bonne": "Huit",
   "faux": [
    "Neuf",
    "Sept",
    "Dix"
   ],
   "explFaux": [
    "Pluton n’est plus comptée depuis 2006.",
    "Il en manque une.",
    "C’est trop."
   ],
   "orale": "Il y a huit planètes autour du Soleil.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-022",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle planète est surnommée la planète rouge ?",
   "bonne": "Mars",
   "faux": [
    "Vénus",
    "Jupiter",
    "Neptune"
   ],
   "explFaux": [
    "On l’appelle l’étoile du Berger.",
    "Elle est surtout rayée.",
    "Elle est bleue."
   ],
   "orale": "La rouille de son sol donne à Mars sa couleur.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-023",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "À quelle température l’eau pure bout-elle au niveau de la mer ?",
   "bonne": "100 °C",
   "faux": [
    "50 °C",
    "0 °C",
    "200 °C"
   ],
   "explFaux": [
    "L’eau est chaude mais ne bout pas.",
    "Elle gèle à cette température.",
    "C’est bien au-dessus."
   ],
   "orale": "L’eau bout à 100 degrés Celsius.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-024",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel gaz les plantes absorbent-elles pour la photosynthèse ?",
   "bonne": "Le dioxyde de carbone",
   "faux": [
    "L’oxygène",
    "L’hélium",
    "Le méthane"
   ],
   "explFaux": [
    "Elles en rejettent grâce à la photosynthèse.",
    "Il n’intervient pas.",
    "Il n’intervient pas."
   ],
   "orale": "Les plantes captent le CO2 et libèrent de l’oxygène.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-025",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel est le plus grand organe du corps humain ?",
   "bonne": "La peau",
   "faux": [
    "Le foie",
    "Le cerveau",
    "Le cœur"
   ],
   "explFaux": [
    "C’est le plus gros organe interne.",
    "Il est plus petit.",
    "Il a la taille d’un poing."
   ],
   "orale": "La peau couvre tout le corps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-026",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus grosse planète du système solaire ?",
   "bonne": "Jupiter",
   "faux": [
    "Saturne",
    "Neptune",
    "La Terre"
   ],
   "explFaux": [
    "Elle est deuxième.",
    "Elle est plus petite.",
    "Elle est bien plus petite."
   ],
   "orale": "Jupiter est la géante du système solaire.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-027",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel animal est un mammifère ?",
   "bonne": "Le dauphin",
   "faux": [
    "Le requin",
    "Le crocodile",
    "Le manchot"
   ],
   "explFaux": [
    "C’est un poisson.",
    "C’est un reptile.",
    "C’est un oiseau."
   ],
   "orale": "Le dauphin allaite son petit et respire de l’air.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-028",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien d’os compte environ un squelette adulte ?",
   "bonne": "206",
   "faux": [
    "50",
    "500",
    "1000"
   ],
   "explFaux": [
    "C’est bien trop peu.",
    "C’est trop.",
    "C’est beaucoup trop."
   ],
   "orale": "Un adulte a environ 206 os.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-029",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle force nous attire vers le sol ?",
   "bonne": "La gravité",
   "faux": [
    "Le magnétisme",
    "Le frottement",
    "L’électricité"
   ],
   "explFaux": [
    "Il agit sur les aimants.",
    "Il freine le mouvement.",
    "Ce n’est pas elle qui nous retient."
   ],
   "orale": "La gravité nous garde au sol.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-030",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le satellite naturel de la Terre ?",
   "bonne": "La Lune",
   "faux": [
    "Titan",
    "Europe",
    "Le Soleil"
   ],
   "explFaux": [
    "C’est une lune de Saturne.",
    "C’est une lune de Jupiter.",
    "C’est une étoile."
   ],
   "orale": "La Lune tourne autour de la Terre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-031",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la formule de l’eau ?",
   "bonne": "H2O",
   "faux": [
    "CO2",
    "O2",
    "NaCl"
   ],
   "explFaux": [
    "C’est le dioxyde de carbone.",
    "C’est le dioxygène.",
    "C’est le sel de cuisine."
   ],
   "orale": "Deux atomes d’hydrogène et un d’oxygène.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-032",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel animal est le plus rapide à la course sur terre ?",
   "bonne": "Le guépard",
   "faux": [
    "Le lion",
    "Le cheval",
    "Le lévrier"
   ],
   "explFaux": [
    "Il est moins rapide.",
    "Il est plus lent que le guépard.",
    "Il est rapide mais moins."
   ],
   "orale": "Le guépard dépasse 90 km/h sur de courtes distances.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-033",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle la transformation de l’eau liquide en vapeur ?",
   "bonne": "L’évaporation",
   "faux": [
    "La condensation",
    "La fusion",
    "La solidification"
   ],
   "explFaux": [
    "C’est l’inverse.",
    "C’est le passage de solide à liquide.",
    "C’est le passage à l’état solide."
   ],
   "orale": "La chaleur fait évaporer l’eau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-034",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel organe filtre le sang et produit l’urine ?",
   "bonne": "Le rein",
   "faux": [
    "Le poumon",
    "L’estomac",
    "La rate"
   ],
   "explFaux": [
    "Il échange des gaz.",
    "Il digère.",
    "Elle ne fabrique pas l’urine."
   ],
   "orale": "Nous avons généralement deux reins.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-035",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel scientifique est associé à la chute d’une pomme et à la gravitation ?",
   "bonne": "Isaac Newton",
   "faux": [
    "Albert Einstein",
    "Galilée",
    "Charles Darwin"
   ],
   "explFaux": [
    "Il est connu pour la relativité.",
    "Il est connu pour ses observations du ciel.",
    "Il est connu pour l’évolution."
   ],
   "orale": "Newton a formulé la loi de la gravitation.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-036",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel oiseau ne sait pas voler ?",
   "bonne": "L’autruche",
   "faux": [
    "L’aigle",
    "L’hirondelle",
    "Le pigeon"
   ],
   "explFaux": [
    "C’est un grand planeur.",
    "C’est une grande voyageuse.",
    "Il vole très bien."
   ],
   "orale": "L’autruche court très vite mais ne vole pas.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-037",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les animaux sans colonne vertébrale ?",
   "bonne": "Les invertébrés",
   "faux": [
    "Les vertébrés",
    "Les mammifères",
    "Les amphibiens"
   ],
   "explFaux": [
    "Ils en ont une.",
    "Ce sont des vertébrés.",
    "Ce sont des vertébrés."
   ],
   "orale": "Insectes et vers sont des invertébrés.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-038",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le métal liquide à température ambiante le plus connu ?",
   "bonne": "Le mercure",
   "faux": [
    "Le fer",
    "L’or",
    "L’aluminium"
   ],
   "explFaux": [
    "Il est solide.",
    "Il est solide.",
    "Il est solide."
   ],
   "orale": "Le mercure servait dans les thermomètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-039",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle partie de la plante puise l’eau dans le sol ?",
   "bonne": "Les racines",
   "faux": [
    "Les feuilles",
    "Les fleurs",
    "Les fruits"
   ],
   "explFaux": [
    "Elles captent surtout la lumière.",
    "Elles servent à la reproduction.",
    "Ils contiennent les graines."
   ],
   "orale": "Les racines absorbent l’eau et les sels minéraux.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-040",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de dents de lait a en général un enfant ?",
   "bonne": "Vingt",
   "faux": [
    "Dix",
    "Trente-deux",
    "Quarante"
   ],
   "explFaux": [
    "C’est trop peu.",
    "C’est le nombre chez l’adulte complet.",
    "C’est trop."
   ],
   "orale": "La dentition de lait compte vingt dents.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-041",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel est le symbole chimique de l’or ?",
   "bonne": "Au",
   "faux": [
    "Or",
    "Ag",
    "Go"
   ],
   "explFaux": [
    "Ce n’est pas un symbole chimique.",
    "C’est l’argent.",
    "Ce symbole n’existe pas."
   ],
   "orale": "Au vient du latin aurum.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-042",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle molécule porte l’information génétique ?",
   "bonne": "L’ADN",
   "faux": [
    "Le glucose",
    "L’hémoglobine",
    "L’insuline"
   ],
   "explFaux": [
    "C’est un sucre.",
    "Elle transporte l’oxygène.",
    "C’est une hormone."
   ],
   "orale": "L’ADN est présent dans nos cellules.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-043",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le gaz le plus abondant de l’atmosphère ?",
   "bonne": "L’azote",
   "faux": [
    "L’oxygène",
    "Le dioxyde de carbone",
    "L’argon"
   ],
   "explFaux": [
    "Il représente environ 21 %.",
    "Il est en très faible quantité.",
    "Il représente moins de 1 %."
   ],
   "orale": "L’azote représente environ 78 % de l’air.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-044",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la vitesse approximative de la lumière dans le vide ?",
   "bonne": "300 000 km/s",
   "faux": [
    "340 m/s",
    "30 000 km/s",
    "3 millions de km/s"
   ],
   "explFaux": [
    "C’est la vitesse du son dans l’air.",
    "C’est dix fois trop peu.",
    "C’est dix fois trop."
   ],
   "orale": "La lumière parcourt près de 300 000 kilomètres par seconde.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-045",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelles cellules du sang transportent l’oxygène ?",
   "bonne": "Les globules rouges",
   "faux": [
    "Les globules blancs",
    "Les plaquettes",
    "Les neurones"
   ],
   "explFaux": [
    "Ils défendent l’organisme.",
    "Elles aident à coaguler.",
    "Ils sont dans le système nerveux."
   ],
   "orale": "Les globules rouges contiennent l’hémoglobine.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-046",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a proposé la théorie de la relativité ?",
   "bonne": "Albert Einstein",
   "faux": [
    "Isaac Newton",
    "Niels Bohr",
    "Max Planck"
   ],
   "explFaux": [
    "Il vécut bien avant.",
    "Il est connu pour l’atome.",
    "Il est lié aux quanta."
   ],
   "orale": "Einstein publia la relativité restreinte en 1905.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-047",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel organite est souvent appelé la centrale énergétique de la cellule ?",
   "bonne": "La mitochondrie",
   "faux": [
    "Le noyau",
    "Le ribosome",
    "La membrane"
   ],
   "explFaux": [
    "Il contient l’ADN principal.",
    "Il fabrique les protéines.",
    "Elle entoure la cellule."
   ],
   "orale": "La mitochondrie produit de l’énergie.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-048",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pH correspond à une solution neutre à 25 °C ?",
   "bonne": "7",
   "faux": [
    "0",
    "14",
    "1"
   ],
   "explFaux": [
    "C’est très acide.",
    "C’est très basique.",
    "C’est très acide."
   ],
   "orale": "Sous 7 c’est acide, au-dessus c’est basique.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-049",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle notre galaxie ?",
   "bonne": "La Voie lactée",
   "faux": [
    "Andromède",
    "Orion",
    "La Grande Ourse"
   ],
   "explFaux": [
    "C’est une galaxie voisine.",
    "C’est une constellation.",
    "C’est un groupe d’étoiles."
   ],
   "orale": "Le Système solaire est dans la Voie lactée.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-050",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle unité mesure la force ?",
   "bonne": "Le newton",
   "faux": [
    "Le watt",
    "Le volt",
    "Le joule"
   ],
   "explFaux": [
    "Il mesure la puissance.",
    "Il mesure la tension.",
    "Il mesure l’énergie."
   ],
   "orale": "La force se mesure en newtons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-051",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel naturaliste est associé à la sélection naturelle ?",
   "bonne": "Charles Darwin",
   "faux": [
    "Gregor Mendel",
    "Carl von Linné",
    "Louis Pasteur"
   ],
   "explFaux": [
    "Il est connu pour les lois de l’hérédité.",
    "Il est connu pour la classification.",
    "Il est connu pour les microbes."
   ],
   "orale": "Darwin publia « L’Origine des espèces » en 1859.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-052",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est l’élément chimique le plus léger ?",
   "bonne": "L’hydrogène",
   "faux": [
    "L’hélium",
    "L’oxygène",
    "Le carbone"
   ],
   "explFaux": [
    "Il est deuxième.",
    "Il est plus lourd.",
    "Il est plus lourd."
   ],
   "orale": "L’hydrogène a le numéro atomique 1.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-053",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel organe produit l’insuline ?",
   "bonne": "Le pancréas",
   "faux": [
    "Le foie",
    "La thyroïde",
    "La rate"
   ],
   "explFaux": [
    "Il a d’autres fonctions majeures.",
    "Elle produit d’autres hormones.",
    "Elle ne produit pas l’insuline."
   ],
   "orale": "L’insuline aide à réguler le sucre du sang.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-054",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le passage direct d’un solide à un gaz ?",
   "bonne": "La sublimation",
   "faux": [
    "La fusion",
    "La liquéfaction",
    "La condensation"
   ],
   "explFaux": [
    "Elle mène au liquide.",
    "Elle mène au liquide.",
    "Elle part de la vapeur."
   ],
   "orale": "La glace carbonique se sublime.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-055",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle planète est célèbre pour ses grands anneaux ?",
   "bonne": "Saturne",
   "faux": [
    "Mars",
    "Vénus",
    "Mercure"
   ],
   "explFaux": [
    "Elle n’a pas d’anneaux.",
    "Elle n’a pas d’anneaux.",
    "Elle n’a pas d’anneaux."
   ],
   "orale": "Les anneaux de Saturne sont faits de glace et de roches.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-056",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel instrument sert à observer les microbes ?",
   "bonne": "Le microscope",
   "faux": [
    "Le télescope",
    "Le stéthoscope",
    "Le périscope"
   ],
   "explFaux": [
    "Il observe le ciel.",
    "Il sert à écouter le corps.",
    "Il permet de voir par-dessus un obstacle."
   ],
   "orale": "Le microscope grossit les très petits objets.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-057",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la principale source d’énergie de la Terre en surface ?",
   "bonne": "Le Soleil",
   "faux": [
    "La Lune",
    "Les volcans",
    "Le vent"
   ],
   "explFaux": [
    "Elle ne fait que réfléchir la lumière.",
    "Leur apport est bien plus faible.",
    "Il vient lui-même du Soleil."
   ],
   "orale": "Le Soleil fait vivre presque tous les écosystèmes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-058",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de chromosomes compte en général une cellule humaine non reproductrice ?",
   "bonne": "46",
   "faux": [
    "23",
    "48",
    "64"
   ],
   "explFaux": [
    "C’est le nombre dans un gamète.",
    "C’est le cas du chimpanzé.",
    "C’est le cas du cheval."
   ],
   "orale": "Nos cellules ont en général 23 paires.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-059",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel est le numéro atomique du carbone ?",
   "bonne": "6",
   "faux": [
    "12",
    "8",
    "14"
   ],
   "explFaux": [
    "C’est sa masse atomique la plus courante.",
    "C’est l’oxygène.",
    "C’est le silicium."
   ],
   "orale": "Le carbone possède six protons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-060",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle couche de l’atmosphère contient la majeure partie de l’ozone ?",
   "bonne": "La stratosphère",
   "faux": [
    "La troposphère",
    "La mésosphère",
    "La thermosphère"
   ],
   "explFaux": [
    "C’est la couche où se forme la météo.",
    "Elle est plus haute.",
    "Elle est bien plus haute."
   ],
   "orale": "L’ozone filtre une partie des ultraviolets.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-061",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que signifie le sigle GIEC, lié au climat ?",
   "bonne": "Un groupe d’experts intergouvernemental sur le climat",
   "faux": [
    "Une agence spatiale européenne",
    "Un traité sur l’énergie nucléaire",
    "Une organisation mondiale de la santé"
   ],
   "explFaux": [
    "C’est l’ESA.",
    "Ce n’est pas son rôle.",
    "C’est l’OMS."
   ],
   "orale": "Le GIEC évalue les connaissances sur le climat.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-062",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel gaz à effet de serre est fortement émis par les ruminants ?",
   "bonne": "Le méthane",
   "faux": [
    "L’ozone",
    "L’hélium",
    "L’azote pur"
   ],
   "explFaux": [
    "Ils n’en émettent pas particulièrement.",
    "Ce n’est pas un gaz à effet de serre.",
    "Il n’a pas cet effet."
   ],
   "orale": "La digestion des ruminants produit du méthane.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-063",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle technique permet de modifier précisément l’ADN avec des « ciseaux moléculaires » ?",
   "bonne": "CRISPR-Cas9",
   "faux": [
    "L’IRM",
    "La PCR",
    "La chromatographie"
   ],
   "explFaux": [
    "C’est une technique d’imagerie.",
    "Elle sert à copier l’ADN.",
    "Elle sert à séparer des substances."
   ],
   "orale": "CRISPR a valu un Nobel de chimie en 2020.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-064",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a découvert la pénicilline en 1928 ?",
   "bonne": "Alexander Fleming",
   "faux": [
    "Louis Pasteur",
    "Robert Koch",
    "Jonas Salk"
   ],
   "explFaux": [
    "Il est mort avant.",
    "Il a identifié la bactérie de la tuberculose.",
    "Il a créé un vaccin contre la polio."
   ],
   "orale": "Fleming observa l’effet d’une moisissure.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-065",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle particule porte une charge négative ?",
   "bonne": "L’électron",
   "faux": [
    "Le proton",
    "Le neutron",
    "Le photon"
   ],
   "explFaux": [
    "Il est positif.",
    "Il est neutre.",
    "Il n’a pas de charge."
   ],
   "orale": "Les électrons entourent le noyau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-066",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle femme a reçu deux prix Nobel, en physique puis en chimie ?",
   "bonne": "Marie Curie",
   "faux": [
    "Rosalind Franklin",
    "Irène Joliot-Curie",
    "Lise Meitner"
   ],
   "explFaux": [
    "Elle n’a pas reçu de Nobel.",
    "Elle en a reçu un en chimie.",
    "Elle n’en a pas reçu."
   ],
   "orale": "Marie Curie fut récompensée en 1903 et 1911.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-067",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on l’ensemble des êtres vivants d’un milieu et ce milieu ?",
   "bonne": "Un écosystème",
   "faux": [
    "Une espèce",
    "Un génome",
    "Une biopsie"
   ],
   "explFaux": [
    "C’est un groupe d’individus proches.",
    "C’est l’ensemble des gènes.",
    "C’est un prélèvement médical."
   ],
   "orale": "Un étang est un exemple d’écosystème.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-068",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel télescope spatial infrarouge a été lancé fin 2021 ?",
   "bonne": "James Webb",
   "faux": [
    "Hubble",
    "Kepler",
    "Herschel"
   ],
   "explFaux": [
    "Il fut lancé en 1990.",
    "Il fut lancé en 2009.",
    "Il fut lancé en 2009."
   ],
   "orale": "James Webb observe des galaxies très lointaines.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-069",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle unité mesure la résistance électrique ?",
   "bonne": "L’ohm",
   "faux": [
    "L’ampère",
    "Le volt",
    "Le farad"
   ],
   "explFaux": [
    "Il mesure l’intensité.",
    "Il mesure la tension.",
    "Il mesure la capacité."
   ],
   "orale": "La résistance se mesure en ohms.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-070",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel processus cellulaire donne deux cellules filles identiques ?",
   "bonne": "La mitose",
   "faux": [
    "La méiose",
    "La fécondation",
    "La phagocytose"
   ],
   "explFaux": [
    "Elle produit des cellules reproductrices.",
    "Elle réunit deux cellules.",
    "Elle consiste à ingérer une particule."
   ],
   "orale": "La mitose permet la croissance et la réparation.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-071",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle glace, en fondant, fait monter le niveau des mers ?",
   "bonne": "Des glaciers et calottes",
   "faux": [
    "De la banquise flottante",
    "Des nuages",
    "Du permafrost seul"
   ],
   "explFaux": [
    "Sa fonte change très peu le niveau.",
    "Ce ne sont pas des glaces terrestres.",
    "Son effet direct sur la mer est faible."
   ],
   "orale": "Les glaces posées sur terre ajoutent de l’eau à la mer.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-072",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel est le symbole chimique du potassium ?",
   "bonne": "K",
   "faux": [
    "P",
    "Po",
    "Pt"
   ],
   "explFaux": [
    "C’est le phosphore.",
    "C’est le polonium.",
    "C’est le platine."
   ],
   "orale": "K vient du latin kalium.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-073",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle partie du cerveau joue un rôle majeur dans l’équilibre ?",
   "bonne": "Le cervelet",
   "faux": [
    "L’hippocampe",
    "Le lobe occipital",
    "L’hypophyse"
   ],
   "explFaux": [
    "Il joue un rôle dans la mémoire.",
    "Il traite la vision.",
    "C’est une glande."
   ],
   "orale": "Le cervelet coordonne les mouvements.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-074",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle énergie utilise la chaleur du sous-sol ?",
   "bonne": "La géothermie",
   "faux": [
    "L’éolien",
    "L’hydroélectricité",
    "Le photovoltaïque"
   ],
   "explFaux": [
    "Il utilise le vent.",
    "Elle utilise l’eau en mouvement.",
    "Il utilise la lumière."
   ],
   "orale": "La géothermie puise la chaleur de la Terre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-075",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle maladie a été déclarée éradiquée par l’OMS en 1980 ?",
   "bonne": "La variole",
   "faux": [
    "La rougeole",
    "La polio",
    "La tuberculose"
   ],
   "explFaux": [
    "Elle circule encore.",
    "Elle n’est pas totalement éradiquée.",
    "Elle reste très répandue."
   ],
   "orale": "La vaccination a éliminé la variole.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-076",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel accord de 2015 vise à limiter le réchauffement climatique ?",
   "bonne": "L’accord de Paris",
   "faux": [
    "Le protocole de Kyoto",
    "Le protocole de Montréal",
    "La convention de Ramsar"
   ],
   "explFaux": [
    "Il date de 1997.",
    "Il vise les substances détruisant l’ozone.",
    "Elle protège les zones humides."
   ],
   "orale": "L’objectif est de rester bien sous 2 degrés.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-077",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Comment appelle-t-on la limite autour d’un trou noir d’où rien ne ressort ?",
   "bonne": "L’horizon des événements",
   "faux": [
    "La couronne solaire",
    "La ceinture de Kuiper",
    "La magnétopause"
   ],
   "explFaux": [
    "C’est l’atmosphère externe du Soleil.",
    "Elle est au-delà de Neptune.",
    "Elle limite une magnétosphère."
   ],
   "orale": "Passé cet horizon, la lumière ne s’échappe plus.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-078",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel type de molécule sont les enzymes, pour la plupart ?",
   "bonne": "Des protéines",
   "faux": [
    "Des lipides",
    "Des sels minéraux",
    "Des sucres lents"
   ],
   "explFaux": [
    "Ce sont des graisses.",
    "Ils ne sont pas des enzymes.",
    "Ils servent surtout de réserve."
   ],
   "orale": "Les enzymes accélèrent les réactions.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-079",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle technologie du Web a été imaginée au CERN par Tim Berners-Lee ?",
   "bonne": "Le World Wide Web",
   "faux": [
    "Le courrier électronique",
    "Le Wi-Fi",
    "Le Bluetooth"
   ],
   "explFaux": [
    "Il existait avant.",
    "Il n’a pas été inventé par lui.",
    "Il vient d’une entreprise de télécoms."
   ],
   "orale": "Le Web a été proposé en 1989.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-080",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la température du zéro absolu, environ ?",
   "bonne": "-273 °C",
   "faux": [
    "-100 °C",
    "-40 °C",
    "-1 000 °C"
   ],
   "explFaux": [
    "Il peut faire bien plus froid.",
    "C’est là où Celsius et Fahrenheit coïncident.",
    "Cette température n’existe pas."
   ],
   "orale": "Le zéro absolu vaut -273,15 °C.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-081",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle vitamine la peau fabrique-t-elle grâce au soleil ?",
   "bonne": "La vitamine D",
   "faux": [
    "La vitamine C",
    "La vitamine A",
    "La vitamine B12"
   ],
   "explFaux": [
    "On la trouve dans les fruits.",
    "Elle vient de l’alimentation.",
    "Elle vient des produits animaux."
   ],
   "orale": "La vitamine D aide à fixer le calcium.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-082",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est l’os le plus long du corps humain ?",
   "bonne": "Le fémur",
   "faux": [
    "L’humérus",
    "Le tibia",
    "Le péroné"
   ],
   "explFaux": [
    "C’est l’os du bras.",
    "Il est plus court.",
    "Il est plus court."
   ],
   "orale": "Le fémur est l’os de la cuisse.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-083",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel groupe sanguin est appelé donneur universel pour les globules rouges ?",
   "bonne": "O négatif",
   "faux": [
    "AB positif",
    "A positif",
    "B négatif"
   ],
   "explFaux": [
    "C’est le receveur universel.",
    "Il ne convient pas à tous.",
    "Il ne convient pas à tous."
   ],
   "orale": "O négatif est utilisé en urgence.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-084",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle planète est la plus proche du Soleil ?",
   "bonne": "Mercure",
   "faux": [
    "Vénus",
    "La Terre",
    "Mars"
   ],
   "explFaux": [
    "Elle est deuxième.",
    "Elle est troisième.",
    "Elle est quatrième."
   ],
   "orale": "Mercure fait le tour du Soleil en 88 jours.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-085",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel arbre est connu pour ses feuilles en forme d’éventail et son ancienneté ?",
   "bonne": "Le ginkgo",
   "faux": [
    "Le platane",
    "Le bouleau",
    "Le saule"
   ],
   "explFaux": [
    "Ses feuilles sont lobées.",
    "Ses feuilles sont petites et dentées.",
    "Ses feuilles sont allongées."
   ],
   "orale": "Le ginkgo est parfois appelé arbre aux quarante écus.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-086",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle abréviation désigne l’indice de masse corporelle ?",
   "bonne": "IMC",
   "faux": [
    "ECG",
    "IRM",
    "NFS"
   ],
   "explFaux": [
    "C’est l’électrocardiogramme.",
    "C’est une imagerie.",
    "C’est une analyse de sang."
   ],
   "orale": "L’IMC rapporte le poids à la taille.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-087",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Que mesure un sismographe ?",
   "bonne": "Les secousses du sol",
   "faux": [
    "La pression de l’air",
    "L’humidité",
    "La vitesse du vent"
   ],
   "explFaux": [
    "C’est le rôle du baromètre.",
    "C’est le rôle de l’hygromètre.",
    "C’est le rôle de l’anémomètre."
   ],
   "orale": "Le sismographe enregistre les séismes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-088",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel champignon mortel est souvent responsable d’intoxications graves ?",
   "bonne": "L’amanite phalloïde",
   "faux": [
    "La girolle",
    "Le cèpe de Bordeaux",
    "La trompette de la mort"
   ],
   "explFaux": [
    "Elle est comestible.",
    "Il est comestible.",
    "Malgré son nom, elle est comestible."
   ],
   "orale": "En cas de doute, on montre sa cueillette à un pharmacien.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-089",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel insecte asiatique menace les ruches en France depuis les années 2000 ?",
   "bonne": "Le frelon à pattes jaunes",
   "faux": [
    "La coccinelle",
    "Le bourdon",
    "La libellule"
   ],
   "explFaux": [
    "Elle mange surtout des pucerons.",
    "C’est un pollinisateur.",
    "Elle ne menace pas les ruches."
   ],
   "orale": "Il est arrivé vers 2004.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-090",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la principale cause des marées ?",
   "bonne": "L’attraction de la Lune",
   "faux": [
    "Le vent",
    "La rotation des poissons",
    "Les séismes"
   ],
   "explFaux": [
    "Il crée surtout les vagues.",
    "Cela n’existe pas.",
    "Ils peuvent créer des tsunamis."
   ],
   "orale": "Le Soleil joue aussi un rôle, plus faible.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-091",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel physicien a réalisé le célèbre pendule montrant la rotation de la Terre ?",
   "bonne": "Léon Foucault",
   "faux": [
    "André-Marie Ampère",
    "Blaise Pascal",
    "Henri Becquerel"
   ],
   "explFaux": [
    "Il est connu pour l’électromagnétisme.",
    "Il est connu pour la pression.",
    "Il a découvert la radioactivité."
   ],
   "orale": "L’expérience eut lieu à Paris en 1851.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-092",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle substance donne leur couleur verte aux plantes ?",
   "bonne": "La chlorophylle",
   "faux": [
    "La mélanine",
    "L’hémoglobine",
    "Le carotène"
   ],
   "explFaux": [
    "Elle colore notre peau.",
    "Elle colore le sang en rouge.",
    "Il donne des teintes orangées."
   ],
   "orale": "La chlorophylle capte la lumière.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-093",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sigle désigne ce qu’on appelle le « mauvais cholestérol » ?",
   "bonne": "LDL",
   "faux": [
    "HDL",
    "ADN",
    "ATP"
   ],
   "explFaux": [
    "C’est le « bon » cholestérol.",
    "C’est le support génétique.",
    "C’est une molécule d’énergie."
   ],
   "orale": "Un excès de LDL favorise les maladies des artères.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-094",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle est la roche principale de beaucoup de falaises d’Étretat ?",
   "bonne": "La craie",
   "faux": [
    "Le granite",
    "Le basalte",
    "L’ardoise"
   ],
   "explFaux": [
    "C’est la roche de nombreuses côtes bretonnes.",
    "C’est une roche volcanique.",
    "C’est une roche feuilletée."
   ],
   "orale": "La craie est riche en fossiles microscopiques.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-095",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel phénomène produit les aurores polaires ?",
   "bonne": "Des particules venues du Soleil",
   "faux": [
    "La réflexion de la Lune sur la neige",
    "Des éruptions de volcans",
    "La pollution des villes"
   ],
   "explFaux": [
    "Ce n’est pas l’explication.",
    "Elles ne créent pas les aurores.",
    "Les aurores sont naturelles."
   ],
   "orale": "Ces particules excitent les gaz de l’atmosphère.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-096",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand mammifère terrestre ?",
   "bonne": "L’éléphant de savane d’Afrique",
   "faux": [
    "Le rhinocéros blanc",
    "L’hippopotame",
    "La girafe"
   ],
   "explFaux": [
    "Il est plus petit.",
    "Il est plus petit.",
    "Elle est plus haute mais moins lourde."
   ],
   "orale": "Un mâle peut dépasser six tonnes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-097",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle maladie est liée à un manque grave de vitamine C ?",
   "bonne": "Le scorbut",
   "faux": [
    "Le rachitisme",
    "Le béribéri",
    "Le goitre"
   ],
   "explFaux": [
    "Il est lié à la vitamine D.",
    "Il est lié à la vitamine B1.",
    "Il est souvent lié à l’iode."
   ],
   "orale": "Les marins en souffraient lors des longs voyages.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-098",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle unité sert à mesurer l’intensité sonore ?",
   "bonne": "Le décibel",
   "faux": [
    "Le hertz",
    "Le lux",
    "Le pascal"
   ],
   "explFaux": [
    "Il mesure la fréquence.",
    "Il mesure l’éclairement.",
    "Il mesure la pression."
   ],
   "orale": "Des sons forts et longs abîment l’oreille.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-099",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel animal possède trois cœurs ?",
   "bonne": "La pieuvre",
   "faux": [
    "La méduse",
    "Le requin",
    "La tortue"
   ],
   "explFaux": [
    "Elle n’a pas de cœur.",
    "Il en a un.",
    "Elle en a un."
   ],
   "orale": "La pieuvre a aussi le sang bleu.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-100",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel processus naturel transforme des déchets verts en terreau ?",
   "bonne": "Le compostage",
   "faux": [
    "La distillation",
    "La vitrification",
    "L’électrolyse"
   ],
   "explFaux": [
    "Elle sépare des liquides.",
    "Elle transforme en verre.",
    "Elle utilise le courant."
   ],
   "orale": "Des micro-organismes et des vers font le travail.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-101",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel arbre donne les châtaignes ?",
   "bonne": "Le châtaignier",
   "faux": [
    "Le marronnier d’Inde",
    "Le noisetier",
    "Le hêtre"
   ],
   "explFaux": [
    "Ses marrons ne se mangent pas.",
    "Il donne des noisettes.",
    "Il donne des faines."
   ],
   "orale": "Les marrons grillés sont en réalité des châtaignes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-102",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel oiseau est connu pour pondre dans le nid des autres ?",
   "bonne": "Le coucou",
   "faux": [
    "La mésange",
    "La cigogne",
    "Le merle"
   ],
   "explFaux": [
    "Elle construit ou occupe une cavité.",
    "Elle construit un grand nid.",
    "Il élève ses propres petits."
   ],
   "orale": "Le coucou laisse d’autres oiseaux élever son petit.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-103",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle plante médicinale boit-on souvent en tisane pour se détendre ?",
   "bonne": "Le tilleul",
   "faux": [
    "L’ortie",
    "La ciguë",
    "Le muguet"
   ],
   "explFaux": [
    "On la connaît surtout en soupe et reminéralisante.",
    "Elle est très toxique.",
    "Il est toxique."
   ],
   "orale": "Le tilleul est une tisane du soir classique.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-104",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle fleur offre-t-on traditionnellement le 1er mai ?",
   "bonne": "Le muguet",
   "faux": [
    "La rose des sables",
    "Le chrysanthème",
    "La jonquille"
   ],
   "explFaux": [
    "C’est une pierre.",
    "Il est lié à la Toussaint.",
    "Elle fleurit plus tôt."
   ],
   "orale": "Attention, le muguet est toxique si on l’avale.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-105",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel instrument mesure la pression atmosphérique ?",
   "bonne": "Le baromètre",
   "faux": [
    "Le thermomètre",
    "Le pluviomètre",
    "La girouette"
   ],
   "explFaux": [
    "Il mesure la température.",
    "Il mesure la pluie.",
    "Elle indique le vent."
   ],
   "orale": "Une baisse de pression annonce souvent le mauvais temps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-106",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chirurgien sud-africain réalisa la première greffe de cœur humain en 1967 ?",
   "bonne": "Christiaan Barnard",
   "faux": [
    "Christian Cabrol",
    "René Küss",
    "Jean Dausset"
   ],
   "explFaux": [
    "Il fit une première greffe en France en 1968.",
    "Il est un pionnier de la greffe de rein.",
    "Il travailla sur la compatibilité des tissus."
   ],
   "orale": "La nouvelle fit le tour du monde.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-107",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle brebis fut le premier mammifère cloné à partir d’une cellule adulte ?",
   "bonne": "Dolly",
   "faux": [
    "Belle",
    "Laïka",
    "Félicette"
   ],
   "explFaux": [
    "Ce n’est pas son nom.",
    "C’était une chienne de l’espace.",
    "C’était une chatte de l’espace."
   ],
   "orale": "Dolly est née en 1996 en Écosse.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-108",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment s’appelait la chienne envoyée dans l’espace en 1957 ?",
   "bonne": "Laïka",
   "faux": [
    "Lassie",
    "Félicette",
    "Belka"
   ],
   "explFaux": [
    "C’est une héroïne de films.",
    "C’est une chatte française, en 1963.",
    "Elle vola en 1960."
   ],
   "orale": "Laïka voyagea à bord de Spoutnik 2.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-109",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel commandant français a popularisé l’exploration sous-marine avec la Calypso ?",
   "bonne": "Jacques-Yves Cousteau",
   "faux": [
    "Paul-Émile Victor",
    "Haroun Tazieff",
    "Éric Tabarly"
   ],
   "explFaux": [
    "Il est connu pour les expéditions polaires.",
    "Il est connu pour les volcans.",
    "Il est connu pour la voile."
   ],
   "orale": "Ses films ont fait découvrir les océans.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-110",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel volcanologue était célèbre à la télévision française ?",
   "bonne": "Haroun Tazieff",
   "faux": [
    "Alain Bombard",
    "Théodore Monod",
    "Hubert Reeves"
   ],
   "explFaux": [
    "Il est connu pour sa traversée en canot.",
    "Il est connu pour le désert.",
    "Il est connu pour l’astrophysique."
   ],
   "orale": "Tazieff a filmé de nombreux volcans.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-111",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel légume fait pleurer quand on le coupe ?",
   "bonne": "L’oignon",
   "faux": [
    "La carotte",
    "La courgette",
    "Le poireau"
   ],
   "explFaux": [
    "Elle ne fait pas pleurer.",
    "Elle ne fait pas pleurer.",
    "Il est bien plus doux."
   ],
   "orale": "Il libère un gaz irritant.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-112",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle maladie est liée à un taux de sucre trop élevé dans le sang ?",
   "bonne": "Le diabète",
   "faux": [
    "L’arthrose",
    "La cataracte",
    "L’anémie"
   ],
   "explFaux": [
    "Elle touche les articulations.",
    "Elle touche l’œil.",
    "C’est un manque de globules rouges ou d’hémoglobine."
   ],
   "orale": "Le diagnostic se fait par une prise de sang.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-113",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle partie de l’œil devient opaque avec la cataracte ?",
   "bonne": "Le cristallin",
   "faux": [
    "La rétine",
    "L’iris",
    "La paupière"
   ],
   "explFaux": [
    "Elle reçoit l’image.",
    "C’est la partie colorée.",
    "Elle protège l’œil."
   ],
   "orale": "Une opération courante le remplace.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-114",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel petit mammifère se met en boule et porte des piquants ?",
   "bonne": "Le hérisson",
   "faux": [
    "La taupe",
    "La belette",
    "Le loir"
   ],
   "explFaux": [
    "Elle creuse des galeries.",
    "Elle est fine et sans piquants.",
    "Il a une queue touffue."
   ],
   "orale": "Le hérisson aide le jardinier.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-115",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dicton météo associe la pluie du 8 juin à quarante jours de pluie ?",
   "bonne": "La Saint-Médard",
   "faux": [
    "La Sainte-Catherine",
    "La Saint-Valentin",
    "La Saint-Nicolas"
   ],
   "explFaux": [
    "On dit qu’à cette date tout bois prend racine.",
    "Elle fête les amoureux.",
    "Elle est en décembre."
   ],
   "orale": "Saint-Barnabé viendrait parfois couper la série.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-116",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle comète, revenue en 1986, repasse environ tous les 76 ans ?",
   "bonne": "La comète de Halley",
   "faux": [
    "Hale-Bopp",
    "Shoemaker-Levy 9",
    "Tchouri"
   ],
   "explFaux": [
    "Elle fut visible en 1997.",
    "Elle percuta Jupiter en 1994.",
    "Elle revient bien plus souvent."
   ],
   "orale": "Son prochain passage est attendu vers 2061.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-117",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel métal obtient-on en mélangeant cuivre et étain ?",
   "bonne": "Le bronze",
   "faux": [
    "Le laiton",
    "L’acier",
    "L’étain pur"
   ],
   "explFaux": [
    "C’est du cuivre et du zinc.",
    "C’est du fer et du carbone.",
    "Ce n’est pas un mélange."
   ],
   "orale": "Le bronze est utilisé depuis l’Antiquité.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-118",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel nom porte la peau qu’un serpent abandonne ?",
   "bonne": "La mue",
   "faux": [
    "La coquille",
    "La carapace",
    "La toison"
   ],
   "explFaux": [
    "Elle concerne les mollusques et les œufs.",
    "Elle concerne les tortues.",
    "C’est la laine du mouton."
   ],
   "orale": "Le serpent mue pour grandir.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-119",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel savant français a étudié la fermentation et donné son nom à un procédé de chauffage des aliments ?",
   "bonne": "Louis Pasteur",
   "faux": [
    "Nicolas Appert",
    "Antoine Lavoisier",
    "Claude Bernard"
   ],
   "explFaux": [
    "Il a inventé la mise en conserve.",
    "Il est un père de la chimie.",
    "Il est un père de la physiologie."
   ],
   "orale": "La pasteurisation élimine de nombreux microbes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-120",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que fait la sève dans un arbre ?",
   "bonne": "Elle transporte eau et nourriture",
   "faux": [
    "Elle produit le vent",
    "Elle fabrique le sol",
    "Elle sert d’écorce"
   ],
   "explFaux": [
    "Les arbres ne créent pas le vent.",
    "Ce n’est pas son rôle.",
    "L’écorce est une autre partie."
   ],
   "orale": "La sève circule des racines aux feuilles et retour.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-121",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal fait « meuh » ?",
   "bonne": "La vache",
   "faux": [
    "Le mouton",
    "Le cheval",
    "Le cochon"
   ],
   "explFaux": [
    "Il bêle.",
    "Il hennit.",
    "Il grogne."
   ],
   "orale": "La vache meugle.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-122",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le petit du chien ?",
   "bonne": "Le chiot",
   "faux": [
    "Le chaton",
    "Le poulain",
    "L’agneau"
   ],
   "explFaux": [
    "C’est le petit du chat.",
    "C’est le petit du cheval.",
    "C’est le petit du mouton."
   ],
   "orale": "La chienne met au monde des chiots.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-123",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal a une très longue trompe ?",
   "bonne": "L’éléphant",
   "faux": [
    "Le rhinocéros",
    "L’hippopotame",
    "Le chameau"
   ],
   "explFaux": [
    "Il a une corne.",
    "Il a une grande gueule.",
    "Il a des bosses."
   ],
   "orale": "L’éléphant attrape et boit avec sa trompe.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-124",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal porte sa maison sur son dos ?",
   "bonne": "L’escargot",
   "faux": [
    "La limace",
    "La fourmi",
    "Le ver de terre"
   ],
   "explFaux": [
    "Elle n’a pas de coquille visible.",
    "Elle vit dans une fourmilière.",
    "Il vit dans le sol."
   ],
   "orale": "L’escargot rentre dans sa coquille.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-125",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de doigts a-t-on sur une main ?",
   "bonne": "Cinq",
   "faux": [
    "Quatre",
    "Six",
    "Dix"
   ],
   "explFaux": [
    "Il en manque un.",
    "C’est très rare.",
    "C’est pour les deux mains."
   ],
   "orale": "Une main compte cinq doigts.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-126",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi entend-on ?",
   "bonne": "Les oreilles",
   "faux": [
    "Les yeux",
    "Le nez",
    "La langue"
   ],
   "explFaux": [
    "Ils servent à voir.",
    "Il sert à sentir.",
    "Elle sert à goûter."
   ],
   "orale": "Les oreilles captent les sons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-127",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qui brille dans le ciel la nuit ?",
   "bonne": "Les étoiles",
   "faux": [
    "Les arbres",
    "Les poissons",
    "Les cailloux"
   ],
   "explFaux": [
    "Ils ne sont pas dans le ciel.",
    "Ils sont dans l’eau.",
    "Ils sont au sol."
   ],
   "orale": "Par temps clair, on voit des étoiles.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-128",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal saute et vit au bord des mares en faisant « croâ » ?",
   "bonne": "La grenouille",
   "faux": [
    "Le lapin",
    "La puce",
    "Le kangourou"
   ],
   "explFaux": [
    "Il saute, mais ne coasse pas.",
    "Elle est minuscule.",
    "Il vit en Australie."
   ],
   "orale": "La grenouille coasse.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-129",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quoi a-t-on besoin pour voir dans une pièce noire ?",
   "bonne": "De lumière",
   "faux": [
    "De bruit",
    "De froid",
    "De sel"
   ],
   "explFaux": [
    "Il ne permet pas de voir.",
    "Il ne permet pas de voir.",
    "Il ne permet pas de voir."
   ],
   "orale": "Sans lumière, nos yeux ne voient pas.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-130",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que boit un bébé mammifère ?",
   "bonne": "Du lait",
   "faux": [
    "De la sève",
    "De l’encre",
    "De l’eau salée"
   ],
   "explFaux": [
    "C’est le liquide des plantes.",
    "Elle ne se boit pas.",
    "Elle n’est pas bonne pour lui."
   ],
   "orale": "Les mammifères allaitent leurs petits.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-131",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel oiseau dit « hou hou » la nuit ?",
   "bonne": "Le hibou",
   "faux": [
    "Le coq",
    "Le canard",
    "La poule"
   ],
   "explFaux": [
    "Il chante surtout le matin.",
    "Il cancane.",
    "Elle caquette."
   ],
   "orale": "Le hibou est un oiseau nocturne.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-132",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel fruit vient de la vigne ?",
   "bonne": "Le raisin",
   "faux": [
    "La cerise",
    "La pêche",
    "La noix"
   ],
   "explFaux": [
    "Elle pousse sur un cerisier.",
    "Elle pousse sur un pêcher.",
    "Elle pousse sur un noyer."
   ],
   "orale": "La vigne donne des grappes de raisin.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-133",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal fabrique une toile ?",
   "bonne": "L’araignée",
   "faux": [
    "La mouche",
    "Le papillon",
    "La coccinelle"
   ],
   "explFaux": [
    "Elle peut s’y faire prendre.",
    "Il ne tisse pas de toile.",
    "Elle mange des pucerons."
   ],
   "orale": "L’araignée tisse sa toile pour attraper des proies.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-134",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que devient un glaçon au soleil ?",
   "bonne": "De l’eau",
   "faux": [
    "De la pierre",
    "Du bois",
    "Du sel"
   ],
   "explFaux": [
    "Il ne durcit pas.",
    "La glace n’est pas du bois.",
    "La glace pure n’en contient pas."
   ],
   "orale": "La chaleur fait fondre la glace.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-135",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le roi des animaux dans les histoires ?",
   "bonne": "Le lion",
   "faux": [
    "Le singe",
    "Le renard",
    "L’âne"
   ],
   "explFaux": [
    "Il est plutôt le farceur.",
    "Il est plutôt le rusé.",
    "Il n’a pas ce surnom."
   ],
   "orale": "La crinière du lion lui donne un air royal.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-136",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où vivent les poissons ?",
   "bonne": "Dans l’eau",
   "faux": [
    "Dans les nuages",
    "Dans les nids",
    "Sous la neige"
   ],
   "explFaux": [
    "Aucun poisson n’y vit.",
    "Ce sont les oiseaux.",
    "Ce n’est pas leur milieu."
   ],
   "orale": "Les poissons respirent avec des branchies.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-137",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel animal change souvent de couleur ?",
   "bonne": "Le caméléon",
   "faux": [
    "Le zèbre",
    "La vache",
    "L’ours brun"
   ],
   "explFaux": [
    "Ses rayures restent.",
    "Elle garde sa couleur.",
    "Il reste brun."
   ],
   "orale": "Le caméléon change de teinte selon son état.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-138",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel insecte rouge à points noirs protège le jardin ?",
   "bonne": "La coccinelle",
   "faux": [
    "La guêpe",
    "Le moustique",
    "La mite"
   ],
   "explFaux": [
    "Elle est jaune et noire.",
    "Il pique.",
    "Elle abîme les tissus."
   ],
   "orale": "La coccinelle mange des pucerons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-139",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la maison des abeilles d’élevage ?",
   "bonne": "La ruche",
   "faux": [
    "Le terrier",
    "L’étable",
    "La niche"
   ],
   "explFaux": [
    "C’est pour le lapin ou le renard.",
    "C’est pour les vaches.",
    "C’est pour le chien."
   ],
   "orale": "L’apiculteur s’occupe des ruches.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-140",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qui tombe du ciel en flocons ?",
   "bonne": "La neige",
   "faux": [
    "La grêle",
    "La pluie",
    "La rosée"
   ],
   "explFaux": [
    "Ce sont des billes de glace.",
    "Elle tombe en gouttes.",
    "Elle se forme près du sol."
   ],
   "orale": "Les flocons sont de petits cristaux de glace.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-141",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel organe commande le corps ?",
   "bonne": "Le cerveau",
   "faux": [
    "Le cœur",
    "Le foie",
    "L’estomac"
   ],
   "explFaux": [
    "Il pompe le sang.",
    "Il transforme des substances.",
    "Il digère."
   ],
   "orale": "Le cerveau envoie des ordres par les nerfs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-142",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle le tube qui mène les aliments de la bouche à l’estomac ?",
   "bonne": "L’œsophage",
   "faux": [
    "La trachée",
    "L’intestin",
    "L’aorte"
   ],
   "explFaux": [
    "Elle conduit l’air.",
    "Il vient après l’estomac.",
    "C’est une artère."
   ],
   "orale": "L’œsophage pousse les aliments vers l’estomac.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-143",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel astre tourne autour de la Terre en environ un mois ?",
   "bonne": "La Lune",
   "faux": [
    "Le Soleil",
    "Mars",
    "Vénus"
   ],
   "explFaux": [
    "C’est la Terre qui tourne autour de lui.",
    "C’est une planète.",
    "C’est une planète."
   ],
   "orale": "La Lune met environ 27 jours.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-144",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "En combien de temps la Terre tourne-t-elle sur elle-même ?",
   "bonne": "Environ 24 heures",
   "faux": [
    "Environ un an",
    "Environ un mois",
    "Environ une heure"
   ],
   "explFaux": [
    "C’est le tour du Soleil.",
    "C’est à peu près le cycle lunaire.",
    "C’est bien trop court."
   ],
   "orale": "Cette rotation crée le jour et la nuit.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-145",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel gaz nous faut-il absorber pour vivre ?",
   "bonne": "L’oxygène",
   "faux": [
    "L’hélium",
    "Le dioxyde de carbone",
    "Le méthane"
   ],
   "explFaux": [
    "Il fait la voix aiguë mais ne fait pas vivre.",
    "Nous le rejetons.",
    "Il n’est pas utile à la respiration."
   ],
   "orale": "L’oxygène passe des poumons au sang.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-146",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le stade entre la chenille et le papillon ?",
   "bonne": "La chrysalide",
   "faux": [
    "Le têtard",
    "L’œuf",
    "La larve de mouche"
   ],
   "explFaux": [
    "Il concerne les grenouilles.",
    "Il précède la chenille.",
    "C’est un asticot."
   ],
   "orale": "Dans la chrysalide, le corps se transforme.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-147",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel nom donne-t-on aux animaux actifs la nuit ?",
   "bonne": "Nocturnes",
   "faux": [
    "Diurnes",
    "Aquatiques",
    "Domestiques"
   ],
   "explFaux": [
    "Ils sont actifs le jour.",
    "Ils vivent dans l’eau.",
    "Ils vivent avec l’homme."
   ],
   "orale": "La chouette est un animal nocturne.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-148",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel instrument mesure la température ?",
   "bonne": "Le thermomètre",
   "faux": [
    "La balance",
    "Le chronomètre",
    "Le compas"
   ],
   "explFaux": [
    "Elle mesure la masse.",
    "Il mesure le temps.",
    "Il trace des cercles."
   ],
   "orale": "La température se lit en degrés.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-149",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle planète est connue comme la plus chaude du système solaire ?",
   "bonne": "Vénus",
   "faux": [
    "Mercure",
    "Mars",
    "Jupiter"
   ],
   "explFaux": [
    "Plus proche du Soleil mais moins chaude en moyenne.",
    "Elle est froide.",
    "Elle est loin du Soleil."
   ],
   "orale": "L’épaisse atmosphère de Vénus piège la chaleur.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-150",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’un fossile ?",
   "bonne": "La trace ancienne d’un être vivant dans la roche",
   "faux": [
    "Une plante qui vient de germer",
    "Un métal précieux",
    "Un nuage de cendres"
   ],
   "explFaux": [
    "Elle est récente.",
    "Ce n’est pas un reste d’être vivant.",
    "Il n’est pas conservé dans la roche ainsi."
   ],
   "orale": "Les fossiles racontent l’histoire de la vie.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-151",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "De quoi sont faits les diamants ?",
   "bonne": "De carbone",
   "faux": [
    "De fer",
    "De calcium",
    "De silice"
   ],
   "explFaux": [
    "C’est un métal.",
    "Il est dans les os.",
    "C’est le quartz."
   ],
   "orale": "Le diamant est une forme cristalline du carbone.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-152",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel animal marin a souvent huit bras ?",
   "bonne": "La pieuvre",
   "faux": [
    "Le crabe",
    "L’étoile de mer",
    "L’hippocampe"
   ],
   "explFaux": [
    "Il a des pattes et des pinces.",
    "Elle en a souvent cinq.",
    "Il n’a pas de bras."
   ],
   "orale": "La pieuvre est aussi très intelligente.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-153",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est l’animal terrestre le plus haut ?",
   "bonne": "La girafe",
   "faux": [
    "L’éléphant",
    "L’autruche",
    "Le chameau"
   ],
   "explFaux": [
    "Il est plus lourd mais moins haut.",
    "C’est le plus grand oiseau.",
    "Il est moins haut."
   ],
   "orale": "Une girafe peut dépasser cinq mètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-154",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel liquide rouge circule dans nos veines ?",
   "bonne": "Le sang",
   "faux": [
    "La lymphe",
    "La salive",
    "La bile"
   ],
   "explFaux": [
    "Elle est claire.",
    "Elle est dans la bouche.",
    "Elle aide à digérer."
   ],
   "orale": "Le sang transporte oxygène et nutriments.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-155",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les arbres qui perdent leurs feuilles en automne ?",
   "bonne": "Des arbres à feuilles caduques",
   "faux": [
    "Des arbres à feuilles persistantes",
    "Des conifères toujours verts",
    "Des palmiers"
   ],
   "explFaux": [
    "Ils gardent leur feuillage.",
    "La plupart gardent leurs aiguilles.",
    "Ils gardent leurs palmes."
   ],
   "orale": "Le chêne et l’érable perdent leurs feuilles.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-156",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle énergie produit une éolienne à partir du vent ?",
   "bonne": "De l’électricité",
   "faux": [
    "De l’essence",
    "Du gaz naturel",
    "Du charbon"
   ],
   "explFaux": [
    "Le vent n’en fabrique pas.",
    "Il se trouve sous terre.",
    "C’est une roche."
   ],
   "orale": "Les pales font tourner un générateur.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-157",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle matière attire un aimant ?",
   "bonne": "Le fer",
   "faux": [
    "Le bois",
    "Le verre",
    "Le plastique"
   ],
   "explFaux": [
    "Il n’est pas attiré.",
    "Il n’est pas attiré.",
    "Il n’est pas attiré."
   ],
   "orale": "L’aimant attire le fer et quelques métaux.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-158",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qui provoque l’éclair ?",
   "bonne": "Une décharge électrique",
   "faux": [
    "Un reflet de la Lune",
    "Une explosion d’eau",
    "Un frottement d’oiseaux"
   ],
   "explFaux": [
    "Il ne crée pas d’éclair.",
    "L’eau n’explose pas ainsi.",
    "Ils n’y sont pour rien."
   ],
   "orale": "Le tonnerre est le bruit de l’éclair.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-159",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand poisson du monde ?",
   "bonne": "Le requin-baleine",
   "faux": [
    "La baleine bleue",
    "Le grand requin blanc",
    "L’espadon"
   ],
   "explFaux": [
    "C’est un mammifère.",
    "Il est plus petit.",
    "Il est bien plus petit."
   ],
   "orale": "Le requin-baleine se nourrit surtout de plancton.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-160",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Que signifie « recycler » ?",
   "bonne": "Réutiliser la matière d’un déchet",
   "faux": [
    "Jeter dans la nature",
    "Brûler dans son jardin",
    "Acheter en double"
   ],
   "explFaux": [
    "C’est polluer.",
    "C’est dangereux et interdit en général.",
    "Cela crée plus de déchets."
   ],
   "orale": "Le verre peut être recyclé de nombreuses fois.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-161",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le symbole chimique du fer ?",
   "bonne": "Fe",
   "faux": [
    "F",
    "Fr",
    "Ir"
   ],
   "explFaux": [
    "C’est le fluor.",
    "C’est le francium.",
    "C’est l’iridium."
   ],
   "orale": "Fe vient du latin ferrum.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-162",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le symbole chimique du sodium ?",
   "bonne": "Na",
   "faux": [
    "So",
    "S",
    "Sn"
   ],
   "explFaux": [
    "Ce symbole n’existe pas.",
    "C’est le soufre.",
    "C’est l’étain."
   ],
   "orale": "Na vient du latin natrium.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-163",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que mesure un ampèremètre ?",
   "bonne": "L’intensité du courant",
   "faux": [
    "La tension",
    "La résistance",
    "La puissance"
   ],
   "explFaux": [
    "C’est le voltmètre.",
    "C’est l’ohmmètre.",
    "C’est le wattmètre."
   ],
   "orale": "L’intensité se mesure en ampères.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-164",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle formule donne la vitesse moyenne ?",
   "bonne": "Distance divisée par le temps",
   "faux": [
    "Temps divisé par la distance",
    "Distance multipliée par le temps",
    "Masse divisée par le volume"
   ],
   "explFaux": [
    "C’est l’inverse.",
    "Ce n’est pas une vitesse.",
    "C’est la masse volumique."
   ],
   "orale": "100 km en 2 heures font 50 km/h.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-165",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel organite végétal réalise la photosynthèse ?",
   "bonne": "Le chloroplaste",
   "faux": [
    "La mitochondrie",
    "Le noyau",
    "La vacuole"
   ],
   "explFaux": [
    "Elle assure la respiration cellulaire.",
    "Il contient l’ADN.",
    "Elle stocke de l’eau."
   ],
   "orale": "Le chloroplaste contient la chlorophylle.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-166",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quels vaisseaux ramènent le sang vers le cœur ?",
   "bonne": "Les veines",
   "faux": [
    "Les artères",
    "Les nerfs",
    "Les tendons"
   ],
   "explFaux": [
    "Elles partent du cœur.",
    "Ils transmettent des signaux.",
    "Ils relient muscles et os."
   ],
   "orale": "Les veines reviennent au cœur.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-167",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la plus petite unité du vivant ?",
   "bonne": "La cellule",
   "faux": [
    "L’atome",
    "L’organe",
    "La molécule"
   ],
   "explFaux": [
    "Il n’est pas vivant.",
    "Il contient beaucoup de cellules.",
    "Elle n’est pas vivante."
   ],
   "orale": "Tous les êtres vivants sont faits de cellules.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-168",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on une roche issue du refroidissement du magma ?",
   "bonne": "Une roche magmatique",
   "faux": [
    "Une roche sédimentaire",
    "Une roche métamorphique",
    "Un fossile"
   ],
   "explFaux": [
    "Elle vient de dépôts.",
    "Elle est transformée par pression et chaleur.",
    "C’est une trace de vie."
   ],
   "orale": "Granite et basalte sont magmatiques.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-169",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel savant grec est célèbre pour son « Eurêka ! » ?",
   "bonne": "Archimède",
   "faux": [
    "Pythagore",
    "Aristote",
    "Euclide"
   ],
   "explFaux": [
    "Il est connu pour un théorème.",
    "Il est philosophe et naturaliste.",
    "Il est connu pour la géométrie."
   ],
   "orale": "Archimède étudia la poussée dans les liquides.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-170",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans un triangle rectangle, quel théorème relie les côtés ?",
   "bonne": "Pythagore",
   "faux": [
    "Thalès",
    "Fermat",
    "Bayes"
   ],
   "explFaux": [
    "Il porte sur les proportions.",
    "Il concerne les nombres.",
    "Il concerne les probabilités."
   ],
   "orale": "Le carré de l’hypoténuse égale la somme des deux autres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-171",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel nombre approche pi ?",
   "bonne": "3,14",
   "faux": [
    "2,72",
    "1,62",
    "1,41"
   ],
   "explFaux": [
    "C’est le nombre e.",
    "C’est le nombre d’or.",
    "C’est la racine de 2."
   ],
   "orale": "Pi relie le périmètre du cercle à son diamètre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-172",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle planète est inclinée presque sur le côté ?",
   "bonne": "Uranus",
   "faux": [
    "Neptune",
    "Mars",
    "Jupiter"
   ],
   "explFaux": [
    "Son inclinaison est bien plus faible.",
    "Son inclinaison ressemble à la nôtre.",
    "Elle est très peu inclinée."
   ],
   "orale": "Uranus semble rouler autour du Soleil.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-173",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le gaz principal du Soleil ?",
   "bonne": "L’hydrogène",
   "faux": [
    "L’oxygène",
    "L’azote",
    "Le carbone"
   ],
   "explFaux": [
    "Il est en faible quantité.",
    "Il est en faible quantité.",
    "Il est en faible quantité."
   ],
   "orale": "Le Soleil transforme l’hydrogène en hélium.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-174",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle molécule du sang fixe l’oxygène ?",
   "bonne": "L’hémoglobine",
   "faux": [
    "L’insuline",
    "La kératine",
    "Le collagène"
   ],
   "explFaux": [
    "Elle régule le sucre.",
    "Elle forme les cheveux.",
    "Il soutient les tissus."
   ],
   "orale": "L’hémoglobine contient du fer.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-175",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que désigne la biodiversité ?",
   "bonne": "La variété du vivant",
   "faux": [
    "La quantité d’eau sur Terre",
    "La température moyenne",
    "Le nombre d’usines"
   ],
   "explFaux": [
    "C’est l’hydrosphère.",
    "C’est une donnée du climat.",
    "Aucun rapport avec le vivant."
   ],
   "orale": "Elle inclut les espèces, les gènes et les milieux.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-176",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle glande du cou règle notre métabolisme ?",
   "bonne": "La thyroïde",
   "faux": [
    "Le pancréas",
    "La surrénale",
    "L’hypophyse"
   ],
   "explFaux": [
    "Il est dans l’abdomen.",
    "Elle est sur le rein.",
    "Elle est à la base du cerveau."
   ],
   "orale": "La thyroïde utilise l’iode.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-177",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de temps met la lumière du Soleil pour nous atteindre, environ ?",
   "bonne": "8 minutes",
   "faux": [
    "8 secondes",
    "8 heures",
    "8 jours"
   ],
   "explFaux": [
    "C’est bien trop court.",
    "C’est bien trop long.",
    "C’est bien trop long."
   ],
   "orale": "Environ huit minutes et vingt secondes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-178",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel est l’élément le plus abondant de la croûte terrestre ?",
   "bonne": "L’oxygène",
   "faux": [
    "Le fer",
    "Le silicium",
    "L’aluminium"
   ],
   "explFaux": [
    "Il domine le noyau.",
    "Il est deuxième.",
    "Il est troisième."
   ],
   "orale": "L’oxygène est combiné dans les roches.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-179",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel animal est un marsupial ?",
   "bonne": "Le koala",
   "faux": [
    "Le castor",
    "La loutre",
    "L’ornithorynque"
   ],
   "explFaux": [
    "C’est un rongeur placentaire.",
    "C’est un placentaire.",
    "C’est un mammifère qui pond."
   ],
   "orale": "Le petit du koala finit de grandir dans une poche.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-180",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel mammifère pond des œufs ?",
   "bonne": "L’ornithorynque",
   "faux": [
    "Le dauphin",
    "Le kangourou",
    "La chauve-souris"
   ],
   "explFaux": [
    "Il met au monde son petit.",
    "Il met au monde un petit très immature.",
    "Elle met au monde son petit."
   ],
   "orale": "L’ornithorynque vit en Australie.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-181",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que signifie le « R » de l’ARN ?",
   "bonne": "Ribonucléique",
   "faux": [
    "Radioactif",
    "Rétinien",
    "Respiratoire"
   ],
   "explFaux": [
    "Ce n’est pas le sens.",
    "Ce n’est pas le sens.",
    "Ce n’est pas le sens."
   ],
   "orale": "ARN veut dire acide ribonucléique.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-182",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel type de vaccin a été largement déployé pour la première fois contre la Covid-19 ?",
   "bonne": "Le vaccin à ARN messager",
   "faux": [
    "Le vaccin vivant de la variole",
    "Le BCG",
    "Le vaccin contre la rage de Pasteur"
   ],
   "explFaux": [
    "Il est très ancien.",
    "Il vise la tuberculose.",
    "Il date de 1885."
   ],
   "orale": "Il fait fabriquer à nos cellules une protéine du virus.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-183",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel est le nom de la particule découverte au CERN en 2012 ?",
   "bonne": "Le boson de Higgs",
   "faux": [
    "Le neutron",
    "Le quark top",
    "Le positon"
   ],
   "explFaux": [
    "Il est connu depuis 1932.",
    "Il a été découvert en 1995 aux États-Unis.",
    "Il est connu depuis 1932."
   ],
   "orale": "Elle est liée à l’origine de la masse.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-184",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’ont détecté les observatoires LIGO pour la première fois en 2015 ?",
   "bonne": "Des ondes gravitationnelles",
   "faux": [
    "Des rayons X",
    "Des neutrinos solaires",
    "Des exoplanètes"
   ],
   "explFaux": [
    "Ils sont connus depuis longtemps.",
    "Ils étaient déjà détectés.",
    "La première confirmée date des années 1990."
   ],
   "orale": "Elles venaient de la fusion de deux trous noirs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-185",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel animal microscopique est célèbre pour sa résistance extrême ?",
   "bonne": "Le tardigrade",
   "faux": [
    "L’acarien",
    "La puce d’eau",
    "La paramécie"
   ],
   "explFaux": [
    "Il est bien moins résistant.",
    "Elle reste fragile.",
    "C’est un organisme à une cellule."
   ],
   "orale": "On le surnomme l’ourson d’eau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-186",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les bactéries vivant dans notre intestin avec d’autres microbes ?",
   "bonne": "Le microbiote",
   "faux": [
    "Le génome",
    "Le plasma",
    "Le cytoplasme"
   ],
   "explFaux": [
    "C’est l’ensemble de nos gènes.",
    "C’est la partie liquide du sang.",
    "C’est l’intérieur d’une cellule."
   ],
   "orale": "Il aide à digérer et participe aux défenses.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-187",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel phénomène rend les océans plus acides ?",
   "bonne": "L’absorption de CO2",
   "faux": [
    "La fonte du sel",
    "L’arrivée de sable",
    "Le bruit des bateaux"
   ],
   "explFaux": [
    "Cela n’acidifie pas.",
    "Le sable n’acidifie pas.",
    "Il n’a pas d’effet chimique."
   ],
   "orale": "Cela fragilise coquilles et coraux.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-188",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel robot de la NASA s’est posé sur Mars en 2021 ?",
   "bonne": "Perseverance",
   "faux": [
    "Curiosity",
    "Opportunity",
    "Sojourner"
   ],
   "explFaux": [
    "Il s’est posé en 2012.",
    "Il est arrivé en 2004.",
    "Il date de 1997."
   ],
   "orale": "Il collecte des échantillons de roche.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-189",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle sonde européenne a posé un atterrisseur sur une comète en 2014 ?",
   "bonne": "Rosetta",
   "faux": [
    "Giotto",
    "Gaia",
    "Juice"
   ],
   "explFaux": [
    "Elle survola la comète de Halley.",
    "Elle cartographie les étoiles.",
    "Elle vise les lunes de Jupiter."
   ],
   "orale": "L’atterrisseur s’appelait Philae.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-190",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel matériau d’une seule couche d’atomes de carbone est très résistant ?",
   "bonne": "Le graphène",
   "faux": [
    "Le kevlar",
    "Le téflon",
    "La fibre de verre"
   ],
   "explFaux": [
    "C’est une fibre synthétique.",
    "C’est un polymère fluoré.",
    "Elle n’est pas faite d’une couche d’atomes."
   ],
   "orale": "Il a valu un Nobel en 2010.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-191",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "À quoi correspond une analyse par PCR ?",
   "bonne": "Une technique pour copier l’ADN",
   "faux": [
    "Une imagerie du cerveau",
    "Une prise de tension",
    "Un vaccin"
   ],
   "explFaux": [
    "C’est l’IRM.",
    "Ce n’est pas cela.",
    "La PCR est une analyse."
   ],
   "orale": "PCR signifie réaction de polymérisation en chaîne.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-192",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle énergie vient de la fission de l’uranium ?",
   "bonne": "Le nucléaire",
   "faux": [
    "Le solaire",
    "La biomasse",
    "Le gaz de schiste"
   ],
   "explFaux": [
    "Il vient du Soleil.",
    "Elle vient de la matière vivante.",
    "C’est un combustible fossile."
   ],
   "orale": "La chaleur produit de la vapeur qui entraîne une turbine.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-193",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel processus alimente les étoiles ?",
   "bonne": "La fusion nucléaire",
   "faux": [
    "La fission",
    "La combustion",
    "La photosynthèse"
   ],
   "explFaux": [
    "Elle casse des noyaux lourds.",
    "Une étoile ne brûle pas comme un feu.",
    "Elle concerne les plantes."
   ],
   "orale": "Des noyaux légers s’unissent.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-194",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand désert du monde, tous types confondus ?",
   "bonne": "L’Antarctique",
   "faux": [
    "Le Sahara",
    "L’Arctique seul",
    "Le Gobi"
   ],
   "explFaux": [
    "C’est le plus grand désert chaud.",
    "Il est un peu plus petit.",
    "Il est bien plus petit."
   ],
   "orale": "Un désert se définit par le peu de précipitations.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-195",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on une espèce qui n’existe que dans une région ?",
   "bonne": "Endémique",
   "faux": [
    "Invasive",
    "Domestique",
    "Migratrice"
   ],
   "explFaux": [
    "Elle se répand ailleurs.",
    "Elle est élevée par l’homme.",
    "Elle se déplace selon les saisons."
   ],
   "orale": "Les lémuriens sont endémiques de Madagascar.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-196",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel arbre géant de Californie est célèbre pour sa hauteur ?",
   "bonne": "Le séquoia",
   "faux": [
    "Le baobab",
    "L’olivier",
    "Le saule"
   ],
   "explFaux": [
    "Il est africain ou malgache et trapu.",
    "Il reste petit.",
    "Il reste modeste."
   ],
   "orale": "Certains dépassent cent mètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-197",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’une exoplanète ?",
   "bonne": "Une planète hors du système solaire",
   "faux": [
    "Une lune de Jupiter",
    "Un astéroïde proche",
    "Une planète naine comme Pluton"
   ],
   "explFaux": [
    "Elle est dans notre système.",
    "Ce n’est pas une planète.",
    "Elle tourne autour du Soleil."
   ],
   "orale": "On en connaît des milliers.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-198",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle hormone est associée au sommeil ?",
   "bonne": "La mélatonine",
   "faux": [
    "L’adrénaline",
    "L’insuline",
    "La testostérone"
   ],
   "explFaux": [
    "Elle prépare à l’action.",
    "Elle régule le sucre.",
    "C’est une hormone sexuelle."
   ],
   "orale": "Sa production augmente dans l’obscurité.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-199",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle lumière des écrans est souvent citée pour perturber le sommeil ?",
   "bonne": "La lumière bleue",
   "faux": [
    "La lumière rouge",
    "L’infrarouge",
    "Les rayons gamma"
   ],
   "explFaux": [
    "Elle gêne moins.",
    "Il n’est pas visible.",
    "Les écrans n’en émettent pas."
   ],
   "orale": "Il est conseillé de couper les écrans avant de dormir.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-200",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel gaz rare fait briller en rouge les enseignes lumineuses ?",
   "bonne": "Le néon",
   "faux": [
    "L’argon",
    "Le xénon",
    "Le radon"
   ],
   "explFaux": [
    "Il donne plutôt une teinte violacée.",
    "Il donne une lumière blanche bleutée.",
    "Il est radioactif."
   ],
   "orale": "Le néon pur donne une lumière rouge orangé.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-201",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le nom courant de l’hypertension ?",
   "bonne": "La tension trop élevée",
   "faux": [
    "Le sucre trop élevé",
    "La fièvre",
    "Le cœur trop lent"
   ],
   "explFaux": [
    "C’est l’hyperglycémie.",
    "C’est une température élevée.",
    "C’est la bradycardie."
   ],
   "orale": "Elle se dépiste avec un tensiomètre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-202",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel organe est touché par une hépatite ?",
   "bonne": "Le foie",
   "faux": [
    "Le rein",
    "Le poumon",
    "L’estomac"
   ],
   "explFaux": [
    "C’est une néphrite.",
    "C’est une pneumopathie.",
    "C’est une gastrite."
   ],
   "orale": "Le mot grec hepar désigne le foie.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-203",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel nutriment construit principalement les muscles ?",
   "bonne": "Les protéines",
   "faux": [
    "Les glucides",
    "Les vitamines",
    "L’eau seule"
   ],
   "explFaux": [
    "Ils fournissent surtout de l’énergie.",
    "Elles ne sont pas des matériaux de base.",
    "Elle est indispensable mais ne construit pas les fibres."
   ],
   "orale": "Œufs, légumineuses et viandes en apportent.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-204",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel minéral est essentiel à la solidité des os ?",
   "bonne": "Le calcium",
   "faux": [
    "Le sodium",
    "L’iode",
    "Le cuivre"
   ],
   "explFaux": [
    "Il est surtout dans le sel.",
    "Il sert à la thyroïde.",
    "Il est présent en très petite quantité."
   ],
   "orale": "La vitamine D aide à l’absorber.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-205",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le nom de la partie colorée de l’œil ?",
   "bonne": "L’iris",
   "faux": [
    "La pupille",
    "La cornée",
    "La rétine"
   ],
   "explFaux": [
    "C’est l’ouverture noire.",
    "C’est la surface transparente.",
    "Elle est au fond de l’œil."
   ],
   "orale": "L’iris règle la taille de la pupille.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-206",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la science qui étudie les champignons ?",
   "bonne": "La mycologie",
   "faux": [
    "L’entomologie",
    "L’ornithologie",
    "La botanique seulement"
   ],
   "explFaux": [
    "Elle étudie les insectes.",
    "Elle étudie les oiseaux.",
    "Les champignons ne sont pas des plantes."
   ],
   "orale": "Le mot vient du grec mukês.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-207",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Que mesure l’échelle de Beaufort ?",
   "bonne": "La force du vent",
   "faux": [
    "La force d’un séisme",
    "La dureté des minéraux",
    "L’acidité"
   ],
   "explFaux": [
    "C’est la magnitude ou l’intensité.",
    "C’est l’échelle de Mohs.",
    "C’est le pH."
   ],
   "orale": "Elle va de 0 à 12.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-208",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel minéral est le plus dur sur l’échelle de Mohs ?",
   "bonne": "Le diamant",
   "faux": [
    "Le quartz",
    "La topaze",
    "Le corindon"
   ],
   "explFaux": [
    "Il est à 7.",
    "Elle est à 8.",
    "Il est à 9."
   ],
   "orale": "Le diamant est à 10.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-209",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel nuage accompagne les orages ?",
   "bonne": "Le cumulonimbus",
   "faux": [
    "Le cirrus",
    "Le stratus",
    "Le cumulus de beau temps"
   ],
   "explFaux": [
    "C’est un voile fin et élevé.",
    "C’est une couche basse grise.",
    "Il reste petit."
   ],
   "orale": "Il peut monter à plus de dix kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-210",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le plus gros objet de la ceinture d’astéroïdes ?",
   "bonne": "Cérès",
   "faux": [
    "Vesta",
    "Pallas",
    "Éros"
   ],
   "explFaux": [
    "Il est deuxième en masse.",
    "Il est plus petit.",
    "Il est proche de la Terre et bien plus petit."
   ],
   "orale": "Cérès a été découverte en 1801.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-211",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel rongeur construit des barrages ?",
   "bonne": "Le castor",
   "faux": [
    "Le ragondin",
    "La marmotte",
    "Le mulot"
   ],
   "explFaux": [
    "Il creuse des terriers sans barrages.",
    "Elle vit en montagne.",
    "Il est petit et terrestre."
   ],
   "orale": "Le castor est revenu dans de nombreuses rivières.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-212",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel oiseau migrateur revient souvent en Alsace sur les toits ?",
   "bonne": "La cigogne",
   "faux": [
    "Le flamant rose",
    "Le manchot",
    "Le vautour"
   ],
   "explFaux": [
    "On le voit surtout en Camargue.",
    "Il ne vole pas.",
    "Il vit surtout en montagne."
   ],
   "orale": "La cigogne est un symbole alsacien.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-213",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel oiseau peut voler en arrière ?",
   "bonne": "Le colibri",
   "faux": [
    "L’hirondelle",
    "L’aigle",
    "La mouette"
   ],
   "explFaux": [
    "Elle ne vole pas en arrière.",
    "Il ne vole pas en arrière.",
    "Elle ne vole pas en arrière."
   ],
   "orale": "Ses ailes battent des dizaines de fois par seconde.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-214",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel arbre fournit le liège ?",
   "bonne": "Le chêne-liège",
   "faux": [
    "Le pin maritime",
    "Le peuplier",
    "L’hévéa"
   ],
   "explFaux": [
    "Il donne de la résine.",
    "Il donne un bois léger.",
    "Il donne du caoutchouc."
   ],
   "orale": "L’écorce se récolte tous les neuf ans environ.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-215",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle plante donne le caoutchouc naturel ?",
   "bonne": "L’hévéa",
   "faux": [
    "Le cacaoyer",
    "Le cotonnier",
    "Le lin"
   ],
   "explFaux": [
    "Il donne le cacao.",
    "Il donne le coton.",
    "Il donne une fibre."
   ],
   "orale": "On incise le tronc pour récolter le latex.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-216",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que la photopériode ?",
   "bonne": "La durée du jour perçue par les êtres vivants",
   "faux": [
    "La vitesse de la lumière",
    "Le temps de pose d’une photo",
    "La durée d’une éclipse"
   ],
   "explFaux": [
    "C’est une constante physique.",
    "C’est un réglage d’appareil.",
    "Ce n’est pas cela."
   ],
   "orale": "Elle déclenche par exemple des floraisons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-217",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle est la particularité d’une année bissextile ?",
   "bonne": "Elle compte 366 jours",
   "faux": [
    "Elle compte 360 jours",
    "Elle a 13 mois",
    "Elle commence en mars"
   ],
   "explFaux": [
    "Aucune année civile actuelle.",
    "Le calendrier en garde 12.",
    "Elle commence en janvier."
   ],
   "orale": "On ajoute le 29 février.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-218",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a établi la classification périodique des éléments en 1869 ?",
   "bonne": "Mendeleïev",
   "faux": [
    "Lavoisier",
    "Dalton",
    "Rutherford"
   ],
   "explFaux": [
    "Il est mort en 1794.",
    "Il proposa la théorie atomique.",
    "Il étudia le noyau."
   ],
   "orale": "Il avait laissé des cases pour des éléments inconnus.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-219",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel savant français a découvert la radioactivité en 1896 ?",
   "bonne": "Henri Becquerel",
   "faux": [
    "Pierre Curie",
    "Paul Langevin",
    "Louis de Broglie"
   ],
   "explFaux": [
    "Il l’étudia ensuite avec Marie.",
    "Il travailla sur d’autres sujets.",
    "Il est lié à la mécanique ondulatoire."
   ],
   "orale": "Il observa le rayonnement de sels d’uranium.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-220",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel médecin français inventa le stéthoscope ?",
   "bonne": "René Laennec",
   "faux": [
    "Claude Bernard",
    "Ambroise Paré",
    "Xavier Bichat"
   ],
   "explFaux": [
    "Il est un père de la physiologie.",
    "C’était un chirurgien de la Renaissance.",
    "Il étudia les tissus."
   ],
   "orale": "L’invention date de 1816.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-221",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle plante pique la peau quand on la touche ?",
   "bonne": "L’ortie",
   "faux": [
    "La menthe",
    "Le persil",
    "La mâche"
   ],
   "explFaux": [
    "Elle sent bon sans piquer.",
    "Il ne pique pas.",
    "Elle est douce."
   ],
   "orale": "L’ortie se mange aussi en soupe.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-222",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel arbre est connu pour ses longues branches qui pleurent au bord de l’eau ?",
   "bonne": "Le saule pleureur",
   "faux": [
    "Le cyprès",
    "Le sapin",
    "Le pommier"
   ],
   "explFaux": [
    "Il est droit et pointu.",
    "Il a des aiguilles.",
    "Il est trapu."
   ],
   "orale": "Ses branches tombent jusqu’au sol.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-223",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel oiseau annonce, dit-on, le printemps ?",
   "bonne": "L’hirondelle",
   "faux": [
    "Le corbeau",
    "Le pingouin",
    "La pie"
   ],
   "explFaux": [
    "Il reste toute l’année.",
    "Il ne vit pas chez nous ainsi.",
    "Elle reste toute l’année."
   ],
   "orale": "Mais une hirondelle ne fait pas le printemps.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-224",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle fleur se tourne vers le soleil quand elle est jeune ?",
   "bonne": "Le tournesol",
   "faux": [
    "La violette",
    "Le muguet",
    "La pensée"
   ],
   "explFaux": [
    "Elle reste basse.",
    "Il préfère l’ombre.",
    "Elle n’est pas connue pour cela."
   ],
   "orale": "Son nom le dit.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-225",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle plante aromatique violette parfume les armoires ?",
   "bonne": "La lavande",
   "faux": [
    "Le thym",
    "Le laurier",
    "L’estragon"
   ],
   "explFaux": [
    "On l’utilise surtout en cuisine.",
    "On l’utilise en cuisine.",
    "On l’utilise en cuisine."
   ],
   "orale": "La lavande éloigne aussi les mites.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-226",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel fruit sec vient du prunier ?",
   "bonne": "Le pruneau",
   "faux": [
    "La datte",
    "La figue sèche",
    "Le raisin sec"
   ],
   "explFaux": [
    "Elle vient du palmier.",
    "Elle vient du figuier.",
    "Il vient de la vigne."
   ],
   "orale": "Le pruneau d’Agen est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-227",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle maladie fragilise les os avec l’âge ?",
   "bonne": "L’ostéoporose",
   "faux": [
    "L’arthrite",
    "La sciatique",
    "La tendinite"
   ],
   "explFaux": [
    "C’est une inflammation des articulations.",
    "C’est une douleur d’un nerf.",
    "Elle touche un tendon."
   ],
   "orale": "L’activité physique et le calcium aident à la prévenir.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-228",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle maladie touche souvent la mémoire chez les personnes âgées ?",
   "bonne": "La maladie d’Alzheimer",
   "faux": [
    "La maladie de Lyme",
    "La goutte",
    "La cataracte"
   ],
   "explFaux": [
    "Elle est transmise par des tiques.",
    "Elle touche les articulations.",
    "Elle touche la vue."
   ],
   "orale": "La Journée mondiale a lieu en septembre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-229",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel petit animal peut transmettre la maladie de Lyme ?",
   "bonne": "La tique",
   "faux": [
    "La puce",
    "Le moustique",
    "L’araignée"
   ],
   "explFaux": [
    "Elle n’est pas le vecteur.",
    "Il transmet d’autres maladies.",
    "Elle n’est pas le vecteur."
   ],
   "orale": "Après une balade, on vérifie sa peau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-230",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle maladie fait parfois trembler au repos ?",
   "bonne": "La maladie de Parkinson",
   "faux": [
    "Le diabète",
    "L’asthme",
    "La migraine"
   ],
   "explFaux": [
    "Ce n’est pas son signe typique.",
    "Il touche la respiration.",
    "C’est un mal de tête."
   ],
   "orale": "Un médecin doit évaluer tout tremblement.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-231",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel champignon jaune apprécié se cueille en forêt ?",
   "bonne": "La girolle",
   "faux": [
    "L’amanite tue-mouches",
    "La vesse-de-loup",
    "La morille"
   ],
   "explFaux": [
    "Elle est rouge et toxique.",
    "Elle est blanche et ronde.",
    "Elle est brune et alvéolée."
   ],
   "orale": "La girolle est aussi appelée chanterelle.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-232",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel mois voit souvent les « Saints de glace » ?",
   "bonne": "Mai",
   "faux": [
    "Janvier",
    "Juillet",
    "Octobre"
   ],
   "explFaux": [
    "Il gèle souvent mais ce n’est pas ce dicton.",
    "C’est l’été.",
    "C’est l’automne."
   ],
   "orale": "Les jardiniers attendent leur passage pour planter.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-233",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle lune surveillent les jardiniers après Pâques pour les gelées ?",
   "bonne": "La lune rousse",
   "faux": [
    "La lune bleue",
    "La lune noire",
    "La lune de miel"
   ],
   "explFaux": [
    "C’est une rareté du calendrier.",
    "Ce n’est pas ce dicton.",
    "Elle n’a rien à voir."
   ],
   "orale": "Elle est associée à des gelées tardives.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-234",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel savant a donné son nom à une échelle de température courante en Europe ?",
   "bonne": "Celsius",
   "faux": [
    "Fahrenheit",
    "Kelvin",
    "Watt"
   ],
   "explFaux": [
    "Son échelle est surtout utilisée aux États-Unis.",
    "Son unité sert surtout en science.",
    "C’est une unité de puissance."
   ],
   "orale": "Anders Celsius était suédois.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-235",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel professeur suisse explora la stratosphère en ballon dans les années 1930 ?",
   "bonne": "Auguste Piccard",
   "faux": [
    "Louis Blériot",
    "Clément Ader",
    "Santos-Dumont"
   ],
   "explFaux": [
    "Il est connu pour l’avion.",
    "Il est un pionnier de l’aviation.",
    "Il est connu pour ses dirigeables et avions."
   ],
   "orale": "Il inspira le professeur Tournesol.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-236",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel explorateur français est lié aux expéditions polaires ?",
   "bonne": "Paul-Émile Victor",
   "faux": [
    "Alain Bombard",
    "Philippe Cousteau",
    "Maurice Herzog"
   ],
   "explFaux": [
    "Il traversa l’Atlantique en canot.",
    "Il est lié aux films marins.",
    "Il est lié à l’Annapurna."
   ],
   "orale": "Il dirigea les Expéditions polaires françaises.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-237",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel astrophysicien a popularisé la science avec « Patience dans l’azur » ?",
   "bonne": "Hubert Reeves",
   "faux": [
    "André Brahic",
    "Yves Coppens",
    "Jean-Pierre Petit"
   ],
   "explFaux": [
    "Il est connu pour les anneaux de Neptune.",
    "Il est paléontologue.",
    "Il n’est pas l’auteur."
   ],
   "orale": "Le livre a paru en 1981.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-238",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel paléontologue français est associé à la découverte de Lucy ?",
   "bonne": "Yves Coppens",
   "faux": [
    "Michel Brunet",
    "Henry de Lumley",
    "Boucher de Perthes"
   ],
   "explFaux": [
    "Il est associé à Toumaï.",
    "Il est connu pour la grotte de Tautavel.",
    "Il vécut au 19e siècle."
   ],
   "orale": "Lucy fut découverte en 1974 en Éthiopie.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-239",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle émission de science et de science-fiction animaient les frères Bogdanov ?",
   "bonne": "Temps X",
   "faux": [
    "E=M6",
    "C’est pas sorcier",
    "Ushuaïa"
   ],
   "explFaux": [
    "Elle est animée par Mac Lesggy.",
    "Elle était animée par Fred et Jamy.",
    "Elle était animée par Nicolas Hulot."
   ],
   "orale": "Temps X mêlait science et science-fiction.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-240",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle émission Fred et Jamy expliquaient-ils la science ?",
   "bonne": "C’est pas sorcier",
   "faux": [
    "E=M6",
    "Temps X",
    "Thalassa"
   ],
   "explFaux": [
    "Elle est présentée par Mac Lesggy.",
    "Elle était des Bogdanov.",
    "C’est un magazine de la mer."
   ],
   "orale": "Leur camion-laboratoire est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-241",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel gros animal gris a une corne sur le nez ?",
   "bonne": "Le rhinocéros",
   "faux": [
    "Le loup",
    "Le singe",
    "Le phoque"
   ],
   "explFaux": [
    "Il n’a pas de corne.",
    "Il n’a pas de corne.",
    "Il n’a pas de corne."
   ],
   "orale": "Certains rhinocéros ont même deux cornes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-242",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est noir et blanc avec des rayures ?",
   "bonne": "Le zèbre",
   "faux": [
    "Le panda",
    "La vache",
    "Le dalmatien"
   ],
   "explFaux": [
    "Il a des taches, pas des rayures.",
    "Elle a des taches.",
    "Il a des points."
   ],
   "orale": "Chaque zèbre a ses propres rayures.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-243",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le petit du chat ?",
   "bonne": "Le chaton",
   "faux": [
    "Le chiot",
    "Le caneton",
    "Le porcelet"
   ],
   "explFaux": [
    "C’est le petit du chien.",
    "C’est le petit du canard.",
    "C’est le petit du cochon."
   ],
   "orale": "La chatte a une portée de chatons.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-244",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le petit du mouton ?",
   "bonne": "L’agneau",
   "faux": [
    "Le veau",
    "Le chevreau",
    "Le lapereau"
   ],
   "explFaux": [
    "C’est le petit de la vache.",
    "C’est le petit de la chèvre.",
    "C’est le petit du lapin."
   ],
   "orale": "L’agneau suit la brebis.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-245",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal donne la laine ?",
   "bonne": "Le mouton",
   "faux": [
    "La poule",
    "Le poisson",
    "La grenouille"
   ],
   "explFaux": [
    "Elle donne des œufs.",
    "Il a des écailles.",
    "Elle a la peau lisse."
   ],
   "orale": "On tond le mouton pour avoir la laine.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-246",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que la poule couve ?",
   "bonne": "Ses œufs",
   "faux": [
    "Des cailloux",
    "Des pommes",
    "Du foin"
   ],
   "explFaux": [
    "Ils n’éclosent pas.",
    "Elles n’éclosent pas.",
    "Il sert au nid."
   ],
   "orale": "Les poussins sortent des œufs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-247",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi l’oiseau vole-t-il ?",
   "bonne": "Ses ailes",
   "faux": [
    "Ses nageoires",
    "Ses cornes",
    "Ses moustaches"
   ],
   "explFaux": [
    "Ce sont les poissons.",
    "Elles ne servent pas à voler.",
    "Elles ne servent pas à voler."
   ],
   "orale": "Les ailes portent l’oiseau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-248",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi le poisson nage-t-il ?",
   "bonne": "Ses nageoires",
   "faux": [
    "Ses ailes",
    "Ses pattes",
    "Ses oreilles"
   ],
   "explFaux": [
    "Il n’en a pas.",
    "Il n’en a pas.",
    "Elles ne servent pas à nager."
   ],
   "orale": "Les nageoires le font avancer et tourner.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-249",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal dort tout l’hiver ?",
   "bonne": "La marmotte",
   "faux": [
    "Le cheval",
    "La poule",
    "Le chien"
   ],
   "explFaux": [
    "Il reste éveillé.",
    "Elle reste active.",
    "Il reste actif."
   ],
   "orale": "La marmotte hiberne.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-250",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal fait son nid dans les arbres et pond des œufs ?",
   "bonne": "L’oiseau",
   "faux": [
    "Le chien",
    "Le lapin",
    "La vache"
   ],
   "explFaux": [
    "Il ne pond pas.",
    "Il ne pond pas.",
    "Elle ne pond pas."
   ],
   "orale": "Beaucoup d’oiseaux construisent un nid.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-251",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "D’où vient la carotte que l’on mange ?",
   "bonne": "De la terre",
   "faux": [
    "D’un arbre",
    "De la mer",
    "D’une vache"
   ],
   "explFaux": [
    "Elle n’est pas un fruit d’arbre.",
    "Elle n’y pousse pas.",
    "C’est une plante."
   ],
   "orale": "La carotte est une racine.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-252",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel fruit jaune pousse en grappes sur les bananiers ?",
   "bonne": "La banane",
   "faux": [
    "La fraise",
    "La poire",
    "La prune"
   ],
   "explFaux": [
    "Elle est rouge et pousse près du sol.",
    "Elle pousse sur un poirier.",
    "Elle pousse sur un prunier."
   ],
   "orale": "On appelle la grappe un régime.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-253",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi goûte-t-on les aliments ?",
   "bonne": "La langue",
   "faux": [
    "Les coudes",
    "Les cheveux",
    "Les pieds"
   ],
   "explFaux": [
    "Ils ne goûtent pas.",
    "Ils ne goûtent pas.",
    "Ils ne goûtent pas."
   ],
   "orale": "La langue porte les papilles.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-254",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de sens cite-t-on en général ?",
   "bonne": "Cinq",
   "faux": [
    "Deux",
    "Dix",
    "Un"
   ],
   "explFaux": [
    "Il y en a davantage.",
    "Ce n’est pas le chiffre classique.",
    "Il y en a plusieurs."
   ],
   "orale": "Vue, ouïe, odorat, goût et toucher.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-255",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que faut-il brosser après les repas ?",
   "bonne": "Les dents",
   "faux": [
    "Les ongles des autres",
    "Le plafond",
    "Les murs"
   ],
   "explFaux": [
    "Ce n’est pas l’hygiène des repas.",
    "Aucun rapport.",
    "Aucun rapport."
   ],
   "orale": "Le brossage protège des caries.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-256",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que faire avant de manger pour éviter les microbes ?",
   "bonne": "Se laver les mains",
   "faux": [
    "Toucher la terre",
    "Caresser le chien",
    "Se frotter les yeux"
   ],
   "explFaux": [
    "On se salit.",
    "On se salit les mains.",
    "Cela transmet des microbes."
   ],
   "orale": "Le savon aide à enlever les microbes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-257",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel animal a une poche pour porter son petit ?",
   "bonne": "Le kangourou",
   "faux": [
    "Le lapin",
    "Le renard",
    "Le cerf"
   ],
   "explFaux": [
    "Il n’a pas de poche.",
    "Il n’a pas de poche.",
    "Il n’a pas de poche."
   ],
   "orale": "Le petit grandit dans la poche.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-258",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Que voit-on après la pluie quand le soleil brille ?",
   "bonne": "Un arc-en-ciel",
   "faux": [
    "Une éclipse",
    "Une étoile filante",
    "Un volcan"
   ],
   "explFaux": [
    "C’est un astre caché.",
    "On la voit la nuit.",
    "Il n’a pas de rapport."
   ],
   "orale": "La lumière se décompose dans les gouttes.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-259",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel animal est connu pour fabriquer des monticules et des galeries dans les jardins ?",
   "bonne": "La taupe",
   "faux": [
    "Le moineau",
    "L’écureuil",
    "La carpe"
   ],
   "explFaux": [
    "Il vit dans les airs.",
    "Il vit dans les arbres.",
    "Elle vit dans l’eau."
   ],
   "orale": "La taupe creuse sous la terre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-260",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel petit animal roux cache des noisettes ?",
   "bonne": "L’écureuil",
   "faux": [
    "La taupe",
    "Le crapaud",
    "La chouette"
   ],
   "explFaux": [
    "Elle vit sous terre.",
    "Il mange des insectes.",
    "Elle chasse la nuit."
   ],
   "orale": "Il fait des réserves pour l’hiver.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-261",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le nom de l’os qui protège le cerveau ?",
   "bonne": "Le crâne",
   "faux": [
    "La clavicule",
    "Le sternum",
    "Le bassin"
   ],
   "explFaux": [
    "Elle est à l’épaule.",
    "Il est au milieu de la poitrine.",
    "Il est aux hanches."
   ],
   "orale": "Le crâne est une boîte solide.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-262",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on l’ensemble des os du dos ?",
   "bonne": "La colonne vertébrale",
   "faux": [
    "La cage thoracique",
    "Le bassin",
    "L’omoplate"
   ],
   "explFaux": [
    "Elle entoure les poumons.",
    "Il est aux hanches.",
    "C’est un os de l’épaule."
   ],
   "orale": "Elle est faite de vertèbres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-263",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel muscle sous les poumons nous aide à respirer ?",
   "bonne": "Le diaphragme",
   "faux": [
    "Le biceps",
    "Le mollet",
    "Le trapèze"
   ],
   "explFaux": [
    "Il plie le bras.",
    "Il aide à marcher.",
    "Il bouge les épaules."
   ],
   "orale": "Il descend à l’inspiration.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-264",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel tube conduit l’air vers les poumons ?",
   "bonne": "La trachée",
   "faux": [
    "L’œsophage",
    "L’intestin",
    "La veine cave"
   ],
   "explFaux": [
    "Il conduit les aliments.",
    "Il sert à digérer.",
    "Elle conduit le sang."
   ],
   "orale": "La trachée se divise en deux bronches.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-265",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’une éclipse de Soleil ?",
   "bonne": "La Lune cache le Soleil",
   "faux": [
    "La Terre cache le Soleil à la Lune",
    "Le Soleil s’éteint",
    "Un nuage géant"
   ],
   "explFaux": [
    "C’est une éclipse de Lune.",
    "Il continue de briller.",
    "Ce n’est pas une éclipse."
   ],
   "orale": "Il ne faut jamais la regarder sans protection.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-266",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le nom d’un groupe d’étoiles formant une figure ?",
   "bonne": "Une constellation",
   "faux": [
    "Une galaxie",
    "Une comète",
    "Une nébuleuse"
   ],
   "explFaux": [
    "Elle contient des milliards d’étoiles.",
    "C’est un corps glacé.",
    "C’est un nuage de gaz et de poussière."
   ],
   "orale": "La Grande Ourse est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-267",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle étoile aide à trouver le nord dans l’hémisphère Nord ?",
   "bonne": "L’étoile Polaire",
   "faux": [
    "Sirius",
    "Véga",
    "Vénus"
   ],
   "explFaux": [
    "C’est l’étoile la plus brillante la nuit.",
    "Elle n’indique pas le nord actuellement.",
    "C’est une planète."
   ],
   "orale": "Elle reste presque immobile dans le ciel.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-268",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel état de la matière n’a ni forme ni volume propre ?",
   "bonne": "Le gaz",
   "faux": [
    "Le solide",
    "Le liquide",
    "Le cristal"
   ],
   "explFaux": [
    "Il a une forme.",
    "Il a un volume.",
    "C’est un solide."
   ],
   "orale": "Un gaz occupe tout l’espace disponible.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-269",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’un volcan éteint ?",
   "bonne": "Un volcan qui n’est plus actif depuis très longtemps",
   "faux": [
    "Un volcan sous la pluie",
    "Un volcan la nuit",
    "Un volcan de glace fondue"
   ],
   "explFaux": [
    "La pluie ne l’éteint pas.",
    "L’heure ne compte pas.",
    "Ce n’est pas le sens."
   ],
   "orale": "Les volcans d’Auvergne sont surtout au repos.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-270",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on un tremblement de terre ?",
   "bonne": "Un séisme",
   "faux": [
    "Un cyclone",
    "Une avalanche",
    "Une marée"
   ],
   "explFaux": [
    "C’est une tempête.",
    "C’est de la neige qui dévale.",
    "C’est le mouvement de la mer."
   ],
   "orale": "Les plaques de la Terre bougent.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-271",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle grosse vague peut suivre un séisme sous la mer ?",
   "bonne": "Un tsunami",
   "faux": [
    "Une marée ordinaire",
    "Une houle",
    "Un typhon"
   ],
   "explFaux": [
    "Elle suit la Lune.",
    "Elle est créée par le vent.",
    "C’est un cyclone."
   ],
   "orale": "Il faut monter vers les hauteurs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-272",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "De quoi sont faits les nuages ?",
   "bonne": "De gouttelettes d’eau ou de cristaux de glace",
   "faux": [
    "De coton",
    "De fumée d’usine seulement",
    "De sable"
   ],
   "explFaux": [
    "C’est une image.",
    "La plupart sont naturels.",
    "Ce n’est pas leur composition."
   ],
   "orale": "Ils se forment quand la vapeur se condense.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-273",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les animaux qui mangent de tout ?",
   "bonne": "Des omnivores",
   "faux": [
    "Des herbivores",
    "Des carnivores",
    "Des granivores"
   ],
   "explFaux": [
    "Ils mangent des plantes.",
    "Ils mangent de la viande.",
    "Ils mangent des graines."
   ],
   "orale": "L’homme et le cochon sont omnivores.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-274",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel animal est un reptile ?",
   "bonne": "Le lézard",
   "faux": [
    "La salamandre",
    "La grenouille",
    "La chauve-souris"
   ],
   "explFaux": [
    "C’est un amphibien.",
    "C’est un amphibien.",
    "C’est un mammifère."
   ],
   "orale": "Le lézard a des écailles.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-275",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que la pollinisation ?",
   "bonne": "Le transport du pollen d’une fleur à une autre",
   "faux": [
    "La chute des feuilles",
    "La germination d’une graine",
    "La fabrication du miel seulement"
   ],
   "explFaux": [
    "C’est la défoliation.",
    "C’est une autre étape.",
    "C’est le travail ultérieur des abeilles."
   ],
   "orale": "Abeilles et vent y participent.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-276",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Que faut-il à une graine pour germer ?",
   "bonne": "De l’eau, de l’air et une température adaptée",
   "faux": [
    "Du sucre en poudre",
    "Une musique",
    "Une grande obscurité glacée"
   ],
   "explFaux": [
    "Ce n’est pas nécessaire.",
    "Elle n’en a pas besoin.",
    "Le froid la bloque souvent."
   ],
   "orale": "La graine a ses réserves.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-277",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel gaz sort quand on ouvre une boisson pétillante ?",
   "bonne": "Le dioxyde de carbone",
   "faux": [
    "L’hélium",
    "L’ozone",
    "Le butane"
   ],
   "explFaux": [
    "Il n’est pas utilisé pour cela.",
    "Il n’est pas utilisé pour cela.",
    "C’est un combustible."
   ],
   "orale": "Les bulles sont du CO2.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-278",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la fonte d’un solide en liquide ?",
   "bonne": "La fusion",
   "faux": [
    "La fission",
    "La solidification",
    "L’évaporation"
   ],
   "explFaux": [
    "Elle casse des noyaux.",
    "C’est l’inverse.",
    "Elle mène au gaz."
   ],
   "orale": "La glace fond à 0 degré.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-279",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle planète est la plus éloignée du Soleil ?",
   "bonne": "Neptune",
   "faux": [
    "Uranus",
    "Saturne",
    "Jupiter"
   ],
   "explFaux": [
    "Elle est la septième.",
    "Elle est la sixième.",
    "Elle est la cinquième."
   ],
   "orale": "Neptune met environ 165 ans à faire un tour.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-280",
   "theme": "TH_CLA_SCI",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel organe broie les aliments avec ses sucs avant l’intestin ?",
   "bonne": "L’estomac",
   "faux": [
    "Le poumon",
    "Le cœur",
    "La vessie"
   ],
   "explFaux": [
    "Il sert à respirer.",
    "Il pompe le sang.",
    "Elle stocke l’urine."
   ],
   "orale": "L’estomac brasse les aliments.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-281",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le symbole chimique de l’argent ?",
   "bonne": "Ag",
   "faux": [
    "Ar",
    "Au",
    "At"
   ],
   "explFaux": [
    "C’est l’argon.",
    "C’est l’or.",
    "C’est l’astate."
   ],
   "orale": "Ag vient du latin argentum.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-282",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le symbole chimique du cuivre ?",
   "bonne": "Cu",
   "faux": [
    "Co",
    "Cr",
    "C"
   ],
   "explFaux": [
    "C’est le cobalt.",
    "C’est le chrome.",
    "C’est le carbone."
   ],
   "orale": "Cu vient du latin cuprum.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-283",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le symbole chimique du plomb ?",
   "bonne": "Pb",
   "faux": [
    "Pl",
    "Po",
    "P"
   ],
   "explFaux": [
    "Ce symbole n’existe pas.",
    "C’est le polonium.",
    "C’est le phosphore."
   ],
   "orale": "Pb vient du latin plumbum.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-284",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de protons possède un atome d’oxygène ?",
   "bonne": "8",
   "faux": [
    "6",
    "16",
    "2"
   ],
   "explFaux": [
    "C’est le carbone.",
    "C’est sa masse atomique courante.",
    "C’est l’hélium."
   ],
   "orale": "Le numéro atomique de l’oxygène est 8.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-285",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle particule du noyau n’a pas de charge ?",
   "bonne": "Le neutron",
   "faux": [
    "Le proton",
    "L’électron",
    "Le positon"
   ],
   "explFaux": [
    "Il est positif.",
    "Il n’est pas dans le noyau.",
    "Il est positif."
   ],
   "orale": "Protons et neutrons forment le noyau.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-286",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle unité mesure la puissance électrique ?",
   "bonne": "Le watt",
   "faux": [
    "Le volt",
    "L’ampère",
    "L’ohm"
   ],
   "explFaux": [
    "Il mesure la tension.",
    "Il mesure l’intensité.",
    "Il mesure la résistance."
   ],
   "orale": "Une ampoule LED consomme peu de watts.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-287",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle unité mesure l’énergie dans le système international ?",
   "bonne": "Le joule",
   "faux": [
    "Le newton",
    "Le pascal",
    "Le hertz"
   ],
   "explFaux": [
    "C’est une force.",
    "C’est une pression.",
    "C’est une fréquence."
   ],
   "orale": "La calorie est une autre unité.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-288",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que mesure le hertz ?",
   "bonne": "La fréquence",
   "faux": [
    "La distance",
    "La masse",
    "La température"
   ],
   "explFaux": [
    "Elle se mesure en mètres.",
    "Elle se mesure en kilogrammes.",
    "Elle se mesure en kelvins ou degrés."
   ],
   "orale": "Un hertz correspond à un cycle par seconde.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-289",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel type de reproduction utilise deux cellules sexuelles ?",
   "bonne": "La reproduction sexuée",
   "faux": [
    "Le bouturage",
    "La division bactérienne",
    "Le clonage naturel"
   ],
   "explFaux": [
    "Une partie de plante redonne un individu.",
    "Une cellule se coupe en deux.",
    "Il produit des copies."
   ],
   "orale": "La fécondation unit les deux cellules.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-290",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la première cellule issue de la fécondation ?",
   "bonne": "La cellule-œuf",
   "faux": [
    "L’ovule",
    "Le spermatozoïde",
    "La spore"
   ],
   "explFaux": [
    "Il est avant la fécondation.",
    "Il est avant la fécondation.",
    "C’est une cellule de reproduction particulière."
   ],
   "orale": "On l’appelle aussi zygote.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-291",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel organe permet les échanges entre la mère et le fœtus ?",
   "bonne": "Le placenta",
   "faux": [
    "L’utérus seul",
    "L’ovaire",
    "La vessie"
   ],
   "explFaux": [
    "Il abrite le fœtus.",
    "Il produit les ovules.",
    "Elle contient l’urine."
   ],
   "orale": "Le cordon relie le fœtus au placenta.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-292",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’un antibiotique combat ?",
   "bonne": "Les bactéries",
   "faux": [
    "Les virus",
    "La fatigue",
    "La douleur"
   ],
   "explFaux": [
    "Il n’agit pas sur eux.",
    "Ce n’est pas un reconstituant.",
    "C’est le rôle des antalgiques."
   ],
   "orale": "Un mauvais usage favorise les résistances.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-293",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelles cellules fabriquent les anticorps ?",
   "bonne": "Les lymphocytes B",
   "faux": [
    "Les globules rouges",
    "Les plaquettes",
    "Les neurones"
   ],
   "explFaux": [
    "Ils transportent l’oxygène.",
    "Elles aident à coaguler.",
    "Ils transmettent des signaux."
   ],
   "orale": "Ils gardent la mémoire des agresseurs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-294",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le principe d’un vaccin ?",
   "bonne": "Entraîner le système immunitaire",
   "faux": [
    "Remplacer le sang",
    "Tuer directement les bactéries comme un antibiotique",
    "Faire baisser la fièvre"
   ],
   "explFaux": [
    "Il ne fait pas cela.",
    "Il agit autrement.",
    "C’est un autre médicament."
   ],
   "orale": "Le corps apprend à reconnaître le microbe.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-295",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel scientifique est associé aux lois de l’hérédité avec des petits pois ?",
   "bonne": "Gregor Mendel",
   "faux": [
    "Darwin",
    "Pasteur",
    "Watson"
   ],
   "explFaux": [
    "Il travailla sur l’évolution.",
    "Il travailla sur les microbes.",
    "Il est lié à la structure de l’ADN."
   ],
   "orale": "Mendel était moine.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-296",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la forme de la molécule d’ADN ?",
   "bonne": "Une double hélice",
   "faux": [
    "Une sphère",
    "Un cube",
    "Une simple ligne droite"
   ],
   "explFaux": [
    "Elle n’est pas ronde.",
    "Ce n’est pas sa forme.",
    "Elle est enroulée en deux brins."
   ],
   "orale": "La structure fut décrite en 1953.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-297",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle plaque de la Terre porte la France métropolitaine ?",
   "bonne": "La plaque eurasienne",
   "faux": [
    "La plaque africaine",
    "La plaque pacifique",
    "La plaque nord-américaine"
   ],
   "explFaux": [
    "Elle porte l’Afrique.",
    "Elle est sous l’océan Pacifique.",
    "Elle porte l’Amérique du Nord."
   ],
   "orale": "Les plaques bougent de quelques centimètres par an.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-298",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la couche de la Terre entre la croûte et le noyau ?",
   "bonne": "Le manteau",
   "faux": [
    "L’atmosphère",
    "L’hydrosphère",
    "La stratosphère"
   ],
   "explFaux": [
    "C’est l’air autour.",
    "C’est l’eau.",
    "C’est une couche de l’air."
   ],
   "orale": "Le manteau est épais de près de 2 900 km.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-299",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel phénomène permet à un bateau de flotter ?",
   "bonne": "La poussée d’Archimède",
   "faux": [
    "La gravité seule",
    "Le magnétisme",
    "La friction"
   ],
   "explFaux": [
    "Elle tire vers le bas.",
    "Il n’intervient pas.",
    "Elle freine."
   ],
   "orale": "L’eau pousse vers le haut.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-300",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que devient un son dans le vide ?",
   "bonne": "Il ne se propage pas",
   "faux": [
    "Il va plus vite",
    "Il devient lumière",
    "Il est amplifié"
   ],
   "explFaux": [
    "Il lui faut un milieu.",
    "Ce n’est pas possible ainsi.",
    "Il n’y a rien pour le transmettre."
   ],
   "orale": "Le son a besoin de matière.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-301",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les gaz qui retiennent la chaleur autour de la Terre ?",
   "bonne": "Les gaz à effet de serre",
   "faux": [
    "Les gaz rares",
    "Les gaz parfaits",
    "Les gaz naturels"
   ],
   "explFaux": [
    "Ils sont peu réactifs.",
    "C’est un modèle physique.",
    "C’est un combustible."
   ],
   "orale": "L’effet de serre naturel rend la Terre habitable.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-302",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle unité compare les émissions de différents gaz à effet de serre ?",
   "bonne": "L’équivalent CO2",
   "faux": [
    "Le kilowatt",
    "Le décibel",
    "Le becquerel"
   ],
   "explFaux": [
    "C’est une puissance.",
    "Il mesure le son.",
    "Il mesure la radioactivité."
   ],
   "orale": "On écrit souvent tonnes équivalent CO2.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-303",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel rayonnement cause les coups de soleil ?",
   "bonne": "Les ultraviolets",
   "faux": [
    "Les infrarouges",
    "Les ondes radio",
    "La lumière verte"
   ],
   "explFaux": [
    "Ils réchauffent.",
    "Elles ne brûlent pas la peau au soleil.",
    "Elle ne cause pas les coups de soleil."
   ],
   "orale": "La crème et l’ombre protègent.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-304",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel gaz radioactif naturel peut s’accumuler dans les maisons ?",
   "bonne": "Le radon",
   "faux": [
    "Le néon",
    "L’argon",
    "L’hélium"
   ],
   "explFaux": [
    "Il n’est pas radioactif.",
    "Il n’est pas le gaz concerné.",
    "Il n’est pas radioactif."
   ],
   "orale": "Aérer et mesurer limite le risque.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-305",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que mesure le becquerel ?",
   "bonne": "L’activité radioactive",
   "faux": [
    "La dose de bruit",
    "La tension",
    "La luminosité"
   ],
   "explFaux": [
    "C’est le décibel.",
    "C’est le volt.",
    "C’est le lux ou la candela."
   ],
   "orale": "Un becquerel vaut une désintégration par seconde.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-306",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle technologie d’imagerie utilise un fort champ magnétique ?",
   "bonne": "L’IRM",
   "faux": [
    "La radiographie",
    "Le scanner",
    "L’échographie"
   ],
   "explFaux": [
    "Elle utilise des rayons X.",
    "Il utilise des rayons X.",
    "Elle utilise des ultrasons."
   ],
   "orale": "L’IRM n’utilise pas de rayons X.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-307",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle imagerie utilise des ultrasons ?",
   "bonne": "L’échographie",
   "faux": [
    "L’IRM",
    "Le scanner",
    "La radiographie"
   ],
   "explFaux": [
    "Elle utilise des champs magnétiques.",
    "Il utilise des rayons X.",
    "Elle utilise des rayons X."
   ],
   "orale": "Elle sert à suivre la grossesse.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-308",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’une cellule souche ?",
   "bonne": "Une cellule capable de se spécialiser",
   "faux": [
    "Une cellule morte",
    "Une bactérie",
    "Un virus"
   ],
   "explFaux": [
    "Elle ne se divise plus.",
    "C’est un organisme.",
    "Ce n’est pas une cellule."
   ],
   "orale": "Elles renouvellent certains tissus.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-309",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle entreprise américaine a fait atterrir et réutilisé des premiers étages de fusées orbitales dès les années 2010 ?",
   "bonne": "SpaceX",
   "faux": [
    "Arianespace",
    "Roscosmos",
    "La NASA avec Saturn V"
   ],
   "explFaux": [
    "Ariane 6 n’est pas réutilisable.",
    "Ses Soyouz ne sont pas réutilisés.",
    "Ces fusées étaient perdues."
   ],
   "orale": "La Falcon 9 revient se poser.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-310",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel est le nom de la station spatiale habitée internationale ?",
   "bonne": "L’ISS",
   "faux": [
    "Mir",
    "Skylab",
    "Tiangong"
   ],
   "explFaux": [
    "Elle a été détruite en 2001.",
    "Elle est retombée en 1979.",
    "C’est la station chinoise."
   ],
   "orale": "Elle tourne autour de la Terre en 90 minutes environ.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-311",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qu’a réalisé la mission Artemis II en 2026 ?",
   "bonne": "Un survol habité de la Lune",
   "faux": [
    "Un atterrissage sur Mars",
    "Un atterrissage lunaire habité",
    "Un voyage vers Vénus"
   ],
   "explFaux": [
    "Aucun humain n’y est allé.",
    "Il est prévu plus tard.",
    "Ce n’est pas le programme."
   ],
   "orale": "Quatre astronautes ont contourné la Lune.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-312",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel métal est au cœur de la plupart des batteries de téléphone ?",
   "bonne": "Le lithium",
   "faux": [
    "Le mercure",
    "L’uranium",
    "L’étain"
   ],
   "explFaux": [
    "Il n’est pas utilisé ainsi.",
    "Il sert au nucléaire.",
    "Il sert surtout aux soudures."
   ],
   "orale": "On parle de batteries lithium-ion.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-313",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que désigne le terme « semi-conducteur » utilisé dans les puces ?",
   "bonne": "Un matériau à la conduction contrôlable comme le silicium",
   "faux": [
    "Un câble coupé en deux",
    "Un isolant parfait",
    "Un métal liquide"
   ],
   "explFaux": [
    "Ce n’est pas le sens.",
    "Il ne laisse pas passer le courant.",
    "Ce n’est pas le sens."
   ],
   "orale": "Le silicium est le plus courant.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-314",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle unité binaire vaut 0 ou 1 ?",
   "bonne": "Le bit",
   "faux": [
    "L’octet",
    "Le pixel",
    "Le hertz"
   ],
   "explFaux": [
    "Il regroupe huit bits.",
    "C’est un point d’image.",
    "C’est une fréquence."
   ],
   "orale": "C’est la plus petite information.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-315",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Combien de bits compte un octet ?",
   "bonne": "8",
   "faux": [
    "2",
    "10",
    "16"
   ],
   "explFaux": [
    "Il en faut plus.",
    "Le système est binaire.",
    "Cela fait deux octets."
   ],
   "orale": "Un octet peut coder 256 valeurs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-316",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui est souvent considérée comme l’auteure du premier programme informatique ?",
   "bonne": "Ada Lovelace",
   "faux": [
    "Grace Hopper",
    "Margaret Hamilton",
    "Hedy Lamarr"
   ],
   "explFaux": [
    "Elle créa des compilateurs bien plus tard.",
    "Elle travailla sur Apollo.",
    "Elle est liée à l’étalement de spectre."
   ],
   "orale": "Elle écrivit sur la machine de Babbage.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-317",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel mathématicien britannique aida à décrypter Enigma ?",
   "bonne": "Alan Turing",
   "faux": [
    "John von Neumann",
    "Claude Shannon",
    "Charles Babbage"
   ],
   "explFaux": [
    "Il travailla aux États-Unis sur d’autres sujets.",
    "Il fonda la théorie de l’information.",
    "Il vécut au 19e siècle."
   ],
   "orale": "Turing est un père de l’informatique.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-318",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle branche de l’informatique apprend à partir d’exemples ?",
   "bonne": "L’apprentissage automatique",
   "faux": [
    "La compression",
    "Le chiffrement",
    "La virtualisation"
   ],
   "explFaux": [
    "Elle réduit la taille.",
    "Il protège les données.",
    "Elle simule des machines."
   ],
   "orale": "On entraîne un modèle sur des données.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-319",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle technologie protège les messages en les rendant illisibles aux tiers ?",
   "bonne": "Le chiffrement",
   "faux": [
    "La compression",
    "L’indexation",
    "La sauvegarde"
   ],
   "explFaux": [
    "Elle réduit la taille.",
    "Elle classe.",
    "Elle copie."
   ],
   "orale": "Seul le destinataire a la clé.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-320",
   "theme": "TH_CLA_SCI",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel est le nom des débris laissés en orbite ?",
   "bonne": "Les débris spatiaux",
   "faux": [
    "Les météorites",
    "Les comètes",
    "Les aurores"
   ],
   "explFaux": [
    "Elles sont naturelles et tombées au sol.",
    "Elles sont naturelles.",
    "C’est un phénomène lumineux."
   ],
   "orale": "Ils menacent les satellites.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-321",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle vitamine est surtout liée à la coagulation du sang ?",
   "bonne": "La vitamine K",
   "faux": [
    "La vitamine C",
    "La vitamine D",
    "La vitamine A"
   ],
   "explFaux": [
    "Elle aide notamment au collagène.",
    "Elle concerne le calcium.",
    "Elle concerne notamment la vision."
   ],
   "orale": "Les légumes verts en apportent.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-322",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel minéral entre dans l’hémoglobine ?",
   "bonne": "Le fer",
   "faux": [
    "Le calcium",
    "Le zinc",
    "L’iode"
   ],
   "explFaux": [
    "Il est surtout dans les os.",
    "Il n’est pas au centre de l’hémoglobine.",
    "Il sert à la thyroïde."
   ],
   "orale": "Un manque de fer peut causer une anémie.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-323",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel oligo-élément est nécessaire à la thyroïde ?",
   "bonne": "L’iode",
   "faux": [
    "Le fluor",
    "Le fer",
    "Le chrome"
   ],
   "explFaux": [
    "Il concerne surtout les dents.",
    "Il concerne le sang surtout.",
    "Il n’est pas le composant des hormones thyroïdiennes."
   ],
   "orale": "Le sel iodé aide à en apporter.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-324",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "La tension artérielle se mesure en millimètres de quel métal ?",
   "bonne": "Mercure",
   "faux": [
    "Plomb",
    "Fer",
    "Argent"
   ],
   "explFaux": [
    "Ce n’est pas l’unité.",
    "Ce n’est pas l’unité.",
    "Ce n’est pas l’unité."
   ],
   "orale": "12/8 correspond à 120 sur 80 millimètres de mercure.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-325",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel arbre fournit l’écorce dont on a tiré un précurseur de l’aspirine ?",
   "bonne": "Le saule",
   "faux": [
    "Le chêne",
    "Le pin",
    "Le tilleul"
   ],
   "explFaux": [
    "Il donne des tanins.",
    "Il donne de la résine.",
    "Il sert en tisane."
   ],
   "orale": "La salicine vient du saule.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-326",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "De quelle plante vient la digitaline ?",
   "bonne": "La digitale",
   "faux": [
    "La belladone",
    "Le pavot",
    "La pervenche de Madagascar"
   ],
   "explFaux": [
    "Elle donne l’atropine.",
    "Il donne la morphine.",
    "Elle donne des anticancéreux."
   ],
   "orale": "La plante est très toxique.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-327",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle famille de plantes fixe l’azote de l’air grâce à des bactéries ?",
   "bonne": "Les légumineuses",
   "faux": [
    "Les graminées",
    "Les rosacées",
    "Les cactées"
   ],
   "explFaux": [
    "La plupart ne le font pas ainsi.",
    "Ce n’est pas leur particularité.",
    "Ce n’est pas leur particularité."
   ],
   "orale": "Trèfle, pois et luzerne enrichissent le sol.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-328",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’un lichen ?",
   "bonne": "Une association d’un champignon et d’une algue ou cyanobactérie",
   "faux": [
    "Une mousse",
    "Une fougère",
    "Un insecte"
   ],
   "explFaux": [
    "C’est un végétal différent.",
    "C’est une plante à spores.",
    "Ce n’est pas un animal."
   ],
   "orale": "Ils renseignent sur la qualité de l’air.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-329",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel animal est le plus proche cousin vivant de l’homme avec le bonobo ?",
   "bonne": "Le chimpanzé",
   "faux": [
    "Le gorille",
    "L’orang-outan",
    "Le gibbon"
   ],
   "explFaux": [
    "Il est un peu plus éloigné.",
    "Il est plus éloigné.",
    "Il est plus éloigné."
   ],
   "orale": "Nous partageons un ancêtre commun.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-330",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel est le plus grand reptile vivant ?",
   "bonne": "Le crocodile marin",
   "faux": [
    "Le dragon de Komodo",
    "Le python réticulé",
    "La tortue luth"
   ],
   "explFaux": [
    "C’est le plus grand lézard.",
    "Il est long mais moins lourd.",
    "Elle est plus légère qu’un grand mâle crocodile."
   ],
   "orale": "Il peut dépasser six mètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-331",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel oiseau a la plus grande envergure ?",
   "bonne": "L’albatros hurleur",
   "faux": [
    "Le condor des Andes",
    "L’aigle royal",
    "La cigogne"
   ],
   "explFaux": [
    "Son envergure est un peu moindre.",
    "Elle est bien moindre.",
    "Elle est bien moindre."
   ],
   "orale": "Elle peut dépasser trois mètres.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-332",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel animal pratique l’écholocation en mer ?",
   "bonne": "Le dauphin",
   "faux": [
    "Le requin",
    "La tortue",
    "La méduse"
   ],
   "explFaux": [
    "Il utilise d’autres sens.",
    "Elle ne le fait pas.",
    "Elle ne le fait pas."
   ],
   "orale": "Il écoute l’écho de ses clics.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-333",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a donné son nom à la loi reliant pression et volume d’un gaz, en France avec Boyle ?",
   "bonne": "Mariotte",
   "faux": [
    "Pascal",
    "Gay-Lussac",
    "Avogadro"
   ],
   "explFaux": [
    "La pression porte son nom.",
    "Sa loi concerne la température.",
    "Sa loi concerne les molécules."
   ],
   "orale": "On parle de loi de Boyle-Mariotte.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-334",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel savant danois mesura que la lumière a une vitesse finie au 17e siècle ?",
   "bonne": "Rømer",
   "faux": [
    "Tycho Brahe",
    "Bohr",
    "Ørsted"
   ],
   "explFaux": [
    "Il mourut en 1601.",
    "Il est du 20e siècle.",
    "Il étudia l’électromagnétisme."
   ],
   "orale": "Il observa les lunes de Jupiter.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-335",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel physicien formula les équations de l’électromagnétisme ?",
   "bonne": "Maxwell",
   "faux": [
    "Faraday",
    "Ohm",
    "Coulomb"
   ],
   "explFaux": [
    "Il découvrit l’induction expérimentalement.",
    "Il étudia la résistance.",
    "Il étudia les charges."
   ],
   "orale": "Elles unissent électricité et magnétisme.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-336",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel principe d’incertitude porte le nom d’un physicien allemand ?",
   "bonne": "Heisenberg",
   "faux": [
    "Planck",
    "Schrödinger",
    "Born"
   ],
   "explFaux": [
    "Il introduisit les quanta.",
    "Son équation décrit la fonction d’onde.",
    "Il proposa l’interprétation probabiliste."
   ],
   "orale": "On ne peut tout connaître avec précision à la fois.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-337",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle femme contribua à la découverte de la structure de l’ADN par ses clichés ?",
   "bonne": "Rosalind Franklin",
   "faux": [
    "Marie Curie",
    "Lise Meitner",
    "Barbara McClintock"
   ],
   "explFaux": [
    "Elle travailla sur la radioactivité.",
    "Elle expliqua la fission.",
    "Elle étudia les gènes mobiles."
   ],
   "orale": "La photo 51 est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-338",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle mathématicienne allemande a un théorème fondamental reliant symétries et conservation ?",
   "bonne": "Emmy Noether",
   "faux": [
    "Sophie Germain",
    "Maryam Mirzakhani",
    "Sofia Kovalevskaïa"
   ],
   "explFaux": [
    "Elle était française.",
    "Elle était iranienne et plus tardive.",
    "Elle était russe."
   ],
   "orale": "Son théorème est central en physique.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-339",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui fut la première femme à recevoir la médaille Fields ?",
   "bonne": "Maryam Mirzakhani",
   "faux": [
    "Maryna Viazovska",
    "Emmy Noether",
    "Ingrid Daubechies"
   ],
   "explFaux": [
    "Elle fut la deuxième.",
    "La médaille ne lui fut pas donnée.",
    "Elle n’a pas eu cette médaille."
   ],
   "orale": "Elle la reçut en 2014.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-340",
   "theme": "TH_CLA_SCI",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle substance, découverte dans le foie, est la réserve de sucre ?",
   "bonne": "Le glycogène",
   "faux": [
    "Le cholestérol",
    "L’urée",
    "La bilirubine"
   ],
   "explFaux": [
    "C’est un lipide.",
    "C’est un déchet.",
    "C’est un pigment."
   ],
   "orale": "Le foie et les muscles en stockent.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-341",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle plante aux feuilles piquantes et boules rouges décore Noël ?",
   "bonne": "Le houx",
   "faux": [
    "Le gui",
    "Le lierre",
    "Le buis"
   ],
   "explFaux": [
    "Ses boules sont blanches.",
    "Il a des baies noires.",
    "Il n’a pas ces boules rouges."
   ],
   "orale": "Attention, ses baies sont toxiques.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-342",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle plante à boules blanches accroche-t-on au Nouvel An ?",
   "bonne": "Le gui",
   "faux": [
    "Le houx",
    "Le muguet",
    "La bruyère"
   ],
   "explFaux": [
    "Ses boules sont rouges.",
    "On l’offre le 1er mai.",
    "Elle n’a pas ces boules."
   ],
   "orale": "On s’embrasse sous le gui.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-343",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel oiseau à gorge rouge est familier des jardins en hiver ?",
   "bonne": "Le rouge-gorge",
   "faux": [
    "La mésange bleue",
    "Le merle",
    "La pie"
   ],
   "explFaux": [
    "Elle a surtout du bleu et du jaune.",
    "Il est noir.",
    "Elle est noire et blanche."
   ],
   "orale": "Il suit souvent le jardinier.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-344",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel oiseau noir au bec jaune chante au printemps ?",
   "bonne": "Le merle",
   "faux": [
    "Le corbeau",
    "L’étourneau seul",
    "La corneille"
   ],
   "explFaux": [
    "Son bec est noir.",
    "Son plumage est tacheté.",
    "Son bec est noir."
   ],
   "orale": "La femelle est brune.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-345",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle fleur jaune annonce la fin de l’hiver dans les prés ?",
   "bonne": "La jonquille",
   "faux": [
    "Le coquelicot",
    "Le bleuet",
    "La rose"
   ],
   "explFaux": [
    "Il fleurit vers l’été.",
    "Il fleurit en été.",
    "Elle fleurit plus tard."
   ],
   "orale": "On en cueille en mars.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-346",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle fleur rouge pousse dans les champs de blé ?",
   "bonne": "Le coquelicot",
   "faux": [
    "Le bleuet",
    "La marguerite",
    "La violette"
   ],
   "explFaux": [
    "Il est bleu.",
    "Elle est blanche.",
    "Elle est violette."
   ],
   "orale": "Ses pétales sont fragiles.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-347",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle herbe aromatique sert au pistou ?",
   "bonne": "Le basilic",
   "faux": [
    "La ciboulette",
    "Le romarin",
    "La sauge"
   ],
   "explFaux": [
    "Elle sert dans d’autres plats.",
    "Il parfume les grillades.",
    "Elle parfume d’autres mets."
   ],
   "orale": "Le pistou mêle basilic, ail et huile d’olive.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-348",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle épice en forme d’étoile donne un goût d’anis au pastis ?",
   "bonne": "L’anis étoilé",
   "faux": [
    "Le clou de girofle",
    "La cannelle",
    "La muscade"
   ],
   "explFaux": [
    "Il a une forme de petit clou.",
    "C’est une écorce.",
    "C’est une graine ronde."
   ],
   "orale": "La réglisse complète souvent le goût.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-349",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle maladie des articulations touche beaucoup de personnes âgées ?",
   "bonne": "L’arthrose",
   "faux": [
    "L’asthme",
    "L’eczéma",
    "La sinusite"
   ],
   "explFaux": [
    "Il touche la respiration.",
    "Il touche la peau.",
    "Elle touche les sinus."
   ],
   "orale": "L’usure du cartilage cause des douleurs.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-350",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle baisse de l’audition vient souvent avec l’âge ?",
   "bonne": "La presbyacousie",
   "faux": [
    "La presbytie",
    "La myopie",
    "L’arythmie"
   ],
   "explFaux": [
    "Elle concerne la vue de près.",
    "Elle concerne la vue de loin.",
    "Elle concerne le cœur."
   ],
   "orale": "Un bilan auditif aide à la détecter.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-351",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la difficulté à voir de près avec l’âge ?",
   "bonne": "La presbytie",
   "faux": [
    "La myopie",
    "Le daltonisme",
    "La presbyacousie"
   ],
   "explFaux": [
    "On voit mal de loin.",
    "Il touche les couleurs.",
    "Elle concerne l’ouïe."
   ],
   "orale": "Les lunettes de lecture aident.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-352",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle maladie de l’œil liée souvent à la pression abîme le nerf optique ?",
   "bonne": "Le glaucome",
   "faux": [
    "La cataracte",
    "La conjonctivite",
    "L’orgelet"
   ],
   "explFaux": [
    "Elle opacifie le cristallin.",
    "C’est une inflammation de surface.",
    "C’est un bouton de la paupière."
   ],
   "orale": "Un dépistage régulier est utile.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-353",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Que désigne l’AVC ?",
   "bonne": "Un accident vasculaire cérébral",
   "faux": [
    "Une maladie des os",
    "Une allergie",
    "Une infection de la peau"
   ],
   "explFaux": [
    "Ce n’est pas cela.",
    "Ce n’est pas cela.",
    "Ce n’est pas cela."
   ],
   "orale": "Bouche déformée ou bras faible : appeler le 15 sans attendre.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-354",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel numéro appelle-t-on pour le SAMU en France ?",
   "bonne": "Le 15",
   "faux": [
    "Le 17",
    "Le 18",
    "Le 36 15"
   ],
   "explFaux": [
    "C’est la police.",
    "Ce sont les pompiers.",
    "C’était le Minitel."
   ],
   "orale": "Le 112 marche aussi en Europe.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-355",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel numéro d’urgence fonctionne partout dans l’Union européenne ?",
   "bonne": "Le 112",
   "faux": [
    "Le 911",
    "Le 999",
    "Le 12"
   ],
   "explFaux": [
    "C’est aux États-Unis.",
    "C’est au Royaume-Uni notamment.",
    "C’était les renseignements."
   ],
   "orale": "Il est gratuit.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-356",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle planète appelle-t-on l’étoile du Berger ?",
   "bonne": "Vénus",
   "faux": [
    "Mars",
    "Jupiter",
    "Sirius"
   ],
   "explFaux": [
    "Elle est rougeâtre.",
    "Elle est brillante mais n’a pas ce surnom.",
    "C’est une étoile."
   ],
   "orale": "Elle brille au crépuscule ou à l’aube.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-357",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle pluie d’étoiles filantes observe-t-on en août ?",
   "bonne": "Les Perséides",
   "faux": [
    "Les Géminides",
    "Les Léonides",
    "Les Quadrantides"
   ],
   "explFaux": [
    "Elles ont lieu en décembre.",
    "Elles ont lieu en novembre.",
    "Elles ont lieu en janvier."
   ],
   "orale": "On les appelle aussi les larmes de saint Laurent.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-358",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel insecte chante l’été dans le Midi ?",
   "bonne": "La cigale",
   "faux": [
    "La coccinelle",
    "Le bourdon",
    "La libellule"
   ],
   "explFaux": [
    "Elle ne chante pas.",
    "Il bourdonne.",
    "Elle ne chante pas."
   ],
   "orale": "Seul le mâle chante.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-359",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle chenille en procession est urticante dans les pins ?",
   "bonne": "La processionnaire du pin",
   "faux": [
    "Le ver à soie",
    "La piéride du chou",
    "La chenille du machaon"
   ],
   "explFaux": [
    "Il vit sur le mûrier.",
    "Elle vit sur les choux.",
    "Elle vit sur les ombellifères."
   ],
   "orale": "Il ne faut pas la toucher.",
   "detail": ""
  },
  {
   "id": "CLA-SCI-360",
   "theme": "TH_CLA_SCI",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel serpent venimeux peut-on rencontrer en France ?",
   "bonne": "La vipère",
   "faux": [
    "La couleuvre à collier",
    "L’orvet",
    "Le python"
   ],
   "explFaux": [
    "Elle n’est pas dangereuse.",
    "C’est un lézard sans pattes.",
    "Il n’est pas sauvage chez nous."
   ],
   "orale": "En cas de morsure, appeler le 15.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-001",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quelle partie du corps joue-t-on surtout au football ?",
   "bonne": "Les pieds",
   "faux": [
    "Les mains",
    "Les coudes",
    "Le dos"
   ],
   "explFaux": [
    "Seul le gardien les utilise, dans sa surface.",
    "C’est interdit avec le bras.",
    "On ne joue pas surtout avec le dos."
   ],
   "orale": "Au football, on frappe le ballon avec les pieds.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-002",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de joueurs d’une équipe de football sont sur le terrain au début ?",
   "bonne": "Onze",
   "faux": [
    "Cinq",
    "Sept",
    "Quinze"
   ],
   "explFaux": [
    "C’est le basket.",
    "C’est le handball.",
    "C’est le rugby à quinze."
   ],
   "orale": "Une équipe aligne onze joueurs, gardien compris.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-003",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel sport fait-on des longueurs dans une piscine ?",
   "bonne": "La natation",
   "faux": [
    "Le ski",
    "Le judo",
    "Le golf"
   ],
   "explFaux": [
    "Il se pratique sur la neige.",
    "Il se pratique sur un tapis.",
    "Il se pratique sur un parcours."
   ],
   "orale": "La natation se pratique dans l’eau.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-004",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi frappe-t-on la balle au tennis ?",
   "bonne": "Une raquette",
   "faux": [
    "Une crosse",
    "Une batte",
    "Un club"
   ],
   "explFaux": [
    "On l’utilise au hockey.",
    "On l’utilise au baseball.",
    "On l’utilise au golf."
   ],
   "orale": "Au tennis, on utilise une raquette.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-005",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que met-on dans le panier au basket ?",
   "bonne": "Le ballon",
   "faux": [
    "Un volant",
    "Un palet",
    "Une quille"
   ],
   "explFaux": [
    "Il sert au badminton.",
    "Il sert au hockey sur glace.",
    "Elle se renverse au bowling."
   ],
   "orale": "On marque en lançant le ballon dans le panier.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-006",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quoi glisse-t-on pour faire du ski ?",
   "bonne": "La neige",
   "faux": [
    "L’herbe",
    "Le sable de la piscine",
    "La route"
   ],
   "explFaux": [
    "Le ski classique se fait sur la neige.",
    "Il n’y en a pas pour skier.",
    "On n’y skie pas avec des skis de neige."
   ],
   "orale": "En hiver, on skie sur les pistes enneigées.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-007",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quelle couleur est la ceinture des débutants au judo ?",
   "bonne": "Blanche",
   "faux": [
    "Noire",
    "Marron",
    "Bleue"
   ],
   "explFaux": [
    "Elle est pour les judokas expérimentés.",
    "Elle vient avant la noire.",
    "Elle vient après plusieurs grades."
   ],
   "orale": "On commence avec la ceinture blanche.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-008",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sport pratique-t-on avec un vélo ?",
   "bonne": "Le cyclisme",
   "faux": [
    "L’équitation",
    "L’escrime",
    "La voile"
   ],
   "explFaux": [
    "Elle se pratique à cheval.",
    "Elle se pratique avec une lame.",
    "Elle se pratique en bateau."
   ],
   "orale": "Faire du vélo en compétition, c’est le cyclisme.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-009",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal monte-t-on en équitation ?",
   "bonne": "Le cheval",
   "faux": [
    "Le chameau",
    "La vache",
    "Le chien"
   ],
   "explFaux": [
    "Ce n’est pas l’équitation classique.",
    "On ne la monte pas en sport.",
    "On ne le monte pas."
   ],
   "orale": "L’équitation se pratique à cheval ou à poney.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-010",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que porte-t-on sur la tête à vélo pour se protéger ?",
   "bonne": "Un casque",
   "faux": [
    "Une casquette",
    "Un bonnet",
    "Une couronne"
   ],
   "explFaux": [
    "Elle protège surtout du soleil.",
    "Il tient chaud.",
    "Elle ne protège pas."
   ],
   "orale": "Le casque protège la tête en cas de chute.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-011",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui arrête le ballon avec les mains au football ?",
   "bonne": "Le gardien de but",
   "faux": [
    "L’arbitre",
    "L’entraîneur",
    "L’attaquant"
   ],
   "explFaux": [
    "Il fait respecter les règles.",
    "Il reste au bord du terrain.",
    "Il cherche à marquer."
   ],
   "orale": "Le gardien peut utiliser ses mains dans sa surface.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-012",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que siffle l’arbitre ?",
   "bonne": "Les fautes et les arrêts de jeu",
   "faux": [
    "Le repas",
    "La météo",
    "La fin des vacances"
   ],
   "explFaux": [
    "Ce n’est pas son rôle.",
    "Il ne la commande pas.",
    "Aucun rapport avec le match."
   ],
   "orale": "Le sifflet sert à diriger le match.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-013",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que gagne le premier aux Jeux olympiques ?",
   "bonne": "Une médaille d’or",
   "faux": [
    "Une médaille de bronze",
    "Une médaille d’argent",
    "Une ceinture noire"
   ],
   "explFaux": [
    "Elle récompense le troisième.",
    "Elle récompense le deuxième.",
    "C’est un grade au judo."
   ],
   "orale": "L’or récompense le vainqueur.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-014",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la petite balle à plumes du badminton ?",
   "bonne": "Le volant",
   "faux": [
    "Le palet",
    "La boule",
    "La bille"
   ],
   "explFaux": [
    "Il sert au hockey.",
    "Elle sert à la pétanque.",
    "Elle sert aux billes."
   ],
   "orale": "Au badminton, on frappe un volant.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-015",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel sport porte-t-on des patins sur la glace ?",
   "bonne": "Le patinage",
   "faux": [
    "La planche à voile",
    "La course à pied",
    "Le tir à l’arc"
   ],
   "explFaux": [
    "Elle se pratique sur l’eau.",
    "On y porte des chaussures.",
    "On y reste au sol."
   ],
   "orale": "Les patins permettent de glisser sur la glace.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-016",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Combien d’anneaux y a-t-il sur le drapeau olympique ?",
   "bonne": "Cinq",
   "faux": [
    "Trois",
    "Quatre",
    "Sept"
   ],
   "explFaux": [
    "Il en manque deux.",
    "Il en manque un.",
    "C’est trop."
   ],
   "orale": "Les cinq anneaux représentent les continents réunis.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-017",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que lance-t-on à la pétanque près du cochonnet ?",
   "bonne": "Des boules",
   "faux": [
    "Des balles de tennis",
    "Des cailloux",
    "Des volants"
   ],
   "explFaux": [
    "Ce n’est pas le matériel.",
    "On utilise des boules.",
    "Ils servent au badminton."
   ],
   "orale": "Il faut placer ses boules près du cochonnet.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-018",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Avec quelle forme de ballon joue-t-on au rugby ?",
   "bonne": "Ovale",
   "faux": [
    "Ronde",
    "Carrée",
    "Triangulaire"
   ],
   "explFaux": [
    "C’est le football ou le basket.",
    "Un ballon ne roule pas ainsi.",
    "Il n’existe pas en sport classique."
   ],
   "orale": "Le ballon de rugby est ovale.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-019",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sport consiste à courir le plus vite sur une piste ?",
   "bonne": "Le sprint",
   "faux": [
    "La randonnée",
    "Le yoga",
    "Les échecs"
   ],
   "explFaux": [
    "On y marche.",
    "On y fait des postures.",
    "On y joue assis."
   ],
   "orale": "Le sprint est une course courte et très rapide.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-020",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans quel sport utilise-t-on un arc et des flèches ?",
   "bonne": "Le tir à l’arc",
   "faux": [
    "L’escrime",
    "La boxe",
    "Le curling"
   ],
   "explFaux": [
    "On y utilise une lame.",
    "On y porte des gants.",
    "On y glisse des pierres."
   ],
   "orale": "L’archer vise la cible.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-021",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Tous les combien d’années ont lieu les Jeux olympiques d’été ?",
   "bonne": "Quatre ans",
   "faux": [
    "Deux ans",
    "Un an",
    "Cinq ans"
   ],
   "explFaux": [
    "Été et hiver alternent tous les deux ans.",
    "C’est trop fréquent.",
    "Ce fut exceptionnel après le report de 2020."
   ],
   "orale": "Les Jeux d’été reviennent tous les quatre ans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-022",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de joueurs par équipe sont sur le terrain au basket ?",
   "bonne": "Cinq",
   "faux": [
    "Six",
    "Sept",
    "Onze"
   ],
   "explFaux": [
    "C’est le volley.",
    "C’est le handball.",
    "C’est le football."
   ],
   "orale": "Cinq joueurs par équipe.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-023",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle course cycliste se termine traditionnellement à Paris en juillet ?",
   "bonne": "Le Tour de France",
   "faux": [
    "Le Giro",
    "La Vuelta",
    "Paris-Roubaix"
   ],
   "explFaux": [
    "C’est le tour d’Italie.",
    "C’est le tour d’Espagne.",
    "Elle se termine à Roubaix."
   ],
   "orale": "En 2024, il s’est exceptionnellement terminé à Nice.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-024",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "De quelle couleur est le maillot du leader du Tour de France ?",
   "bonne": "Jaune",
   "faux": [
    "Vert",
    "Blanc",
    "À pois rouges"
   ],
   "explFaux": [
    "Il récompense le classement par points.",
    "Il désigne le meilleur jeune.",
    "Il désigne le meilleur grimpeur."
   ],
   "orale": "Le maillot jaune désigne le premier au classement général.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-025",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Sur quelle surface joue-t-on à Roland-Garros ?",
   "bonne": "La terre battue",
   "faux": [
    "Le gazon",
    "Le ciment",
    "La moquette"
   ],
   "explFaux": [
    "C’est Wimbledon.",
    "Les grands tournois sur dur sont ailleurs.",
    "Elle n’est pas utilisée à Roland-Garros."
   ],
   "orale": "La terre battue donne sa couleur ocre aux courts.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-026",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs par équipe sur le terrain au handball ?",
   "bonne": "Sept",
   "faux": [
    "Cinq",
    "Six",
    "Neuf"
   ],
   "explFaux": [
    "C’est le basket.",
    "C’est le volley.",
    "C’est le baseball."
   ],
   "orale": "Six joueurs de champ et un gardien.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-027",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de points vaut un essai au rugby à XV ?",
   "bonne": "Cinq",
   "faux": [
    "Trois",
    "Deux",
    "Sept"
   ],
   "explFaux": [
    "C’est la pénalité.",
    "C’est la transformation.",
    "C’est l’essai transformé au total."
   ],
   "orale": "Un essai vaut cinq points.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-028",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle est la distance d’un marathon ?",
   "bonne": "42,195 km",
   "faux": [
    "10 km",
    "21,1 km",
    "100 km"
   ],
   "explFaux": [
    "C’est une course sur route plus courte.",
    "C’est le semi-marathon.",
    "C’est l’ultra-fond."
   ],
   "orale": "Le marathon fait un peu plus de 42 kilomètres.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-029",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a remporté la Coupe du monde de football 2018 ?",
   "bonne": "La France",
   "faux": [
    "La Croatie",
    "Le Brésil",
    "L’Allemagne"
   ],
   "explFaux": [
    "Elle a perdu la finale.",
    "Il a été éliminé avant.",
    "Elle est sortie au premier tour."
   ],
   "orale": "La France a battu la Croatie 4 à 2.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-030",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le terrain de combat au judo ?",
   "bonne": "Le tatami",
   "faux": [
    "Le ring",
    "La piste",
    "Le green"
   ],
   "explFaux": [
    "Il sert à la boxe.",
    "Elle sert à l’athlétisme et à l’escrime.",
    "Il sert au golf."
   ],
   "orale": "Le judo se pratique sur un tatami.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-031",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville a accueilli les Jeux olympiques d’été de 2024 ?",
   "bonne": "Paris",
   "faux": [
    "Tokyo",
    "Los Angeles",
    "Londres"
   ],
   "explFaux": [
    "C’était l’édition 2020, tenue en 2021.",
    "Elle est prévue pour 2028.",
    "C’était en 2012."
   ],
   "orale": "Paris les avait déjà accueillis en 1900 et 1924.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-032",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel sport fait-on un « smash » au-dessus d’un filet ?",
   "bonne": "Le volley-ball",
   "faux": [
    "Le water-polo",
    "Le golf",
    "Le judo"
   ],
   "explFaux": [
    "Il n’y a pas de filet entre les équipes.",
    "Il n’y a pas de filet.",
    "Il n’y a pas de filet."
   ],
   "orale": "Le smash est une frappe puissante vers le bas.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-033",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "En Grand Chelem, combien de sets un homme doit-il gagner pour l’emporter ?",
   "bonne": "Trois",
   "faux": [
    "Deux",
    "Quatre",
    "Cinq"
   ],
   "explFaux": [
    "C’est le cas chez les femmes.",
    "Il n’en faut pas quatre.",
    "C’est le nombre maximal de sets joués."
   ],
   "orale": "Les hommes jouent au meilleur des cinq sets.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-034",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel sport de combat se pratique avec un fleuret, une épée ou un sabre ?",
   "bonne": "L’escrime",
   "faux": [
    "Le karaté",
    "La lutte",
    "Le kendo seulement"
   ],
   "explFaux": [
    "Il se pratique à mains nues.",
    "Elle se pratique sans arme.",
    "Il utilise un sabre de bambou."
   ],
   "orale": "Ce sont les trois armes de l’escrime.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-035",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on un point marqué au football ?",
   "bonne": "Un but",
   "faux": [
    "Un panier",
    "Un essai",
    "Un ace"
   ],
   "explFaux": [
    "C’est au basket.",
    "C’est au rugby.",
    "C’est un service gagnant au tennis."
   ],
   "orale": "L’équipe qui marque le plus de buts gagne.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-036",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle un service gagnant que l’adversaire ne touche pas au tennis ?",
   "bonne": "Un ace",
   "faux": [
    "Un let",
    "Un break",
    "Un lob"
   ],
   "explFaux": [
    "C’est une balle à rejouer.",
    "C’est prendre le service adverse.",
    "C’est une balle haute."
   ],
   "orale": "L’ace donne directement le point.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-037",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de temps dure un match de football hors arrêts et prolongations ?",
   "bonne": "90 minutes",
   "faux": [
    "60 minutes",
    "80 minutes",
    "40 minutes"
   ],
   "explFaux": [
    "C’est la durée d’un match de handball.",
    "C’est la durée d’un match de rugby.",
    "C’est le basket international."
   ],
   "orale": "Deux mi-temps de 45 minutes.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-038",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle nage imite les mouvements d’une grenouille ?",
   "bonne": "La brasse",
   "faux": [
    "Le crawl",
    "Le dos crawlé",
    "Le papillon"
   ],
   "explFaux": [
    "Les bras tournent en alternance.",
    "On nage sur le dos.",
    "Les deux bras passent ensemble hors de l’eau."
   ],
   "orale": "La brasse a un mouvement de jambes caractéristique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-039",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel sport pratique Teddy Riner ?",
   "bonne": "Le judo",
   "faux": [
    "La boxe",
    "La lutte",
    "Le rugby"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Teddy Riner est multiple champion olympique et du monde.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-040",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel nageur français a gagné quatre titres olympiques individuels en 2024 ?",
   "bonne": "Léon Marchand",
   "faux": [
    "Florent Manaudou",
    "Yannick Agnel",
    "Alain Bernard"
   ],
   "explFaux": [
    "C’est un sprinteur, sans ces quatre titres.",
    "Il a brillé en 2012.",
    "Il a brillé en 2008."
   ],
   "orale": "Léon Marchand fut une star des Jeux de Paris.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-041",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel pays a remporté le plus de Coupes du monde masculines de football ?",
   "bonne": "Le Brésil",
   "faux": [
    "L’Allemagne",
    "L’Italie",
    "L’Argentine"
   ],
   "explFaux": [
    "Elle en a quatre.",
    "Elle en a quatre.",
    "Elle en a trois."
   ],
   "orale": "Le Brésil en compte cinq.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-042",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel Jamaïcain détient le record du monde du 100 m en 9 s 58 ?",
   "bonne": "Usain Bolt",
   "faux": [
    "Yohan Blake",
    "Asafa Powell",
    "Tyson Gay"
   ],
   "explFaux": [
    "Son record personnel est plus lent.",
    "Il a détenu le record auparavant.",
    "Il est américain."
   ],
   "orale": "Ce record date de 2009.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-043",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville se joue le tournoi de Wimbledon ?",
   "bonne": "Londres",
   "faux": [
    "Melbourne",
    "New York",
    "Paris"
   ],
   "explFaux": [
    "Elle accueille l’Open d’Australie.",
    "Elle accueille l’US Open.",
    "Elle accueille Roland-Garros."
   ],
   "orale": "Wimbledon se joue sur gazon.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-044",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel joueur a remporté 14 fois Roland-Garros en simple ?",
   "bonne": "Rafael Nadal",
   "faux": [
    "Novak Djokovic",
    "Roger Federer",
    "Björn Borg"
   ],
   "explFaux": [
    "Il l’a gagné bien moins souvent.",
    "Il l’a gagné une fois.",
    "Il l’a gagné six fois."
   ],
   "orale": "Nadal est surnommé le roi de la terre battue.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-045",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui était le capitaine de l’équipe de France championne du monde en 1998 ?",
   "bonne": "Didier Deschamps",
   "faux": [
    "Zinédine Zidane",
    "Laurent Blanc",
    "Fabien Barthez"
   ],
   "explFaux": [
    "Il marqua deux buts en finale.",
    "Il était suspendu pour la finale.",
    "Il était gardien."
   ],
   "orale": "Deschamps fut aussi sélectionneur champion en 2018.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-046",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle compétition de rugby réunit six nations européennes chaque hiver ?",
   "bonne": "Le Tournoi des Six Nations",
   "faux": [
    "La Ligue des champions",
    "Le Rugby Championship",
    "La Coupe Davis"
   ],
   "explFaux": [
    "Elle concerne les clubs au football.",
    "Il réunit des nations du sud.",
    "C’est du tennis."
   ],
   "orale": "France, Angleterre, Écosse, Irlande, pays de Galles et Italie.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-047",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle distance sépare le point de penalty de la ligne de but au football ?",
   "bonne": "11 mètres",
   "faux": [
    "7 mètres",
    "9 mètres",
    "16,5 mètres"
   ],
   "explFaux": [
    "C’est le jet de 7 m au handball.",
    "C’est proche de la distance du mur.",
    "C’est la limite de la surface."
   ],
   "orale": "On parle aussi des « onze mètres ».",
   "detail": ""
  },
  {
   "id": "CLA-SPO-048",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel athlète suédois est célèbre pour ses records au saut à la perche ?",
   "bonne": "Armand Duplantis",
   "faux": [
    "Renaud Lavillenie",
    "Sergueï Bubka",
    "Sam Kendricks"
   ],
   "explFaux": [
    "Il est français.",
    "Il est ukrainien.",
    "Il est américain."
   ],
   "orale": "Duplantis, surnommé Mondo, a franchi plus de 6,20 m.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-049",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel sport pratique Tony Parker, ancien joueur des San Antonio Spurs ?",
   "bonne": "Le basket",
   "faux": [
    "Le handball",
    "Le volley",
    "Le baseball"
   ],
   "explFaux": [
    "Il n’y a pas de Spurs au handball NBA.",
    "Les Spurs jouent au basket.",
    "Les Spurs jouent au basket."
   ],
   "orale": "Parker a gagné quatre titres NBA.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-050",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel sport décerne-t-on le Ballon d’or ?",
   "bonne": "Le football",
   "faux": [
    "Le handball",
    "Le rugby",
    "Le basket"
   ],
   "explFaux": [
    "Il n’a pas ce trophée.",
    "Il n’a pas ce trophée.",
    "Le trophée célèbre porte un autre nom."
   ],
   "orale": "Il est créé par le magazine France Football.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-051",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien d’épreuves compte le décathlon ?",
   "bonne": "Dix",
   "faux": [
    "Sept",
    "Cinq",
    "Douze"
   ],
   "explFaux": [
    "C’est l’heptathlon.",
    "C’est le pentathlon.",
    "C’est trop."
   ],
   "orale": "Le préfixe « déca » signifie dix.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-052",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Au golf, un « birdie » correspond à combien de coups sous le par ?",
   "bonne": "Un coup",
   "faux": [
    "Deux coups",
    "Trois coups",
    "Zéro coup"
   ],
   "explFaux": [
    "C’est un eagle.",
    "C’est un albatros.",
    "C’est le par."
   ],
   "orale": "Le birdie est un coup sous le par.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-053",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a gagné le volley masculin aux Jeux de 2021 et de 2024 ?",
   "bonne": "La France",
   "faux": [
    "La Pologne",
    "Le Brésil",
    "L’Italie"
   ],
   "explFaux": [
    "Elle fut finaliste en 2024.",
    "Il n’a pas gagné ces deux éditions.",
    "Elle n’a pas gagné ces deux éditions."
   ],
   "orale": "Les Bleus ont conservé leur titre à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-054",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel sport est associé à la Formule 1 ?",
   "bonne": "La course automobile",
   "faux": [
    "La moto",
    "La voile",
    "L’aviation"
   ],
   "explFaux": [
    "La catégorie reine s’appelle MotoGP.",
    "Elle se pratique en bateau.",
    "Ce n’est pas la F1."
   ],
   "orale": "La F1 est la catégorie reine des monoplaces.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-055",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville accueille une célèbre course automobile de 24 heures ?",
   "bonne": "Le Mans",
   "faux": [
    "Monaco",
    "Magny-Cours",
    "Pau"
   ],
   "explFaux": [
    "Son Grand Prix est bien plus court.",
    "Elle est connue pour la F1 passée.",
    "Elle est connue pour son Grand Prix en ville."
   ],
   "orale": "Les 24 Heures du Mans datent de 1923.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-056",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel coureur belge est surnommé « le Cannibale » ?",
   "bonne": "Eddy Merckx",
   "faux": [
    "Bernard Hinault",
    "Jacques Anquetil",
    "Remco Evenepoel"
   ],
   "explFaux": [
    "Il est français, surnommé le Blaireau.",
    "Il est français.",
    "Il n’a pas ce surnom historique."
   ],
   "orale": "Merckx a gagné cinq Tours de France.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-057",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs par équipe au volley-ball en salle ?",
   "bonne": "Six",
   "faux": [
    "Cinq",
    "Sept",
    "Deux"
   ],
   "explFaux": [
    "C’est le basket.",
    "C’est le handball.",
    "C’est le beach-volley."
   ],
   "orale": "Six joueurs qui tournent sur le terrain.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-058",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel sport réalise-t-on un « triple axel » ?",
   "bonne": "Le patinage artistique",
   "faux": [
    "La gymnastique",
    "Le plongeon",
    "Le snowboard"
   ],
   "explFaux": [
    "Ses figures portent d’autres noms.",
    "On y fait des vrilles et saltos.",
    "Ses figures ont d’autres noms."
   ],
   "orale": "L’axel est un saut avec départ vers l’avant.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-059",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel boxeur était surnommé « The Greatest » ?",
   "bonne": "Mohamed Ali",
   "faux": [
    "Mike Tyson",
    "George Foreman",
    "Marcel Cerdan"
   ],
   "explFaux": [
    "On le surnommait Iron Mike.",
    "On le surnommait Big George.",
    "On le surnommait le Bombardier marocain."
   ],
   "orale": "Ali fut champion du monde des poids lourds.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-060",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays le judo a-t-il été inventé ?",
   "bonne": "Le Japon",
   "faux": [
    "La Chine",
    "La Corée",
    "Le Brésil"
   ],
   "explFaux": [
    "Elle est le berceau du wushu.",
    "Elle est le berceau du taekwondo.",
    "Il a développé le jiu-jitsu brésilien."
   ],
   "orale": "Jigoro Kano l’a fondé en 1882.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-061",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle joueuse française a remporté Wimbledon en 2013 ?",
   "bonne": "Marion Bartoli",
   "faux": [
    "Amélie Mauresmo",
    "Mary Pierce",
    "Caroline Garcia"
   ],
   "explFaux": [
    "Elle l’a gagné en 2006.",
    "Elle a gagné Roland-Garros en 2000.",
    "Elle n’a pas gagné Wimbledon en simple."
   ],
   "orale": "Bartoli prit sa retraite peu après.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-062",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a remporté la Coupe du monde de football 2022 ?",
   "bonne": "L’Argentine",
   "faux": [
    "La France",
    "Le Maroc",
    "La Croatie"
   ],
   "explFaux": [
    "Elle a perdu aux tirs au but.",
    "Il a fini quatrième.",
    "Elle a fini troisième."
   ],
   "orale": "La finale s’est jouée au Qatar.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-063",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville se sont tenus les premiers Jeux olympiques modernes en 1896 ?",
   "bonne": "Athènes",
   "faux": [
    "Paris",
    "Londres",
    "Olympie"
   ],
   "explFaux": [
    "Ce fut en 1900.",
    "Ce fut en 1908.",
    "C’était le site antique."
   ],
   "orale": "Pierre de Coubertin fut l’un des artisans de leur renaissance.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-064",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays a gagné la première Coupe du monde de football en 1930 ?",
   "bonne": "L’Uruguay",
   "faux": [
    "Le Brésil",
    "L’Argentine",
    "L’Italie"
   ],
   "explFaux": [
    "Il gagna pour la première fois en 1958.",
    "Elle perdit la finale.",
    "Elle gagna en 1934."
   ],
   "orale": "L’Uruguay organisait le tournoi.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-065",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Combien de Tours de France Bernard Hinault a-t-il gagnés ?",
   "bonne": "Cinq",
   "faux": [
    "Trois",
    "Sept",
    "Deux"
   ],
   "explFaux": [
    "Il en a gagné davantage.",
    "Ce chiffre évoque les titres retirés d’Armstrong.",
    "C’est trop peu."
   ],
   "orale": "Hinault partage ce record avec quelques autres.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-066",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle équipe de rugby est surnommée les All Blacks ?",
   "bonne": "La Nouvelle-Zélande",
   "faux": [
    "L’Afrique du Sud",
    "L’Australie",
    "Les Fidji"
   ],
   "explFaux": [
    "On parle des Springboks.",
    "On parle des Wallabies.",
    "On parle des Flying Fijians."
   ],
   "orale": "Les All Blacks sont connus pour leur haka.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-067",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays a remporté la Coupe du monde de rugby 2023 ?",
   "bonne": "L’Afrique du Sud",
   "faux": [
    "La Nouvelle-Zélande",
    "La France",
    "L’Angleterre"
   ],
   "explFaux": [
    "Elle a perdu la finale.",
    "Elle fut éliminée en quart.",
    "Elle finit troisième."
   ],
   "orale": "La finale eut lieu au Stade de France.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-068",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle gymnaste américaine est l’une des plus titrées de l’histoire ?",
   "bonne": "Simone Biles",
   "faux": [
    "Nadia Comaneci",
    "Sunisa Lee",
    "Gabby Douglas"
   ],
   "explFaux": [
    "Elle est roumaine.",
    "Elle est titrée, mais beaucoup moins.",
    "Elle est titrée, mais beaucoup moins."
   ],
   "orale": "Des figures portent le nom de Biles.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-069",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel nageur américain a remporté 23 médailles d’or olympiques ?",
   "bonne": "Michael Phelps",
   "faux": [
    "Mark Spitz",
    "Ryan Lochte",
    "Caeleb Dressel"
   ],
   "explFaux": [
    "Il en a neuf.",
    "Il en a bien moins.",
    "Il en a moins."
   ],
   "orale": "Phelps a nagé à cinq Jeux.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-070",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel biathlète français a remporté sept gros globes de cristal consécutifs ?",
   "bonne": "Martin Fourcade",
   "faux": [
    "Quentin Fillon Maillet",
    "Raphaël Poirée",
    "Vincent Jay"
   ],
   "explFaux": [
    "Il en a remporté un.",
    "Il en a remporté quatre non sept d’affilée.",
    "Il n’en a pas remporté sept."
   ],
   "orale": "Fourcade a dominé le biathlon de 2012 à 2018.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-071",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle distance en natation, vélo et course compose un triathlon olympique ?",
   "bonne": "1,5 km, 40 km et 10 km",
   "faux": [
    "750 m, 20 km et 5 km",
    "3,8 km, 180 km et 42 km",
    "500 m, 10 km et 2 km"
   ],
   "explFaux": [
    "C’est le format sprint.",
    "C’est l’Ironman.",
    "C’est un format découverte."
   ],
   "orale": "C’est la distance dite olympique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-072",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel sport est entré aux Jeux de Paris 2024 ?",
   "bonne": "Le breaking",
   "faux": [
    "Le cricket",
    "La pétanque",
    "Le karaté"
   ],
   "explFaux": [
    "Il est annoncé pour 2028.",
    "Elle n’est pas olympique.",
    "Il était à Tokyo, pas à Paris."
   ],
   "orale": "Le breaking vient de la culture hip-hop.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-073",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel footballeur français a marqué un triplé en finale du Mondial 2022 ?",
   "bonne": "Kylian Mbappé",
   "faux": [
    "Antoine Griezmann",
    "Olivier Giroud",
    "Randal Kolo Muani"
   ],
   "explFaux": [
    "Il n’a pas marqué en finale.",
    "Il n’a pas marqué en finale.",
    "Il a obtenu un penalty sans triplé."
   ],
   "orale": "Mbappé rejoint Geoff Hurst avec ce triplé.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-074",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle course au large en solitaire et sans escale part des Sables-d’Olonne ?",
   "bonne": "Le Vendée Globe",
   "faux": [
    "La Route du Rhum",
    "La Transat Jacques Vabre",
    "La Solitaire du Figaro"
   ],
   "explFaux": [
    "Elle part de Saint-Malo.",
    "Elle part du Havre et se court en double.",
    "Elle comporte des étapes."
   ],
   "orale": "Le tour du monde part tous les quatre ans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-075",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Pourquoi le gardien de but porte-t-il un maillot différent ?",
   "bonne": "Pour se distinguer des autres joueurs",
   "faux": [
    "Pour courir plus vite",
    "Parce qu’il est capitaine",
    "Pour avoir chaud"
   ],
   "explFaux": [
    "La couleur ne change pas la vitesse.",
    "Le capitaine porte un brassard.",
    "Ce n’est pas la raison."
   ],
   "orale": "L’arbitre doit repérer qui peut utiliser les mains.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-076",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel sport se joue avec un balai et des pierres sur la glace ?",
   "bonne": "Le curling",
   "faux": [
    "Le hockey",
    "Le bobsleigh",
    "La luge"
   ],
   "explFaux": [
    "Il se joue avec des crosses.",
    "C’est une course en engin.",
    "C’est une descente."
   ],
   "orale": "Les balayeurs modifient la trajectoire de la pierre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-077",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel est le plus prestigieux tournoi de clubs de football en Europe ?",
   "bonne": "La Ligue des champions",
   "faux": [
    "La Ligue Europa",
    "La Coupe de France",
    "L’Euro"
   ],
   "explFaux": [
    "C’est la deuxième compétition.",
    "Elle est nationale.",
    "Il oppose des sélections."
   ],
   "orale": "Le Real Madrid en détient le record.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-078",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel cycliste slovène a réussi le doublé Giro et Tour en 2024 ?",
   "bonne": "Tadej Pogacar",
   "faux": [
    "Primoz Roglic",
    "Jonas Vingegaard",
    "Remco Evenepoel"
   ],
   "explFaux": [
    "Il n’a pas fait ce doublé.",
    "Il est danois.",
    "Il est belge."
   ],
   "orale": "Personne ne l’avait fait depuis Pantani en 1998.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-079",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel art martial coréen est connu pour ses coups de pied ?",
   "bonne": "Le taekwondo",
   "faux": [
    "L’aïkido",
    "Le kung-fu",
    "La capoeira"
   ],
   "explFaux": [
    "Il est japonais.",
    "Il est chinois.",
    "Elle est brésilienne."
   ],
   "orale": "Le taekwondo est olympique depuis 2000.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-080",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui a inventé le basket-ball en 1891 ?",
   "bonne": "James Naismith",
   "faux": [
    "William Morgan",
    "Pierre de Coubertin",
    "Jules Rimet"
   ],
   "explFaux": [
    "Il a inventé le volley.",
    "Il a relancé les Jeux.",
    "Il est lié à la Coupe du monde."
   ],
   "orale": "Naismith était professeur d’éducation physique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-081",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Français a remporté Roland-Garros en 1983 ?",
   "bonne": "Yannick Noah",
   "faux": [
    "Henri Leconte",
    "Guy Forget",
    "Cédric Pioline"
   ],
   "explFaux": [
    "Il fut finaliste en 1988.",
    "Il n’a pas gagné ce tournoi.",
    "Il n’a pas gagné ce tournoi."
   ],
   "orale": "C’est un grand souvenir du tennis français.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-082",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel club a gagné la Ligue des champions 1993, premier club français à le faire ?",
   "bonne": "L’Olympique de Marseille",
   "faux": [
    "Le PSG",
    "L’AS Saint-Étienne",
    "L’Olympique lyonnais"
   ],
   "explFaux": [
    "Son premier titre date de 2025.",
    "Elle perdit la finale de 1976.",
    "Il ne l’a pas gagnée chez les hommes."
   ],
   "orale": "Marseille battit l’AC Milan 1 à 0.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-083",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle athlète française fut triple championne olympique sur 200 et 400 m ?",
   "bonne": "Marie-José Pérec",
   "faux": [
    "Christine Arron",
    "Colette Besson",
    "Muriel Hurtis"
   ],
   "explFaux": [
    "Elle brillait sur 100 m.",
    "Elle gagna le 400 m en 1968.",
    "Elle brilla surtout en relais et 200 m."
   ],
   "orale": "Pérec est surnommée la Gazelle.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-084",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel skieur français a gagné trois titres olympiques à Grenoble en 1968 ?",
   "bonne": "Jean-Claude Killy",
   "faux": [
    "Franck Piccard",
    "Antoine Dénériaz",
    "Guy Périllat"
   ],
   "explFaux": [
    "Il fut champion en 1988.",
    "Il gagna en 2006.",
    "Il fut deuxième de la descente."
   ],
   "orale": "Killy a réussi le grand chelem alpin.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-085",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs aligne une équipe de rugby à XIII sur le terrain ?",
   "bonne": "Treize",
   "faux": [
    "Quinze",
    "Sept",
    "Onze"
   ],
   "explFaux": [
    "C’est le rugby à XV.",
    "C’est le rugby à sept.",
    "C’est le football."
   ],
   "orale": "Le chiffre est dans le nom.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-086",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Contre quel pays la France a-t-elle gagné la Coupe Davis en 1991 ?",
   "bonne": "Les États-Unis",
   "faux": [
    "L’Australie",
    "La Suède",
    "La Croatie"
   ],
   "explFaux": [
    "La finale de 1991 ne l’opposait pas à la France.",
    "La France la battit en 1996.",
    "La finale de 2018 fut perdue contre elle."
   ],
   "orale": "La victoire eut lieu à Lyon.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-087",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel cavalier français fut champion olympique en 1988 avec Jappeloup ?",
   "bonne": "Pierre Durand",
   "faux": [
    "Michel Robert",
    "Roger-Yves Bost",
    "Kevin Staut"
   ],
   "explFaux": [
    "Il a des médailles par équipes et individuelles, sans ce titre.",
    "Son or olympique date de 2016 par équipes.",
    "Son or date de 2016 par équipes."
   ],
   "orale": "Durand a gagné le saut d’obstacles à Séoul.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-088",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel pilote français a été champion du monde de Formule 1 quatre fois ?",
   "bonne": "Alain Prost",
   "faux": [
    "Jean Alesi",
    "René Arnoux",
    "Jacques Laffite"
   ],
   "explFaux": [
    "Il n’a pas été champion.",
    "Il n’a pas été champion.",
    "Il n’a pas été champion."
   ],
   "orale": "Prost a gagné entre 1985 et 1993.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-089",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel judoka français fut champion olympique en 1996 et 2000 ?",
   "bonne": "David Douillet",
   "faux": [
    "Teddy Riner",
    "Djamel Bouras",
    "Thierry Rey"
   ],
   "explFaux": [
    "Ses titres viennent plus tard.",
    "Il a gagné en 1996 seulement.",
    "Il a gagné en 1980."
   ],
   "orale": "Douillet est devenu ministre des Sports.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-090",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle navigatrice gagna la Route du Rhum en 1990 ?",
   "bonne": "Florence Arthaud",
   "faux": [
    "Isabelle Autissier",
    "Ellen MacArthur",
    "Maud Fontenoy"
   ],
   "explFaux": [
    "Elle est connue pour les tours du monde.",
    "Elle gagna en monocoque en 2002.",
    "Elle est connue pour la rame."
   ],
   "orale": "Arthaud fut surnommée la petite fiancée de l’Atlantique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-091",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle pelote traditionnelle se joue contre un fronton au Pays basque ?",
   "bonne": "La pelote basque",
   "faux": [
    "Le polo",
    "La crosse canadienne",
    "Le croquet"
   ],
   "explFaux": [
    "Il se joue à cheval.",
    "Elle utilise une crosse à filet.",
    "Il se joue avec des arceaux."
   ],
   "orale": "On y joue à main nue ou avec une pala.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-092",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel tournoi de golf est célèbre pour sa veste verte ?",
   "bonne": "Le Masters d’Augusta",
   "faux": [
    "La Ryder Cup",
    "L’Open britannique",
    "L’US Open"
   ],
   "explFaux": [
    "C’est un match par équipes.",
    "Son trophée est un pichet.",
    "Il ne remet pas de veste verte."
   ],
   "orale": "Le Masters se joue chaque printemps.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-093",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle compétition oppose l’Europe et les États-Unis au golf ?",
   "bonne": "La Ryder Cup",
   "faux": [
    "La Coupe Davis",
    "La Coupe de l’America",
    "La Solheim Cup masculine"
   ],
   "explFaux": [
    "C’est du tennis.",
    "C’est de la voile.",
    "La Solheim Cup est féminine."
   ],
   "orale": "Elle a lieu tous les deux ans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-094",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sport pratique Jackson Richardson ?",
   "bonne": "Le handball",
   "faux": [
    "Le volley",
    "Le basket",
    "Le football"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Il fut un génie de l’équipe de France de hand.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-095",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Au handball, à quelle distance du but s’arrête la zone réservée au gardien ?",
   "bonne": "6 mètres",
   "faux": [
    "9 mètres",
    "7 mètres",
    "11 mètres"
   ],
   "explFaux": [
    "C’est la ligne de jet franc.",
    "C’est le point de jet de 7 m.",
    "C’est le penalty au football."
   ],
   "orale": "La zone des 6 mètres est réservée au gardien.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-096",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel coureur éthiopien gagna le marathon olympique pieds nus en 1960 ?",
   "bonne": "Abebe Bikila",
   "faux": [
    "Haile Gebrselassie",
    "Kenenisa Bekele",
    "Alain Mimoun"
   ],
   "explFaux": [
    "Il est né plus tard.",
    "Il est né plus tard.",
    "Il gagna en 1956 pour la France."
   ],
   "orale": "Bikila gagna à Rome.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-097",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Français d’origine algérienne gagna le marathon olympique de 1956 ?",
   "bonne": "Alain Mimoun",
   "faux": [
    "Michel Jazy",
    "Guy Drut",
    "Jules Ladoumègue"
   ],
   "explFaux": [
    "Il courait le demi-fond.",
    "Il courait le 110 m haies.",
    "Il brillait dans les années 1930."
   ],
   "orale": "Mimoun triompha à Melbourne.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-098",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel spécialiste français des haies fut champion olympique du 110 m haies en 1976 ?",
   "bonne": "Guy Drut",
   "faux": [
    "Stéphane Diagana",
    "Ladji Doucouré",
    "Pascal Martinot-Lagarde"
   ],
   "explFaux": [
    "Il fut champion du monde sur 400 m haies.",
    "Il fut champion du monde en 2005.",
    "Il n’a pas gagné ce titre."
   ],
   "orale": "Drut gagna à Montréal.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-099",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Combien pèse environ la boule de pétanque de compétition ?",
   "bonne": "Entre 650 et 800 g",
   "faux": [
    "100 g",
    "2 kg",
    "5 kg"
   ],
   "explFaux": [
    "C’est bien trop léger.",
    "C’est bien trop lourd.",
    "Ce serait un poids d’athlétisme léger."
   ],
   "orale": "Chaque joueur choisit son poids dans cette plage.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-100",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sport se termine par « jeu, set et match » ?",
   "bonne": "Le tennis",
   "faux": [
    "Le squash seulement",
    "Le golf",
    "La boxe"
   ],
   "explFaux": [
    "L’expression est surtout associée au tennis.",
    "Il n’a pas de sets.",
    "Elle a des rounds."
   ],
   "orale": "L’arbitre l’annonce à la fin.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-101",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel boxeur français, champion du monde, mourut dans un accident d’avion en 1949 ?",
   "bonne": "Marcel Cerdan",
   "faux": [
    "Georges Carpentier",
    "Alphonse Halimi",
    "Jean-Claude Bouttier"
   ],
   "explFaux": [
    "Il mourut en 1975.",
    "Il mourut en 2006.",
    "Il est né après."
   ],
   "orale": "Cerdan fut aussi le compagnon d’Édith Piaf.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-102",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel footballeur français a marqué 13 buts à la Coupe du monde 1958 ?",
   "bonne": "Just Fontaine",
   "faux": [
    "Raymond Kopa",
    "Michel Platini",
    "Roger Piantoni"
   ],
   "explFaux": [
    "Il était le meneur de jeu.",
    "Il jouait dans les années 1970 et 1980.",
    "Il en marqua moins."
   ],
   "orale": "Ce record sur une seule édition tient toujours à ce jour.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-103",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a gagné cinq Tours de France entre 1957 et 1964 ?",
   "bonne": "Jacques Anquetil",
   "faux": [
    "Raymond Poulidor",
    "Louison Bobet",
    "Federico Bahamontes"
   ],
   "explFaux": [
    "Il n’a jamais gagné le Tour.",
    "Il en gagna trois, de 1953 à 1955.",
    "Il gagna en 1959."
   ],
   "orale": "Anquetil excellait contre la montre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-104",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel coureur était surnommé « l’éternel second » ?",
   "bonne": "Raymond Poulidor",
   "faux": [
    "Jacques Anquetil",
    "Bernard Hinault",
    "Laurent Fignon"
   ],
   "explFaux": [
    "Il gagnait souvent.",
    "Il gagnait souvent.",
    "Il gagna deux Tours."
   ],
   "orale": "Poupou reste très aimé des Français.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-105",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel tennisman français faisait partie des « Mousquetaires » ?",
   "bonne": "René Lacoste",
   "faux": [
    "Yannick Noah",
    "Pierre Barthès",
    "Patrick Proisy"
   ],
   "explFaux": [
    "Il est bien plus récent.",
    "Il joua dans les années 1960.",
    "Il joua dans les années 1970."
   ],
   "orale": "Les autres étaient Borotra, Cochet et Brugnon.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-106",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel grand stade parisien porte le nom d’un aviateur ?",
   "bonne": "Roland-Garros",
   "faux": [
    "Le Parc des Princes",
    "Charléty",
    "Jean-Bouin"
   ],
   "explFaux": [
    "Il ne porte pas un nom d’aviateur.",
    "Il porte le nom d’un étudiant sportif.",
    "Il porte le nom d’un coureur."
   ],
   "orale": "Roland Garros traversa la Méditerranée en avion.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-107",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle patineuse est restée célèbre en France pour ses figures dans les années 1990, avec un salto arrière ?",
   "bonne": "Surya Bonaly",
   "faux": [
    "Isabelle Duchesnay",
    "Marina Anissina",
    "Vanessa Gusmeroli"
   ],
   "explFaux": [
    "Elle patinait en danse sur glace.",
    "Elle patinait en danse sur glace.",
    "Elle n’est pas connue pour ce salto."
   ],
   "orale": "Bonaly le réalisa aux Jeux de 1998.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-108",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel est le grand quotidien sportif français ?",
   "bonne": "L’Équipe",
   "faux": [
    "Le Figaro",
    "Libération",
    "Les Échos"
   ],
   "explFaux": [
    "C’est un quotidien généraliste.",
    "C’est un quotidien généraliste.",
    "C’est un quotidien économique."
   ],
   "orale": "L’Équipe est lié à l’organisation historique du Tour.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-109",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel poste porte le numéro 9 au rugby à XV ?",
   "bonne": "Demi de mêlée",
   "faux": [
    "Demi d’ouverture",
    "Arrière",
    "Talonneur"
   ],
   "explFaux": [
    "Il porte le 10.",
    "Il porte le 15.",
    "Il porte le 2."
   ],
   "orale": "Le demi de mêlée fait le lien avec les avants.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-110",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel footballeur brésilien surnommé « le Roi » a gagné trois Coupes du monde ?",
   "bonne": "Pelé",
   "faux": [
    "Garrincha",
    "Ronaldo",
    "Zico"
   ],
   "explFaux": [
    "Il en a gagné deux.",
    "Il en a gagné deux.",
    "Il n’en a pas gagné."
   ],
   "orale": "Pelé gagna en 1958, 1962 et 1970.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-111",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle gymnaste roumaine obtint la note de 10 aux Jeux de Montréal ?",
   "bonne": "Nadia Comaneci",
   "faux": [
    "Olga Korbut",
    "Larisa Latynina",
    "Ecaterina Szabo"
   ],
   "explFaux": [
    "Elle est soviétique.",
    "Elle brilla avant.",
    "Elle brilla en 1984."
   ],
   "orale": "Elle avait 14 ans en 1976.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-112",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel alpiniste français atteignit le sommet de l’Annapurna en 1950 avec Louis Lachenal ?",
   "bonne": "Maurice Herzog",
   "faux": [
    "Lionel Terray",
    "Gaston Rébuffat",
    "Edmund Hillary"
   ],
   "explFaux": [
    "Il participa à l’expédition sans atteindre ce sommet.",
    "Il participa sans atteindre ce sommet.",
    "Il gravit l’Everest en 1953."
   ],
   "orale": "Ce fut le premier sommet de plus de 8 000 m gravi.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-113",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Paris-Roubaix, surnommé « l’enfer du Nord », est quel type de course ?",
   "bonne": "Une course cycliste",
   "faux": [
    "Un marathon",
    "Une course automobile",
    "Une course de chevaux"
   ],
   "explFaux": [
    "Ce n’est pas une course à pied.",
    "C’est à vélo.",
    "C’est à vélo."
   ],
   "orale": "Ses pavés sont redoutables.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-114",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel hippodrome parisien accueille le prix de l’Arc de Triomphe ?",
   "bonne": "Longchamp",
   "faux": [
    "Vincennes",
    "Chantilly",
    "Auteuil"
   ],
   "explFaux": [
    "On y court surtout au trot.",
    "Il est hors de Paris.",
    "On y court surtout en obstacles."
   ],
   "orale": "La course a lieu début octobre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-115",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle course de trot célèbre se court en janvier à Vincennes ?",
   "bonne": "Le Prix d’Amérique",
   "faux": [
    "Le Prix de Diane",
    "Le Grand Steeple",
    "L’Arc de Triomphe"
   ],
   "explFaux": [
    "C’est une course de galop à Chantilly.",
    "C’est de l’obstacle à Auteuil.",
    "C’est du galop à Longchamp."
   ],
   "orale": "C’est la grande fête du trot.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-116",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel commentateur de rugby lançait « Allez les petits ! » ?",
   "bonne": "Roger Couderc",
   "faux": [
    "Thierry Roland",
    "Léon Zitrone",
    "Robert Chapatte"
   ],
   "explFaux": [
    "Il commentait surtout le football.",
    "Il est connu pour l’hippisme et les cérémonies.",
    "Il est connu pour le cyclisme."
   ],
   "orale": "Couderc commentait avec passion.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-117",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle skieuse française, championne olympique, avait une sœur aînée aussi médaillée en 1964 ?",
   "bonne": "Marielle Goitschel",
   "faux": [
    "Perrine Pelen",
    "Carole Merle",
    "Danièle Debernard"
   ],
   "explFaux": [
    "Elle brilla vers 1980.",
    "Elle brilla vers 1990.",
    "Elle brilla en 1972 et 1976."
   ],
   "orale": "Les sœurs Goitschel firent or et argent à Innsbruck.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-118",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Combien de trous compte un parcours de golf classique ?",
   "bonne": "Dix-huit",
   "faux": [
    "Neuf",
    "Douze",
    "Vingt-quatre"
   ],
   "explFaux": [
    "C’est un petit parcours.",
    "Ce n’est pas le standard.",
    "C’est trop."
   ],
   "orale": "Un parcours complet compte 18 trous.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-119",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle équipe de football des années 1970 était surnommée « les Verts » ?",
   "bonne": "Saint-Étienne",
   "faux": [
    "Nantes",
    "Reims",
    "Sochaux"
   ],
   "explFaux": [
    "On les appelle les Canaris.",
    "Son âge d’or est antérieur.",
    "On les appelle les Lionceaux."
   ],
   "orale": "La finale de 1976 à Glasgow reste célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-120",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle discipline pratiquait Christine Caron, médaillée en 1964 ?",
   "bonne": "La natation",
   "faux": [
    "Le ski",
    "Le tennis",
    "L’athlétisme"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Kiki Caron fut vice-championne olympique du 100 m dos.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-121",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que porte le gardien de but sur les mains ?",
   "bonne": "Des gants",
   "faux": [
    "Des chaussettes",
    "Des palmes",
    "Des patins"
   ],
   "explFaux": [
    "Elles se portent aux pieds.",
    "Elles servent à nager.",
    "Ils servent à glisser."
   ],
   "orale": "Les gants aident à attraper le ballon.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-122",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que met-on aux pieds pour nager plus vite ?",
   "bonne": "Des palmes",
   "faux": [
    "Des bottes",
    "Des skis",
    "Des rollers"
   ],
   "explFaux": [
    "Elles sont pour la pluie.",
    "Ils sont pour la neige.",
    "Ils sont pour rouler."
   ],
   "orale": "Les palmes poussent l’eau.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-123",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où joue-t-on au football ?",
   "bonne": "Sur un terrain",
   "faux": [
    "Dans une baignoire",
    "Sur un toboggan",
    "Dans un lit"
   ],
   "explFaux": [
    "C’est pour se laver.",
    "C’est un jeu de parc.",
    "C’est pour dormir."
   ],
   "orale": "Le terrain a deux buts.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-124",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on les chaussures à roues alignées ?",
   "bonne": "Des rollers",
   "faux": [
    "Des sabots",
    "Des tongs",
    "Des chaussons"
   ],
   "explFaux": [
    "Ils n’ont pas de roues.",
    "Ce sont des sandales.",
    "Ils servent à la maison."
   ],
   "orale": "Avec des rollers, on roule en équilibre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-125",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sport se pratique avec des gants rembourrés sur un ring ?",
   "bonne": "La boxe",
   "faux": [
    "Le tennis",
    "La natation",
    "Le golf"
   ],
   "explFaux": [
    "Il se joue avec une raquette.",
    "Elle se pratique dans l’eau.",
    "Il se joue avec des clubs."
   ],
   "orale": "Les gants protègent les mains.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-126",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que renverse-t-on au bowling ?",
   "bonne": "Des quilles",
   "faux": [
    "Des chaises",
    "Des bouteilles de lait",
    "Des cerceaux"
   ],
   "explFaux": [
    "Ce n’est pas le jeu.",
    "On utilise des quilles.",
    "Ils servent à la gymnastique."
   ],
   "orale": "On fait rouler une boule vers les quilles.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-127",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle planche utilise-t-on pour glisser sur les vagues ?",
   "bonne": "Une planche de surf",
   "faux": [
    "Une planche à repasser",
    "Une planche à découper",
    "Une luge"
   ],
   "explFaux": [
    "Elle sert au linge.",
    "Elle sert en cuisine.",
    "Elle glisse sur la neige."
   ],
   "orale": "Le surfeur se met debout sur la vague.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-128",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quoi descend-on une pente enneigée assis ?",
   "bonne": "Une luge",
   "faux": [
    "Un canoë",
    "Une trottinette",
    "Un skateboard"
   ],
   "explFaux": [
    "Il va sur l’eau.",
    "Elle roule.",
    "Il roule sur le sol."
   ],
   "orale": "La luge glisse sur la neige.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-129",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui apprend les gestes et conseille les joueurs ?",
   "bonne": "L’entraîneur",
   "faux": [
    "Le spectateur",
    "Le journaliste",
    "Le vendeur"
   ],
   "explFaux": [
    "Il regarde.",
    "Il raconte.",
    "Il vend."
   ],
   "orale": "L’entraîneur prépare l’équipe.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-130",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait-on à la gymnastique sur une poutre ?",
   "bonne": "On marche en équilibre",
   "faux": [
    "On nage",
    "On pêche",
    "On skie"
   ],
   "explFaux": [
    "La poutre n’est pas dans l’eau.",
    "Ce n’est pas un sport de gymnastique.",
    "Il faut de la neige."
   ],
   "orale": "La poutre est étroite.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-131",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on le sport où l’on avance sur l’eau avec une pagaie ?",
   "bonne": "Le canoë-kayak",
   "faux": [
    "Le cyclisme",
    "L’alpinisme",
    "Le patinage"
   ],
   "explFaux": [
    "Il se fait à vélo.",
    "Il se fait en montagne.",
    "Il se fait sur glace ou roulettes."
   ],
   "orale": "La pagaie fait avancer le bateau.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-132",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sport consiste à grimper sur un mur avec des prises ?",
   "bonne": "L’escalade",
   "faux": [
    "La plongée",
    "La course d’orientation",
    "Le tir"
   ],
   "explFaux": [
    "Elle se fait sous l’eau.",
    "Elle se fait au sol.",
    "Il vise une cible."
   ],
   "orale": "On grimpe avec un harnais ou des tapis.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-133",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que porte-t-on à la piscine sur les yeux ?",
   "bonne": "Des lunettes de natation",
   "faux": [
    "Des lunettes de soleil",
    "Un bandeau",
    "Une écharpe"
   ],
   "explFaux": [
    "Elles ne protègent pas de l’eau.",
    "Il cacherait la vue.",
    "Elle tient chaud au cou."
   ],
   "orale": "Elles protègent les yeux du chlore.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-134",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que passe-t-on à son coéquipier dans une course de relais ?",
   "bonne": "Un témoin",
   "faux": [
    "Un ballon",
    "Une raquette",
    "Un chapeau"
   ],
   "explFaux": [
    "Ce n’est pas la course de relais.",
    "Ce n’est pas la course.",
    "Ce n’est pas la règle."
   ],
   "orale": "Le témoin est un petit bâton.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-135",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la ligne à franchir pour finir une course ?",
   "bonne": "L’arrivée",
   "faux": [
    "Le départ",
    "La touche",
    "Le filet"
   ],
   "explFaux": [
    "C’est le début.",
    "C’est au bord d’un terrain.",
    "Il sépare au tennis."
   ],
   "orale": "Le premier à l’arrivée gagne.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-136",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel art martial d’origine japonaise, avec coups de pied, se pratique en kimono ?",
   "bonne": "Le karaté",
   "faux": [
    "Le water-polo",
    "Le ski nautique",
    "Le hockey sur gazon"
   ],
   "explFaux": [
    "Il se joue dans l’eau.",
    "Il se pratique sur l’eau.",
    "Il se joue avec des crosses."
   ],
   "orale": "Le karaté utilise des coups contrôlés.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-137",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "De quelle couleur est la carte qui exclut un joueur au football ?",
   "bonne": "Rouge",
   "faux": [
    "Verte",
    "Jaune",
    "Bleue"
   ],
   "explFaux": [
    "Elle n’exclut pas.",
    "Elle est un avertissement.",
    "Elle n’est pas utilisée ainsi au football."
   ],
   "orale": "Le carton rouge renvoie le joueur au vestiaire.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-138",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait une équipe quand elle marque plus de points que l’autre ?",
   "bonne": "Elle gagne",
   "faux": [
    "Elle perd",
    "Elle fait match nul",
    "Elle abandonne"
   ],
   "explFaux": [
    "C’est l’inverse.",
    "Il faut le même score.",
    "Ce n’est pas la conséquence."
   ],
   "orale": "Le meilleur score l’emporte.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-139",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Que faut-il faire avant le sport pour préparer ses muscles ?",
   "bonne": "S’échauffer",
   "faux": [
    "Dormir sur le terrain",
    "Manger un gros repas",
    "Rester immobile"
   ],
   "explFaux": [
    "Cela ne prépare pas les muscles.",
    "Cela gêne l’effort.",
    "Les muscles restent froids."
   ],
   "orale": "L’échauffement aide à éviter les blessures.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-140",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle boisson est la meilleure pendant le sport ?",
   "bonne": "L’eau",
   "faux": [
    "Le soda",
    "Le café",
    "Le sirop pur"
   ],
   "explFaux": [
    "Il est très sucré.",
    "Il n’est pas adapté aux enfants.",
    "Il est bien trop sucré."
   ],
   "orale": "Il faut boire de l’eau régulièrement.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-141",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle la coupe d’Europe des nations de football ?",
   "bonne": "L’Euro",
   "faux": [
    "La Copa América",
    "La CAN",
    "La Ligue des champions"
   ],
   "explFaux": [
    "Elle concerne l’Amérique du Sud.",
    "Elle concerne l’Afrique.",
    "Elle concerne les clubs."
   ],
   "orale": "L’Euro a lieu tous les quatre ans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-142",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pays a organisé et gagné l’Euro 1984 de football ?",
   "bonne": "La France",
   "faux": [
    "L’Allemagne",
    "L’Espagne",
    "L’Italie"
   ],
   "explFaux": [
    "Elle n’a pas gagné.",
    "Elle a perdu la finale.",
    "Elle n’a pas gagné."
   ],
   "orale": "Platini fut la grande vedette.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-143",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel entraîneur dirigeait la France au Mondial 1998 ?",
   "bonne": "Aimé Jacquet",
   "faux": [
    "Michel Hidalgo",
    "Roger Lemerre",
    "Raymond Domenech"
   ],
   "explFaux": [
    "Il dirigeait en 1984.",
    "Il dirigea en 2000.",
    "Il dirigea en 2006."
   ],
   "orale": "Jacquet a conduit les Bleus au titre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-144",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de points vaut un panier marqué de loin au basket, derrière l’arc ?",
   "bonne": "Trois",
   "faux": [
    "Deux",
    "Un",
    "Cinq"
   ],
   "explFaux": [
    "C’est un panier de près.",
    "C’est un lancer franc.",
    "Cela n’existe pas."
   ],
   "orale": "La ligne à trois points forme un arc.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-145",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel tournoi de tennis du Grand Chelem se joue à Melbourne ?",
   "bonne": "L’Open d’Australie",
   "faux": [
    "L’US Open",
    "Wimbledon",
    "Roland-Garros"
   ],
   "explFaux": [
    "Il se joue à New York.",
    "Il se joue à Londres.",
    "Il se joue à Paris."
   ],
   "orale": "Il ouvre la saison en janvier.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-146",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le score de zéro au tennis en anglais ?",
   "bonne": "Love",
   "faux": [
    "Nil",
    "Zero point",
    "Ace"
   ],
   "explFaux": [
    "On l’emploie au football britannique.",
    "Ce n’est pas le terme traditionnel.",
    "C’est un service gagnant."
   ],
   "orale": "On dit « fifteen-love ».",
   "detail": ""
  },
  {
   "id": "CLA-SPO-147",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Au tennis, quel score vient après 30 ?",
   "bonne": "40",
   "faux": [
    "45",
    "35",
    "50"
   ],
   "explFaux": [
    "Le comptage ne l’utilise pas.",
    "Ce score n’existe pas.",
    "Ce score n’existe pas."
   ],
   "orale": "On compte 15, 30, 40 puis jeu.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-148",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs composent une équipe de rugby à sept sur le terrain ?",
   "bonne": "Sept",
   "faux": [
    "Quinze",
    "Treize",
    "Neuf"
   ],
   "explFaux": [
    "C’est le XV.",
    "C’est le XIII.",
    "Ce n’est pas cette variante."
   ],
   "orale": "Le rugby à sept est olympique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-149",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel célèbre rallye-raid s’appelait à l’origine Paris-… ?",
   "bonne": "Dakar",
   "faux": [
    "Le Caire",
    "Pékin",
    "Alger"
   ],
   "explFaux": [
    "Ce n’est pas le nom célèbre.",
    "C’est un autre raid historique.",
    "Ce n’est pas le nom du rallye."
   ],
   "orale": "Le Paris-Dakar a débuté à la fin des années 1970.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-150",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel sport pratique Antoine Dupont ?",
   "bonne": "Le rugby",
   "faux": [
    "Le football",
    "Le handball",
    "Le basket"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Il a aussi été champion olympique de rugby à sept.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-151",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel sport pratique Victor Wembanyama ?",
   "bonne": "Le basket",
   "faux": [
    "Le volley",
    "Le handball",
    "Le football"
   ],
   "explFaux": [
    "Il n’est pas volleyeur.",
    "Il n’est pas handballeur.",
    "Il n’est pas footballeur."
   ],
   "orale": "Il mesure plus de 2,20 m.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-152",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel pilote britannique partage le record de sept titres en Formule 1 avec Michael Schumacher ?",
   "bonne": "Lewis Hamilton",
   "faux": [
    "Max Verstappen",
    "Sebastian Vettel",
    "Fernando Alonso"
   ],
   "explFaux": [
    "Il est néerlandais.",
    "Il est allemand avec quatre titres.",
    "Il est espagnol avec deux titres."
   ],
   "orale": "Hamilton et Schumacher comptent sept titres chacun.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-153",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel prix récompense le meilleur grimpeur du Tour de France ?",
   "bonne": "Le maillot à pois",
   "faux": [
    "Le maillot vert",
    "Le maillot jaune",
    "Le maillot blanc"
   ],
   "explFaux": [
    "Il récompense les points.",
    "Il désigne le leader.",
    "Il désigne le meilleur jeune."
   ],
   "orale": "Les pois sont rouges sur fond blanc.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-154",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle discipline consiste à franchir des haies en courant ?",
   "bonne": "La course de haies",
   "faux": [
    "Le saut à la perche",
    "Le lancer du disque",
    "La marche"
   ],
   "explFaux": [
    "On utilise une perche.",
    "On lance un objet.",
    "On ne saute pas."
   ],
   "orale": "Les coureurs enchaînent les haies.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-155",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel engin lance-t-on en tournant sur soi, attaché à un câble ?",
   "bonne": "Le marteau",
   "faux": [
    "Le javelot",
    "Le poids",
    "Le disque"
   ],
   "explFaux": [
    "On le lance après une course.",
    "On le pousse depuis l’épaule.",
    "Il n’a pas de câble."
   ],
   "orale": "Le marteau est une boule au bout d’un fil d’acier.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-156",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quel sport dit-on « strike » quand tout tombe au premier lancer ?",
   "bonne": "Le bowling",
   "faux": [
    "La pétanque",
    "Le golf",
    "Le tennis de table"
   ],
   "explFaux": [
    "Elle n’utilise pas ce mot.",
    "Il parle de « hole in one ».",
    "Il n’y a pas de quilles."
   ],
   "orale": "Un strike renverse les dix quilles.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-157",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le tennis joué sur une petite table ?",
   "bonne": "Le tennis de table",
   "faux": [
    "Le squash",
    "Le padel",
    "Le badminton"
   ],
   "explFaux": [
    "Il se joue contre un mur.",
    "Il se joue sur un court fermé.",
    "Il se joue avec un volant."
   ],
   "orale": "On l’appelle aussi ping-pong.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-158",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel sport de raquette se joue dans un court entouré de vitres, souvent en double ?",
   "bonne": "Le padel",
   "faux": [
    "La pelote à main nue",
    "Le badminton",
    "Le golf"
   ],
   "explFaux": [
    "Elle n’utilise pas de raquette.",
    "Il n’y a pas de vitres de jeu.",
    "Il n’a pas de court."
   ],
   "orale": "La balle peut rebondir sur les parois.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-159",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel sport consiste à plonger et observer sous l’eau avec bouteilles ?",
   "bonne": "La plongée sous-marine",
   "faux": [
    "La voile",
    "L’aviron",
    "Le surf"
   ],
   "explFaux": [
    "Elle se pratique sur l’eau.",
    "Il se pratique sur l’eau avec des rames.",
    "Il se pratique sur les vagues."
   ],
   "orale": "Les bouteilles fournissent de l’air.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-160",
   "theme": "TH_CLA_SPO",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle épreuve combine ski de fond et tir à la carabine ?",
   "bonne": "Le biathlon",
   "faux": [
    "Le triathlon",
    "Le combiné nordique",
    "Le slalom"
   ],
   "explFaux": [
    "Il réunit natation, vélo et course.",
    "Il réunit saut et ski de fond.",
    "C’est du ski alpin."
   ],
   "orale": "Chaque tir manqué coûte du temps ou un tour.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-161",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel footballeur argentin a remporté le plus de Ballons d’or ?",
   "bonne": "Lionel Messi",
   "faux": [
    "Diego Maradona",
    "Alfredo Di Stéfano",
    "Ángel Di María"
   ],
   "explFaux": [
    "Le trophée ne lui était pas ouvert alors.",
    "Il en a gagné deux.",
    "Il n’en a pas gagné."
   ],
   "orale": "Messi en compte huit.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-162",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel Français a gagné le Ballon d’or en 1998 ?",
   "bonne": "Zinédine Zidane",
   "faux": [
    "Thierry Henry",
    "Didier Deschamps",
    "Lilian Thuram"
   ],
   "explFaux": [
    "Il ne l’a jamais gagné.",
    "Il ne l’a pas gagné.",
    "Il ne l’a pas gagné."
   ],
   "orale": "Zidane avait marqué deux buts en finale.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-163",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel Français a gagné le Ballon d’or en 2022 ?",
   "bonne": "Karim Benzema",
   "faux": [
    "Kylian Mbappé",
    "Antoine Griezmann",
    "N’Golo Kanté"
   ],
   "explFaux": [
    "Il ne l’a pas gagné cette année-là.",
    "Il ne l’a pas gagné.",
    "Il ne l’a pas gagné."
   ],
   "orale": "Benzema brillait alors au Real Madrid.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-164",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club de football joue au Camp Nou ?",
   "bonne": "Le FC Barcelone",
   "faux": [
    "Le Real Madrid",
    "L’Atlético de Madrid",
    "Le FC Valence"
   ],
   "explFaux": [
    "Il joue au Bernabéu.",
    "Il joue au Metropolitano.",
    "Il a son stade de Mestalla."
   ],
   "orale": "Le Camp Nou est un stade mythique.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-165",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club anglais joue à Anfield ?",
   "bonne": "Liverpool",
   "faux": [
    "Manchester United",
    "Arsenal",
    "Chelsea"
   ],
   "explFaux": [
    "Il joue à Old Trafford.",
    "Il joue à l’Emirates.",
    "Il joue à Stamford Bridge."
   ],
   "orale": "Les supporters y chantent « You’ll Never Walk Alone ».",
   "detail": ""
  },
  {
   "id": "CLA-SPO-166",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle franchise NBA a eu Michael Jordan pour vedette ?",
   "bonne": "Les Chicago Bulls",
   "faux": [
    "Les Los Angeles Lakers",
    "Les Boston Celtics",
    "Les Miami Heat"
   ],
   "explFaux": [
    "Kobe Bryant y a brillé.",
    "Larry Bird y a brillé.",
    "Jordan n’y a pas joué."
   ],
   "orale": "Jordan a gagné six titres avec les Bulls.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-167",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel sprinteur détient aussi le record du monde du 200 m en 19 s 19 ?",
   "bonne": "Usain Bolt",
   "faux": [
    "Noah Lyles",
    "Michael Johnson",
    "Carl Lewis"
   ],
   "explFaux": [
    "Son record est plus lent.",
    "Son record était de 19 s 32.",
    "Il n’a pas couru en 19 s 19."
   ],
   "orale": "Le record date de 2009.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-168",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la hauteur du panier de basket ?",
   "bonne": "3,05 m",
   "faux": [
    "2,50 m",
    "3,50 m",
    "2,44 m"
   ],
   "explFaux": [
    "C’est trop bas.",
    "C’est trop haut.",
    "C’est la hauteur des buts de football."
   ],
   "orale": "L’arceau est à dix pieds.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-169",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la hauteur d’un but de football sous la barre ?",
   "bonne": "2,44 m",
   "faux": [
    "2 m",
    "3,05 m",
    "3 m"
   ],
   "explFaux": [
    "C’est la hauteur au handball.",
    "C’est le panier de basket.",
    "C’est trop haut."
   ],
   "orale": "La largeur est de 7,32 m.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-170",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays est le berceau du sumo ?",
   "bonne": "Le Japon",
   "faux": [
    "La Mongolie",
    "La Chine",
    "La Corée"
   ],
   "explFaux": [
    "Elle a une lutte différente et de grands champions de sumo.",
    "Le sumo n’en vient pas.",
    "Sa lutte est le ssireum."
   ],
   "orale": "Le sumo garde des rites anciens.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-171",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel sport utilise une « crosse » et un « palet » ?",
   "bonne": "Le hockey sur glace",
   "faux": [
    "Le curling",
    "Le polo",
    "La crosse"
   ],
   "explFaux": [
    "Il utilise des pierres et des balais.",
    "Il utilise un maillet et une balle.",
    "Elle utilise une balle."
   ],
   "orale": "Le palet glisse très vite.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-172",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de temps dure un match de rugby à XV hors arrêts ?",
   "bonne": "80 minutes",
   "faux": [
    "90 minutes",
    "60 minutes",
    "40 minutes"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le handball.",
    "C’est le basket international."
   ],
   "orale": "Deux mi-temps de 40 minutes.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-173",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel nom porte le service au volley depuis l’arrière avec saut ?",
   "bonne": "Le service smashé",
   "faux": [
    "La manchette",
    "Le contre",
    "La passe haute"
   ],
   "explFaux": [
    "C’est une réception.",
    "C’est un blocage au filet.",
    "C’est une construction de jeu."
   ],
   "orale": "Il est puissant et risqué.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-174",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle équipe de handball masculine a remporté de nombreux titres avec les « Experts » ?",
   "bonne": "La France",
   "faux": [
    "La Croatie",
    "L’Espagne",
    "La Suède"
   ],
   "explFaux": [
    "Elle n’avait pas ce surnom.",
    "Elle n’avait pas ce surnom.",
    "Elle avait d’autres surnoms."
   ],
   "orale": "Les Experts ont dominé dans les années 2000-2010.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-175",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel demi-centre français est souvent cité parmi les plus grands handballeurs ?",
   "bonne": "Nikola Karabatic",
   "faux": [
    "Thierry Omeyer",
    "Daniel Narcisse",
    "Jérôme Fernandez"
   ],
   "explFaux": [
    "C’était le grand gardien.",
    "Il portait un autre numéro.",
    "Il portait un autre numéro."
   ],
   "orale": "Karabatic a pris sa retraite après 2024.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-176",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel stade de Saint-Denis fut inauguré en 1998 ?",
   "bonne": "Le Stade de France",
   "faux": [
    "Le Parc des Princes",
    "Le Vélodrome",
    "La Beaujoire"
   ],
   "explFaux": [
    "Il est à Paris et plus ancien.",
    "Il est à Marseille.",
    "Elle est à Nantes."
   ],
   "orale": "La finale du Mondial 1998 s’y joua.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-177",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle distance environ parcourt-on lors de l’UTMB, l’ultra-trail du Mont-Blanc ?",
   "bonne": "Environ 170 km",
   "faux": [
    "Environ 42 km",
    "Environ 21 km",
    "Environ 1 000 km"
   ],
   "explFaux": [
    "C’est un marathon.",
    "C’est un semi.",
    "C’est bien trop."
   ],
   "orale": "La course traverse France, Italie et Suisse.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-178",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle judokate française, prénommée Clarisse, est multiple championne olympique ?",
   "bonne": "Clarisse Agbégnénou",
   "faux": [
    "Lucie Décosse",
    "Émilie Andéol",
    "Amandine Buchard"
   ],
   "explFaux": [
    "Elle a gagné un titre en 2012.",
    "Elle a gagné en 2016.",
    "Elle n’a pas ce palmarès individuel olympique."
   ],
   "orale": "Agbégnénou est aussi multiple championne du monde.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-179",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle Française a gagné l’or au sabre individuel aux Jeux de Paris 2024 ?",
   "bonne": "Manon Apithy-Brunet",
   "faux": [
    "Laura Flessel",
    "Ysaora Thibus",
    "Auriane Mallo"
   ],
   "explFaux": [
    "Elle tirait à l’épée et plus tôt.",
    "Elle tire au fleuret.",
    "Elle tire à l’épée."
   ],
   "orale": "Elle a battu une autre Française en finale.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-180",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel Français a gagné l’or en BMX racing aux Jeux de Paris 2024 ?",
   "bonne": "Joris Daudet",
   "faux": [
    "Julien Absalon",
    "Benjamin Thomas",
    "Christophe Laporte"
   ],
   "explFaux": [
    "C’était un vététiste des années 2000.",
    "Il a gagné sur piste.",
    "Il est routier."
   ],
   "orale": "La France a réalisé un triplé en BMX.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-181",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle Française a gagné l’or en VTT aux Jeux de Paris 2024 ?",
   "bonne": "Pauline Ferrand-Prévot",
   "faux": [
    "Julie Bresset",
    "Loana Lecomte",
    "Jeannie Longo"
   ],
   "explFaux": [
    "Elle a gagné en 2012.",
    "Elle n’a pas gagné.",
    "Elle courait sur route."
   ],
   "orale": "Ferrand-Prévot a ensuite gagné le Tour de France femmes.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-182",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Japonais Teddy Riner battit-il au combat décisif par équipes à Paris 2024 ?",
   "bonne": "Tatsuru Saito",
   "faux": [
    "Hifumi Abe",
    "Shohei Ono",
    "Aaron Wolf"
   ],
   "explFaux": [
    "Il combat dans une catégorie bien plus légère.",
    "Il n’a pas disputé ce combat.",
    "Il n’a pas disputé le golden score final."
   ],
   "orale": "Riner a donné la victoire aux Bleus.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-183",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Britannique a gagné le triathlon masculin aux Jeux de Paris 2024 ?",
   "bonne": "Alex Yee",
   "faux": [
    "Vincent Luis",
    "Léo Bergère",
    "Hayden Wilde"
   ],
   "explFaux": [
    "Il n’a pas gagné.",
    "Il a eu le bronze.",
    "Il a eu l’argent."
   ],
   "orale": "Yee a dépassé Wilde dans les derniers mètres.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-184",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays a remporté l’Euro masculin de football 2024 ?",
   "bonne": "L’Espagne",
   "faux": [
    "L’Angleterre",
    "La France",
    "L’Allemagne"
   ],
   "explFaux": [
    "Elle a perdu la finale.",
    "Elle fut éliminée en demi-finale.",
    "Elle était hôte et fut éliminée."
   ],
   "orale": "L’Espagne a gagné 2 à 1.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-185",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club a remporté la Ligue des champions en 2025 ?",
   "bonne": "Le Paris Saint-Germain",
   "faux": [
    "L’Inter Milan",
    "Le Real Madrid",
    "Arsenal"
   ],
   "explFaux": [
    "Il a perdu la finale.",
    "Il fut éliminé avant.",
    "Il fut éliminé en demi-finale."
   ],
   "orale": "Paris a gagné 5 à 0.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-186",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle nageuse américaine domine le demi-fond avec de nombreux titres olympiques ?",
   "bonne": "Katie Ledecky",
   "faux": [
    "Summer McIntosh",
    "Ariarne Titmus",
    "Simone Manuel"
   ],
   "explFaux": [
    "Elle est canadienne.",
    "Elle est australienne.",
    "Elle est sprinteuse."
   ],
   "orale": "Ledecky règne sur 800 et 1 500 m.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-187",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel joueur de tennis serbe détient le record masculin de titres en Grand Chelem en simple ?",
   "bonne": "Novak Djokovic",
   "faux": [
    "Rafael Nadal",
    "Roger Federer",
    "Carlos Alcaraz"
   ],
   "explFaux": [
    "Il est espagnol avec 22.",
    "Il est suisse avec 20.",
    "Il est espagnol et plus jeune."
   ],
   "orale": "Djokovic en a gagné au moins 24.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-188",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle joueuse de tennis américaine a gagné 23 titres du Grand Chelem en simple ?",
   "bonne": "Serena Williams",
   "faux": [
    "Venus Williams",
    "Steffi Graf",
    "Chris Evert"
   ],
   "explFaux": [
    "Elle en a sept.",
    "Elle est allemande, avec 22.",
    "Elle en a 18."
   ],
   "orale": "Serena a dominé pendant deux décennies.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-189",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays a gagné la Coupe du monde féminine de football 2023 ?",
   "bonne": "L’Espagne",
   "faux": [
    "L’Angleterre",
    "Les États-Unis",
    "La Suède"
   ],
   "explFaux": [
    "Elle a perdu la finale.",
    "Ils furent éliminés tôt.",
    "Elle a fini troisième."
   ],
   "orale": "Le tournoi avait lieu en Australie et Nouvelle-Zélande.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-190",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quelle discipline Aurélien Giraud s’est-il illustré ?",
   "bonne": "Le skateboard",
   "faux": [
    "Le surf",
    "Le snowboard",
    "Le roller derby"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Il fut champion du monde de street.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-191",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel surfeur français a gagné l’or à Teahupo’o en 2024 ?",
   "bonne": "Kauli Vaast",
   "faux": [
    "Jérémy Florès",
    "Joan Duru",
    "Michel Bourez"
   ],
   "explFaux": [
    "Il avait arrêté la compétition.",
    "Il a été éliminé plus tôt.",
    "Il n’a pas gagné."
   ],
   "orale": "L’épreuve avait lieu à Tahiti.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-192",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est la hauteur du filet de tennis en son milieu ?",
   "bonne": "0,914 m",
   "faux": [
    "1,55 m",
    "2,43 m",
    "0,50 m"
   ],
   "explFaux": [
    "C’est le badminton aux poteaux.",
    "C’est le volley masculin.",
    "C’est trop bas."
   ],
   "orale": "Aux poteaux, il est à 1,07 m.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-193",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "À quelle hauteur est le filet du volley-ball masculin ?",
   "bonne": "2,43 m",
   "faux": [
    "2,24 m",
    "3,05 m",
    "1,55 m"
   ],
   "explFaux": [
    "C’est chez les femmes.",
    "C’est le basket.",
    "C’est le badminton."
   ],
   "orale": "La hauteur varie selon l’âge et le sexe.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-194",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel sport s’illustre le Français Romain Grégoire ?",
   "bonne": "Le cyclisme",
   "faux": [
    "La natation",
    "L’athlétisme",
    "Le judo"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "C’est un coureur sur route.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-195",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays a remporté le Mondial de basket masculin 2023 ?",
   "bonne": "L’Allemagne",
   "faux": [
    "La Serbie",
    "Les États-Unis",
    "L’Espagne"
   ],
   "explFaux": [
    "Elle a perdu la finale.",
    "Ils ont fini quatrièmes.",
    "Elle fut éliminée avant."
   ],
   "orale": "C’était le premier titre mondial allemand.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-196",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle course de voile part de Saint-Malo vers la Guadeloupe ?",
   "bonne": "La Route du Rhum",
   "faux": [
    "Le Vendée Globe",
    "La Transat anglaise",
    "La Sydney-Hobart"
   ],
   "explFaux": [
    "Il part des Sables-d’Olonne.",
    "Elle part d’Angleterre.",
    "Elle est en Australie."
   ],
   "orale": "Elle a lieu tous les quatre ans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-197",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel trophée de voile est l’un des plus anciens du sport international ?",
   "bonne": "La Coupe de l’America",
   "faux": [
    "La Ryder Cup",
    "La Coupe Davis",
    "La Coupe Stanley"
   ],
   "explFaux": [
    "C’est du golf.",
    "C’est du tennis.",
    "C’est du hockey."
   ],
   "orale": "Elle se dispute depuis le 19e siècle.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-198",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel trophée récompense le champion de la NHL ?",
   "bonne": "La Coupe Stanley",
   "faux": [
    "Le trophée Larry O’Brien",
    "Le trophée Vince Lombardi",
    "La Coupe Davis"
   ],
   "explFaux": [
    "Il récompense le champion NBA.",
    "Il récompense le Super Bowl.",
    "C’est du tennis."
   ],
   "orale": "La NHL est la ligue nord-américaine de hockey.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-199",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel sport dispute-t-on le Super Bowl ?",
   "bonne": "Le football américain",
   "faux": [
    "Le baseball",
    "Le basket",
    "Le hockey"
   ],
   "explFaux": [
    "Sa finale est la World Series.",
    "Sa ligue a les NBA Finals.",
    "Sa finale donne la Coupe Stanley."
   ],
   "orale": "C’est un événement télévisé immense.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-200",
   "theme": "TH_CLA_SPO",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs par équipe au baseball en défense ?",
   "bonne": "Neuf",
   "faux": [
    "Onze",
    "Sept",
    "Cinq"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le handball.",
    "C’est le basket."
   ],
   "orale": "Lanceur, receveur et sept autres.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-201",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Français a gagné le Tour de France 1985 ?",
   "bonne": "Bernard Hinault",
   "faux": [
    "Laurent Fignon",
    "Richard Virenque",
    "Thomas Voeckler"
   ],
   "explFaux": [
    "Sa dernière victoire date de 1984.",
    "Il n’a pas gagné le Tour.",
    "Il n’a pas gagné le Tour."
   ],
   "orale": "C’était la cinquième victoire de Hinault.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-202",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "De combien de secondes Greg LeMond battit-il Laurent Fignon au Tour 1989 ?",
   "bonne": "8 secondes",
   "faux": [
    "1 minute",
    "38 secondes",
    "2 secondes"
   ],
   "explFaux": [
    "L’écart fut bien plus faible.",
    "L’écart fut bien plus serré.",
    "L’écart fut un peu plus grand."
   ],
   "orale": "Tout se joua dans un contre-la-montre à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-203",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel club français a remporté la Coupe des coupes en 1996 ?",
   "bonne": "Le Paris Saint-Germain",
   "faux": [
    "L’AS Monaco",
    "Les Girondins de Bordeaux",
    "L’AJ Auxerre"
   ],
   "explFaux": [
    "Il n’a pas gagné cette coupe.",
    "Ils furent finalistes de la coupe UEFA.",
    "Elle n’a pas gagné."
   ],
   "orale": "Paris battit le Rapid de Vienne.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-204",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel gardien allemand heurta Patrick Battiston en 1982 à Séville ?",
   "bonne": "Harald Schumacher",
   "faux": [
    "Sepp Maier",
    "Oliver Kahn",
    "Bodo Illgner"
   ],
   "explFaux": [
    "Il n’était plus le gardien.",
    "Il est bien plus tardif.",
    "Il est venu ensuite."
   ],
   "orale": "La demi-finale reste dans les mémoires.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-205",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel duo français gagna l’or en danse sur glace aux Jeux de 2002 ?",
   "bonne": "Anissina et Peizerat",
   "faux": [
    "Duchesnay et Duchesnay",
    "Delobel et Schoenfelder",
    "Papadakis et Cizeron"
   ],
   "explFaux": [
    "Ils eurent l’argent en 1992.",
    "Ils furent champions du monde en 2008.",
    "Leur or date de 2022."
   ],
   "orale": "Marina Anissina et Gwendal Peizerat.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-206",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle Italienne fut la première championne olympique de VTT, en 1996 ?",
   "bonne": "Paola Pezzo",
   "faux": [
    "Jeannie Longo",
    "Gunn-Rita Dahle",
    "Sabine Spitz"
   ],
   "explFaux": [
    "Elle gagna sur route en 1996.",
    "Elle est norvégienne, titrée en 2004.",
    "Elle est allemande, titrée en 2008."
   ],
   "orale": "Pezzo gagna à Atlanta et Sydney.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-207",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle cycliste française gagna l’or sur route à Atlanta en 1996 ?",
   "bonne": "Jeannie Longo",
   "faux": [
    "Catherine Marsal",
    "Félicia Ballanger",
    "Marion Clignet"
   ],
   "explFaux": [
    "Elle n’a pas gagné cet or.",
    "Elle courait sur piste.",
    "Elle courait notamment la poursuite."
   ],
   "orale": "Longo a eu une carrière d’une longévité rare.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-208",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle pistarde française gagna trois titres olympiques en 1996 et 2000 ?",
   "bonne": "Félicia Ballanger",
   "faux": [
    "Jeannie Longo",
    "Mathilde Gros",
    "Nathalie Lancien"
   ],
   "explFaux": [
    "Son or est sur route.",
    "Elle est bien plus jeune.",
    "Elle gagna un titre."
   ],
   "orale": "Ballanger excellait sur la vitesse.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-209",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel nageur français gagna le 50 m libre aux Jeux de Londres en 2012 ?",
   "bonne": "Florent Manaudou",
   "faux": [
    "Alain Bernard",
    "Yannick Agnel",
    "Frédérick Bousquet"
   ],
   "explFaux": [
    "Son titre est sur 100 m en 2008.",
    "Il gagna le 200 m.",
    "Il n’a pas gagné."
   ],
   "orale": "Florent est le frère de Laure.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-210",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle nageuse française fut championne olympique du 400 m libre en 2004 ?",
   "bonne": "Laure Manaudou",
   "faux": [
    "Camille Muffat",
    "Solenne Figuès",
    "Malia Metella"
   ],
   "explFaux": [
    "Elle gagna en 2012.",
    "Elle fut médaillée de bronze.",
    "Elle fut médaillée d’argent sur 50 m."
   ],
   "orale": "C’était à Athènes.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-211",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel demi de mêlée français était surnommé le « Petit Caporal » ?",
   "bonne": "Jacques Fouroux",
   "faux": [
    "Pierre Berbizier",
    "Fabien Galthié",
    "Jean-Baptiste Élissalde"
   ],
   "explFaux": [
    "Il n’avait pas ce surnom.",
    "Il n’avait pas ce surnom.",
    "Il n’avait pas ce surnom."
   ],
   "orale": "Fouroux mena le Grand Chelem de 1977.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-212",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel arrière français était célèbre pour ses relances, Serge … ?",
   "bonne": "Blanco",
   "faux": [
    "Kampf",
    "Betsen",
    "Simon"
   ],
   "explFaux": [
    "Ce n’est pas un joueur célèbre à ce poste.",
    "C’était un troisième ligne.",
    "C’était un avant."
   ],
   "orale": "Blanco est une légende de Biarritz.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-213",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel pays a remporté la première Coupe du monde de rugby en 1987 ?",
   "bonne": "La Nouvelle-Zélande",
   "faux": [
    "La France",
    "L’Australie",
    "L’Afrique du Sud"
   ],
   "explFaux": [
    "Elle a perdu la finale.",
    "Elle fut éliminée en demi.",
    "Elle ne participait pas."
   ],
   "orale": "La finale eut lieu à Auckland.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-214",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel pilote de rallye français a remporté neuf titres mondiaux d’affilée ?",
   "bonne": "Sébastien Loeb",
   "faux": [
    "Sébastien Ogier",
    "Didier Auriol",
    "Ari Vatanen"
   ],
   "explFaux": [
    "Ses titres ne sont pas neuf d’affilée.",
    "Il a un titre.",
    "Il est finlandais."
   ],
   "orale": "Loeb a régné de 2004 à 2012.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-215",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel pilote moto français fut champion du monde MotoGP en 2021 ?",
   "bonne": "Fabio Quartararo",
   "faux": [
    "Johann Zarco",
    "Christian Sarron",
    "Olivier Jacque"
   ],
   "explFaux": [
    "Il fut champion en Moto2.",
    "Il fut champion en 250.",
    "Il fut champion en 250."
   ],
   "orale": "C’est le premier Français sacré dans la catégorie reine.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-216",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sport pratiquait Eric Tabarly ?",
   "bonne": "La voile",
   "faux": [
    "L’alpinisme",
    "L’aviron",
    "La plongée"
   ],
   "explFaux": [
    "Ce n’est pas sa discipline.",
    "Ce n’est pas sa discipline.",
    "Ce n’est pas sa discipline."
   ],
   "orale": "Ses Pen Duick sont célèbres.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-217",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle course automobile d’endurance Jacky Ickx gagna-t-il six fois ?",
   "bonne": "Les 24 Heures du Mans",
   "faux": [
    "Le Grand Prix de Monaco",
    "Les 500 miles d’Indianapolis",
    "Le rallye Monte-Carlo"
   ],
   "explFaux": [
    "Il n’y a pas gagné six fois.",
    "Il n’y a pas gagné.",
    "Ce n’est pas une course d’endurance sur circuit."
   ],
   "orale": "Ickx est surnommé Monsieur Le Mans.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-218",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle décision de 1995 changea le marché des transferts de footballeurs en Europe ?",
   "bonne": "L’arrêt Bosman",
   "faux": [
    "La loi Evin",
    "Le fair-play financier",
    "La règle du hors-jeu"
   ],
   "explFaux": [
    "Elle concerne alcool et tabac.",
    "Il est plus tardif.",
    "C’est une règle de jeu."
   ],
   "orale": "La justice européenne libéra les joueurs en fin de contrat.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-219",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sport se pratique avec un « cesta », un long gant d’osier ?",
   "bonne": "La cesta punta",
   "faux": [
    "Le polo",
    "La crosse",
    "Le curling"
   ],
   "explFaux": [
    "Il utilise un maillet.",
    "Elle utilise une crosse à filet.",
    "Il utilise des pierres."
   ],
   "orale": "C’est une spécialité de la pelote basque.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-220",
   "theme": "TH_CLA_SPO",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel coureur marocain fut champion olympique du 1 500 m et 5 000 m en 2004 ?",
   "bonne": "Hicham El Guerrouj",
   "faux": [
    "Saïd Aouita",
    "Khalid Skah",
    "Soufiane El Bakkali"
   ],
   "explFaux": [
    "Son titre date de 1984.",
    "Il gagna le 10 000 m en 1992.",
    "Il court le steeple."
   ],
   "orale": "El Guerrouj réussit ce doublé à Athènes.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-221",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel coureur cycliste italien était surnommé le « campionissimo » ?",
   "bonne": "Fausto Coppi",
   "faux": [
    "Gino Bartali",
    "Felice Gimondi",
    "Marco Pantani"
   ],
   "explFaux": [
    "On le surnommait le Pieux.",
    "Il n’avait pas ce surnom.",
    "On le surnommait le Pirate."
   ],
   "orale": "Coppi gagna le Tour en 1949 et 1952.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-222",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier à gagner trois Tours de France consécutifs dans les années 1950 ?",
   "bonne": "Louison Bobet",
   "faux": [
    "Jacques Anquetil",
    "Fausto Coppi",
    "Charly Gaul"
   ],
   "explFaux": [
    "Sa série débuta en 1961.",
    "Il en gagna deux non consécutifs.",
    "Il en gagna un."
   ],
   "orale": "Bobet gagna en 1953, 1954 et 1955.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-223",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel rival d’Anquetil monta avec lui le puy de Dôme au coude à coude en 1964 ?",
   "bonne": "Raymond Poulidor",
   "faux": [
    "Roger Rivière",
    "Eddy Merckx",
    "Federico Bahamontes"
   ],
   "explFaux": [
    "Sa carrière s’arrêta en 1960.",
    "Il n’était pas encore au Tour.",
    "Le duel célèbre fut avec Poulidor."
   ],
   "orale": "La photo est restée dans les mémoires.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-224",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel patineur français fut champion du monde en 1965, puis présenta des spectacles ?",
   "bonne": "Alain Calmat",
   "faux": [
    "Patrick Péra",
    "Philippe Candeloro",
    "Brian Joubert"
   ],
   "explFaux": [
    "Il ne fut pas champion du monde.",
    "Il brilla dans les années 1990.",
    "Il brilla dans les années 2000."
   ],
   "orale": "Calmat devint ensuite chirurgien et ministre.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-225",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel Français gagna la descente des Jeux de 1960 à Squaw Valley ?",
   "bonne": "Jean Vuarnet",
   "faux": [
    "Jean-Claude Killy",
    "Guy Périllat",
    "Charles Bozon"
   ],
   "explFaux": [
    "Il brilla en 1968.",
    "Il ne gagna pas cette descente.",
    "Il fut médaillé en slalom."
   ],
   "orale": "Vuarnet donna ensuite son nom à des lunettes.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-226",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel sprinteur français égala le record du monde du 100 m en 10 s 0 en 1968 ?",
   "bonne": "Roger Bambuck",
   "faux": [
    "Michel Jazy",
    "Guy Drut",
    "Christophe Lemaitre"
   ],
   "explFaux": [
    "Il courait le demi-fond.",
    "Il courait les haies.",
    "Il est bien plus récent."
   ],
   "orale": "Bambuck devint secrétaire d’État aux Sports.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-227",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel coureur français de demi-fond fut vice-champion olympique du 1 500 m en 1960 ?",
   "bonne": "Michel Jazy",
   "faux": [
    "Alain Mimoun",
    "Michel Bernard",
    "Jules Ladoumègue"
   ],
   "explFaux": [
    "Il courait le marathon et le fond.",
    "Il ne fut pas médaillé.",
    "Sa carrière est antérieure."
   ],
   "orale": "Jazy était très populaire.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-228",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle athlète française fut championne olympique du 400 m à Mexico en 1968 ?",
   "bonne": "Colette Besson",
   "faux": [
    "Marie-José Pérec",
    "Micheline Ostermeyer",
    "Nicole Duclos"
   ],
   "explFaux": [
    "Elle gagna en 1992 et 1996.",
    "Elle gagna en 1948.",
    "Elle n’a pas été championne olympique."
   ],
   "orale": "Sa victoire surprit tout le monde.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-229",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle athlète et pianiste gagna le poids et le disque aux Jeux de 1948 ?",
   "bonne": "Micheline Ostermeyer",
   "faux": [
    "Colette Besson",
    "Fanny Blankers-Koen",
    "Suzanne Lenglen"
   ],
   "explFaux": [
    "Elle courait le 400 m.",
    "C’était une sprinteuse néerlandaise.",
    "Elle jouait au tennis."
   ],
   "orale": "Elle était aussi concertiste.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-230",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle championne de tennis française donna son nom à un court de Roland-Garros ?",
   "bonne": "Suzanne Lenglen",
   "faux": [
    "Françoise Dürr",
    "Amélie Mauresmo",
    "Mary Pierce"
   ],
   "explFaux": [
    "Elle n’a pas donné son nom à ce grand court.",
    "Elle est directrice du tournoi.",
    "Elle n’a pas de court à ce nom."
   ],
   "orale": "Lenglen domina les années 1920.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-231",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel footballeur français était surnommé le « Napoléon du football » dans les années 1950 ?",
   "bonne": "Raymond Kopa",
   "faux": [
    "Just Fontaine",
    "Michel Platini",
    "Roger Marche"
   ],
   "explFaux": [
    "Il était surtout buteur.",
    "Il est bien plus récent.",
    "Il était surnommé autrement."
   ],
   "orale": "Kopa gagna le Ballon d’or 1958.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-232",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel entraîneur fit vivre l’épopée des Verts dans les années 1970 ?",
   "bonne": "Robert Herbin",
   "faux": [
    "Albert Batteux",
    "Michel Hidalgo",
    "Guy Roux"
   ],
   "explFaux": [
    "Il dirigea avant lui et à Reims.",
    "Il était sélectionneur.",
    "Il entraînait Auxerre."
   ],
   "orale": "On le surnommait le Sphinx.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-233",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dirigeant français a créé la Coupe du monde de football ?",
   "bonne": "Jules Rimet",
   "faux": [
    "Pierre de Coubertin",
    "Henri Desgrange",
    "Gabriel Hanot"
   ],
   "explFaux": [
    "Il relança les Jeux olympiques.",
    "Il créa le Tour de France.",
    "Il contribua à la coupe d’Europe."
   ],
   "orale": "Le premier trophée portait son nom.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-234",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a créé le Tour de France en 1903 ?",
   "bonne": "Henri Desgrange",
   "faux": [
    "Jacques Goddet",
    "Jules Rimet",
    "Félix Lévitan"
   ],
   "explFaux": [
    "Il lui succéda plus tard.",
    "Il est lié au football.",
    "Il codirigea plus tard."
   ],
   "orale": "Il dirigeait le journal « L’Auto ».",
   "detail": ""
  },
  {
   "id": "CLA-SPO-235",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel coureur automobile argentin fut cinq fois champion du monde dans les années 1950 ?",
   "bonne": "Juan Manuel Fangio",
   "faux": [
    "Alberto Ascari",
    "Stirling Moss",
    "Jim Clark"
   ],
   "explFaux": [
    "Il était italien.",
    "Il n’a jamais été champion.",
    "Il brilla dans les années 1960."
   ],
   "orale": "Fangio est une légende.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-236",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel boxeur français, surnommé « l’homme à l’orchidée », fut champion du monde en 1920 ?",
   "bonne": "Georges Carpentier",
   "faux": [
    "Marcel Cerdan",
    "Alphonse Halimi",
    "Robert Villemain"
   ],
   "explFaux": [
    "Il fut champion en 1948.",
    "Il fut champion dans les années 1950.",
    "Il n’a pas ce surnom."
   ],
   "orale": "Carpentier affronta Dempsey en 1921.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-237",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel stade marseillais a un nom de vélodrome ?",
   "bonne": "Le stade Vélodrome",
   "faux": [
    "Le stade Gerland",
    "Le stade Bollaert",
    "Le stade Geoffroy-Guichard"
   ],
   "explFaux": [
    "Il est à Lyon.",
    "Il est à Lens.",
    "Il est à Saint-Étienne."
   ],
   "orale": "Il accueillait autrefois le cyclisme.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-238",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel stade est surnommé « le Chaudron » ?",
   "bonne": "Geoffroy-Guichard",
   "faux": [
    "Bollaert-Delelis",
    "La Beaujoire",
    "Auguste-Delaune"
   ],
   "explFaux": [
    "Il est à Lens et n’a pas ce surnom.",
    "Elle est à Nantes.",
    "Il est à Reims."
   ],
   "orale": "C’est l’antre des Verts.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-239",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "À la pétanque, qui doit avoir les pieds « tanqués » ?",
   "bonne": "Celui qui lance la boule",
   "faux": [
    "L’arbitre",
    "Les spectateurs",
    "Le cochonnet"
   ],
   "explFaux": [
    "Il observe.",
    "Ils ne jouent pas.",
    "C’est la petite cible."
   ],
   "orale": "Les pieds restent dans le cercle jusqu’à ce que la boule touche le sol.",
   "detail": ""
  },
  {
   "id": "CLA-SPO-240",
   "theme": "TH_CLA_SPO",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment dit-on quand une équipe de pétanque perd 13 à 0 ?",
   "bonne": "Être fanny",
   "faux": [
    "Faire carreau",
    "Pointer",
    "Tirer"
   ],
   "explFaux": [
    "C’est chasser une boule en prenant sa place.",
    "C’est approcher du but.",
    "C’est frapper une boule."
   ],
   "orale": "La tradition veut qu’on « embrasse Fanny ».",
   "detail": ""
  },
  {
   "id": "CLA-ART-001",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui a écrit les aventures du Petit Chaperon rouge dans un célèbre recueil français ?",
   "bonne": "Charles Perrault",
   "faux": [
    "Victor Hugo",
    "Molière",
    "Jules Verne"
   ],
   "explFaux": [
    "Il a écrit « Les Misérables ».",
    "Il a écrit des pièces de théâtre.",
    "Il a écrit des romans d’aventures."
   ],
   "orale": "Perrault a publié ce conte en 1697.",
   "detail": ""
  },
  {
   "id": "CLA-ART-002",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans le conte, qui veut manger les trois petits cochons ?",
   "bonne": "Le loup",
   "faux": [
    "Le renard",
    "L’ours",
    "Le lion"
   ],
   "explFaux": [
    "Ce n’est pas lui dans ce conte.",
    "Il est dans Boucle d’or.",
    "Il n’est pas dans ce conte."
   ],
   "orale": "Le loup souffle sur les maisons.",
   "detail": ""
  },
  {
   "id": "CLA-ART-003",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que perd Cendrillon en quittant le bal ?",
   "bonne": "Une pantoufle de verre",
   "faux": [
    "Son chapeau",
    "Son sac",
    "Une bague"
   ],
   "explFaux": [
    "Ce n’est pas l’objet du conte.",
    "Ce n’est pas l’objet du conte.",
    "La bague est dans Peau d’âne."
   ],
   "orale": "Le prince retrouve Cendrillon grâce à la pantoufle.",
   "detail": ""
  },
  {
   "id": "CLA-ART-004",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelles couleurs mélange-t-on pour obtenir du vert en peinture ?",
   "bonne": "Bleu et jaune",
   "faux": [
    "Rouge et jaune",
    "Rouge et bleu",
    "Noir et blanc"
   ],
   "explFaux": [
    "Cela donne de l’orange.",
    "Cela donne du violet.",
    "Cela donne du gris."
   ],
   "orale": "Le bleu et le jaune font du vert.",
   "detail": ""
  },
  {
   "id": "CLA-ART-005",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi un peintre étale-t-il la peinture ?",
   "bonne": "Un pinceau",
   "faux": [
    "Un marteau",
    "Une fourchette",
    "Une aiguille"
   ],
   "explFaux": [
    "Il sert à planter des clous.",
    "Elle sert à manger.",
    "Elle sert à coudre."
   ],
   "orale": "Le pinceau est l’outil classique du peintre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-006",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le petit garçon en bois dont le nez s’allonge ?",
   "bonne": "Pinocchio",
   "faux": [
    "Peter Pan",
    "Tom Pouce",
    "Aladin"
   ],
   "explFaux": [
    "Il ne grandit pas.",
    "Il est minuscule.",
    "Il a une lampe magique."
   ],
   "orale": "Son nez s’allonge quand il ment.",
   "detail": ""
  },
  {
   "id": "CLA-ART-007",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui est le héros qui ne veut pas grandir ?",
   "bonne": "Peter Pan",
   "faux": [
    "Pinocchio",
    "Mowgli",
    "Robinson"
   ],
   "explFaux": [
    "Il veut devenir un vrai garçon.",
    "Il vit dans la jungle.",
    "Il vit sur une île."
   ],
   "orale": "Peter Pan vit au Pays imaginaire.",
   "detail": ""
  },
  {
   "id": "CLA-ART-008",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel petit personnage porte le nom d’un doigt de la main ?",
   "bonne": "Le Petit Poucet",
   "faux": [
    "Boucle d’or",
    "Le Chat botté",
    "Barbe bleue"
   ],
   "explFaux": [
    "C’est une petite fille chez les ours.",
    "C’est un chat rusé.",
    "C’est un homme inquiétant."
   ],
   "orale": "Le Petit Poucet sème des cailloux.",
   "detail": ""
  },
  {
   "id": "CLA-ART-009",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel instrument a des touches blanches et noires ?",
   "bonne": "Le piano",
   "faux": [
    "Le violon",
    "La flûte",
    "Le tambour"
   ],
   "explFaux": [
    "Il a des cordes et un archet.",
    "Elle a des trous.",
    "On le frappe."
   ],
   "orale": "On joue du piano avec les doigts sur les touches.",
   "detail": ""
  },
  {
   "id": "CLA-ART-010",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est botté dans un célèbre conte ?",
   "bonne": "Le chat",
   "faux": [
    "Le chien",
    "Le coq",
    "La souris"
   ],
   "explFaux": [
    "Ce n’est pas le héros du conte.",
    "Ce n’est pas lui.",
    "Ce n’est pas elle."
   ],
   "orale": "Le Chat botté aide son maître.",
   "detail": ""
  },
  {
   "id": "CLA-ART-011",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Chez qui entre Boucle d’or ?",
   "bonne": "Les trois ours",
   "faux": [
    "Les sept nains",
    "La grand-mère",
    "L’ogre"
   ],
   "explFaux": [
    "C’est chez Blanche-Neige.",
    "C’est dans le Petit Chaperon rouge.",
    "C’est dans le Petit Poucet."
   ],
   "orale": "Elle goûte la soupe des trois ours.",
   "detail": ""
  },
  {
   "id": "CLA-ART-012",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel fruit empoisonné Blanche-Neige croque-t-elle ?",
   "bonne": "Une pomme",
   "faux": [
    "Une poire",
    "Une banane",
    "Une fraise"
   ],
   "explFaux": [
    "Ce n’est pas le fruit du conte.",
    "Ce n’est pas le fruit du conte.",
    "Ce n’est pas le fruit du conte."
   ],
   "orale": "La pomme est offerte par la reine déguisée.",
   "detail": ""
  },
  {
   "id": "CLA-ART-013",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle un livre qui raconte avec des dessins et des bulles ?",
   "bonne": "Une bande dessinée",
   "faux": [
    "Un dictionnaire",
    "Un annuaire",
    "Un atlas"
   ],
   "explFaux": [
    "Il explique les mots.",
    "Il donne des numéros.",
    "Il contient des cartes."
   ],
   "orale": "Dans les bulles, les personnages parlent.",
   "detail": ""
  },
  {
   "id": "CLA-ART-014",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel petit éléphant est roi dans des livres pour enfants ?",
   "bonne": "Babar",
   "faux": [
    "Dumbo",
    "Elmer",
    "Winnie"
   ],
   "explFaux": [
    "Il vole avec ses oreilles, mais n’est pas roi.",
    "C’est un éléphant multicolore.",
    "C’est un ourson."
   ],
   "orale": "Babar a été créé par Jean de Brunhoff.",
   "detail": ""
  },
  {
   "id": "CLA-ART-015",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le nom du chien de Tintin ?",
   "bonne": "Milou",
   "faux": [
    "Idéfix",
    "Rantanplan",
    "Pluto"
   ],
   "explFaux": [
    "C’est le chien d’Obélix.",
    "Il accompagne Lucky Luke.",
    "C’est un chien de dessin animé."
   ],
   "orale": "Milou est un fox-terrier blanc.",
   "detail": ""
  },
  {
   "id": "CLA-ART-016",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui est le meilleur ami d’Astérix ?",
   "bonne": "Obélix",
   "faux": [
    "Tintin",
    "Spirou",
    "Gaston"
   ],
   "explFaux": [
    "Il est d’une autre série.",
    "Il est d’une autre série.",
    "Il est d’une autre série."
   ],
   "orale": "Obélix est tombé dans la potion quand il était petit.",
   "detail": ""
  },
  {
   "id": "CLA-ART-017",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans la fable, quel animal va moins vite mais gagne la course ?",
   "bonne": "La tortue",
   "faux": [
    "Le lièvre",
    "La cigale",
    "Le corbeau"
   ],
   "explFaux": [
    "Il part trop tard.",
    "Elle chante dans une autre fable.",
    "Il a un fromage dans une autre fable."
   ],
   "orale": "Rien ne sert de courir : la tortue arrive la première.",
   "detail": ""
  },
  {
   "id": "CLA-ART-018",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Dans la fable, que tient le corbeau dans son bec ?",
   "bonne": "Un fromage",
   "faux": [
    "Un ver",
    "Une noix",
    "Une cerise"
   ],
   "explFaux": [
    "Ce n’est pas la fable.",
    "Ce n’est pas la fable.",
    "Ce n’est pas la fable."
   ],
   "orale": "Le renard le flatte pour le faire tomber.",
   "detail": ""
  },
  {
   "id": "CLA-ART-019",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la personne qui écrit des livres ?",
   "bonne": "Un auteur",
   "faux": [
    "Un sculpteur",
    "Un chanteur",
    "Un acteur"
   ],
   "explFaux": [
    "Il crée des statues.",
    "Il chante.",
    "Il joue un rôle."
   ],
   "orale": "L’auteur écrit l’histoire.",
   "detail": ""
  },
  {
   "id": "CLA-ART-020",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fabrique un sculpteur ?",
   "bonne": "Des statues",
   "faux": [
    "Des chansons",
    "Des films",
    "Des gâteaux"
   ],
   "explFaux": [
    "C’est le travail du compositeur.",
    "C’est le travail du cinéaste.",
    "C’est le travail du pâtissier."
   ],
   "orale": "Il taille ou modèle des formes.",
   "detail": ""
  },
  {
   "id": "CLA-ART-021",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a peint La Joconde ?",
   "bonne": "Léonard de Vinci",
   "faux": [
    "Michel-Ange",
    "Claude Monet",
    "Pablo Picasso"
   ],
   "explFaux": [
    "Il a peint la chapelle Sixtine.",
    "Il a peint les Nymphéas.",
    "Il a peint Guernica."
   ],
   "orale": "La Joconde est exposée au Louvre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-022",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel auteur a écrit « Vingt Mille Lieues sous les mers » ?",
   "bonne": "Jules Verne",
   "faux": [
    "Victor Hugo",
    "Alexandre Dumas",
    "Jack London"
   ],
   "explFaux": [
    "Il a écrit « Notre-Dame de Paris ».",
    "Il a écrit « Les Trois Mousquetaires ».",
    "Il a écrit « Croc-Blanc »."
   ],
   "orale": "Le capitaine Nemo commande le Nautilus.",
   "detail": ""
  },
  {
   "id": "CLA-ART-023",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a écrit « Harry Potter » ?",
   "bonne": "J. K. Rowling",
   "faux": [
    "Roald Dahl",
    "J. R. R. Tolkien",
    "C. S. Lewis"
   ],
   "explFaux": [
    "Il a écrit « Matilda ».",
    "Il a écrit « Le Hobbit ».",
    "Il a écrit « Narnia »."
   ],
   "orale": "Le premier tome est paru en 1997.",
   "detail": ""
  },
  {
   "id": "CLA-ART-024",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a écrit « Le Petit Prince » ?",
   "bonne": "Antoine de Saint-Exupéry",
   "faux": [
    "Marcel Pagnol",
    "Jean de La Fontaine",
    "Hergé"
   ],
   "explFaux": [
    "Il a écrit « La Gloire de mon père ».",
    "Il a écrit des fables.",
    "Il a créé Tintin."
   ],
   "orale": "Saint-Exupéry était aussi aviateur.",
   "detail": ""
  },
  {
   "id": "CLA-ART-025",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a écrit les célèbres fables avec la cigale et la fourmi ?",
   "bonne": "Jean de La Fontaine",
   "faux": [
    "Charles Perrault",
    "Molière",
    "Jacques Prévert"
   ],
   "explFaux": [
    "Il a écrit des contes.",
    "Il a écrit des comédies.",
    "Il est un poète du 20e siècle."
   ],
   "orale": "La Fontaine s’est inspiré notamment d’Ésope.",
   "detail": ""
  },
  {
   "id": "CLA-ART-026",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel dramaturge a écrit « Roméo et Juliette » ?",
   "bonne": "William Shakespeare",
   "faux": [
    "Molière",
    "Racine",
    "Victor Hugo"
   ],
   "explFaux": [
    "Il a écrit « L’Avare ».",
    "Il a écrit « Phèdre ».",
    "Il a écrit « Hernani »."
   ],
   "orale": "La pièce se déroule à Vérone.",
   "detail": ""
  },
  {
   "id": "CLA-ART-027",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel musée parisien abrite La Joconde ?",
   "bonne": "Le Louvre",
   "faux": [
    "Le musée d’Orsay",
    "Le Centre Pompidou",
    "Le musée Rodin"
   ],
   "explFaux": [
    "Il expose surtout le 19e siècle.",
    "Il expose l’art moderne et contemporain.",
    "Il expose des sculptures de Rodin."
   ],
   "orale": "Le Louvre est un ancien palais royal.",
   "detail": ""
  },
  {
   "id": "CLA-ART-028",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel personnage de Victor Hugo est le sonneur de Notre-Dame ?",
   "bonne": "Quasimodo",
   "faux": [
    "Jean Valjean",
    "Gavroche",
    "Javert"
   ],
   "explFaux": [
    "C’est le héros des « Misérables ».",
    "C’est un gamin de Paris.",
    "C’est un policier."
   ],
   "orale": "Quasimodo aime Esmeralda.",
   "detail": ""
  },
  {
   "id": "CLA-ART-029",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a créé Tintin ?",
   "bonne": "Hergé",
   "faux": [
    "Uderzo",
    "Franquin",
    "Morris"
   ],
   "explFaux": [
    "Il a dessiné Astérix.",
    "Il a créé Gaston Lagaffe.",
    "Il a créé Lucky Luke."
   ],
   "orale": "Hergé était belge.",
   "detail": ""
  },
  {
   "id": "CLA-ART-030",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Charlie et la chocolaterie » ?",
   "bonne": "Roald Dahl",
   "faux": [
    "J. K. Rowling",
    "Lewis Carroll",
    "Mark Twain"
   ],
   "explFaux": [
    "Elle a écrit Harry Potter.",
    "Il a écrit Alice.",
    "Il a écrit Tom Sawyer."
   ],
   "orale": "Willy Wonka dirige la chocolaterie.",
   "detail": ""
  },
  {
   "id": "CLA-ART-031",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel peintre néerlandais a peint des tournesols ?",
   "bonne": "Vincent van Gogh",
   "faux": [
    "Rembrandt",
    "Vermeer",
    "Mondrian"
   ],
   "explFaux": [
    "Il est célèbre pour « La Ronde de nuit ».",
    "Il a peint « La Jeune Fille à la perle ».",
    "Il est connu pour ses carrés colorés."
   ],
   "orale": "Van Gogh a peint plusieurs versions des tournesols.",
   "detail": ""
  },
  {
   "id": "CLA-ART-032",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle jeune fille suit un lapin blanc au pays des merveilles ?",
   "bonne": "Alice",
   "faux": [
    "Sophie",
    "Matilda",
    "Heidi"
   ],
   "explFaux": [
    "Elle est l’héroïne de la comtesse de Ségur.",
    "Elle est l’héroïne de Roald Dahl.",
    "Elle vit dans les Alpes."
   ],
   "orale": "Alice est née sous la plume de Lewis Carroll.",
   "detail": ""
  },
  {
   "id": "CLA-ART-033",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de cordes a un violon ?",
   "bonne": "Quatre",
   "faux": [
    "Six",
    "Deux",
    "Douze"
   ],
   "explFaux": [
    "C’est la guitare classique.",
    "C’est trop peu.",
    "Certaines guitares en ont douze."
   ],
   "orale": "Le violon a quatre cordes.",
   "detail": ""
  },
  {
   "id": "CLA-ART-034",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Les Trois Mousquetaires » ?",
   "bonne": "Alexandre Dumas",
   "faux": [
    "Jules Verne",
    "Émile Zola",
    "Honoré de Balzac"
   ],
   "explFaux": [
    "Il a écrit « Michel Strogoff ».",
    "Il a écrit « Germinal ».",
    "Il a écrit « La Comédie humaine »."
   ],
   "orale": "D’Artagnan rejoint Athos, Porthos et Aramis.",
   "detail": ""
  },
  {
   "id": "CLA-ART-035",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on un tableau où un artiste se peint lui-même ?",
   "bonne": "Un autoportrait",
   "faux": [
    "Une nature morte",
    "Un paysage",
    "Une fresque"
   ],
   "explFaux": [
    "Elle représente des objets.",
    "Il représente un lieu.",
    "Elle est peinte sur un mur."
   ],
   "orale": "Auto veut dire soi-même.",
   "detail": ""
  },
  {
   "id": "CLA-ART-036",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel dessinateur a créé Astérix avec le scénariste René Goscinny ?",
   "bonne": "Albert Uderzo",
   "faux": [
    "Hergé",
    "Peyo",
    "Zep"
   ],
   "explFaux": [
    "Il a créé Tintin.",
    "Il a créé les Schtroumpfs.",
    "Il a créé Titeuf."
   ],
   "orale": "Astérix est né en 1959.",
   "detail": ""
  },
  {
   "id": "CLA-ART-037",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a créé les Schtroumpfs ?",
   "bonne": "Peyo",
   "faux": [
    "Franquin",
    "Roba",
    "Tibet"
   ],
   "explFaux": [
    "Il a créé le Marsupilami.",
    "Il a créé Boule et Bill.",
    "Il a dessiné Ric Hochet."
   ],
   "orale": "Les Schtroumpfs sont nés en Belgique.",
   "detail": ""
  },
  {
   "id": "CLA-ART-038",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle héroïne de la comtesse de Ségur fait souvent des bêtises ?",
   "bonne": "Sophie",
   "faux": [
    "Cosette",
    "Fifi",
    "Zazie"
   ],
   "explFaux": [
    "Elle est dans « Les Misérables ».",
    "Elle est d’Astrid Lindgren.",
    "Elle est de Raymond Queneau."
   ],
   "orale": "« Les Malheurs de Sophie » date de 1858.",
   "detail": ""
  },
  {
   "id": "CLA-ART-039",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Matilda » ?",
   "bonne": "Roald Dahl",
   "faux": [
    "Daniel Pennac",
    "E. B. White",
    "Tove Jansson"
   ],
   "explFaux": [
    "Il a écrit « Kamo ».",
    "Il a écrit « La Toile de Charlotte ».",
    "Elle a créé les Moumines."
   ],
   "orale": "Matilda adore lire.",
   "detail": ""
  },
  {
   "id": "CLA-ART-040",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on un poème de quatorze vers ?",
   "bonne": "Un sonnet",
   "faux": [
    "Un haïku",
    "Une ballade",
    "Une fable"
   ],
   "explFaux": [
    "C’est un poème très court japonais.",
    "Sa structure est différente.",
    "C’est un court récit avec une morale."
   ],
   "orale": "Le sonnet compte deux quatrains et deux tercets.",
   "detail": ""
  },
  {
   "id": "CLA-ART-041",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Les Misérables » ?",
   "bonne": "Victor Hugo",
   "faux": [
    "Émile Zola",
    "Gustave Flaubert",
    "Stendhal"
   ],
   "explFaux": [
    "Il a écrit « Germinal ».",
    "Il a écrit « Madame Bovary ».",
    "Il a écrit « Le Rouge et le Noir »."
   ],
   "orale": "Le roman a paru en 1862.",
   "detail": ""
  },
  {
   "id": "CLA-ART-042",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel peintre espagnol a réalisé « Guernica » ?",
   "bonne": "Pablo Picasso",
   "faux": [
    "Salvador Dalí",
    "Joan Miró",
    "Francisco Goya"
   ],
   "explFaux": [
    "Il est connu pour ses montres molles.",
    "Ce n’est pas son tableau.",
    "Il vécut bien avant."
   ],
   "orale": "L’œuvre répond au bombardement de 1937.",
   "detail": ""
  },
  {
   "id": "CLA-ART-043",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel dramaturge a écrit « L’Avare » ?",
   "bonne": "Molière",
   "faux": [
    "Racine",
    "Corneille",
    "Marivaux"
   ],
   "explFaux": [
    "Il est surtout connu pour ses tragédies.",
    "Il a écrit « Le Cid ».",
    "Il a écrit « Le Jeu de l’amour et du hasard »."
   ],
   "orale": "Harpagon est obsédé par sa cassette.",
   "detail": ""
  },
  {
   "id": "CLA-ART-044",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel roman d’Albert Camus commence avec la mort de la mère du narrateur ?",
   "bonne": "L’Étranger",
   "faux": [
    "La Peste",
    "La Chute",
    "Le Premier Homme"
   ],
   "explFaux": [
    "Elle raconte une épidémie à Oran.",
    "C’est une confession à Amsterdam.",
    "C’est un roman inachevé."
   ],
   "orale": "Meursault en est le narrateur.",
   "detail": ""
  },
  {
   "id": "CLA-ART-045",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « 1984 » ?",
   "bonne": "George Orwell",
   "faux": [
    "Aldous Huxley",
    "Ray Bradbury",
    "H. G. Wells"
   ],
   "explFaux": [
    "Il a écrit « Le Meilleur des mondes ».",
    "Il a écrit « Fahrenheit 451 ».",
    "Il a écrit « La Guerre des mondes »."
   ],
   "orale": "Big Brother surveille tout.",
   "detail": ""
  },
  {
   "id": "CLA-ART-046",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel sculpteur français a créé « Le Penseur » ?",
   "bonne": "Auguste Rodin",
   "faux": [
    "Camille Claudel",
    "Aristide Maillol",
    "Bartholdi"
   ],
   "explFaux": [
    "Elle a créé « La Valse ».",
    "Il n’a pas créé cette œuvre.",
    "Il a créé la statue de la Liberté."
   ],
   "orale": "Le Penseur est visible au musée Rodin.",
   "detail": ""
  },
  {
   "id": "CLA-ART-047",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "À quel courant appartient Claude Monet ?",
   "bonne": "L’impressionnisme",
   "faux": [
    "Le cubisme",
    "Le surréalisme",
    "Le romantisme"
   ],
   "explFaux": [
    "Il est associé à Picasso et Braque.",
    "Il est associé à Dalí et Magritte.",
    "Il est associé à Delacroix."
   ],
   "orale": "Son tableau « Impression, soleil levant » a donné le nom.",
   "detail": ""
  },
  {
   "id": "CLA-ART-048",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Germinal » ?",
   "bonne": "Émile Zola",
   "faux": [
    "Guy de Maupassant",
    "Victor Hugo",
    "Balzac"
   ],
   "explFaux": [
    "Il a écrit « Bel-Ami ».",
    "Il n’a pas écrit ce roman.",
    "Il est mort avant."
   ],
   "orale": "Le roman se déroule chez des mineurs.",
   "detail": ""
  },
  {
   "id": "CLA-ART-049",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui est l’auteur du « Seigneur des anneaux » ?",
   "bonne": "J. R. R. Tolkien",
   "faux": [
    "C. S. Lewis",
    "George R. R. Martin",
    "Philip Pullman"
   ],
   "explFaux": [
    "Il a écrit « Narnia ».",
    "Il a écrit « Le Trône de fer ».",
    "Il a écrit « À la croisée des mondes »."
   ],
   "orale": "Tolkien était professeur à Oxford.",
   "detail": ""
  },
  {
   "id": "CLA-ART-050",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel compositeur, devenu sourd, a écrit une célèbre Neuvième Symphonie ?",
   "bonne": "Beethoven",
   "faux": [
    "Mozart",
    "Bach",
    "Chopin"
   ],
   "explFaux": [
    "Il n’était pas sourd.",
    "Il n’a pas écrit de symphonies.",
    "Il a surtout écrit pour le piano."
   ],
   "orale": "L’Ode à la joie en fait partie.",
   "detail": ""
  },
  {
   "id": "CLA-ART-051",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel peintre belge a écrit « Ceci n’est pas une pipe » sur un tableau ?",
   "bonne": "René Magritte",
   "faux": [
    "Paul Delvaux",
    "James Ensor",
    "Salvador Dalí"
   ],
   "explFaux": [
    "Il n’a pas peint cette œuvre.",
    "Il est connu pour ses masques.",
    "Il est espagnol."
   ],
   "orale": "Le tableau joue sur l’image et la réalité.",
   "detail": ""
  },
  {
   "id": "CLA-ART-052",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Le Cid » ?",
   "bonne": "Pierre Corneille",
   "faux": [
    "Jean Racine",
    "Molière",
    "Beaumarchais"
   ],
   "explFaux": [
    "Il a écrit « Andromaque ».",
    "Il a écrit surtout des comédies.",
    "Il a écrit « Le Mariage de Figaro »."
   ],
   "orale": "La pièce date de 1637.",
   "detail": ""
  },
  {
   "id": "CLA-ART-053",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel poète a écrit le recueil « Les Fleurs du mal » ?",
   "bonne": "Charles Baudelaire",
   "faux": [
    "Paul Verlaine",
    "Arthur Rimbaud",
    "Alphonse de Lamartine"
   ],
   "explFaux": [
    "Il a écrit « Romances sans paroles ».",
    "Il a écrit « Une saison en enfer ».",
    "Il a écrit « Méditations poétiques »."
   ],
   "orale": "Le recueil a paru en 1857.",
   "detail": ""
  },
  {
   "id": "CLA-ART-054",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel architecte a marqué Barcelone avec la Sagrada Família ?",
   "bonne": "Antoni Gaudí",
   "faux": [
    "Le Corbusier",
    "Frank Gehry",
    "Jean Nouvel"
   ],
   "explFaux": [
    "Il est connu pour la Cité radieuse.",
    "Il a conçu le Guggenheim de Bilbao.",
    "Il a conçu l’Institut du monde arabe."
   ],
   "orale": "Gaudí a travaillé des décennies sur cette basilique.",
   "detail": ""
  },
  {
   "id": "CLA-ART-055",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Frankenstein » ?",
   "bonne": "Mary Shelley",
   "faux": [
    "Bram Stoker",
    "Edgar Allan Poe",
    "Jane Austen"
   ],
   "explFaux": [
    "Il a écrit « Dracula ».",
    "Il a écrit des nouvelles fantastiques.",
    "Elle a écrit « Orgueil et Préjugés »."
   ],
   "orale": "Le roman a paru en 1818.",
   "detail": ""
  },
  {
   "id": "CLA-ART-056",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel personnage mène l’enquête chez Arthur Conan Doyle ?",
   "bonne": "Sherlock Holmes",
   "faux": [
    "Hercule Poirot",
    "Arsène Lupin",
    "Maigret"
   ],
   "explFaux": [
    "Il vient d’Agatha Christie.",
    "C’est un gentleman cambrioleur.",
    "Il vient de Simenon."
   ],
   "orale": "Holmes habite au 221B Baker Street.",
   "detail": ""
  },
  {
   "id": "CLA-ART-057",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a créé Arsène Lupin ?",
   "bonne": "Maurice Leblanc",
   "faux": [
    "Gaston Leroux",
    "Georges Simenon",
    "Eugène Sue"
   ],
   "explFaux": [
    "Il a créé Rouletabille.",
    "Il a créé Maigret.",
    "Il a écrit « Les Mystères de Paris »."
   ],
   "orale": "Le personnage est né au début du 20e siècle.",
   "detail": ""
  },
  {
   "id": "CLA-ART-058",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans la mythologie grecque illustrée par l’art, qui porte le ciel sur ses épaules ?",
   "bonne": "Atlas",
   "faux": [
    "Hercule",
    "Zeus",
    "Hermès"
   ],
   "explFaux": [
    "Il le porta brièvement dans un mythe.",
    "Il règne sur les dieux.",
    "C’est le messager."
   ],
   "orale": "Atlas a été condamné par Zeus.",
   "detail": ""
  },
  {
   "id": "CLA-ART-059",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on une peinture faite sur un enduit frais ?",
   "bonne": "Une fresque",
   "faux": [
    "Une aquarelle",
    "Une gravure",
    "Un pastel"
   ],
   "explFaux": [
    "Elle se fait sur papier avec de l’eau.",
    "Elle consiste à inciser un support.",
    "Il utilise des bâtonnets de couleur."
   ],
   "orale": "Fresco signifie frais en italien.",
   "detail": ""
  },
  {
   "id": "CLA-ART-060",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel roman de Saint-Exupéry raconte un vol de nuit ?",
   "bonne": "Vol de nuit",
   "faux": [
    "Terre des hommes",
    "Citadelle",
    "La Condition humaine"
   ],
   "explFaux": [
    "C’est un recueil de souvenirs.",
    "C’est une œuvre posthume.",
    "C’est un roman de Malraux."
   ],
   "orale": "Ce roman a obtenu le prix Femina en 1931.",
   "detail": ""
  },
  {
   "id": "CLA-ART-061",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Madame Bovary » ?",
   "bonne": "Gustave Flaubert",
   "faux": [
    "Balzac",
    "Maupassant",
    "Zola"
   ],
   "explFaux": [
    "Il est mort avant sa parution.",
    "Il fut un disciple de Flaubert.",
    "Il a écrit « Nana »."
   ],
   "orale": "Emma Bovary rêve d’une autre vie.",
   "detail": ""
  },
  {
   "id": "CLA-ART-062",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel écrivain japonais est l’auteur de « Kafka sur le rivage » ?",
   "bonne": "Haruki Murakami",
   "faux": [
    "Yukio Mishima",
    "Kazuo Ishiguro",
    "Kenzaburo Oe"
   ],
   "explFaux": [
    "Il a écrit « Le Pavillon d’or ».",
    "Il écrit en anglais.",
    "Ce n’est pas son roman."
   ],
   "orale": "Murakami est très lu dans le monde.",
   "detail": ""
  },
  {
   "id": "CLA-ART-063",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Servante écarlate » ?",
   "bonne": "Margaret Atwood",
   "faux": [
    "Toni Morrison",
    "Ursula K. Le Guin",
    "Virginia Woolf"
   ],
   "explFaux": [
    "Elle a écrit « Beloved ».",
    "Elle a écrit « Terremer ».",
    "Elle est morte en 1941."
   ],
   "orale": "Le roman a paru en 1985.",
   "detail": ""
  },
  {
   "id": "CLA-ART-064",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle autrice française a reçu le prix Nobel de littérature en 2022 ?",
   "bonne": "Annie Ernaux",
   "faux": [
    "Marguerite Duras",
    "Maryse Condé",
    "Amélie Nothomb"
   ],
   "explFaux": [
    "Elle est morte en 1996.",
    "Elle n’a pas reçu ce Nobel.",
    "Elle est belge et non lauréate."
   ],
   "orale": "Ernaux explore la mémoire personnelle et sociale.",
   "detail": ""
  },
  {
   "id": "CLA-ART-065",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel artiste de rue anonyme est célèbre pour ses pochoirs, dont la fillette au ballon ?",
   "bonne": "Banksy",
   "faux": [
    "JR",
    "Invader",
    "Keith Haring"
   ],
   "explFaux": [
    "Il est connu pour ses photos géantes.",
    "Il pose des mosaïques.",
    "Il dessinait des silhouettes et n’était pas anonyme."
   ],
   "orale": "Une de ses toiles s’est autodétruite en vente.",
   "detail": ""
  },
  {
   "id": "CLA-ART-066",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle artiste mexicaine est célèbre pour ses autoportraits ?",
   "bonne": "Frida Kahlo",
   "faux": [
    "Diego Rivera",
    "Tamara de Lempicka",
    "Niki de Saint Phalle"
   ],
   "explFaux": [
    "Il était son mari et peignait des fresques.",
    "Elle était d’origine polonaise.",
    "Elle est franco-américaine."
   ],
   "orale": "Kahlo a peint sa vie et ses douleurs.",
   "detail": ""
  },
  {
   "id": "CLA-ART-067",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel roman de Gabriel García Márquez raconte la famille Buendía ?",
   "bonne": "Cent Ans de solitude",
   "faux": [
    "L’Amour aux temps du choléra",
    "Pedro Páramo",
    "La Maison aux esprits"
   ],
   "explFaux": [
    "Il suit d’autres personnages.",
    "Il est de Juan Rulfo.",
    "Il est d’Isabel Allende."
   ],
   "orale": "L’histoire se déroule à Macondo.",
   "detail": ""
  },
  {
   "id": "CLA-ART-068",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « L’Écume des jours » ?",
   "bonne": "Boris Vian",
   "faux": [
    "Raymond Queneau",
    "Jacques Prévert",
    "Jean-Paul Sartre"
   ],
   "explFaux": [
    "Il a écrit « Zazie dans le métro ».",
    "Il a écrit « Paroles ».",
    "Il a écrit « La Nausée »."
   ],
   "orale": "Un nénuphar pousse dans le poumon de Chloé.",
   "detail": ""
  },
  {
   "id": "CLA-ART-069",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle autrice a écrit « Le Deuxième Sexe » ?",
   "bonne": "Simone de Beauvoir",
   "faux": [
    "Simone Weil",
    "Colette",
    "George Sand"
   ],
   "explFaux": [
    "Elle a écrit « L’Enracinement ».",
    "Elle a écrit « Claudine ».",
    "Elle vécut au 19e siècle."
   ],
   "orale": "L’essai a paru en 1949.",
   "detail": ""
  },
  {
   "id": "CLA-ART-070",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel mangaka a créé « One Piece » ?",
   "bonne": "Eiichiro Oda",
   "faux": [
    "Akira Toriyama",
    "Masashi Kishimoto",
    "Hajime Isayama"
   ],
   "explFaux": [
    "Il a créé « Dragon Ball ».",
    "Il a créé « Naruto ».",
    "Il a créé « L’Attaque des Titans »."
   ],
   "orale": "Luffy rêve de devenir le roi des pirates.",
   "detail": ""
  },
  {
   "id": "CLA-ART-071",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel auteur a imaginé la série « Le Trône de fer » ?",
   "bonne": "George R. R. Martin",
   "faux": [
    "J. R. R. Tolkien",
    "Robin Hobb",
    "Andrzej Sapkowski"
   ],
   "explFaux": [
    "Il a écrit le Seigneur des anneaux.",
    "Elle a écrit « L’Assassin royal ».",
    "Il a écrit « Le Sorceleur »."
   ],
   "orale": "La série télé « Game of Thrones » en est tirée.",
   "detail": ""
  },
  {
   "id": "CLA-ART-072",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel artiste américain est associé aux boîtes de soupe Campbell ?",
   "bonne": "Andy Warhol",
   "faux": [
    "Roy Lichtenstein",
    "Jackson Pollock",
    "Jean-Michel Basquiat"
   ],
   "explFaux": [
    "Il s’inspirait de la bande dessinée.",
    "Il pratiquait le dripping.",
    "Il est connu pour un style proche du graffiti."
   ],
   "orale": "Warhol est une figure du pop art.",
   "detail": ""
  },
  {
   "id": "CLA-ART-073",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Bonjour tristesse » ?",
   "bonne": "Françoise Sagan",
   "faux": [
    "Marguerite Yourcenar",
    "Marguerite Duras",
    "Nathalie Sarraute"
   ],
   "explFaux": [
    "Elle a écrit « Mémoires d’Hadrien ».",
    "Elle a écrit « L’Amant ».",
    "Elle a écrit « Enfance »."
   ],
   "orale": "Sagan avait 18 ans à la parution.",
   "detail": ""
  },
  {
   "id": "CLA-ART-074",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel architecte sino-américain a conçu la pyramide du Louvre ?",
   "bonne": "Ieoh Ming Pei",
   "faux": [
    "Renzo Piano",
    "Norman Foster",
    "Zaha Hadid"
   ],
   "explFaux": [
    "Il a cosigné le Centre Pompidou.",
    "Il a conçu le viaduc de Millau avec des ingénieurs.",
    "Elle n’a pas conçu la pyramide."
   ],
   "orale": "La pyramide fut inaugurée en 1989.",
   "detail": ""
  },
  {
   "id": "CLA-ART-075",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel écrivain tchèque de langue allemande a écrit « La Métamorphose » ?",
   "bonne": "Franz Kafka",
   "faux": [
    "Stefan Zweig",
    "Milan Kundera",
    "Thomas Mann"
   ],
   "explFaux": [
    "Il était autrichien.",
    "Il a écrit bien plus tard.",
    "Il était allemand."
   ],
   "orale": "Gregor Samsa se réveille transformé en insecte.",
   "detail": ""
  },
  {
   "id": "CLA-ART-076",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a peint « La Jeune Fille à la perle » ?",
   "bonne": "Vermeer",
   "faux": [
    "Rembrandt",
    "Rubens",
    "Van Eyck"
   ],
   "explFaux": [
    "Ce n’est pas son tableau.",
    "C’est un maître flamand au style différent.",
    "Il vécut deux siècles plus tôt."
   ],
   "orale": "Le tableau est conservé à La Haye.",
   "detail": ""
  },
  {
   "id": "CLA-ART-077",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel roman de Patrick Süskind suit un meurtrier au nez exceptionnel ?",
   "bonne": "Le Parfum",
   "faux": [
    "Le Nom de la rose",
    "L’Alchimiste",
    "Le Liseur"
   ],
   "explFaux": [
    "Il est d’Umberto Eco.",
    "Il est de Paulo Coelho.",
    "Il est de Bernhard Schlink."
   ],
   "orale": "Jean-Baptiste Grenouille en est le héros.",
   "detail": ""
  },
  {
   "id": "CLA-ART-078",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle autrice britannique a écrit « Orgueil et Préjugés » ?",
   "bonne": "Jane Austen",
   "faux": [
    "Charlotte Brontë",
    "Emily Brontë",
    "George Eliot"
   ],
   "explFaux": [
    "Elle a écrit « Jane Eyre ».",
    "Elle a écrit « Les Hauts de Hurlevent ».",
    "Elle a écrit « Middlemarch »."
   ],
   "orale": "Elizabeth Bennet en est l’héroïne.",
   "detail": ""
  },
  {
   "id": "CLA-ART-079",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui a chorégraphié le célèbre « Boléro » de 1961 sur la musique de Ravel ?",
   "bonne": "Maurice Béjart",
   "faux": [
    "Roland Petit",
    "Pina Bausch",
    "Marius Petipa"
   ],
   "explFaux": [
    "Il n’a pas signé cette version.",
    "Elle est connue pour le Tanztheater.",
    "Il est mort en 1910."
   ],
   "orale": "Jorge Donn en fut un interprète célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-080",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel auteur a créé le détective privé Nestor Burma ?",
   "bonne": "Léo Malet",
   "faux": [
    "Jean-Patrick Manchette",
    "Frédéric Dard",
    "Daniel Pennac"
   ],
   "explFaux": [
    "Il est connu pour le néo-polar.",
    "Il a créé San-Antonio.",
    "Il a créé Benjamin Malaussène."
   ],
   "orale": "Tardi a adapté Burma en bande dessinée.",
   "detail": ""
  },
  {
   "id": "CLA-ART-081",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « À la recherche du temps perdu » ?",
   "bonne": "Marcel Proust",
   "faux": [
    "André Gide",
    "Romain Rolland",
    "Roger Martin du Gard"
   ],
   "explFaux": [
    "Il a écrit « Les Faux-Monnayeurs ».",
    "Il a écrit « Jean-Christophe ».",
    "Il a écrit « Les Thibault »."
   ],
   "orale": "La madeleine y est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-082",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel peintre a réalisé « La Liberté guidant le peuple » ?",
   "bonne": "Eugène Delacroix",
   "faux": [
    "Théodore Géricault",
    "Jacques-Louis David",
    "Gustave Courbet"
   ],
   "explFaux": [
    "Il a peint « Le Radeau de la Méduse ».",
    "Il a peint « Le Sacre de Napoléon ».",
    "Il a peint « Un enterrement à Ornans »."
   ],
   "orale": "Le tableau évoque juillet 1830.",
   "detail": ""
  },
  {
   "id": "CLA-ART-083",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel écrivain a signé « Voyage au bout de la nuit » ?",
   "bonne": "Louis-Ferdinand Céline",
   "faux": [
    "André Malraux",
    "Jean Giono",
    "François Mauriac"
   ],
   "explFaux": [
    "Il a écrit « La Condition humaine ».",
    "Il a écrit « Regain ».",
    "Il a écrit « Thérèse Desqueyroux »."
   ],
   "orale": "Le roman a paru en 1932.",
   "detail": ""
  },
  {
   "id": "CLA-ART-084",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle femme de lettres fut la première élue à l’Académie française ?",
   "bonne": "Marguerite Yourcenar",
   "faux": [
    "Colette",
    "Simone de Beauvoir",
    "Jacqueline de Romilly"
   ],
   "explFaux": [
    "Elle a présidé l’académie Goncourt.",
    "Elle n’y a pas siégé.",
    "Elle fut la deuxième."
   ],
   "orale": "Elle fut élue en 1980.",
   "detail": ""
  },
  {
   "id": "CLA-ART-085",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a composé « La Flûte enchantée » ?",
   "bonne": "Mozart",
   "faux": [
    "Haydn",
    "Rossini",
    "Verdi"
   ],
   "explFaux": [
    "Ce n’est pas son opéra.",
    "Il a composé « Le Barbier de Séville ».",
    "Il a composé « La Traviata »."
   ],
   "orale": "L’opéra date de 1791.",
   "detail": ""
  },
  {
   "id": "CLA-ART-086",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel compositeur italien a écrit « Les Quatre Saisons » ?",
   "bonne": "Vivaldi",
   "faux": [
    "Verdi",
    "Puccini",
    "Rossini"
   ],
   "explFaux": [
    "Il est un compositeur d’opéras du 19e siècle.",
    "Il a écrit « La Bohème ».",
    "Il a écrit « Guillaume Tell »."
   ],
   "orale": "Ce sont quatre concertos pour violon.",
   "detail": ""
  },
  {
   "id": "CLA-ART-087",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Le Rouge et le Noir » ?",
   "bonne": "Stendhal",
   "faux": [
    "Balzac",
    "Flaubert",
    "Chateaubriand"
   ],
   "explFaux": [
    "Il a écrit « Le Père Goriot ».",
    "Il a écrit « Salammbô ».",
    "Il a écrit « Atala »."
   ],
   "orale": "Julien Sorel en est le héros.",
   "detail": ""
  },
  {
   "id": "CLA-ART-088",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville se trouve le musée du Prado ?",
   "bonne": "Madrid",
   "faux": [
    "Barcelone",
    "Florence",
    "Lisbonne"
   ],
   "explFaux": [
    "Elle a le musée Picasso.",
    "Elle a la galerie des Offices.",
    "Elle a d’autres grands musées."
   ],
   "orale": "Le Prado conserve « Les Ménines ».",
   "detail": ""
  },
  {
   "id": "CLA-ART-089",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a peint « Les Ménines » ?",
   "bonne": "Vélasquez",
   "faux": [
    "Goya",
    "El Greco",
    "Murillo"
   ],
   "explFaux": [
    "Il vécut plus tard.",
    "Il travailla à Tolède avant.",
    "Ce n’est pas son tableau."
   ],
   "orale": "La toile date de 1656.",
   "detail": ""
  },
  {
   "id": "CLA-ART-090",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel écrivain russe a écrit « Guerre et Paix » ?",
   "bonne": "Léon Tolstoï",
   "faux": [
    "Dostoïevski",
    "Tchekhov",
    "Tourgueniev"
   ],
   "explFaux": [
    "Il a écrit « Crime et Châtiment ».",
    "Il est surtout connu pour ses nouvelles et son théâtre.",
    "Il a écrit « Pères et Fils »."
   ],
   "orale": "Le roman se déroule au temps des guerres napoléoniennes.",
   "detail": ""
  },
  {
   "id": "CLA-ART-091",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Don Quichotte » ?",
   "bonne": "Cervantès",
   "faux": [
    "Lope de Vega",
    "Calderón",
    "Garcia Lorca"
   ],
   "explFaux": [
    "C’est un grand dramaturge espagnol.",
    "Il a écrit « La vie est un songe ».",
    "Il vécut au 20e siècle."
   ],
   "orale": "La première partie a paru en 1605.",
   "detail": ""
  },
  {
   "id": "CLA-ART-092",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel artiste a peint le plafond de la chapelle Sixtine ?",
   "bonne": "Michel-Ange",
   "faux": [
    "Raphaël",
    "Botticelli",
    "Le Caravage"
   ],
   "explFaux": [
    "Il a décoré d’autres salles du Vatican.",
    "Il a peint des fresques sur les murs.",
    "Il vécut après."
   ],
   "orale": "Il y travailla de 1508 à 1512.",
   "detail": ""
  },
  {
   "id": "CLA-ART-093",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel auteur irlandais a écrit « En attendant Godot » en français ?",
   "bonne": "Samuel Beckett",
   "faux": [
    "Eugène Ionesco",
    "James Joyce",
    "Oscar Wilde"
   ],
   "explFaux": [
    "Il est d’origine roumaine.",
    "Il a écrit « Ulysse ».",
    "Il est mort en 1900."
   ],
   "orale": "La pièce fut créée en 1953.",
   "detail": ""
  },
  {
   "id": "CLA-ART-094",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Cantatrice chauve » ?",
   "bonne": "Eugène Ionesco",
   "faux": [
    "Beckett",
    "Jean Genet",
    "Jean Anouilh"
   ],
   "explFaux": [
    "Il a écrit « Fin de partie ».",
    "Il a écrit « Les Bonnes ».",
    "Il a écrit « Antigone »."
   ],
   "orale": "C’est un classique du théâtre de l’absurde.",
   "detail": ""
  },
  {
   "id": "CLA-ART-095",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel roman a fait obtenir à Marguerite Duras le prix Goncourt en 1984 ?",
   "bonne": "L’Amant",
   "faux": [
    "Moderato cantabile",
    "Un barrage contre le Pacifique",
    "La Douleur"
   ],
   "explFaux": [
    "Il date de 1958.",
    "Il date de 1950.",
    "Il date de 1985."
   ],
   "orale": "Le récit se situe en Indochine.",
   "detail": ""
  },
  {
   "id": "CLA-ART-096",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a peint « Le Déjeuner sur l’herbe » présenté en 1863 ?",
   "bonne": "Édouard Manet",
   "faux": [
    "Claude Monet",
    "Renoir",
    "Degas"
   ],
   "explFaux": [
    "Il a peint une œuvre du même titre un peu après.",
    "Il a peint « Le Déjeuner des canotiers ».",
    "Il est connu pour ses danseuses."
   ],
   "orale": "La toile fit scandale.",
   "detail": ""
  },
  {
   "id": "CLA-ART-097",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel écrivain a reçu le prix Goncourt deux fois, dont une sous le nom d’Émile Ajar ?",
   "bonne": "Romain Gary",
   "faux": [
    "Julien Gracq",
    "Michel Tournier",
    "Patrick Modiano"
   ],
   "explFaux": [
    "Il a refusé le prix.",
    "Il l’a reçu une fois.",
    "Il l’a reçu une fois."
   ],
   "orale": "La supercherie fut révélée après sa mort.",
   "detail": ""
  },
  {
   "id": "CLA-ART-098",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel ballet de Tchaïkovski met en scène Odette ?",
   "bonne": "Le Lac des cygnes",
   "faux": [
    "Casse-Noisette",
    "La Belle au bois dormant",
    "Giselle"
   ],
   "explFaux": [
    "Son héroïne est Clara.",
    "Son héroïne est Aurore.",
    "Il n’est pas de Tchaïkovski."
   ],
   "orale": "Odette est la princesse changée en cygne.",
   "detail": ""
  },
  {
   "id": "CLA-ART-099",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Belle du Seigneur » ?",
   "bonne": "Albert Cohen",
   "faux": [
    "Joseph Kessel",
    "Julien Green",
    "Henri Troyat"
   ],
   "explFaux": [
    "Il a écrit « Le Lion ».",
    "Il a écrit « Léviathan ».",
    "Il a écrit « La neige en deuil »."
   ],
   "orale": "Le roman a paru en 1968.",
   "detail": ""
  },
  {
   "id": "CLA-ART-100",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel musée parisien, ancienne gare, expose les impressionnistes ?",
   "bonne": "Le musée d’Orsay",
   "faux": [
    "Le Louvre",
    "L’Orangerie",
    "Le Grand Palais"
   ],
   "explFaux": [
    "C’est un ancien palais.",
    "C’est une ancienne serre d’orangers.",
    "Il fut construit pour l’Exposition de 1900."
   ],
   "orale": "La gare a été transformée en musée en 1986.",
   "detail": ""
  },
  {
   "id": "CLA-ART-101",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Gloire de mon père » ?",
   "bonne": "Marcel Pagnol",
   "faux": [
    "Jean Giono",
    "Alphonse Daudet",
    "Henri Bosco"
   ],
   "explFaux": [
    "Il est aussi un auteur provençal.",
    "Il a écrit « Lettres de mon moulin ».",
    "Il a écrit « L’Enfant et la Rivière »."
   ],
   "orale": "Pagnol y raconte son enfance.",
   "detail": ""
  },
  {
   "id": "CLA-ART-102",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel auteur a écrit « Lettres de mon moulin » ?",
   "bonne": "Alphonse Daudet",
   "faux": [
    "Frédéric Mistral",
    "Marcel Pagnol",
    "George Sand"
   ],
   "explFaux": [
    "Il écrivait en provençal.",
    "Il les a adaptées au cinéma.",
    "Elle a écrit « La Mare au diable »."
   ],
   "orale": "La chèvre de monsieur Seguin en fait partie.",
   "detail": ""
  },
  {
   "id": "CLA-ART-103",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Le Grand Meaulnes » ?",
   "bonne": "Alain-Fournier",
   "faux": [
    "Louis Pergaud",
    "Jules Renard",
    "Hervé Bazin"
   ],
   "explFaux": [
    "Il a écrit « La Guerre des boutons ».",
    "Il a écrit « Poil de carotte ».",
    "Il a écrit « Vipère au poing »."
   ],
   "orale": "L’auteur est mort au front en 1914.",
   "detail": ""
  },
  {
   "id": "CLA-ART-104",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Mare au diable » ?",
   "bonne": "George Sand",
   "faux": [
    "Colette",
    "La comtesse de Ségur",
    "Madame de Staël"
   ],
   "explFaux": [
    "Elle a écrit « Sido ».",
    "Elle a écrit pour la jeunesse.",
    "Elle a écrit « Corinne »."
   ],
   "orale": "Sand s’inspirait du Berry.",
   "detail": ""
  },
  {
   "id": "CLA-ART-105",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel poète a écrit le recueil « Paroles » ?",
   "bonne": "Jacques Prévert",
   "faux": [
    "Paul Éluard",
    "Louis Aragon",
    "Robert Desnos"
   ],
   "explFaux": [
    "Il a écrit « Capitale de la douleur ».",
    "Il a écrit « Le Fou d’Elsa ».",
    "Il a écrit « Corps et biens »."
   ],
   "orale": "Prévert fut aussi scénariste.",
   "detail": ""
  },
  {
   "id": "CLA-ART-106",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a créé le commissaire Maigret ?",
   "bonne": "Georges Simenon",
   "faux": [
    "Frédéric Dard",
    "Agatha Christie",
    "Exbrayat"
   ],
   "explFaux": [
    "Il a créé San-Antonio.",
    "Elle a créé Poirot.",
    "Il a écrit des romans policiers humoristiques."
   ],
   "orale": "Simenon était belge.",
   "detail": ""
  },
  {
   "id": "CLA-ART-107",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel roman d’Hervé Bazin met en scène Folcoche ?",
   "bonne": "Vipère au poing",
   "faux": [
    "Poil de carotte",
    "Le Nœud de vipères",
    "La Tête sur les épaules"
   ],
   "explFaux": [
    "Il est de Jules Renard.",
    "Il est de Mauriac.",
    "Folcoche n’y est pas le centre."
   ],
   "orale": "Folcoche est la mère du narrateur.",
   "detail": ""
  },
  {
   "id": "CLA-ART-108",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a peint les grands « Nymphéas » à Giverny ?",
   "bonne": "Claude Monet",
   "faux": [
    "Auguste Renoir",
    "Camille Pissarro",
    "Paul Cézanne"
   ],
   "explFaux": [
    "Il peignait surtout des figures.",
    "Il peignait des paysages et des villes.",
    "Il est lié à la Sainte-Victoire."
   ],
   "orale": "Monet avait créé son jardin d’eau.",
   "detail": ""
  },
  {
   "id": "CLA-ART-109",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel peintre est célèbre pour ses scènes de Montmartre et ses affiches du Moulin-Rouge ?",
   "bonne": "Toulouse-Lautrec",
   "faux": [
    "Utrillo",
    "Modigliani",
    "Bonnard"
   ],
   "explFaux": [
    "Il a peint Montmartre sans ces affiches célèbres.",
    "Il est connu pour ses portraits allongés.",
    "Il est lié aux nabis."
   ],
   "orale": "Ses affiches sont devenues des icônes.",
   "detail": ""
  },
  {
   "id": "CLA-ART-110",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Poil de carotte » ?",
   "bonne": "Jules Renard",
   "faux": [
    "Hector Malot",
    "Jules Vallès",
    "Alphonse Daudet"
   ],
   "explFaux": [
    "Il a écrit « Sans famille ».",
    "Il a écrit « L’Enfant ».",
    "Il a écrit « Le Petit Chose »."
   ],
   "orale": "Le livre date de 1894.",
   "detail": ""
  },
  {
   "id": "CLA-ART-111",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Sans famille » ?",
   "bonne": "Hector Malot",
   "faux": [
    "Eugène Sue",
    "Jules Verne",
    "Victor Hugo"
   ],
   "explFaux": [
    "Il a écrit « Les Mystères de Paris ».",
    "Il a écrit « Deux Ans de vacances ».",
    "Il n’a pas écrit ce roman."
   ],
   "orale": "Le héros s’appelle Rémi.",
   "detail": ""
  },
  {
   "id": "CLA-ART-112",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel roman de Margaret Mitchell se déroule pendant la guerre de Sécession ?",
   "bonne": "Autant en emporte le vent",
   "faux": [
    "Les Oiseaux se cachent pour mourir",
    "Les Raisins de la colère",
    "La Case de l’oncle Tom"
   ],
   "explFaux": [
    "Il se déroule en Australie.",
    "Il est de Steinbeck.",
    "Il est de Harriet Beecher Stowe."
   ],
   "orale": "Scarlett O’Hara en est l’héroïne.",
   "detail": ""
  },
  {
   "id": "CLA-ART-113",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Le Vieil Homme et la Mer » ?",
   "bonne": "Ernest Hemingway",
   "faux": [
    "John Steinbeck",
    "William Faulkner",
    "Herman Melville"
   ],
   "explFaux": [
    "Il a écrit « Des souris et des hommes ».",
    "Il a écrit « Le Bruit et la Fureur ».",
    "Il a écrit « Moby Dick »."
   ],
   "orale": "Hemingway a reçu le Nobel en 1954.",
   "detail": ""
  },
  {
   "id": "CLA-ART-114",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle romancière britannique a créé Miss Marple ?",
   "bonne": "Agatha Christie",
   "faux": [
    "Daphne du Maurier",
    "P. D. James",
    "Barbara Cartland"
   ],
   "explFaux": [
    "Elle a écrit « Rebecca ».",
    "Elle a créé Adam Dalgliesh.",
    "Elle écrivait des romans sentimentaux."
   ],
   "orale": "Miss Marple est une vieille dame perspicace.",
   "detail": ""
  },
  {
   "id": "CLA-ART-115",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel poète a écrit un célèbre recueil après la mort de sa fille Léopoldine ?",
   "bonne": "Victor Hugo",
   "faux": [
    "Lamartine",
    "Musset",
    "Vigny"
   ],
   "explFaux": [
    "Il a pleuré d’autres disparitions.",
    "Il a écrit « Les Nuits ».",
    "Il a écrit « Les Destinées »."
   ],
   "orale": "Le recueil s’appelle « Les Contemplations ».",
   "detail": ""
  },
  {
   "id": "CLA-ART-116",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit la saga « Les Rois maudits » ?",
   "bonne": "Maurice Druon",
   "faux": [
    "Joseph Kessel",
    "Henri Troyat",
    "Jean d’Ormesson"
   ],
   "explFaux": [
    "Il a coécrit « Le Chant des partisans » avec lui.",
    "Il a écrit d’autres sagas.",
    "Il a écrit d’autres romans."
   ],
   "orale": "La saga a été adaptée à la télévision.",
   "detail": ""
  },
  {
   "id": "CLA-ART-117",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel peintre né au Havre a réalisé « La Fée Électricité » ?",
   "bonne": "Raoul Dufy",
   "faux": [
    "Georges Braque",
    "Eugène Boudin",
    "Fernand Léger"
   ],
   "explFaux": [
    "Il est lié au cubisme.",
    "Il est mort en 1898.",
    "Il n’a pas peint cette œuvre."
   ],
   "orale": "La grande fresque date de 1937.",
   "detail": ""
  },
  {
   "id": "CLA-ART-118",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel auteur a écrit la pièce « Cyrano de Bergerac » ?",
   "bonne": "Edmond Rostand",
   "faux": [
    "Alfred de Musset",
    "Sacha Guitry",
    "Georges Feydeau"
   ],
   "explFaux": [
    "Il a écrit « Lorenzaccio ».",
    "Il est d’une génération suivante.",
    "Il écrivait des vaudevilles."
   ],
   "orale": "La pièce fut un triomphe en 1897.",
   "detail": ""
  },
  {
   "id": "CLA-ART-119",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Clochemerle » ?",
   "bonne": "Gabriel Chevallier",
   "faux": [
    "Marcel Aymé",
    "René Fallet",
    "Jean Dutourd"
   ],
   "explFaux": [
    "Il a écrit « La Jument verte ».",
    "Il a écrit « La Soupe aux choux ».",
    "Il a écrit « Au bon beurre »."
   ],
   "orale": "Le roman satirique se passe dans le Beaujolais.",
   "detail": ""
  },
  {
   "id": "CLA-ART-120",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Soupe aux choux » ?",
   "bonne": "René Fallet",
   "faux": [
    "Gabriel Chevallier",
    "Marcel Aymé",
    "Claude Michelet"
   ],
   "explFaux": [
    "Il a écrit « Clochemerle ».",
    "Il a écrit « Le Passe-muraille ».",
    "Il a écrit « Des grives aux loups »."
   ],
   "orale": "Louis de Funès a joué dans le film.",
   "detail": ""
  },
  {
   "id": "CLA-ART-121",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle couleur obtient-on en mélangeant rouge et jaune ?",
   "bonne": "L’orange",
   "faux": [
    "Le vert",
    "Le violet",
    "Le rose"
   ],
   "explFaux": [
    "Il faut du bleu et du jaune.",
    "Il faut du rouge et du bleu.",
    "Il faut du rouge et du blanc."
   ],
   "orale": "Rouge et jaune donnent de l’orange.",
   "detail": ""
  },
  {
   "id": "CLA-ART-122",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi découpe-t-on le papier pour un collage ?",
   "bonne": "Des ciseaux",
   "faux": [
    "Une gomme",
    "Une règle",
    "Un taille-crayon"
   ],
   "explFaux": [
    "Elle efface.",
    "Elle sert à tracer.",
    "Il taille les crayons."
   ],
   "orale": "On découpe avec des ciseaux à bouts ronds.",
   "detail": ""
  },
  {
   "id": "CLA-ART-123",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que met-on pour faire tenir des images dans un collage ?",
   "bonne": "De la colle",
   "faux": [
    "De l’eau",
    "Du sel",
    "Du sable"
   ],
   "explFaux": [
    "Elle ne colle pas le papier durablement.",
    "Il ne colle pas.",
    "Il ne colle pas seul."
   ],
   "orale": "La colle fixe les morceaux.",
   "detail": ""
  },
  {
   "id": "CLA-ART-124",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel personnage a une lampe avec un génie ?",
   "bonne": "Aladin",
   "faux": [
    "Pinocchio",
    "Peter Pan",
    "Hansel"
   ],
   "explFaux": [
    "C’est un pantin de bois.",
    "Il vole au Pays imaginaire.",
    "Il est perdu dans la forêt."
   ],
   "orale": "Le génie exauce des vœux.",
   "detail": ""
  },
  {
   "id": "CLA-ART-125",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui découvre une maison en pain d’épices ?",
   "bonne": "Hansel et Gretel",
   "faux": [
    "Les trois petits cochons",
    "Les sept nains",
    "Boucle d’or"
   ],
   "explFaux": [
    "Ils construisent leurs maisons.",
    "Ils ont une maison dans les bois.",
    "Elle trouve la maison des ours."
   ],
   "orale": "La maison appartient à une sorcière.",
   "detail": ""
  },
  {
   "id": "CLA-ART-126",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de nains accompagnent Blanche-Neige ?",
   "bonne": "Sept",
   "faux": [
    "Trois",
    "Cinq",
    "Dix"
   ],
   "explFaux": [
    "Ce sont les petits cochons.",
    "Il en manque deux.",
    "C’est trop."
   ],
   "orale": "Il y a sept nains.",
   "detail": ""
  },
  {
   "id": "CLA-ART-127",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel personnage vilain souffle sur les maisons des cochons ?",
   "bonne": "Le loup",
   "faux": [
    "Le dragon",
    "La sorcière",
    "L’ogre"
   ],
   "explFaux": [
    "Il crache plutôt du feu.",
    "Elle est dans d’autres contes.",
    "Il est dans d’autres contes."
   ],
   "orale": "Le loup souffle très fort.",
   "detail": ""
  },
  {
   "id": "CLA-ART-128",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qui réveille la Belle au bois dormant ?",
   "bonne": "Le baiser d’un prince",
   "faux": [
    "Un réveil",
    "Un coq",
    "Une trompette"
   ],
   "explFaux": [
    "Ce n’est pas le conte.",
    "Ce n’est pas le conte.",
    "Ce n’est pas le conte."
   ],
   "orale": "Elle dormait depuis cent ans.",
   "detail": ""
  },
  {
   "id": "CLA-ART-129",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que le Petit Poucet sème pour retrouver son chemin la première fois ?",
   "bonne": "Des cailloux",
   "faux": [
    "Des bonbons",
    "Des plumes",
    "Des boutons"
   ],
   "explFaux": [
    "Ce n’est pas le conte.",
    "Ce n’est pas le conte.",
    "Ce n’est pas le conte."
   ],
   "orale": "La seconde fois, le pain est mangé par les oiseaux.",
   "detail": ""
  },
  {
   "id": "CLA-ART-130",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est l’objet où l’on écrit des histoires et tourne les pages ?",
   "bonne": "Un livre",
   "faux": [
    "Une assiette",
    "Un coussin",
    "Une chaussure"
   ],
   "explFaux": [
    "On y mange.",
    "On s’y appuie.",
    "On la porte."
   ],
   "orale": "Un livre a des pages.",
   "detail": ""
  },
  {
   "id": "CLA-ART-131",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui dessine les images d’un album ?",
   "bonne": "L’illustrateur",
   "faux": [
    "Le boulanger",
    "Le facteur",
    "Le dentiste"
   ],
   "explFaux": [
    "Il fait le pain.",
    "Il porte le courrier.",
    "Il soigne les dents."
   ],
   "orale": "L’illustrateur crée les images.",
   "detail": ""
  },
  {
   "id": "CLA-ART-132",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où emprunte-t-on des livres ?",
   "bonne": "À la bibliothèque",
   "faux": [
    "À la boucherie",
    "À la piscine",
    "Au garage"
   ],
   "explFaux": [
    "On y achète de la viande.",
    "On y nage.",
    "On y répare les voitures."
   ],
   "orale": "On rapporte les livres après les avoir lus.",
   "detail": ""
  },
  {
   "id": "CLA-ART-133",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi fait-on de la pâte à modeler ?",
   "bonne": "Avec les mains",
   "faux": [
    "Avec les pieds d’une chaise",
    "Avec un ballon",
    "Avec une télécommande"
   ],
   "explFaux": [
    "Ce n’est pas un outil.",
    "Il ne sert pas à modeler.",
    "Elle ne modèle pas."
   ],
   "orale": "On roule et on écrase avec les mains.",
   "detail": ""
  },
  {
   "id": "CLA-ART-134",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle forme a une roue dessinée ?",
   "bonne": "Un rond",
   "faux": [
    "Un carré",
    "Un triangle",
    "Une étoile"
   ],
   "explFaux": [
    "Il a quatre côtés.",
    "Il a trois côtés.",
    "Elle a des pointes."
   ],
   "orale": "Une roue est ronde.",
   "detail": ""
  },
  {
   "id": "CLA-ART-135",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel instrument a la forme d’un triangle et fait « ting » ?",
   "bonne": "Le triangle",
   "faux": [
    "Le tambourin",
    "La trompette",
    "La guitare"
   ],
   "explFaux": [
    "Il est rond.",
    "On souffle dedans.",
    "Elle a des cordes."
   ],
   "orale": "On le frappe avec une petite tige.",
   "detail": ""
  },
  {
   "id": "CLA-ART-136",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quelle héroïne enfermée dans une tour a de très longs cheveux ?",
   "bonne": "Raiponce",
   "faux": [
    "Cendrillon",
    "Boucle d’or",
    "Poucette"
   ],
   "explFaux": [
    "Elle va au bal.",
    "Elle entre chez les ours.",
    "Elle est toute petite."
   ],
   "orale": "Raiponce laisse pendre sa tresse.",
   "detail": ""
  },
  {
   "id": "CLA-ART-137",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quel petit ours aime le miel dans les histoires ?",
   "bonne": "Winnie l’ourson",
   "faux": [
    "Petit Ours Brun",
    "Baloo",
    "Paddington"
   ],
   "explFaux": [
    "Il est connu sans cette passion principale.",
    "Il vit dans la jungle.",
    "Il aime la marmelade."
   ],
   "orale": "Winnie adore le miel.",
   "detail": ""
  },
  {
   "id": "CLA-ART-138",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui est le garçon élevé par des loups dans « Le Livre de la jungle » ?",
   "bonne": "Mowgli",
   "faux": [
    "Tarzan",
    "Rémi",
    "Oliver"
   ],
   "explFaux": [
    "Il est élevé par des grands singes.",
    "Il est dans « Sans famille ».",
    "Il vit à Londres."
   ],
   "orale": "Baloo et Bagheera l’aident.",
   "detail": ""
  },
  {
   "id": "CLA-ART-139",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel musicien de conte attire les rats avec sa flûte ?",
   "bonne": "Le joueur de flûte de Hamelin",
   "faux": [
    "Le Chat botté",
    "Le Petit Poucet",
    "Barbe bleue"
   ],
   "explFaux": [
    "Il ne joue pas de flûte.",
    "Il ne joue pas de flûte.",
    "Il ne joue pas de flûte."
   ],
   "orale": "Il conduit les rats hors de la ville.",
   "detail": ""
  },
  {
   "id": "CLA-ART-140",
   "theme": "TH_CLA_ART",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal fait la course avec la tortue dans la fable ?",
   "bonne": "Le lièvre",
   "faux": [
    "Le lion",
    "Le renard",
    "La grenouille"
   ],
   "explFaux": [
    "Il est dans d’autres fables.",
    "Il est dans d’autres fables.",
    "Elle veut se faire grosse ailleurs."
   ],
   "orale": "Le lièvre part trop tard.",
   "detail": ""
  },
  {
   "id": "CLA-ART-141",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Le Tour du monde en quatre-vingts jours » ?",
   "bonne": "Jules Verne",
   "faux": [
    "Alexandre Dumas",
    "Jack London",
    "Mark Twain"
   ],
   "explFaux": [
    "Il a écrit « Le Comte de Monte-Cristo ».",
    "Il a écrit « L’Appel de la forêt ».",
    "Il a écrit « Huckleberry Finn »."
   ],
   "orale": "Phileas Fogg fait le pari.",
   "detail": ""
  },
  {
   "id": "CLA-ART-142",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Alice au pays des merveilles » ?",
   "bonne": "Lewis Carroll",
   "faux": [
    "J. M. Barrie",
    "Roald Dahl",
    "Rudyard Kipling"
   ],
   "explFaux": [
    "Il a créé Peter Pan.",
    "Il a écrit « Le Bon Gros Géant ».",
    "Il a écrit « Le Livre de la jungle »."
   ],
   "orale": "Le livre date de 1865.",
   "detail": ""
  },
  {
   "id": "CLA-ART-143",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a créé Peter Pan ?",
   "bonne": "J. M. Barrie",
   "faux": [
    "Lewis Carroll",
    "A. A. Milne",
    "Andersen"
   ],
   "explFaux": [
    "Il a créé Alice.",
    "Il a créé Winnie.",
    "Il a écrit « La Petite Sirène »."
   ],
   "orale": "Barrie était écossais.",
   "detail": ""
  },
  {
   "id": "CLA-ART-144",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel auteur danois a écrit « Le Vilain Petit Canard » ?",
   "bonne": "Andersen",
   "faux": [
    "Les frères Grimm",
    "Perrault",
    "La Fontaine"
   ],
   "explFaux": [
    "Ils étaient allemands.",
    "Il était français.",
    "Il était français."
   ],
   "orale": "Andersen a écrit de nombreux contes.",
   "detail": ""
  },
  {
   "id": "CLA-ART-145",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quels frères allemands ont recueilli de célèbres contes ?",
   "bonne": "Les frères Grimm",
   "faux": [
    "Les frères Lumière",
    "Les frères Goncourt",
    "Les frères Montgolfier"
   ],
   "explFaux": [
    "Ils ont inventé un appareil de cinéma.",
    "Ils étaient français.",
    "Ils sont liés aux ballons."
   ],
   "orale": "Jacob et Wilhelm Grimm.",
   "detail": ""
  },
  {
   "id": "CLA-ART-146",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel héros de BD a une mèche blonde en houppe et un pull bleu ?",
   "bonne": "Tintin",
   "faux": [
    "Spirou",
    "Titeuf",
    "Lucky Luke"
   ],
   "explFaux": [
    "Il porte un costume de groom.",
    "Il a une grande mèche, mais le pull bleu n’est pas son signe.",
    "C’est un cow-boy."
   ],
   "orale": "Tintin est reporter.",
   "detail": ""
  },
  {
   "id": "CLA-ART-147",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel personnage de BD tire plus vite que son ombre ?",
   "bonne": "Lucky Luke",
   "faux": [
    "Blueberry",
    "Obélix",
    "Gaston"
   ],
   "explFaux": [
    "Il n’a pas cette devise.",
    "Il porte des menhirs.",
    "C’est un employé de bureau."
   ],
   "orale": "Son cheval s’appelle Jolly Jumper.",
   "detail": ""
  },
  {
   "id": "CLA-ART-148",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a créé Titeuf ?",
   "bonne": "Zep",
   "faux": [
    "Peyo",
    "Franquin",
    "Uderzo"
   ],
   "explFaux": [
    "Il a créé les Schtroumpfs.",
    "Il a créé Gaston.",
    "Il a dessiné Astérix."
   ],
   "orale": "Zep est suisse.",
   "detail": ""
  },
  {
   "id": "CLA-ART-149",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel auteur a écrit « Le Lion » avec la petite Patricia ?",
   "bonne": "Joseph Kessel",
   "faux": [
    "Marcel Pagnol",
    "Michel Tournier",
    "Saint-Exupéry"
   ],
   "explFaux": [
    "Il a écrit « Le Château de ma mère ».",
    "Il a écrit « Vendredi ».",
    "Il a écrit « Le Petit Prince »."
   ],
   "orale": "L’histoire se passe au Kenya.",
   "detail": ""
  },
  {
   "id": "CLA-ART-150",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Vendredi ou la Vie sauvage » ?",
   "bonne": "Michel Tournier",
   "faux": [
    "Daniel Defoe",
    "Jules Verne",
    "Le Clézio"
   ],
   "explFaux": [
    "Il a écrit « Robinson Crusoé ».",
    "Il a écrit « L’Île mystérieuse ».",
    "Il a écrit d’autres récits."
   ],
   "orale": "C’est une nouvelle vision de Robinson.",
   "detail": ""
  },
  {
   "id": "CLA-ART-151",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Robinson Crusoé » ?",
   "bonne": "Daniel Defoe",
   "faux": [
    "Jonathan Swift",
    "Stevenson",
    "Walter Scott"
   ],
   "explFaux": [
    "Il a écrit « Les Voyages de Gulliver ».",
    "Il a écrit « L’Île au trésor ».",
    "Il a écrit « Ivanhoé »."
   ],
   "orale": "Robinson échoue sur une île.",
   "detail": ""
  },
  {
   "id": "CLA-ART-152",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « L’Île au trésor » ?",
   "bonne": "Robert Louis Stevenson",
   "faux": [
    "Daniel Defoe",
    "Herman Melville",
    "Jules Verne"
   ],
   "explFaux": [
    "Il a écrit « Robinson Crusoé ».",
    "Il a écrit « Moby Dick ».",
    "Il a écrit « Les Enfants du capitaine Grant »."
   ],
   "orale": "Long John Silver y est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-153",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Avant la période rose, Picasso a connu une période de quelle couleur ?",
   "bonne": "Le bleu",
   "faux": [
    "Le vert",
    "Le jaune",
    "Le noir"
   ],
   "explFaux": [
    "Il n’y a pas de période verte célèbre.",
    "Ce n’est pas le nom de la période.",
    "Ce n’est pas le nom de la période."
   ],
   "orale": "La période bleue précède la période rose.",
   "detail": ""
  },
  {
   "id": "CLA-ART-154",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle un tableau représentant des fruits ou des objets ?",
   "bonne": "Une nature morte",
   "faux": [
    "Un portrait",
    "Une marine",
    "Une caricature"
   ],
   "explFaux": [
    "Il représente une personne.",
    "Elle représente la mer.",
    "Elle exagère des traits."
   ],
   "orale": "Les fruits posés sont un sujet classique.",
   "detail": ""
  },
  {
   "id": "CLA-ART-155",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel artiste a sculpté la statue de la Liberté ?",
   "bonne": "Bartholdi",
   "faux": [
    "Rodin",
    "Eiffel",
    "Maillol"
   ],
   "explFaux": [
    "Il a sculpté « Le Baiser ».",
    "Il a conçu la structure intérieure.",
    "Il n’a pas sculpté cette statue."
   ],
   "orale": "La statue fut inaugurée en 1886.",
   "detail": ""
  },
  {
   "id": "CLA-ART-156",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel est le nom de la célèbre statue grecque sans bras au Louvre ?",
   "bonne": "La Vénus de Milo",
   "faux": [
    "La Victoire de Samothrace",
    "Le David",
    "Le Discobole"
   ],
   "explFaux": [
    "Elle n’a surtout plus de tête et a des ailes.",
    "Il est à Florence.",
    "C’est un lanceur de disque."
   ],
   "orale": "Elle fut découverte sur l’île de Milos.",
   "detail": ""
  },
  {
   "id": "CLA-ART-157",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de lignes compte la portée en musique ?",
   "bonne": "Cinq",
   "faux": [
    "Quatre",
    "Sept",
    "Six"
   ],
   "explFaux": [
    "C’est le plain-chant ancien.",
    "C’est le nombre de notes.",
    "C’est la tablature de guitare."
   ],
   "orale": "Les notes s’écrivent sur cinq lignes.",
   "detail": ""
  },
  {
   "id": "CLA-ART-158",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle note vient après « do » dans la gamme ?",
   "bonne": "Ré",
   "faux": [
    "Mi",
    "Si",
    "Fa"
   ],
   "explFaux": [
    "Il vient après ré.",
    "Il vient avant do.",
    "Il vient après mi."
   ],
   "orale": "Do, ré, mi, fa, sol, la, si.",
   "detail": ""
  },
  {
   "id": "CLA-ART-159",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle famille d’instruments classe-t-on la flûte ?",
   "bonne": "Les vents",
   "faux": [
    "Les cordes",
    "Les percussions",
    "Les claviers"
   ],
   "explFaux": [
    "Le violon en fait partie.",
    "Le tambour en fait partie.",
    "Le piano en fait partie."
   ],
   "orale": "On souffle pour produire le son.",
   "detail": ""
  },
  {
   "id": "CLA-ART-160",
   "theme": "TH_CLA_ART",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui dirige un orchestre ?",
   "bonne": "Le chef d’orchestre",
   "faux": [
    "Le soliste",
    "Le compositeur toujours",
    "Le luthier"
   ],
   "explFaux": [
    "Il joue une partie principale.",
    "Il n’est pas forcément présent.",
    "Il fabrique des instruments."
   ],
   "orale": "Il donne le tempo.",
   "detail": ""
  },
  {
   "id": "CLA-ART-161",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Le Comte de Monte-Cristo » ?",
   "bonne": "Alexandre Dumas",
   "faux": [
    "Victor Hugo",
    "Eugène Sue",
    "Jules Verne"
   ],
   "explFaux": [
    "Il a écrit « Les Travailleurs de la mer ».",
    "Il a écrit « Les Mystères de Paris ».",
    "Il a écrit « Mathias Sandorf », inspiré de ce roman."
   ],
   "orale": "Edmond Dantès prépare sa vengeance.",
   "detail": ""
  },
  {
   "id": "CLA-ART-162",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Notre-Dame de Paris » ?",
   "bonne": "Victor Hugo",
   "faux": [
    "Alexandre Dumas",
    "Balzac",
    "Zola"
   ],
   "explFaux": [
    "Ce n’est pas son roman.",
    "Ce n’est pas son roman.",
    "Ce n’est pas son roman."
   ],
   "orale": "Le roman parut en 1831.",
   "detail": ""
  },
  {
   "id": "CLA-ART-163",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel auteur a écrit « Candide » ?",
   "bonne": "Voltaire",
   "faux": [
    "Rousseau",
    "Diderot",
    "Montesquieu"
   ],
   "explFaux": [
    "Il a écrit « Émile ».",
    "Il a écrit « Jacques le Fataliste ».",
    "Il a écrit « Lettres persanes »."
   ],
   "orale": "Candide conclut qu’il faut cultiver son jardin.",
   "detail": ""
  },
  {
   "id": "CLA-ART-164",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Le Horla » ?",
   "bonne": "Maupassant",
   "faux": [
    "Mérimée",
    "Gautier",
    "Nerval"
   ],
   "explFaux": [
    "Il a écrit « La Vénus d’Ille ».",
    "Il a écrit « La Morte amoureuse ».",
    "Il a écrit « Aurélia »."
   ],
   "orale": "C’est un récit fantastique.",
   "detail": ""
  },
  {
   "id": "CLA-ART-165",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Vénus d’Ille » ?",
   "bonne": "Prosper Mérimée",
   "faux": [
    "Maupassant",
    "Théophile Gautier",
    "Balzac"
   ],
   "explFaux": [
    "Il a écrit « La Parure ».",
    "Il a écrit « Arria Marcella ».",
    "Il a écrit « La Peau de chagrin »."
   ],
   "orale": "La statue inquiète tout le village.",
   "detail": ""
  },
  {
   "id": "CLA-ART-166",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel dramaturge a écrit « Antigone » au 20e siècle en France ?",
   "bonne": "Jean Anouilh",
   "faux": [
    "Jean Giraudoux",
    "Jean Cocteau",
    "Sartre"
   ],
   "explFaux": [
    "Il a écrit « La guerre de Troie n’aura pas lieu ».",
    "Il a écrit « La Machine infernale ».",
    "Il a écrit « Les Mouches »."
   ],
   "orale": "La pièce fut créée en 1944.",
   "detail": ""
  },
  {
   "id": "CLA-ART-167",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Des souris et des hommes » ?",
   "bonne": "John Steinbeck",
   "faux": [
    "Hemingway",
    "Faulkner",
    "Salinger"
   ],
   "explFaux": [
    "Il a écrit « L’Adieu aux armes ».",
    "Il a écrit « Sanctuaire ».",
    "Il a écrit « L’Attrape-cœurs »."
   ],
   "orale": "George et Lennie sont les héros.",
   "detail": ""
  },
  {
   "id": "CLA-ART-168",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Fahrenheit 451 » ?",
   "bonne": "Ray Bradbury",
   "faux": [
    "Orwell",
    "Asimov",
    "Huxley"
   ],
   "explFaux": [
    "Il a écrit « La Ferme des animaux ».",
    "Il a écrit « Fondation ».",
    "Il a écrit « Le Meilleur des mondes »."
   ],
   "orale": "Les livres y sont brûlés.",
   "detail": ""
  },
  {
   "id": "CLA-ART-169",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a peint « Le Cri » ?",
   "bonne": "Edvard Munch",
   "faux": [
    "Van Gogh",
    "Klimt",
    "Schiele"
   ],
   "explFaux": [
    "Il a peint « La Nuit étoilée ».",
    "Il a peint « Le Baiser ».",
    "Il est autrichien, sans avoir peint Le Cri."
   ],
   "orale": "Munch était norvégien.",
   "detail": ""
  },
  {
   "id": "CLA-ART-170",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a peint « La Nuit étoilée » ?",
   "bonne": "Vincent van Gogh",
   "faux": [
    "Munch",
    "Monet",
    "Gauguin"
   ],
   "explFaux": [
    "Il a peint « Le Cri ».",
    "Il a peint « La Gare Saint-Lazare ».",
    "Il a peint à Tahiti."
   ],
   "orale": "La toile date de 1889.",
   "detail": ""
  },
  {
   "id": "CLA-ART-171",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel peintre autrichien a réalisé « Le Baiser » aux dorures célèbres ?",
   "bonne": "Gustav Klimt",
   "faux": [
    "Egon Schiele",
    "Oskar Kokoschka",
    "Rodin"
   ],
   "explFaux": [
    "Son style est plus anguleux.",
    "Son style est expressionniste.",
    "Son « Baiser » est une sculpture."
   ],
   "orale": "L’œuvre est à Vienne.",
   "detail": ""
  },
  {
   "id": "CLA-ART-172",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel artiste espagnol a peint des montres molles ?",
   "bonne": "Salvador Dalí",
   "faux": [
    "Picasso",
    "Miró",
    "Juan Gris"
   ],
   "explFaux": [
    "Il est lié au cubisme.",
    "Il n’a pas peint ce tableau.",
    "Il est lié au cubisme."
   ],
   "orale": "Le tableau s’appelle « La Persistance de la mémoire ».",
   "detail": ""
  },
  {
   "id": "CLA-ART-173",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel compositeur polonais est célèbre pour ses nocturnes au piano ?",
   "bonne": "Chopin",
   "faux": [
    "Liszt",
    "Schubert",
    "Debussy"
   ],
   "explFaux": [
    "Il était hongrois.",
    "Il était autrichien.",
    "Il était français."
   ],
   "orale": "Chopin vécut longtemps à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-ART-174",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a composé le « Boléro » ?",
   "bonne": "Maurice Ravel",
   "faux": [
    "Claude Debussy",
    "Erik Satie",
    "Georges Bizet"
   ],
   "explFaux": [
    "Il a composé « La Mer ».",
    "Il a composé les « Gymnopédies ».",
    "Il a composé « Carmen »."
   ],
   "orale": "Le thème se répète en grandissant.",
   "detail": ""
  },
  {
   "id": "CLA-ART-175",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a composé l’opéra « Carmen » ?",
   "bonne": "Georges Bizet",
   "faux": [
    "Jacques Offenbach",
    "Charles Gounod",
    "Jules Massenet"
   ],
   "explFaux": [
    "Il a composé « Les Contes d’Hoffmann ».",
    "Il a composé « Faust ».",
    "Il a composé « Manon »."
   ],
   "orale": "L’opéra date de 1875.",
   "detail": ""
  },
  {
   "id": "CLA-ART-176",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel compositeur allemand a écrit les « Concertos brandebourgeois » ?",
   "bonne": "Bach",
   "faux": [
    "Haendel",
    "Brahms",
    "Wagner"
   ],
   "explFaux": [
    "Il a écrit « Le Messie ».",
    "Il a écrit des danses hongroises.",
    "Il a écrit des opéras."
   ],
   "orale": "Ils sont au nombre de six.",
   "detail": ""
  },
  {
   "id": "CLA-ART-177",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel art consiste à plier du papier au Japon ?",
   "bonne": "L’origami",
   "faux": [
    "L’ikebana",
    "Le bonsaï",
    "La calligraphie"
   ],
   "explFaux": [
    "C’est l’art floral.",
    "C’est l’art des arbres miniatures.",
    "C’est l’art de l’écriture."
   ],
   "orale": "Ori signifie plier et kami papier.",
   "detail": ""
  },
  {
   "id": "CLA-ART-178",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les bandes dessinées japonaises ?",
   "bonne": "Les mangas",
   "faux": [
    "Les comics",
    "Les manhwas",
    "Les fumetti"
   ],
   "explFaux": [
    "Ils sont surtout américains.",
    "Ils sont coréens.",
    "Ils sont italiens."
   ],
   "orale": "Ils se lisent souvent de droite à gauche.",
   "detail": ""
  },
  {
   "id": "CLA-ART-179",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la figure de style qui compare sans « comme » ?",
   "bonne": "La métaphore",
   "faux": [
    "La comparaison",
    "L’hyperbole",
    "La litote"
   ],
   "explFaux": [
    "Elle utilise un mot comparatif.",
    "Elle exagère.",
    "Elle dit moins pour suggérer plus."
   ],
   "orale": "« Cet homme est un lion » est une métaphore.",
   "detail": ""
  },
  {
   "id": "CLA-ART-180",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de syllabes compte un alexandrin ?",
   "bonne": "Douze",
   "faux": [
    "Huit",
    "Dix",
    "Quatorze"
   ],
   "explFaux": [
    "C’est l’octosyllabe.",
    "C’est le décasyllabe.",
    "Un sonnet a quatorze vers."
   ],
   "orale": "L’alexandrin est le grand vers classique.",
   "detail": ""
  },
  {
   "id": "CLA-ART-181",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Peste » ?",
   "bonne": "Albert Camus",
   "faux": [
    "Sartre",
    "Malraux",
    "Gide"
   ],
   "explFaux": [
    "Il a écrit « Les Mots ».",
    "Il a écrit « L’Espoir ».",
    "Il a écrit « L’Immoraliste »."
   ],
   "orale": "La ville d’Oran est isolée.",
   "detail": ""
  },
  {
   "id": "CLA-ART-182",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit la trilogie « À la croisée des mondes » ?",
   "bonne": "Philip Pullman",
   "faux": [
    "C. S. Lewis",
    "Terry Pratchett",
    "Neil Gaiman"
   ],
   "explFaux": [
    "Il a écrit « Narnia ».",
    "Il a écrit le « Disque-monde ».",
    "Il a écrit « Coraline »."
   ],
   "orale": "Lyra en est l’héroïne.",
   "detail": ""
  },
  {
   "id": "CLA-ART-183",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Dune » ?",
   "bonne": "Frank Herbert",
   "faux": [
    "Isaac Asimov",
    "Arthur C. Clarke",
    "Philip K. Dick"
   ],
   "explFaux": [
    "Il a écrit « Fondation ».",
    "Il a écrit « 2001 ».",
    "Il a écrit « Ubik »."
   ],
   "orale": "L’épice est au cœur du roman.",
   "detail": ""
  },
  {
   "id": "CLA-ART-184",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle autrice a créé « Les Hauts de Hurlevent » ?",
   "bonne": "Emily Brontë",
   "faux": [
    "Charlotte Brontë",
    "Anne Brontë",
    "Mary Shelley"
   ],
   "explFaux": [
    "Elle a écrit « Jane Eyre ».",
    "Elle a écrit « Agnes Grey ».",
    "Elle a écrit « Frankenstein »."
   ],
   "orale": "C’est son unique roman.",
   "detail": ""
  },
  {
   "id": "CLA-ART-185",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel auteur est à l’origine du « Portrait de Dorian Gray » ?",
   "bonne": "Oscar Wilde",
   "faux": [
    "Henry James",
    "Stevenson",
    "Bram Stoker"
   ],
   "explFaux": [
    "Il a écrit « Le Tour d’écrou ».",
    "Il a écrit « Dr Jekyll ».",
    "Il a écrit « Dracula »."
   ],
   "orale": "Le portrait vieillit à sa place.",
   "detail": ""
  },
  {
   "id": "CLA-ART-186",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Crime et Châtiment » ?",
   "bonne": "Dostoïevski",
   "faux": [
    "Tolstoï",
    "Gogol",
    "Pouchkine"
   ],
   "explFaux": [
    "Il a écrit « Anna Karénine ».",
    "Il a écrit « Les Âmes mortes ».",
    "Il a écrit « Eugène Onéguine »."
   ],
   "orale": "Raskolnikov en est le héros.",
   "detail": ""
  },
  {
   "id": "CLA-ART-187",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « L’Alchimiste » ?",
   "bonne": "Paulo Coelho",
   "faux": [
    "Jorge Amado",
    "Borges",
    "Vargas Llosa"
   ],
   "explFaux": [
    "Il est brésilien, mais n’en est pas l’auteur.",
    "Il est argentin et a écrit « Fictions ».",
    "Il a écrit « La Ville et les Chiens »."
   ],
   "orale": "Santiago suit sa légende personnelle.",
   "detail": ""
  },
  {
   "id": "CLA-ART-188",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel écrivain japonais de mangas a créé « Astro Boy » ?",
   "bonne": "Osamu Tezuka",
   "faux": [
    "Akira Toriyama",
    "Hayao Miyazaki",
    "Rumiko Takahashi"
   ],
   "explFaux": [
    "Il a créé « Dr Slump ».",
    "Il est surtout cinéaste d’animation.",
    "Elle a créé « Ranma ½ »."
   ],
   "orale": "Tezuka est très influent dans le manga.",
   "detail": ""
  },
  {
   "id": "CLA-ART-189",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Persepolis » ?",
   "bonne": "Marjane Satrapi",
   "faux": [
    "Riad Sattouf",
    "Pénélope Bagieu",
    "Claire Bretécher"
   ],
   "explFaux": [
    "Il a écrit « L’Arabe du futur ».",
    "Elle a écrit « Culottées ».",
    "Elle a créé « Agrippine »."
   ],
   "orale": "La BD raconte une enfance en Iran.",
   "detail": ""
  },
  {
   "id": "CLA-ART-190",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a créé « L’Arabe du futur » ?",
   "bonne": "Riad Sattouf",
   "faux": [
    "Joann Sfar",
    "Manu Larcenet",
    "Lewis Trondheim"
   ],
   "explFaux": [
    "Il a créé « Le Chat du rabbin ».",
    "Il a créé « Blast ».",
    "Il a créé « Lapinot »."
   ],
   "orale": "C’est un récit autobiographique.",
   "detail": ""
  },
  {
   "id": "CLA-ART-191",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a créé « Le Chat du rabbin » ?",
   "bonne": "Joann Sfar",
   "faux": [
    "Philippe Geluck",
    "Riad Sattouf",
    "Christophe Blain"
   ],
   "explFaux": [
    "Il a créé « Le Chat », personnage différent.",
    "Il a créé « Les Cahiers d’Esther ».",
    "Il a créé « Gus »."
   ],
   "orale": "Le chat se met à parler.",
   "detail": ""
  },
  {
   "id": "CLA-ART-192",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel dessinateur belge a créé « Le Chat » ?",
   "bonne": "Philippe Geluck",
   "faux": [
    "Joann Sfar",
    "Kroll",
    "Franquin"
   ],
   "explFaux": [
    "Il est français.",
    "Il est connu pour le dessin de presse.",
    "Il a créé Gaston."
   ],
   "orale": "Geluck aime l’absurde.",
   "detail": ""
  },
  {
   "id": "CLA-ART-193",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Au revoir là-haut » ?",
   "bonne": "Pierre Lemaitre",
   "faux": [
    "Michel Houellebecq",
    "Laurent Gaudé",
    "Éric Vuillard"
   ],
   "explFaux": [
    "Il a écrit « La Carte et le Territoire ».",
    "Il a écrit « Le Soleil des Scorta ».",
    "Il a écrit « L’Ordre du jour »."
   ],
   "orale": "Le roman a eu le Goncourt 2013.",
   "detail": ""
  },
  {
   "id": "CLA-ART-194",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Carte et le Territoire » ?",
   "bonne": "Michel Houellebecq",
   "faux": [
    "Emmanuel Carrère",
    "Frédéric Beigbeder",
    "Virginie Despentes"
   ],
   "explFaux": [
    "Il a écrit « L’Adversaire ».",
    "Il a écrit « 99 francs ».",
    "Elle a écrit « Vernon Subutex »."
   ],
   "orale": "Prix Goncourt 2010.",
   "detail": ""
  },
  {
   "id": "CLA-ART-195",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Stupeur et Tremblements » ?",
   "bonne": "Amélie Nothomb",
   "faux": [
    "Muriel Barbery",
    "Anna Gavalda",
    "Delphine de Vigan"
   ],
   "explFaux": [
    "Elle a écrit « L’Élégance du hérisson ».",
    "Elle a écrit « Ensemble, c’est tout ».",
    "Elle a écrit « No et moi »."
   ],
   "orale": "Le récit se passe dans une entreprise japonaise.",
   "detail": ""
  },
  {
   "id": "CLA-ART-196",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « L’Élégance du hérisson » ?",
   "bonne": "Muriel Barbery",
   "faux": [
    "Amélie Nothomb",
    "Katherine Pancol",
    "Fred Vargas"
   ],
   "explFaux": [
    "Elle a écrit « Hygiène de l’assassin ».",
    "Elle a écrit « Les Yeux jaunes des crocodiles ».",
    "Elle écrit des romans policiers."
   ],
   "orale": "Renée, concierge, y cache sa culture.",
   "detail": ""
  },
  {
   "id": "CLA-ART-197",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui écrit les enquêtes du commissaire Adamsberg ?",
   "bonne": "Fred Vargas",
   "faux": [
    "Franck Thilliez",
    "Michel Bussi",
    "Jean-Christophe Grangé"
   ],
   "explFaux": [
    "Ses héros sont différents.",
    "Il a écrit « Nymphéas noirs ».",
    "Il a écrit « Les Rivières pourpres »."
   ],
   "orale": "Vargas est aussi archéozoologue.",
   "detail": ""
  },
  {
   "id": "CLA-ART-198",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel artiste a emballé le Pont-Neuf en 1985 ?",
   "bonne": "Christo",
   "faux": [
    "César",
    "Arman",
    "Buren"
   ],
   "explFaux": [
    "Il est connu pour ses compressions.",
    "Il est connu pour ses accumulations.",
    "Il est connu pour ses colonnes."
   ],
   "orale": "Christo travaillait avec Jeanne-Claude.",
   "detail": ""
  },
  {
   "id": "CLA-ART-199",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel artiste a installé des colonnes rayées au Palais-Royal ?",
   "bonne": "Daniel Buren",
   "faux": [
    "Christo",
    "Soulages",
    "Yves Klein"
   ],
   "explFaux": [
    "Il emballait des monuments.",
    "Il est le peintre du noir.",
    "Il est lié au bleu."
   ],
   "orale": "L’installation date de 1986.",
   "detail": ""
  },
  {
   "id": "CLA-ART-200",
   "theme": "TH_CLA_ART",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel peintre français est célèbre pour son « outrenoir » ?",
   "bonne": "Pierre Soulages",
   "faux": [
    "Yves Klein",
    "Nicolas de Staël",
    "Jean Dubuffet"
   ],
   "explFaux": [
    "Il est célèbre pour un bleu.",
    "Il a d’autres recherches de couleur.",
    "Il est lié à l’art brut."
   ],
   "orale": "Son musée est à Rodez.",
   "detail": ""
  },
  {
   "id": "CLA-ART-201",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Les Liaisons dangereuses » ?",
   "bonne": "Choderlos de Laclos",
   "faux": [
    "Marivaux",
    "L’abbé Prévost",
    "Sade"
   ],
   "explFaux": [
    "Il a écrit « La Vie de Marianne ».",
    "Il a écrit « Manon Lescaut ».",
    "Il a écrit « Justine »."
   ],
   "orale": "C’est un roman par lettres.",
   "detail": ""
  },
  {
   "id": "CLA-ART-202",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Princesse de Clèves » ?",
   "bonne": "Madame de La Fayette",
   "faux": [
    "Madame de Sévigné",
    "Madame de Staël",
    "George Sand"
   ],
   "explFaux": [
    "Elle est connue pour ses lettres.",
    "Elle a écrit « Delphine ».",
    "Elle vécut au 19e siècle."
   ],
   "orale": "Le roman date de 1678.",
   "detail": ""
  },
  {
   "id": "CLA-ART-203",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Gargantua » ?",
   "bonne": "Rabelais",
   "faux": [
    "Montaigne",
    "Ronsard",
    "Du Bellay"
   ],
   "explFaux": [
    "Il a écrit les « Essais ».",
    "C’est un poète de la Pléiade.",
    "C’est un poète de la Pléiade."
   ],
   "orale": "Rabelais était aussi médecin.",
   "detail": ""
  },
  {
   "id": "CLA-ART-204",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit les « Essais » ?",
   "bonne": "Montaigne",
   "faux": [
    "La Boétie",
    "Pascal",
    "Descartes"
   ],
   "explFaux": [
    "C’était son ami.",
    "Il a laissé les « Pensées ».",
    "Il a écrit le « Discours de la méthode »."
   ],
   "orale": "« Que sais-je ? » était sa devise.",
   "detail": ""
  },
  {
   "id": "CLA-ART-205",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel poète a écrit « Le Bateau ivre » ?",
   "bonne": "Arthur Rimbaud",
   "faux": [
    "Paul Verlaine",
    "Mallarmé",
    "Baudelaire"
   ],
   "explFaux": [
    "Il a écrit « Sagesse ».",
    "Il a écrit « L’Après-midi d’un faune ».",
    "Il a écrit « L’Albatros »."
   ],
   "orale": "Rimbaud était très jeune.",
   "detail": ""
  },
  {
   "id": "CLA-ART-206",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Alcools » ?",
   "bonne": "Apollinaire",
   "faux": [
    "Cendrars",
    "Breton",
    "Max Jacob"
   ],
   "explFaux": [
    "Il a écrit « La Prose du Transsibérien ».",
    "Il a écrit « Nadja ».",
    "Il a écrit « Le Cornet à dés »."
   ],
   "orale": "Le recueil parut en 1913.",
   "detail": ""
  },
  {
   "id": "CLA-ART-207",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a rédigé le « Manifeste du surréalisme » de 1924 ?",
   "bonne": "André Breton",
   "faux": [
    "Tristan Tzara",
    "Louis Aragon",
    "Philippe Soupault"
   ],
   "explFaux": [
    "Il est lié à Dada.",
    "Il fut membre du groupe.",
    "Il coécrivit « Les Champs magnétiques »."
   ],
   "orale": "Breton devint le chef de file.",
   "detail": ""
  },
  {
   "id": "CLA-ART-208",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel peintre a créé « Les Demoiselles d’Avignon » ?",
   "bonne": "Picasso",
   "faux": [
    "Braque",
    "Matisse",
    "Cézanne"
   ],
   "explFaux": [
    "Il fut son compagnon cubiste.",
    "Il est associé au fauvisme.",
    "Il est mort avant."
   ],
   "orale": "La toile date de 1907.",
   "detail": ""
  },
  {
   "id": "CLA-ART-209",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel mouvement associe-t-on à Matisse et Derain ?",
   "bonne": "Le fauvisme",
   "faux": [
    "Le futurisme",
    "Le dadaïsme",
    "Le pointillisme"
   ],
   "explFaux": [
    "Il est né en Italie.",
    "Il est né à Zurich.",
    "Il est associé à Seurat."
   ],
   "orale": "Les couleurs sont très vives.",
   "detail": ""
  },
  {
   "id": "CLA-ART-210",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel peintre est le maître du pointillisme ?",
   "bonne": "Georges Seurat",
   "faux": [
    "Degas",
    "Manet",
    "Courbet"
   ],
   "explFaux": [
    "Il peignait des danseuses.",
    "Il n’utilisait pas ce procédé.",
    "Il est réaliste."
   ],
   "orale": "« Un dimanche à la Grande Jatte » en est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-211",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel peintre italien est célèbre pour son usage dramatique du clair-obscur ?",
   "bonne": "Le Caravage",
   "faux": [
    "Botticelli",
    "Canaletto",
    "Giotto"
   ],
   "explFaux": [
    "Son style est clair et linéaire.",
    "Il peignait Venise.",
    "Il précède de loin cette manière."
   ],
   "orale": "Il a influencé toute l’Europe.",
   "detail": ""
  },
  {
   "id": "CLA-ART-212",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a peint « La Naissance de Vénus » ?",
   "bonne": "Botticelli",
   "faux": [
    "Raphaël",
    "Titien",
    "Vinci"
   ],
   "explFaux": [
    "Il a peint « L’École d’Athènes ».",
    "Il a peint « La Vénus d’Urbin ».",
    "Il a peint « La Cène »."
   ],
   "orale": "La déesse se tient sur un coquillage.",
   "detail": ""
  },
  {
   "id": "CLA-ART-213",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel peintre britannique est connu pour ses brumes et tempêtes marines ?",
   "bonne": "Turner",
   "faux": [
    "Constable",
    "Gainsborough",
    "Hogarth"
   ],
   "explFaux": [
    "Il est connu pour la campagne.",
    "Il est connu pour les portraits.",
    "Il est connu pour la satire."
   ],
   "orale": "Turner annonce l’impressionnisme.",
   "detail": ""
  },
  {
   "id": "CLA-ART-214",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a conçu la « Cité radieuse » de Marseille ?",
   "bonne": "Le Corbusier",
   "faux": [
    "Jean Nouvel",
    "Auguste Perret",
    "Oscar Niemeyer"
   ],
   "explFaux": [
    "Il a conçu la Philharmonie de Paris.",
    "Il a reconstruit Le Havre.",
    "Il a bâti à Brasilia."
   ],
   "orale": "C’est une unité d’habitation de 1952.",
   "detail": ""
  },
  {
   "id": "CLA-ART-215",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a signé la reconstruction en béton du centre du Havre ?",
   "bonne": "Auguste Perret",
   "faux": [
    "Le Corbusier",
    "Mallet-Stevens",
    "Portzamparc"
   ],
   "explFaux": [
    "Il n’a pas signé ce plan.",
    "Il est mort en 1945.",
    "Il est bien plus tardif."
   ],
   "orale": "Le centre est inscrit à l’Unesco.",
   "detail": ""
  },
  {
   "id": "CLA-ART-216",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel opéra de Verdi met en scène une princesse éthiopienne captive en Égypte ?",
   "bonne": "Aïda",
   "faux": [
    "Nabucco",
    "Rigoletto",
    "Otello"
   ],
   "explFaux": [
    "Il se déroule à Babylone.",
    "Il se déroule à Mantoue.",
    "Il se déroule à Chypre."
   ],
   "orale": "La marche triomphale est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-217",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a composé « La Bohème » créée en 1896 ?",
   "bonne": "Puccini",
   "faux": [
    "Verdi",
    "Leoncavallo",
    "Mascagni"
   ],
   "explFaux": [
    "Il composait alors ses dernières œuvres.",
    "Il a écrit une autre « Bohème », moins célèbre, en 1897.",
    "Il a composé « Cavalleria rusticana »."
   ],
   "orale": "Mimi en est l’héroïne.",
   "detail": ""
  },
  {
   "id": "CLA-ART-218",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a composé la tétralogie de « L’Anneau du Nibelung » ?",
   "bonne": "Wagner",
   "faux": [
    "Richard Strauss",
    "Weber",
    "Mahler"
   ],
   "explFaux": [
    "Il a composé « Salomé ».",
    "Il a composé « Le Freischütz ».",
    "Il a surtout écrit des symphonies."
   ],
   "orale": "Elle compte quatre opéras.",
   "detail": ""
  },
  {
   "id": "CLA-ART-219",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel chorégraphe franco-russe créa les ballets du « Lac des cygnes » avec Lev Ivanov en 1895 ?",
   "bonne": "Marius Petipa",
   "faux": [
    "Serge Diaghilev",
    "Vaslav Nijinski",
    "Serge Lifar"
   ],
   "explFaux": [
    "Il était directeur des Ballets russes.",
    "Il était danseur et chorégraphe plus tard.",
    "Il dirigea le ballet de l’Opéra de Paris."
   ],
   "orale": "Petipa a marqué le ballet classique.",
   "detail": ""
  },
  {
   "id": "CLA-ART-220",
   "theme": "TH_CLA_ART",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle œuvre de Stravinsky provoqua un scandale à Paris en 1913 ?",
   "bonne": "Le Sacre du printemps",
   "faux": [
    "L’Oiseau de feu",
    "Petrouchka",
    "Pulcinella"
   ],
   "explFaux": [
    "Il fut bien accueilli en 1910.",
    "Il fut créé en 1911.",
    "Il date de 1920."
   ],
   "orale": "La chorégraphie était de Nijinski.",
   "detail": ""
  },
  {
   "id": "CLA-ART-221",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « La Guerre des boutons » ?",
   "bonne": "Louis Pergaud",
   "faux": [
    "Jules Renard",
    "Marcel Aymé",
    "Alain-Fournier"
   ],
   "explFaux": [
    "Il a écrit « Histoires naturelles ».",
    "Il a écrit « Les Contes du chat perché ».",
    "Il a écrit « Le Grand Meaulnes »."
   ],
   "orale": "Le film d’Yves Robert est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-222",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Les Contes du chat perché » ?",
   "bonne": "Marcel Aymé",
   "faux": [
    "Louis Pergaud",
    "Pierre Gripari",
    "Maurice Carême"
   ],
   "explFaux": [
    "Il a écrit « De Goupil à Margot ».",
    "Il a écrit les « Contes de la rue Broca ».",
    "C’est un poète."
   ],
   "orale": "Delphine et Marinette parlent aux animaux.",
   "detail": ""
  },
  {
   "id": "CLA-ART-223",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Regain » ?",
   "bonne": "Jean Giono",
   "faux": [
    "Marcel Pagnol",
    "Henri Bosco",
    "Ramuz"
   ],
   "explFaux": [
    "Il l’a adapté au cinéma.",
    "Il a écrit « Malicroix ».",
    "Il a écrit « La Grande Peur dans la montagne »."
   ],
   "orale": "Giono chante la Haute-Provence.",
   "detail": ""
  },
  {
   "id": "CLA-ART-224",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Maria Chapdelaine » ?",
   "bonne": "Louis Hémon",
   "faux": [
    "Roger Frison-Roche",
    "Bernard Clavel",
    "Maurice Genevoix"
   ],
   "explFaux": [
    "Il a écrit « Premier de cordée ».",
    "Il a écrit « Harricana ».",
    "Il a écrit « Raboliot »."
   ],
   "orale": "L’histoire se passe au Québec.",
   "detail": ""
  },
  {
   "id": "CLA-ART-225",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Premier de cordée » ?",
   "bonne": "Roger Frison-Roche",
   "faux": [
    "Louis Hémon",
    "Joseph Peyré",
    "Maurice Herzog"
   ],
   "explFaux": [
    "Il a écrit « Maria Chapdelaine ».",
    "Il a écrit « Matterhorn ».",
    "Il a écrit « Annapurna, premier 8000 »."
   ],
   "orale": "Frison-Roche était guide de montagne.",
   "detail": ""
  },
  {
   "id": "CLA-ART-226",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Raboliot » ?",
   "bonne": "Maurice Genevoix",
   "faux": [
    "Louis Pergaud",
    "Henri Vincenot",
    "Ernest Pérochon"
   ],
   "explFaux": [
    "Il mourut en 1915.",
    "Il a écrit « La Billebaude ».",
    "Il a écrit « Nêne »."
   ],
   "orale": "Raboliot est un braconnier de Sologne.",
   "detail": ""
  },
  {
   "id": "CLA-ART-227",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Le Silence de la mer » ?",
   "bonne": "Vercors",
   "faux": [
    "Kessel",
    "Aragon",
    "Éluard"
   ],
   "explFaux": [
    "Il a écrit « L’Armée des ombres ».",
    "Il a écrit « Aurélien ».",
    "Il a écrit « Liberté »."
   ],
   "orale": "Le texte parut clandestinement en 1942.",
   "detail": ""
  },
  {
   "id": "CLA-ART-228",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit le poème « Liberté » pendant la guerre ?",
   "bonne": "Paul Éluard",
   "faux": [
    "René Char",
    "Robert Desnos",
    "Louis Aragon"
   ],
   "explFaux": [
    "Il a écrit « Feuillets d’Hypnos ».",
    "Il a écrit « Chantefables ».",
    "Il a écrit « La Rose et le Réséda »."
   ],
   "orale": "« J’écris ton nom » y revient.",
   "detail": ""
  },
  {
   "id": "CLA-ART-229",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit les paroles françaises du « Chant des partisans » ?",
   "bonne": "Joseph Kessel et Maurice Druon",
   "faux": [
    "Aragon et Éluard",
    "Prévert et Kosma",
    "Trenet et Chevalier"
   ],
   "explFaux": [
    "Ils n’en sont pas les auteurs.",
    "Ils sont liés aux « Feuilles mortes ».",
    "Ils n’en sont pas les auteurs."
   ],
   "orale": "La musique est d’Anna Marly.",
   "detail": ""
  },
  {
   "id": "CLA-ART-230",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a peint le plafond de l’Opéra Garnier dévoilé en 1964 ?",
   "bonne": "Marc Chagall",
   "faux": [
    "Picasso",
    "Fernand Léger",
    "Jean Cocteau"
   ],
   "explFaux": [
    "Il n’a pas peint ce plafond.",
    "Il était mort.",
    "Il a décoré d’autres lieux."
   ],
   "orale": "La commande venait d’André Malraux.",
   "detail": ""
  },
  {
   "id": "CLA-ART-231",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel peintre aimait peindre la place du Tertre et les rues de Montmartre aux murs blancs ?",
   "bonne": "Maurice Utrillo",
   "faux": [
    "Bernard Buffet",
    "Marie Laurencin",
    "Raoul Dufy"
   ],
   "explFaux": [
    "Son style est fait de traits noirs.",
    "Elle peignait des figures pastel.",
    "Il peignait surtout des scènes lumineuses."
   ],
   "orale": "Utrillo était le fils de Suzanne Valadon.",
   "detail": ""
  },
  {
   "id": "CLA-ART-232",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dessinateur est célèbre pour ses petits amoureux ?",
   "bonne": "Raymond Peynet",
   "faux": [
    "Albert Dubout",
    "Sempé",
    "Jacques Faizant"
   ],
   "explFaux": [
    "Il dessinait des foules et des chats.",
    "Il a illustré « Le Petit Nicolas ».",
    "Il dessinait des vieilles dames."
   ],
   "orale": "Ses amoureux sont célèbres.",
   "detail": ""
  },
  {
   "id": "CLA-ART-233",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui illustrait « Le Petit Nicolas » ?",
   "bonne": "Sempé",
   "faux": [
    "Peynet",
    "Cabu",
    "Wolinski"
   ],
   "explFaux": [
    "Il dessinait des amoureux.",
    "Il a créé le Grand Duduche.",
    "Il faisait du dessin de presse."
   ],
   "orale": "Les textes sont de Goscinny.",
   "detail": ""
  },
  {
   "id": "CLA-ART-234",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel journal de BD s’adressait aux « jeunes de 7 à 77 ans » ?",
   "bonne": "Tintin",
   "faux": [
    "Spirou",
    "Pilote",
    "Vaillant"
   ],
   "explFaux": [
    "Ce n’était pas sa devise.",
    "Ce n’était pas sa devise.",
    "Ce n’était pas sa devise."
   ],
   "orale": "La formule est restée célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-ART-235",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle bande dessinée ancienne a pour héroïne une jeune Bretonne en coiffe verte ?",
   "bonne": "Bécassine",
   "faux": [
    "Les Pieds nickelés",
    "Bibi Fricotin",
    "Zig et Puce"
   ],
   "explFaux": [
    "Ce sont trois escrocs.",
    "C’est un garçon.",
    "Ce sont deux garçons."
   ],
   "orale": "Elle est née en 1905.",
   "detail": ""
  },
  {
   "id": "CLA-ART-236",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui sont Croquignol, Filochard et Ribouldingue ?",
   "bonne": "Les Pieds nickelés",
   "faux": [
    "Les Mousquetaires",
    "Les Dalton",
    "Les Rapetou"
   ],
   "explFaux": [
    "Ils sont chez Dumas.",
    "Ils sont dans Lucky Luke.",
    "Ils sont chez Disney."
   ],
   "orale": "Créés par Forton en 1908.",
   "detail": ""
  },
  {
   "id": "CLA-ART-237",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel sculpteur a réalisé « Les Bourgeois de Calais » ?",
   "bonne": "Auguste Rodin",
   "faux": [
    "Bartholdi",
    "Bourdelle",
    "Carpeaux"
   ],
   "explFaux": [
    "Il a sculpté le Lion de Belfort.",
    "Il a sculpté « Héraklès archer ».",
    "Il a sculpté « La Danse »."
   ],
   "orale": "Le monument est devant l’hôtel de ville.",
   "detail": ""
  },
  {
   "id": "CLA-ART-238",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel sculpteur a créé le Lion de Belfort ?",
   "bonne": "Bartholdi",
   "faux": [
    "Rodin",
    "Pompon",
    "Barye"
   ],
   "explFaux": [
    "Il a créé « Le Penseur ».",
    "Il a créé « L’Ours blanc ».",
    "Il est un sculpteur animalier antérieur."
   ],
   "orale": "Il célèbre la résistance de la ville.",
   "detail": ""
  },
  {
   "id": "CLA-ART-239",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Gigi » ?",
   "bonne": "Colette",
   "faux": [
    "Françoise Sagan",
    "Louise de Vilmorin",
    "Elsa Triolet"
   ],
   "explFaux": [
    "Elle a écrit « Aimez-vous Brahms ».",
    "Elle a écrit « Madame de… ».",
    "Elle a écrit « Roses à crédit »."
   ],
   "orale": "Colette a aussi écrit les « Claudine ».",
   "detail": ""
  },
  {
   "id": "CLA-ART-240",
   "theme": "TH_CLA_ART",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Topaze » ?",
   "bonne": "Marcel Pagnol",
   "faux": [
    "Sacha Guitry",
    "Jules Romains",
    "Jean Anouilh"
   ],
   "explFaux": [
    "Il a écrit « Désiré ».",
    "Il a écrit « Knock ».",
    "Il a écrit « Le Voyageur sans bagage »."
   ],
   "orale": "La pièce date de 1928.",
   "detail": ""
  },
  {
   "id": "CLA-DA-001",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « La Reine des neiges », comment s’appelle le bonhomme de neige qui rêve de l’été ?",
   "bonne": "Olaf",
   "faux": [
    "Sven",
    "Kristoff",
    "Hans"
   ],
   "explFaux": [
    "Sven est le renne de Kristoff, pas un bonhomme de neige.",
    "Kristoff est un vendeur de glace, pas un bonhomme de neige.",
    "Hans est un prince, pas un bonhomme de neige."
   ],
   "orale": "C’est Olaf ! Anna et Elsa l’ont fabriqué quand elles étaient petites, et il adore les câlins bien chauds.",
   "detail": "Olaf est un bonhomme de neige magique créé par Elsa. Il chante qu’il rêve de passer l’été au soleil, et à la fin du film Elsa lui offre un petit nuage de neige pour qu’il ne fonde pas."
  },
  {
   "id": "CLA-DA-002",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Le Roi Lion », comment s’appelle le méchant oncle de Simba ?",
   "bonne": "Scar",
   "faux": [
    "Mufasa",
    "Timon",
    "Zazu"
   ],
   "explFaux": [
    "Mufasa est le papa de Simba, pas son méchant oncle.",
    "Timon est un suricate, le meilleur ami de Simba.",
    "Zazu est un oiseau, le majordome du roi."
   ],
   "orale": "C’est Scar ! Il est jaloux de son frère Mufasa et veut devenir roi à sa place.",
   "detail": "Dans le film de 1994, Scar s’allie aux hyènes pour prendre le trône des Terres du Lion et chasse Simba loin de sa famille."
  },
  {
   "id": "CLA-DA-003",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est Bambi, le héros du film de Disney ?",
   "bonne": "Un faon",
   "faux": [
    "Un lapin",
    "Un renardeau",
    "Un ourson"
   ],
   "explFaux": [
    "Panpan est un lapin, mais c’est l’ami de Bambi.",
    "Bambi n’est pas un renardeau.",
    "Bambi n’est pas un ourson."
   ],
   "orale": "Bambi est un faon, le petit d’un cerf. Dans la forêt, il se fait des amis comme Panpan le lapin et Fleur la mouffette.",
   "detail": "Le film sort en 1942 et s’inspire d’un roman de l’écrivain autrichien Felix Salten. Bambi y devient peu à peu le prince de la forêt."
  },
  {
   "id": "CLA-DA-004",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "De quelle couleur est Bob l’éponge ?",
   "bonne": "Jaune",
   "faux": [
    "Rose",
    "Vert",
    "Bleu"
   ],
   "explFaux": [
    "Le rose, c’est la couleur de Patrick, son meilleur ami.",
    "Bob l’éponge n’est pas vert.",
    "Bob l’éponge n’est pas bleu."
   ],
   "orale": "Bob l’éponge est jaune, avec un grand sourire et un pantalon carré.",
   "detail": "Il vit dans un ananas sous la mer, à Bikini Bottom, et travaille au Crabe Croustillant. Son meilleur ami, Patrick, est une étoile de mer rose."
  },
  {
   "id": "CLA-DA-005",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Toy Story », comment s’appelle le jouet cowboy ?",
   "bonne": "Woody",
   "faux": [
    "Buzz",
    "Rex",
    "Zig-Zag"
   ],
   "explFaux": [
    "Buzz l’Éclair est un ranger de l’espace.",
    "Rex est un dinosaure en plastique.",
    "Zig-Zag est un chien-saucisse à ressort."
   ],
   "orale": "C’est Woody, le shérif ! Il est le jouet préféré d’Andy, jusqu’à l’arrivée de Buzz l’Éclair.",
   "detail": "Toy Story, sorti en 1995, est le premier long métrage entièrement en images de synthèse. Woody est un cowboy en chiffon avec une ficelle dans le dos pour parler."
  },
  {
   "id": "CLA-DA-006",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans « Le Livre de la jungle », comment s’appelle le petit garçon élevé par les animaux ?",
   "bonne": "Mowgli",
   "faux": [
    "Baloo",
    "Bagheera",
    "Shere Khan"
   ],
   "explFaux": [
    "Baloo est l’ours qui aime chanter et se gratter le dos.",
    "Bagheera est la panthère noire, protectrice de Mowgli.",
    "Shere Khan est le tigre, l’ennemi de Mowgli."
   ],
   "orale": "C’est Mowgli ! Il a grandi dans la jungle avec une famille de loups et ses amis Baloo et Bagheera.",
   "detail": "L’histoire vient d’un livre de l’écrivain britannique Rudyard Kipling, publié en 1894. Le film de Disney date de 1967."
  },
  {
   "id": "CLA-DA-007",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel animal est Nemo, le héros du film de Pixar ?",
   "bonne": "Un poisson-clown",
   "faux": [
    "Un requin",
    "Un dauphin",
    "Un hippocampe"
   ],
   "explFaux": [
    "Il y a des requins dans le film, mais Nemo n’en est pas un.",
    "Nemo n’est pas un dauphin.",
    "Nemo n’est pas un hippocampe."
   ],
   "orale": "Nemo est un petit poisson-clown, orange avec des bandes blanches. Son papa Marin traverse l’océan pour le retrouver.",
   "detail": "« Le Monde de Nemo » est sorti en 2003. Sur sa route, Marin rencontre Dory, un poisson-chirurgien bleu à la mémoire très courte."
  },
  {
   "id": "CLA-DA-008",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Cars », comment s’appelle la voiture de course rouge ?",
   "bonne": "Flash McQueen",
   "faux": [
    "Martin",
    "Doc Hudson",
    "Sally"
   ],
   "explFaux": [
    "Martin est la dépanneuse rouillée, son meilleur ami.",
    "Doc Hudson est une vieille voiture de course devenue juge du village.",
    "Sally est la jolie voiture bleue du village."
   ],
   "orale": "C’est Flash McQueen, la voiture de course rouge qui rêve de gagner la Piston Cup.",
   "detail": "Dans le film de 2006, Flash se retrouve coincé à Radiator Springs, un petit village sur la route 66, où il se fait de nouveaux amis."
  },
  {
   "id": "CLA-DA-009",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Pokémon », quel Pokémon électrique jaune accompagne Sacha ?",
   "bonne": "Pikachu",
   "faux": [
    "Salamèche",
    "Carapuce",
    "Bulbizarre"
   ],
   "explFaux": [
    "Salamèche est un Pokémon de feu.",
    "Carapuce est un Pokémon d’eau.",
    "Bulbizarre est un Pokémon plante."
   ],
   "orale": "C’est Pikachu, la petite souris jaune qui lance des éclairs. Il refuse de rester dans sa Poké Ball.",
   "detail": "La série animée est diffusée au Japon depuis 1997. Pikachu est devenu la mascotte de toute la franchise."
  },
  {
   "id": "CLA-DA-010",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Dragon Ball », comment s’appelle le héros au grand appétit ?",
   "bonne": "Sangoku",
   "faux": [
    "Végéta",
    "Piccolo",
    "Krilin"
   ],
   "explFaux": [
    "Végéta est le prince des Saiyans, rival de Sangoku.",
    "Piccolo est un Namek à la peau verte.",
    "Krilin est le meilleur ami humain, chauve, de Sangoku."
   ],
   "orale": "C’est Sangoku ! Un guerrier d’origine extraterrestre, toujours prêt à se battre… et à manger.",
   "detail": "Dragon Ball est une œuvre du mangaka Akira Toriyama. Le manga commence en 1984, et le dessin animé est devenu très populaire en France à la fin des années 1980."
  },
  {
   "id": "CLA-DA-011",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans « Encanto », comment s’appelle la famille dont chaque membre reçoit un don magique ?",
   "bonne": "Madrigal",
   "faux": [
    "Rodríguez",
    "Montoya",
    "Navarro"
   ],
   "explFaux": [
    "Ce n’est pas le nom de famille du film.",
    "Ce n’est pas le nom de famille du film.",
    "Ce n’est pas le nom de famille du film."
   ],
   "orale": "C’est la famille Madrigal ! Sauf Mirabel, qui n’a pas de pouvoir… mais qui va sauver la maison magique.",
   "detail": "Le film Disney sort en 2021 et se passe en Colombie. Sa chanson « On ne parle pas de Bruno » est devenue un énorme tube."
  },
  {
   "id": "CLA-DA-012",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans « Là-haut », comment Carl voyage-t-il jusqu’en Amérique du Sud ?",
   "bonne": "Dans sa maison portée par des ballons",
   "faux": [
    "Dans un avion à hélices",
    "Dans un vieux bateau",
    "Dans un train à vapeur"
   ],
   "explFaux": [
    "Ce n’est pas le moyen de transport de Carl.",
    "Ce n’est pas le moyen de transport de Carl.",
    "Ce n’est pas le moyen de transport de Carl."
   ],
   "orale": "Carl attache des milliers de ballons à sa maison, qui s’envole jusqu’aux chutes du Paradis.",
   "detail": "Carl veut réaliser le rêve de sa femme Ellie. Il part à 78 ans, et se retrouve avec un jeune scout, Russell, caché sur sa terrasse."
  },
  {
   "id": "CLA-DA-013",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Vice-Versa », quelle émotion est représentée par le personnage jaune ?",
   "bonne": "La Joie",
   "faux": [
    "La Tristesse",
    "La Colère",
    "Le Dégoût"
   ],
   "explFaux": [
    "La Tristesse est bleue.",
    "La Colère est rouge.",
    "Le Dégoût est vert."
   ],
   "orale": "C’est la Joie, la première émotion de Riley. Elle essaie de garder Riley heureuse à tout prix.",
   "detail": "Dans le film de 2015, chaque émotion a sa couleur : la Tristesse est bleue, la Colère rouge, le Dégoût vert et la Peur violette."
  },
  {
   "id": "CLA-DA-014",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO",
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel studio japonais a créé « Le Voyage de Chihiro » ?",
   "bonne": "Le studio Ghibli",
   "faux": [
    "Toei Animation",
    "Pixar",
    "DreamWorks"
   ],
   "explFaux": [
    "Toei Animation produit surtout Dragon Ball et One Piece.",
    "Pixar est un studio américain.",
    "DreamWorks est un studio américain, celui de Shrek."
   ],
   "orale": "Le studio Ghibli, fondé notamment par Hayao Miyazaki. Le film raconte les aventures de Chihiro dans un monde d’esprits.",
   "detail": "« Le Voyage de Chihiro » est sorti en 2001. Il a gagné l’Oscar du meilleur film d’animation en 2003."
  },
  {
   "id": "CLA-DA-015",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Moi, moche et méchant », comment s’appelle le patron des Minions ?",
   "bonne": "Gru",
   "faux": [
    "Vector",
    "Docteur Nefario",
    "Bob"
   ],
   "explFaux": [
    "Vector est un autre super-méchant, rival de Gru.",
    "Le docteur Nefario est l’inventeur de Gru.",
    "Bob est un Minion, pas leur patron."
   ],
   "orale": "C’est Gru ! Il est un méchant au grand nez, mais trois petites filles vont lui ramollir le cœur.",
   "detail": "Le film est sorti en 2010. Les Minions sont devenus si populaires qu’ils ont eu leurs propres films, à partir de 2015."
  },
  {
   "id": "CLA-DA-016",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF",
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans « Zootopie », quel animal est Judy Hopps ?",
   "bonne": "Une lapine",
   "faux": [
    "Une renarde",
    "Une gazelle",
    "Une belette"
   ],
   "explFaux": [
    "Nick Wilde est un renard, mais Judy est une lapine.",
    "Gazelle est une chanteuse célèbre du film, pas Judy.",
    "Judy n’est pas une belette."
   ],
   "orale": "Judy est une lapine qui rêve de devenir policière. Son partenaire est Nick, un renard malin.",
   "detail": "Dans la ville de Zootopie, tous les animaux vivent ensemble. Le film de 2016 parle aussi de préjugés : on ne juge pas quelqu’un à cause de son espèce."
  },
  {
   "id": "CLA-DA-017",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Naruto », quel est le grand rêve de Naruto Uzumaki ?",
   "bonne": "Devenir Hokage",
   "faux": [
    "Devenir le roi des pirates",
    "Devenir maître Pokémon",
    "Devenir le plus fort des Saiyans"
   ],
   "explFaux": [
    "C’est le rêve de Luffy dans One Piece.",
    "C’est le but de Sacha dans Pokémon.",
    "Cela ressemble plus à l’ambition de Végéta dans Dragon Ball."
   ],
   "orale": "Naruto rêve de devenir Hokage, le chef de son village, pour que tout le monde le respecte.",
   "detail": "Le manga de Masashi Kishimoto commence en 1999. Naruto est rejeté par les villageois parce qu’un puissant esprit renard est scellé en lui."
  },
  {
   "id": "CLA-DA-018",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO",
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans « One Piece », quel pouvoir a Luffy après avoir mangé un fruit du démon ?",
   "bonne": "Son corps devient élastique",
   "faux": [
    "Il devient invisible",
    "Il contrôle le feu",
    "Il contrôle la glace"
   ],
   "explFaux": [
    "Luffy n’est pas invisible.",
    "Le feu est le pouvoir d’Ace, son frère.",
    "La glace est le pouvoir de l’amiral Aokiji."
   ],
   "orale": "Luffy a mangé le fruit Gomu Gomu : son corps est devenu élastique comme du caoutchouc.",
   "detail": "One Piece est le manga d’Eiichiro Oda, publié depuis 1997. Le prix à payer : Luffy ne sait plus nager, comme tous ceux qui ont mangé un fruit du démon."
  },
  {
   "id": "CLA-DA-019",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO",
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans la série « Arcane », quelles sont les deux villes qui s’opposent ?",
   "bonne": "Piltover et Zaun",
   "faux": [
    "Ionia et Shurima",
    "Bilgewater et Freljord",
    "Targon et Ixtal"
   ],
   "explFaux": [
    "Ce sont d’autres régions de l’univers de League of Legends.",
    "Ce sont d’autres régions de l’univers de League of Legends.",
    "Ce sont d’autres régions de l’univers de League of Legends."
   ],
   "orale": "Piltover, la ville riche, et Zaun, la ville des bas-fonds. La série vient de l’univers du jeu League of Legends.",
   "detail": "Arcane sort sur Netflix en 2021. Elle a été animée par le studio français Fortiche et a remporté un Emmy de la meilleure série d’animation en 2022."
  },
  {
   "id": "CLA-DA-020",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Dans « Demon Slayer », quel jeune garçon devient chasseur de démons pour sauver sa sœur ?",
   "bonne": "Tanjiro Kamado",
   "faux": [
    "Zenitsu Agatsuma",
    "Inosuke Hashibira",
    "Giyu Tomioka"
   ],
   "explFaux": [
    "Zenitsu est un chasseur peureux mais très rapide.",
    "Inosuke porte un masque de sanglier.",
    "Giyu est un Pilier, un chasseur de haut niveau."
   ],
   "orale": "C’est Tanjiro. Sa famille est tuée par un démon et sa sœur Nezuko est transformée en démon.",
   "detail": "Le manga de Koyoharu Gotōge a explosé grâce à l’anime en 2019. Le film « Le Train de l’infini » est devenu en 2020 le film le plus rentable de l’histoire du cinéma au Japon."
  },
  {
   "id": "CLA-DA-021",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO",
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film Pixar suit un professeur de musique, Joe Gardner, qui se retrouve entre la vie et la mort ?",
   "bonne": "Soul",
   "faux": [
    "Coco",
    "Luca",
    "En avant"
   ],
   "explFaux": [
    "« Coco » parle de la fête des Morts au Mexique.",
    "« Luca » se passe sur la côte italienne, avec des monstres marins.",
    "« En avant » suit deux frères elfes dans un monde de fantasy."
   ],
   "orale": "C’est « Soul » ! Joe rêve de jouer dans un grand club de jazz, mais il tombe dans le monde d’avant la vie.",
   "detail": "Le film est sorti en 2020 et a remporté deux Oscars en 2021 : meilleur film d’animation et meilleure musique originale."
  },
  {
   "id": "CLA-DA-022",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO",
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Dans « Les Simpson », comment s’appelle le bar où Homer retrouve ses amis ?",
   "bonne": "Chez Moe",
   "faux": [
    "Le Kwik-E-Mart",
    "Le Krusty Burger",
    "La centrale nucléaire"
   ],
   "explFaux": [
    "Le Kwik-E-Mart est l’épicerie d’Apu.",
    "Le Krusty Burger est un fast-food.",
    "La centrale nucléaire est le lieu de travail d’Homer."
   ],
   "orale": "Chez Moe ! Le barman, Moe Szyslak, n’est pas toujours très aimable.",
   "detail": "Les Simpson sont diffusés depuis 1989 : c’est la plus longue série d’animation américaine."
  },
  {
   "id": "CLA-DA-023",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle série d’animation pour adultes suit un scientifique génial et alcoolique avec son petit-fils ?",
   "bonne": "Rick et Morty",
   "faux": [
    "BoJack Horseman",
    "Futurama",
    "Archer"
   ],
   "explFaux": [
    "BoJack Horseman raconte la chute d’un acteur cheval.",
    "Futurama se passe au XXXIe siècle.",
    "Archer suit des agents secrets."
   ],
   "orale": "C’est « Rick et Morty » ! Rick, le grand-père, entraîne Morty dans des aventures folles à travers l’espace.",
   "detail": "La série est créée par Justin Roiland et Dan Harmon, et diffusée depuis 2013 sur la chaîne Adult Swim."
  },
  {
   "id": "CLA-DA-024",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD",
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film d’animation japonais de 2016, signé Makoto Shinkai, raconte l’échange de corps entre deux adolescents ?",
   "bonne": "Your Name",
   "faux": [
    "Le Voyage de Chihiro",
    "Akira",
    "Perfect Blue"
   ],
   "explFaux": [
    "« Le Voyage de Chihiro » est un film de Hayao Miyazaki, sorti en 2001.",
    "« Akira » est un film de science-fiction de 1988.",
    "« Perfect Blue » est un thriller psychologique de 1997."
   ],
   "orale": "C’est « Your Name ». Taki et Mitsuha, deux ados qui ne se sont jamais rencontrés, échangent leurs corps en dormant.",
   "detail": "Le film a rencontré un énorme succès mondial et a fait de Makoto Shinkai l’un des réalisateurs d’animation les plus connus."
  },
  {
   "id": "CLA-DA-025",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Dans « Les Griffin », comment s’appelle le chien qui parle et boit des martinis ?",
   "bonne": "Brian",
   "faux": [
    "Stewie",
    "Cleveland",
    "Quagmire"
   ],
   "explFaux": [
    "Stewie est le bébé de la famille.",
    "Cleveland est un voisin et ami de Peter.",
    "Quagmire est un autre voisin, très séducteur."
   ],
   "orale": "Brian est le chien de la famille Griffin. Il parle, boit des martinis et rêve de devenir écrivain.",
   "detail": "La série de Seth MacFarlane est diffusée depuis 1999. Stewie, lui, est le bébé machiavélique de la famille."
  },
  {
   "id": "CLA-DA-026",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD",
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel studio a réalisé « Toy Story » en 1995, le premier long métrage entièrement en images de synthèse ?",
   "bonne": "Pixar",
   "faux": [
    "DreamWorks",
    "Illumination",
    "Blue Sky"
   ],
   "explFaux": [
    "DreamWorks Animation est le studio de Shrek.",
    "Illumination est le studio des Minions.",
    "Blue Sky est le studio de L’Âge de glace."
   ],
   "orale": "C’est Pixar ! Toy Story a révolutionné le cinéma d’animation.",
   "detail": "Pixar est issu d’une division informatique de Lucasfilm, rachetée par Steve Jobs en 1986. Disney a acheté le studio en 2006."
  },
  {
   "id": "CLA-DA-027",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU",
    "SEN"
   ],
   "difficulte": 1,
   "question": "Dans « Les Aristochats », comment s’appelle la chatte élégante qui vit à Paris avec ses trois chatons ?",
   "bonne": "Duchesse",
   "faux": [
    "Marie",
    "Perdita",
    "Nala"
   ],
   "explFaux": [
    "Marie est l’une des trois chatons, pas leur maman.",
    "Perdita est la maman dalmatienne des « 101 Dalmatiens ».",
    "Nala est une lionne du « Roi Lion »."
   ],
   "orale": "C’est Duchesse ! Elle vit à Paris avec ses chatons Toulouse, Berlioz et Marie.",
   "detail": "Le film sort en 1970. Duchesse et ses chatons sont aidés par O’Malley, un chat de gouttière qui adore le jazz."
  },
  {
   "id": "CLA-DA-028",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU",
    "SEN"
   ],
   "difficulte": 1,
   "question": "Qui a créé Mickey Mouse en 1928 avec le dessinateur Ub Iwerks ?",
   "bonne": "Walt Disney",
   "faux": [
    "Tex Avery",
    "Hanna et Barbera",
    "Max Fleischer"
   ],
   "explFaux": [
    "Tex Avery est connu pour Droopy et Daffy Duck.",
    "Hanna et Barbera ont créé Tom et Jerry.",
    "Max Fleischer a créé Betty Boop."
   ],
   "orale": "C’est Walt Disney, avec Ub Iwerks. Mickey devient célèbre en 1928 avec « Steamboat Willie », un des premiers dessins animés sonores.",
   "detail": "Walt Disney a imaginé Mickey après avoir perdu les droits d’un autre personnage, Oswald le lapin chanceux."
  },
  {
   "id": "CLA-DA-029",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU",
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dessin animé japonais, arrivé en France en 1978, met en scène le pilote Actarus et un robot géant ?",
   "bonne": "Goldorak",
   "faux": [
    "Albator",
    "Capitaine Flam",
    "Candy"
   ],
   "explFaux": [
    "Albator est un pirate de l’espace.",
    "Capitaine Flam est un aventurier scientifique.",
    "Candy est une héroïne de dessin animé pour jeunes filles."
   ],
   "orale": "C’est Goldorak ! Actarus pilote ce robot géant pour défendre la Terre contre les armées de Véga.",
   "detail": "La série est diffusée sur Antenne 2 à partir de 1978. Elle a marqué toute une génération et provoqué des débats sur la violence dans les dessins animés."
  },
  {
   "id": "CLA-DA-030",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU",
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Kirikou et la Sorcière », sorti en 1998 ?",
   "bonne": "Michel Ocelot",
   "faux": [
    "Sylvain Chomet",
    "René Laloux",
    "Paul Grimault"
   ],
   "explFaux": [
    "Sylvain Chomet a réalisé « Les Triplettes de Belleville ».",
    "René Laloux a réalisé « La Planète sauvage ».",
    "Paul Grimault a réalisé « Le Roi et l’Oiseau »."
   ],
   "orale": "C’est Michel Ocelot. Son petit héros Kirikou est minuscule, mais très malin face à la sorcière Karaba.",
   "detail": "Le film s’inspire de contes d’Afrique de l’Ouest. Michel Ocelot a ensuite réalisé « Azur et Asmar » et « Dilili à Paris »."
  },
  {
   "id": "CLA-DA-031",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel canard de Disney, toujours en tenue de marin, est célèbre pour son caractère colérique ?",
   "bonne": "Donald",
   "faux": [
    "Picsou",
    "Daffy Duck",
    "Dingo"
   ],
   "explFaux": [
    "Picsou est l’oncle riche de Donald.",
    "Daffy Duck appartient à Warner, pas à Disney.",
    "Dingo est un chien, pas un canard."
   ],
   "orale": "C’est Donald, le canard au caractère explosif. Sa voix si particulière est reconnaissable entre mille.",
   "detail": "Il apparaît pour la première fois en 1934 et devient vite l’un des personnages Disney les plus populaires."
  },
  {
   "id": "CLA-DA-032",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel dinosaure orange était la vedette de l’émission « L’Île aux enfants » ?",
   "bonne": "Casimir",
   "faux": [
    "Nounours",
    "Pimprenelle",
    "Dino"
   ],
   "explFaux": [
    "Nounours est l’ours en peluche de « Bonne nuit les petits ».",
    "Pimprenelle est une petite fille de « Bonne nuit les petits ».",
    "Dino est le dinosaure de la famille Pierrafeu."
   ],
   "orale": "C’est Casimir ! Le gentil dinosaure orange de « L’Île aux enfants » est resté dans toutes les mémoires.",
   "detail": "L’émission est diffusée sur TF1 à partir de 1974. Casimir est devenu l’idole de toute une génération d’enfants."
  },
  {
   "id": "CLA-DA-033",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Dans « Bonne nuit les petits », qui passe chaque soir pour endormir les enfants avec son sable ?",
   "bonne": "Le marchand de sable",
   "faux": [
    "Le Père Fouettard",
    "Le Père Noël",
    "Le Petit Poucet"
   ],
   "explFaux": [
    "Dans la tradition, le Père Fouettard punit les enfants désobéissants.",
    "Le Père Noël passe une fois par an, pas chaque soir.",
    "Le Petit Poucet est un héros de conte, pas de cette série."
   ],
   "orale": "C’est le marchand de sable ! Nicolas, Pimprenelle et Nounours l’attendent avant d’aller se coucher.",
   "detail": "La série pour tout-petits est diffusée à partir de 1962 à la télévision française."
  },
  {
   "id": "CLA-DA-034",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN",
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel personnage de dessin animé demande « Quoi de neuf, docteur ? » en croquant une carotte ?",
   "bonne": "Bugs Bunny",
   "faux": [
    "Daffy Duck",
    "Titi",
    "Droopy"
   ],
   "explFaux": [
    "Daffy Duck est un canard noir et fou.",
    "Titi est un petit canari jaune.",
    "Droopy est un chien triste et flegmatique."
   ],
   "orale": "C’est Bugs Bunny, le lapin malin des Looney Tunes. Il se moque toujours de ses poursuivants.",
   "detail": "Bugs Bunny est un personnage des studios Warner Bros. Sa forme connue apparaît en 1940, dans le court-métrage « A Wild Hare »."
  },
  {
   "id": "CLA-DA-101",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Au jeu pierre, feuille, ciseaux, qu’est-ce qui bat les ciseaux ?",
   "bonne": "La pierre",
   "faux": [
    "La feuille",
    "Les ciseaux",
    "La main ouverte"
   ],
   "explFaux": [
    "Les ciseaux coupent la feuille.",
    "C’est une égalité.",
    "La main ouverte représente la feuille."
   ],
   "orale": "La pierre casse les ciseaux.",
   "detail": ""
  },
  {
   "id": "CLA-DA-102",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de faces a un dé classique ?",
   "bonne": "Six",
   "faux": [
    "Quatre",
    "Huit",
    "Dix"
   ],
   "explFaux": [
    "Il y en a davantage.",
    "Ce serait un dé spécial.",
    "Ce serait un dé de jeu de rôle."
   ],
   "orale": "Un dé classique est un cube à six faces.",
   "detail": ""
  },
  {
   "id": "CLA-DA-103",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui fait rire au cirque avec un nez rouge ?",
   "bonne": "Le clown",
   "faux": [
    "Le dompteur",
    "Le funambule",
    "Le jongleur"
   ],
   "explFaux": [
    "Il travaille avec les animaux.",
    "Il marche sur un fil.",
    "Il lance des objets."
   ],
   "orale": "Le clown porte souvent un gros nez rouge.",
   "detail": ""
  },
  {
   "id": "CLA-DA-104",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que lance un jongleur en l’air ?",
   "bonne": "Des balles",
   "faux": [
    "Des maisons",
    "Des nuages",
    "Des rivières"
   ],
   "explFaux": [
    "C’est bien trop lourd.",
    "On ne peut pas les attraper.",
    "L’eau ne se jongle pas."
   ],
   "orale": "Le jongleur rattrape les balles sans les faire tomber.",
   "detail": ""
  },
  {
   "id": "CLA-DA-105",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel jeu consiste à trouver quelqu’un qui s’est caché ?",
   "bonne": "Cache-cache",
   "faux": [
    "La marelle",
    "La corde à sauter",
    "Les billes"
   ],
   "explFaux": [
    "On y saute sur des cases.",
    "On y saute par-dessus une corde.",
    "On y fait rouler des billes."
   ],
   "orale": "À cache-cache, on compte puis on cherche.",
   "detail": ""
  },
  {
   "id": "CLA-DA-106",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "À quel jeu de cartes la plus forte remporte-t-elle le pli, avec « bataille ! » en cas d’égalité ?",
   "bonne": "La bataille",
   "faux": [
    "Le puzzle",
    "Les dominos",
    "Le loto"
   ],
   "explFaux": [
    "Il n’utilise pas ces cartes.",
    "Ce sont des pièces à points.",
    "On y coche des numéros."
   ],
   "orale": "À la bataille, la carte la plus forte gagne.",
   "detail": ""
  },
  {
   "id": "CLA-DA-107",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on un jeu de pièces qu’on assemble pour former une image ?",
   "bonne": "Un puzzle",
   "faux": [
    "Un yoyo",
    "Une toupie",
    "Un cerf-volant"
   ],
   "explFaux": [
    "Il monte et descend au bout d’un fil.",
    "Elle tourne sur elle-même.",
    "Il vole au vent."
   ],
   "orale": "Chaque pièce a sa place.",
   "detail": ""
  },
  {
   "id": "CLA-DA-108",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle chanson chante-t-on pour fêter un anniversaire ?",
   "bonne": "Joyeux anniversaire",
   "faux": [
    "Au clair de la lune",
    "Frère Jacques",
    "Vive le vent"
   ],
   "explFaux": [
    "C’est une comptine du soir.",
    "Elle parle d’un moine qui dort.",
    "C’est une chanson d’hiver."
   ],
   "orale": "On la chante devant le gâteau.",
   "detail": ""
  },
  {
   "id": "CLA-DA-109",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans la comptine, que doit sonner Frère Jacques ?",
   "bonne": "Les matines",
   "faux": [
    "Le réveil de sa maman",
    "La récréation",
    "La trompette"
   ],
   "explFaux": [
    "La chanson parle de cloches.",
    "Ce n’est pas la comptine.",
    "Ce n’est pas la comptine."
   ],
   "orale": "« Sonnez les matines » : ce sont les cloches du matin.",
   "detail": ""
  },
  {
   "id": "CLA-DA-110",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quel pont danse-t-on dans une célèbre chanson ?",
   "bonne": "Le pont d’Avignon",
   "faux": [
    "Le pont Neuf",
    "Le pont du Gard",
    "Le pont de Normandie"
   ],
   "explFaux": [
    "Il est à Paris, mais ce n’est pas la chanson.",
    "C’est un aqueduc romain.",
    "Il est très moderne."
   ],
   "orale": "« Sur le pont d’Avignon, on y danse. »",
   "detail": ""
  },
  {
   "id": "CLA-DA-111",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où regarde-t-on un film sur un très grand écran ?",
   "bonne": "Au cinéma",
   "faux": [
    "À la boulangerie",
    "À la piscine",
    "Chez le dentiste"
   ],
   "explFaux": [
    "On y achète du pain.",
    "On y nage.",
    "On y soigne les dents."
   ],
   "orale": "La salle de cinéma a un grand écran.",
   "detail": ""
  },
  {
   "id": "CLA-DA-112",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la personne qui joue un rôle dans un film ?",
   "bonne": "Un acteur",
   "faux": [
    "Un spectateur",
    "Un projectionniste",
    "Un caissier"
   ],
   "explFaux": [
    "Il regarde.",
    "Il diffuse le film.",
    "Il vend les billets."
   ],
   "orale": "L’acteur ou l’actrice incarne un personnage.",
   "detail": ""
  },
  {
   "id": "CLA-DA-113",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi fait-on bouger une marionnette à fils ?",
   "bonne": "Des fils",
   "faux": [
    "Une télécommande",
    "Une pédale",
    "Un ventilateur"
   ],
   "explFaux": [
    "Ce n’est pas une marionnette à fils.",
    "Ce n’est pas son système.",
    "Il ne la dirige pas."
   ],
   "orale": "Le marionnettiste tire sur les fils.",
   "detail": ""
  },
  {
   "id": "CLA-DA-114",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel célèbre guignol vient de Lyon ?",
   "bonne": "Guignol",
   "faux": [
    "Polichinelle",
    "Arlequin",
    "Pierrot"
   ],
   "explFaux": [
    "Il vient de la tradition italienne.",
    "Il vient de la comédie italienne.",
    "Il vient surtout de la pantomime."
   ],
   "orale": "Guignol est né à Lyon vers 1808.",
   "detail": ""
  },
  {
   "id": "CLA-DA-115",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans le jeu des petits chevaux, que faut-il souvent faire pour sortir ?",
   "bonne": "Un six",
   "faux": [
    "Un un",
    "Un deux",
    "Un trois"
   ],
   "explFaux": [
    "La règle classique demande un six.",
    "La règle classique demande un six.",
    "La règle classique demande un six."
   ],
   "orale": "Le six permet de sortir de l’écurie.",
   "detail": ""
  },
  {
   "id": "CLA-DA-116",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Combien d’enseignes (cœur, pique…) compte un jeu de cartes français ?",
   "bonne": "Quatre",
   "faux": [
    "Deux",
    "Trois",
    "Six"
   ],
   "explFaux": [
    "Ce sont les couleurs d’encre.",
    "Il en manque une.",
    "C’est trop."
   ],
   "orale": "Cœur, carreau, trèfle et pique.",
   "detail": ""
  },
  {
   "id": "CLA-DA-117",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Au jeu du « Jacques a dit », quand faut-il obéir ?",
   "bonne": "Quand on entend « Jacques a dit »",
   "faux": [
    "Toujours",
    "Jamais",
    "Seulement le dimanche"
   ],
   "explFaux": [
    "On se ferait piéger.",
    "Le jeu serait impossible.",
    "Le jour ne compte pas."
   ],
   "orale": "Sans ces mots, on ne bouge pas.",
   "detail": ""
  },
  {
   "id": "CLA-DA-118",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel instrument frappe-t-on avec des baguettes ?",
   "bonne": "Le tambour",
   "faux": [
    "La guitare",
    "La flûte",
    "L’harmonica"
   ],
   "explFaux": [
    "On pince ses cordes.",
    "On souffle dedans.",
    "On souffle et on aspire."
   ],
   "orale": "Le tambour donne le rythme.",
   "detail": ""
  },
  {
   "id": "CLA-DA-119",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que souffle-t-on pour faire de la musique ?",
   "bonne": "Une trompette",
   "faux": [
    "Un violon",
    "Une harpe",
    "Un triangle"
   ],
   "explFaux": [
    "On frotte ses cordes.",
    "On pince ses cordes.",
    "On le frappe."
   ],
   "orale": "La trompette est un instrument à vent.",
   "detail": ""
  },
  {
   "id": "CLA-DA-120",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel déguisement porte-t-on souvent au carnaval ?",
   "bonne": "Un costume et un masque",
   "faux": [
    "Un cartable",
    "Un parapluie seulement",
    "Une serviette de bain"
   ],
   "explFaux": [
    "C’est pour l’école.",
    "Ce n’est pas un déguisement.",
    "C’est pour se sécher."
   ],
   "orale": "Au carnaval, on se déguise.",
   "detail": ""
  },
  {
   "id": "CLA-DA-121",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Aux échecs, quelle pièce faut-il mettre en échec et mat pour gagner ?",
   "bonne": "Le roi",
   "faux": [
    "La reine",
    "La tour",
    "Le fou"
   ],
   "explFaux": [
    "La prendre ne suffit pas à gagner.",
    "Elle n’est pas l’enjeu final.",
    "Il n’est pas l’enjeu final."
   ],
   "orale": "La partie est gagnée quand le roi ne peut plus s’échapper.",
   "detail": ""
  },
  {
   "id": "CLA-DA-122",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel jeu de société achète-t-on des rues et des gares ?",
   "bonne": "Le Monopoly",
   "faux": [
    "Le Cluedo",
    "Le Scrabble",
    "Le Risk"
   ],
   "explFaux": [
    "On y mène une enquête.",
    "On y forme des mots.",
    "On y conquiert des territoires."
   ],
   "orale": "On y bâtit des maisons et des hôtels.",
   "detail": ""
  },
  {
   "id": "CLA-DA-123",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel jeu forme-t-on des mots avec des lettres sur une grille ?",
   "bonne": "Le Scrabble",
   "faux": [
    "Le Uno",
    "Les dames",
    "Le Mikado"
   ],
   "explFaux": [
    "C’est un jeu de cartes de couleurs.",
    "On y déplace des pions.",
    "On y retire des baguettes."
   ],
   "orale": "Chaque lettre vaut des points.",
   "detail": ""
  },
  {
   "id": "CLA-DA-124",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel jeu vidéo un plombier moustachu à casquette rouge est-il le héros ?",
   "bonne": "Super Mario",
   "faux": [
    "Sonic",
    "Zelda",
    "Pac-Man"
   ],
   "explFaux": [
    "Son héros est un hérisson bleu.",
    "Son héros s’appelle Link.",
    "Son héros est un rond jaune."
   ],
   "orale": "Mario est la mascotte de Nintendo.",
   "detail": ""
  },
  {
   "id": "CLA-DA-125",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la créature jaune électrique la plus célèbre des Pokémon ?",
   "bonne": "Pikachu",
   "faux": [
    "Salamèche",
    "Bulbizarre",
    "Carapuce"
   ],
   "explFaux": [
    "C’est un Pokémon de feu.",
    "C’est un Pokémon plante.",
    "C’est un Pokémon eau."
   ],
   "orale": "Pikachu accompagne Sacha.",
   "detail": ""
  },
  {
   "id": "CLA-DA-126",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel jeu vidéo construit-on un monde avec des blocs cubiques ?",
   "bonne": "Minecraft",
   "faux": [
    "Tetris",
    "FIFA",
    "Mario Kart"
   ],
   "explFaux": [
    "On y empile des formes qui tombent.",
    "C’est un jeu de football.",
    "C’est un jeu de course."
   ],
   "orale": "On y mine et on construit.",
   "detail": ""
  },
  {
   "id": "CLA-DA-127",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Au Cluedo, que doit-on découvrir ?",
   "bonne": "Le coupable, l’arme et le lieu",
   "faux": [
    "Le prix des rues",
    "Le plus long mot",
    "La couleur du pion gagnant"
   ],
   "explFaux": [
    "C’est le Monopoly.",
    "C’est le Scrabble.",
    "Ce n’est pas le but."
   ],
   "orale": "C’est une enquête par élimination.",
   "detail": ""
  },
  {
   "id": "CLA-DA-128",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Au jeu Uno, que doit-on annoncer quand il reste une seule carte ?",
   "bonne": "Uno",
   "faux": [
    "Stop",
    "Bingo",
    "Échec"
   ],
   "explFaux": [
    "Ce n’est pas le mot prévu.",
    "C’est au loto ou bingo.",
    "C’est aux échecs."
   ],
   "orale": "Si on oublie, on peut être pénalisé.",
   "detail": ""
  },
  {
   "id": "CLA-DA-129",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel héros archéologue porte un chapeau et un fouet ?",
   "bonne": "Indiana Jones",
   "faux": [
    "James Bond",
    "Zorro",
    "Jack Sparrow"
   ],
   "explFaux": [
    "C’est un agent secret.",
    "C’est un justicier masqué.",
    "C’est un pirate."
   ],
   "orale": "Il est joué par Harrison Ford.",
   "detail": ""
  },
  {
   "id": "CLA-DA-130",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel groupe de héros compte Iron Man et Captain America ?",
   "bonne": "Les Avengers",
   "faux": [
    "La Ligue des justiciers",
    "Les X-Men",
    "Les Power Rangers"
   ],
   "explFaux": [
    "Elle réunit des héros de DC.",
    "Ce sont des mutants.",
    "Ce sont d’autres héros."
   ],
   "orale": "Les Avengers sont des héros Marvel.",
   "detail": ""
  },
  {
   "id": "CLA-DA-131",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle arme lumineuse utilisent les Jedi dans Star Wars ?",
   "bonne": "Le sabre laser",
   "faux": [
    "La baguette magique",
    "Le bouclier étoilé",
    "Le marteau"
   ],
   "explFaux": [
    "Elle est dans Harry Potter.",
    "C’est celui de Captain America.",
    "C’est celui de Thor."
   ],
   "orale": "Chaque sabre a sa couleur.",
   "detail": ""
  },
  {
   "id": "CLA-DA-132",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle école étudie Harry Potter au cinéma ?",
   "bonne": "Poudlard",
   "faux": [
    "Beauxbâtons",
    "Durmstrang",
    "L’école Xavier"
   ],
   "explFaux": [
    "C’est une autre école de sorciers.",
    "C’est une autre école de sorciers.",
    "Elle vient des X-Men."
   ],
   "orale": "Poudlard compte quatre maisons.",
   "detail": ""
  },
  {
   "id": "CLA-DA-133",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel chanteur est surnommé « le roi de la pop » ?",
   "bonne": "Michael Jackson",
   "faux": [
    "Elvis Presley",
    "Prince",
    "Freddie Mercury"
   ],
   "explFaux": [
    "On l’appelle le roi du rock.",
    "Son nom ne lui donne pas ce surnom.",
    "Il chantait dans Queen."
   ],
   "orale": "Il a popularisé le moonwalk.",
   "detail": ""
  },
  {
   "id": "CLA-DA-134",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de cordes a une guitare classique ?",
   "bonne": "Six",
   "faux": [
    "Quatre",
    "Cinq",
    "Douze"
   ],
   "explFaux": [
    "C’est le cas du violon.",
    "Ce n’est pas la guitare classique.",
    "C’est une variante."
   ],
   "orale": "La guitare classique a six cordes.",
   "detail": ""
  },
  {
   "id": "CLA-DA-135",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la personne qui dirige le tournage d’un film ?",
   "bonne": "Le réalisateur",
   "faux": [
    "Le spectateur",
    "Le figurant",
    "L’ouvreur"
   ],
   "explFaux": [
    "Il regarde le film.",
    "Il apparaît à l’arrière-plan.",
    "Il accueille dans la salle."
   ],
   "orale": "Le réalisateur guide acteurs et caméras.",
   "detail": ""
  },
  {
   "id": "CLA-DA-136",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle émission française propose des aventures sportives sur des îles ?",
   "bonne": "Koh-Lanta",
   "faux": [
    "Fort Boyard",
    "Motus",
    "The Voice"
   ],
   "explFaux": [
    "Elle se déroule dans un fort.",
    "C’est un jeu de mots.",
    "C’est un concours de chant."
   ],
   "orale": "On y allume le feu et on passe des épreuves.",
   "detail": ""
  },
  {
   "id": "CLA-DA-137",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle émission doit-on récupérer des clés dans un fort en mer ?",
   "bonne": "Fort Boyard",
   "faux": [
    "Koh-Lanta",
    "Intervilles",
    "Pékin Express"
   ],
   "explFaux": [
    "Elle se passe sur des îles.",
    "Elle oppose des villes.",
    "C’est une course en stop."
   ],
   "orale": "Le Père Fouras y pose des énigmes.",
   "detail": ""
  },
  {
   "id": "CLA-DA-138",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans le jeu de dames français, comment se déplacent les pions simples ?",
   "bonne": "En diagonale",
   "faux": [
    "En ligne droite",
    "En L",
    "En cercle"
   ],
   "explFaux": [
    "Ils restent sur les cases d’une couleur.",
    "C’est le cavalier aux échecs.",
    "Cela n’existe pas."
   ],
   "orale": "Les pions avancent en diagonale.",
   "detail": ""
  },
  {
   "id": "CLA-DA-139",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel jouet monte et descend au bout d’une ficelle ?",
   "bonne": "Le yo-yo",
   "faux": [
    "La toupie",
    "Le diabolo",
    "Le frisbee"
   ],
   "explFaux": [
    "Elle tourne au sol.",
    "Il roule sur un fil tendu entre deux baguettes.",
    "On le lance."
   ],
   "orale": "Le yo-yo s’enroule et se déroule.",
   "detail": ""
  },
  {
   "id": "CLA-DA-140",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le fait de parler à la place des acteurs dans une autre langue ?",
   "bonne": "Le doublage",
   "faux": [
    "Le sous-titrage",
    "Le montage",
    "Le bruitage"
   ],
   "explFaux": [
    "Ce sont des textes écrits.",
    "Il assemble les images.",
    "Il crée les sons."
   ],
   "orale": "Les voix sont réenregistrées.",
   "detail": ""
  },
  {
   "id": "CLA-DA-141",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel groupe britannique réunissait John, Paul, George et Ringo ?",
   "bonne": "Les Beatles",
   "faux": [
    "Les Rolling Stones",
    "Queen",
    "Oasis"
   ],
   "explFaux": [
    "Leur chanteur est Mick Jagger.",
    "Son chanteur était Freddie Mercury.",
    "C’est le groupe des frères Gallagher."
   ],
   "orale": "Les Beatles venaient de Liverpool.",
   "detail": ""
  },
  {
   "id": "CLA-DA-142",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel réalisateur a signé « Titanic » ?",
   "bonne": "James Cameron",
   "faux": [
    "Steven Spielberg",
    "Christopher Nolan",
    "Ridley Scott"
   ],
   "explFaux": [
    "Il a réalisé « Jurassic Park ».",
    "Il a réalisé « Inception ».",
    "Il a réalisé « Gladiator »."
   ],
   "orale": "Le film a obtenu onze Oscars.",
   "detail": ""
  },
  {
   "id": "CLA-DA-143",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film français de 2011 réunit Omar Sy et François Cluzet ?",
   "bonne": "Intouchables",
   "faux": [
    "Bienvenue chez les Ch’tis",
    "La Famille Bélier",
    "Les Visiteurs"
   ],
   "explFaux": [
    "Il réunit Dany Boon et Kad Merad.",
    "Elle date de 2014.",
    "Ils datent de 1993."
   ],
   "orale": "Ce fut un immense succès.",
   "detail": ""
  },
  {
   "id": "CLA-DA-144",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle série des jeunes affrontent-ils le Monde à l’envers ?",
   "bonne": "Stranger Things",
   "faux": [
    "Dark",
    "Riverdale",
    "Sherlock"
   ],
   "explFaux": [
    "Elle parle de voyages dans le temps en Allemagne.",
    "Ce n’est pas son intrigue.",
    "C’est une série d’enquêtes."
   ],
   "orale": "La ville s’appelle Hawkins.",
   "detail": ""
  },
  {
   "id": "CLA-DA-145",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle série espagnole met en scène des braqueurs aux masques de Dalí ?",
   "bonne": "La Casa de papel",
   "faux": [
    "Élite",
    "Vis a vis",
    "Narcos"
   ],
   "explFaux": [
    "Elle se passe dans un lycée.",
    "Elle se passe en prison.",
    "Elle parle de trafiquants en Colombie."
   ],
   "orale": "Le Professeur dirige le braquage.",
   "detail": ""
  },
  {
   "id": "CLA-DA-146",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans « Friends », comment s’appelle le café où se retrouve la bande ?",
   "bonne": "Central Perk",
   "faux": [
    "MacLaren’s",
    "Luke’s",
    "Monk’s"
   ],
   "explFaux": [
    "C’est le bar de « How I Met Your Mother ».",
    "C’est dans « Gilmore Girls ».",
    "C’est dans « Seinfeld »."
   ],
   "orale": "Le canapé orange y est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-147",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel chanteur belge a interprété « Alors on danse » ?",
   "bonne": "Stromae",
   "faux": [
    "Angèle",
    "Damso",
    "Jacques Brel"
   ],
   "explFaux": [
    "Elle est belge mais ne chante pas ce titre à l’origine.",
    "C’est un rappeur, sans ce tube.",
    "Il est d’une autre époque."
   ],
   "orale": "Le titre date de 2009.",
   "detail": ""
  },
  {
   "id": "CLA-DA-148",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel duo français porte des casques de robots ?",
   "bonne": "Daft Punk",
   "faux": [
    "Justice",
    "Air",
    "Cassius"
   ],
   "explFaux": [
    "Ils ne portaient pas ces casques.",
    "Ils ne portaient pas ces casques.",
    "Ils ne portaient pas ces casques."
   ],
   "orale": "Le duo s’est séparé en 2021.",
   "detail": ""
  },
  {
   "id": "CLA-DA-149",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel jeu vidéo est célèbre pour ses parties de « Battle Royale » avec construction ?",
   "bonne": "Fortnite",
   "faux": [
    "The Sims",
    "Tetris",
    "Animal Crossing"
   ],
   "explFaux": [
    "C’est un jeu de simulation de vie.",
    "C’est un jeu de réflexion.",
    "C’est un jeu paisible."
   ],
   "orale": "Le dernier survivant gagne.",
   "detail": ""
  },
  {
   "id": "CLA-DA-150",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans « The Legend of Zelda », comment s’appelle le héros que l’on dirige le plus souvent ?",
   "bonne": "Link",
   "faux": [
    "Zelda",
    "Ganon",
    "Navi"
   ],
   "explFaux": [
    "C’est la princesse.",
    "C’est l’ennemi.",
    "C’est une fée."
   ],
   "orale": "On confond souvent Link et Zelda.",
   "detail": ""
  },
  {
   "id": "CLA-DA-151",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle chanteuse a sorti l’album « 1989 » ?",
   "bonne": "Taylor Swift",
   "faux": [
    "Adele",
    "Rihanna",
    "Billie Eilish"
   ],
   "explFaux": [
    "Ses albums portent ses âges, comme « 25 ».",
    "Ce n’est pas son album.",
    "Elle est née après 2000."
   ],
   "orale": "L’album date de 2014.",
   "detail": ""
  },
  {
   "id": "CLA-DA-152",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui joue le capitaine Jack Sparrow ?",
   "bonne": "Johnny Depp",
   "faux": [
    "Orlando Bloom",
    "Brad Pitt",
    "Geoffrey Rush"
   ],
   "explFaux": [
    "Il joue Will Turner.",
    "Il n’est pas dans la saga.",
    "Il joue Barbossa."
   ],
   "orale": "La saga est « Pirates des Caraïbes ».",
   "detail": ""
  },
  {
   "id": "CLA-DA-153",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel réalisateur a créé « Jurassic Park » au cinéma ?",
   "bonne": "Steven Spielberg",
   "faux": [
    "George Lucas",
    "Peter Jackson",
    "Tim Burton"
   ],
   "explFaux": [
    "Il a créé « Star Wars ».",
    "Il a adapté « Le Seigneur des anneaux ».",
    "Il a réalisé « Beetlejuice »."
   ],
   "orale": "Le film date de 1993.",
   "detail": ""
  },
  {
   "id": "CLA-DA-154",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle récompense du cinéma est remise à Cannes ?",
   "bonne": "La Palme d’or",
   "faux": [
    "L’Oscar",
    "Le César",
    "Le Lion d’or"
   ],
   "explFaux": [
    "Il est remis à Los Angeles.",
    "Il est remis à Paris.",
    "Il est remis à Venise."
   ],
   "orale": "La Palme d’or est le prix suprême du festival.",
   "detail": ""
  },
  {
   "id": "CLA-DA-155",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appellent les récompenses du cinéma français ?",
   "bonne": "Les César",
   "faux": [
    "Les Molières",
    "Les Victoires",
    "Les Sept d’or"
   ],
   "explFaux": [
    "Ils récompensent le théâtre.",
    "Elles récompensent la musique.",
    "Ils récompensaient la télévision."
   ],
   "orale": "La cérémonie a lieu chaque année.",
   "detail": ""
  },
  {
   "id": "CLA-DA-156",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans le jeu « Les Loups-garous de Thiercelieux », qui peut espionner la nuit ?",
   "bonne": "La petite fille",
   "faux": [
    "Le chasseur",
    "La sorcière",
    "Cupidon"
   ],
   "explFaux": [
    "Il tire en mourant.",
    "Elle a deux potions.",
    "Il forme un couple."
   ],
   "orale": "Elle doit rester très discrète.",
   "detail": ""
  },
  {
   "id": "CLA-DA-157",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel chanteur français a interprété « Allumer le feu » ?",
   "bonne": "Johnny Hallyday",
   "faux": [
    "Florent Pagny",
    "Michel Sardou",
    "Eddy Mitchell"
   ],
   "explFaux": [
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre."
   ],
   "orale": "Johnny l’a chantée au Stade de France.",
   "detail": ""
  },
  {
   "id": "CLA-DA-158",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle série raconte l’histoire d’un professeur de chimie devenu fabricant de drogue ?",
   "bonne": "Breaking Bad",
   "faux": [
    "Dexter",
    "Dr House",
    "Lost"
   ],
   "explFaux": [
    "Son héros travaille pour la police.",
    "Son héros est médecin.",
    "Elle suit les rescapés d’un avion."
   ],
   "orale": "Walter White en est le héros.",
   "detail": ""
  },
  {
   "id": "CLA-DA-159",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel acteur interprète Iron Man dans les films Marvel ?",
   "bonne": "Robert Downey Jr.",
   "faux": [
    "Chris Evans",
    "Chris Hemsworth",
    "Mark Ruffalo"
   ],
   "explFaux": [
    "Il joue Captain America.",
    "Il joue Thor.",
    "Il joue Hulk."
   ],
   "orale": "Il incarne Tony Stark depuis 2008.",
   "detail": ""
  },
  {
   "id": "CLA-DA-160",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Au poker, quelle main bat toutes les autres sans joker ?",
   "bonne": "La quinte flush royale",
   "faux": [
    "Le carré",
    "Le full",
    "La couleur"
   ],
   "explFaux": [
    "Il est battu par la quinte flush.",
    "Il est battu par le carré.",
    "Elle est battue par le full."
   ],
   "orale": "C’est la suite de l’as au dix de même enseigne.",
   "detail": ""
  },
  {
   "id": "CLA-DA-161",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film sud-coréen a remporté l’Oscar du meilleur film en 2020 ?",
   "bonne": "Parasite",
   "faux": [
    "Old Boy",
    "Dernier Train pour Busan",
    "Mademoiselle"
   ],
   "explFaux": [
    "Il date de 2003.",
    "Il n’a pas eu cet Oscar.",
    "Il n’a pas eu cet Oscar."
   ],
   "orale": "Il est réalisé par Bong Joon-ho.",
   "detail": ""
  },
  {
   "id": "CLA-DA-162",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel réalisateur a signé « Inception » et « Interstellar » ?",
   "bonne": "Christopher Nolan",
   "faux": [
    "Denis Villeneuve",
    "David Fincher",
    "Quentin Tarantino"
   ],
   "explFaux": [
    "Il a réalisé « Dune ».",
    "Il a réalisé « Fight Club ».",
    "Il a réalisé « Pulp Fiction »."
   ],
   "orale": "Nolan aime jouer avec le temps.",
   "detail": ""
  },
  {
   "id": "CLA-DA-163",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Pulp Fiction » ?",
   "bonne": "Quentin Tarantino",
   "faux": [
    "Martin Scorsese",
    "Joel Coen",
    "Guy Ritchie"
   ],
   "explFaux": [
    "Il a réalisé « Les Affranchis ».",
    "Il a coréalisé « Fargo ».",
    "Il a réalisé « Snatch »."
   ],
   "orale": "Le film eut la Palme d’or en 1994.",
   "detail": ""
  },
  {
   "id": "CLA-DA-164",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film de 2001 montre Audrey Tautou à Montmartre ?",
   "bonne": "Le Fabuleux Destin d’Amélie Poulain",
   "faux": [
    "L’Auberge espagnole",
    "La Môme",
    "Coco avant Chanel"
   ],
   "explFaux": [
    "Il se passe à Barcelone.",
    "Elle date de 2007 avec Marion Cotillard.",
    "Il date de 2009."
   ],
   "orale": "Jean-Pierre Jeunet l’a réalisé.",
   "detail": ""
  },
  {
   "id": "CLA-DA-165",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle série se déroule dans le continent de Westeros ?",
   "bonne": "Game of Thrones",
   "faux": [
    "Vikings",
    "The Witcher",
    "Les Anneaux de pouvoir"
   ],
   "explFaux": [
    "Elle se déroule dans le monde nordique.",
    "Elle se déroule sur un autre continent.",
    "Ils se déroulent en Terre du Milieu."
   ],
   "orale": "Le trône de fer est l’enjeu.",
   "detail": ""
  },
  {
   "id": "CLA-DA-166",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle série française suit des agents d’artistes ?",
   "bonne": "Dix pour cent",
   "faux": [
    "Le Bureau des légendes",
    "Engrenages",
    "Lupin"
   ],
   "explFaux": [
    "Elle suit des espions.",
    "Elle suit police et justice.",
    "Elle suit un cambrioleur."
   ],
   "orale": "Des stars y jouent leur propre rôle.",
   "detail": ""
  },
  {
   "id": "CLA-DA-167",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui tient le rôle principal de la série « Lupin » sur Netflix ?",
   "bonne": "Omar Sy",
   "faux": [
    "Romain Duris",
    "Jean Dujardin",
    "Tahar Rahim"
   ],
   "explFaux": [
    "Il a joué Arsène Lupin au cinéma, pas dans cette série.",
    "Il n’est pas dans la série.",
    "Il n’est pas dans la série."
   ],
   "orale": "Son personnage s’inspire d’Arsène Lupin.",
   "detail": ""
  },
  {
   "id": "CLA-DA-168",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En 2023, quel film formait « Barbenheimer » avec « Oppenheimer » ?",
   "bonne": "Barbie",
   "faux": [
    "Wonka",
    "Elemental",
    "Napoléon"
   ],
   "explFaux": [
    "Il est sorti en fin d’année.",
    "Ce n’est pas le duo.",
    "Il est sorti plus tard."
   ],
   "orale": "Les deux films sont sortis le même jour.",
   "detail": ""
  },
  {
   "id": "CLA-DA-169",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle chanteuse française d’origine malienne a chanté « Djadja » ?",
   "bonne": "Aya Nakamura",
   "faux": [
    "Wejdene",
    "Shy’m",
    "Louane"
   ],
   "explFaux": [
    "Elle est connue pour « Anissa ».",
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre."
   ],
   "orale": "« Djadja » a connu un succès international.",
   "detail": ""
  },
  {
   "id": "CLA-DA-170",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel chanteur britannique a sorti « Shape of You » ?",
   "bonne": "Ed Sheeran",
   "faux": [
    "Harry Styles",
    "Sam Smith",
    "Lewis Capaldi"
   ],
   "explFaux": [
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre."
   ],
   "orale": "Le titre date de 2017.",
   "detail": ""
  },
  {
   "id": "CLA-DA-171",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel jeu de société consiste à faire deviner des mots avec des indices d’un seul mot, en équipes d’espions ?",
   "bonne": "Codenames",
   "faux": [
    "Dixit",
    "Time’s Up",
    "Taboo"
   ],
   "explFaux": [
    "On y devine des images avec des phrases.",
    "On y mime et décrit des personnages.",
    "On y évite des mots interdits."
   ],
   "orale": "Les indices doivent relier plusieurs cartes.",
   "detail": ""
  },
  {
   "id": "CLA-DA-172",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel jeu utilise des cartes illustrées de façon onirique et un conteur ?",
   "bonne": "Dixit",
   "faux": [
    "Uno",
    "Jungle Speed",
    "Dobble"
   ],
   "explFaux": [
    "C’est un jeu de couleurs.",
    "On y attrape un totem.",
    "On y repère un symbole commun."
   ],
   "orale": "Le conteur doit être ni trop clair ni trop obscur.",
   "detail": ""
  },
  {
   "id": "CLA-DA-173",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel studio japonais de jeux est l’éditeur de « Dark Souls » ?",
   "bonne": "FromSoftware",
   "faux": [
    "Capcom",
    "Square Enix",
    "Konami"
   ],
   "explFaux": [
    "Il édite « Resident Evil ».",
    "Il édite « Final Fantasy ».",
    "Il édite « Metal Gear »."
   ],
   "orale": "Ce studio a aussi créé « Elden Ring ».",
   "detail": ""
  },
  {
   "id": "CLA-DA-174",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel humoriste français a popularisé « Bref » à la télévision ?",
   "bonne": "Kyan Khojandi",
   "faux": [
    "Norman Thavaud",
    "Gad Elmaleh",
    "Florence Foresti"
   ],
   "explFaux": [
    "Il est connu pour ses vidéos en ligne.",
    "Il est connu pour ses spectacles.",
    "Elle est connue pour ses sketches."
   ],
   "orale": "La série courte date de 2011.",
   "detail": ""
  },
  {
   "id": "CLA-DA-175",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé la comédie « OSS 117 : Le Caire, nid d’espions » ?",
   "bonne": "Michel Hazanavicius",
   "faux": [
    "Alain Chabat",
    "Éric Lartigau",
    "Francis Veber"
   ],
   "explFaux": [
    "Il a réalisé « Mission Cléopâtre ».",
    "Il a réalisé « La Famille Bélier ».",
    "Il a réalisé « Le Dîner de cons »."
   ],
   "orale": "Jean Dujardin y joue l’agent secret.",
   "detail": ""
  },
  {
   "id": "CLA-DA-176",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film muet français a remporté cinq Oscars en 2012 ?",
   "bonne": "The Artist",
   "faux": [
    "Hugo Cabret",
    "Amour",
    "La Môme"
   ],
   "explFaux": [
    "Ce n’est pas un film français.",
    "C’est un film parlant.",
    "Elle n’est pas muette."
   ],
   "orale": "Jean Dujardin reçut l’Oscar du meilleur acteur.",
   "detail": ""
  },
  {
   "id": "CLA-DA-177",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel festival de musique a lieu en juillet à Carhaix ?",
   "bonne": "Les Vieilles Charrues",
   "faux": [
    "Les Eurockéennes",
    "Solidays",
    "Le Hellfest"
   ],
   "explFaux": [
    "Elles ont lieu à Belfort.",
    "Il a lieu à Paris.",
    "Il a lieu à Clisson."
   ],
   "orale": "C’est un grand rendez-vous breton.",
   "detail": ""
  },
  {
   "id": "CLA-DA-178",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville a lieu un grand festival de bande dessinée chaque début d’année ?",
   "bonne": "Angoulême",
   "faux": [
    "Annecy",
    "Avignon",
    "Deauville"
   ],
   "explFaux": [
    "Elle accueille le festival d’animation.",
    "Elle accueille un festival de théâtre.",
    "Elle accueille du cinéma."
   ],
   "orale": "Angoulême est une capitale de la BD.",
   "detail": ""
  },
  {
   "id": "CLA-DA-179",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel groupe de K-pop compte les membres Jungkook et Jimin ?",
   "bonne": "BTS",
   "faux": [
    "Blackpink",
    "Stray Kids",
    "EXO"
   ],
   "explFaux": [
    "C’est un groupe féminin.",
    "Ils n’en font pas partie.",
    "Ils n’en font pas partie."
   ],
   "orale": "BTS a un succès mondial.",
   "detail": ""
  },
  {
   "id": "CLA-DA-180",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui a composé la musique de « Il était une fois dans l’Ouest » ?",
   "bonne": "Ennio Morricone",
   "faux": [
    "John Williams",
    "Hans Zimmer",
    "Vladimir Cosma"
   ],
   "explFaux": [
    "Il a composé pour « Star Wars ».",
    "Il a composé pour « Gladiator ».",
    "Il a composé pour « La Boum »."
   ],
   "orale": "L’air d’harmonica est inoubliable.",
   "detail": ""
  },
  {
   "id": "CLA-DA-181",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel film de 1998 invite-t-on un naïf pour se moquer de lui ?",
   "bonne": "Le Dîner de cons",
   "faux": [
    "Le Père Noël est une ordure",
    "La Chèvre",
    "Les Bronzés"
   ],
   "explFaux": [
    "Il date de 1982.",
    "Elle date de 1981.",
    "Ils datent de 1978."
   ],
   "orale": "Thierry Lhermitte et Jacques Villeret s’y opposent.",
   "detail": ""
  },
  {
   "id": "CLA-DA-182",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Les Tontons flingueurs » ?",
   "bonne": "Georges Lautner",
   "faux": [
    "Michel Audiard",
    "Gérard Oury",
    "Henri Verneuil"
   ],
   "explFaux": [
    "Il a écrit les dialogues.",
    "Il a réalisé « La Grande Vadrouille ».",
    "Il a réalisé « Le Clan des Siciliens »."
   ],
   "orale": "Le film date de 1963.",
   "detail": ""
  },
  {
   "id": "CLA-DA-183",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quels acteurs forment le duo de « La Grande Vadrouille » ?",
   "bonne": "Bourvil et Louis de Funès",
   "faux": [
    "Gabin et Belmondo",
    "Depardieu et Pierre Richard",
    "Delon et Belmondo"
   ],
   "explFaux": [
    "Ils jouent dans « Un singe en hiver ».",
    "Ils jouent dans « La Chèvre ».",
    "Ils jouent dans « Borsalino »."
   ],
   "orale": "Ce film fut longtemps un record d’entrées.",
   "detail": ""
  },
  {
   "id": "CLA-DA-184",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel film de 2008 a fait découvrir Bergues au grand public ?",
   "bonne": "Bienvenue chez les Ch’tis",
   "faux": [
    "Rien à déclarer",
    "La Vie est un long fleuve tranquille",
    "Germinal"
   ],
   "explFaux": [
    "Il se passe à la frontière belge.",
    "Il date de 1988.",
    "Il date de 1993."
   ],
   "orale": "Dany Boon et Kad Merad jouent des postiers.",
   "detail": ""
  },
  {
   "id": "CLA-DA-185",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a composé la célèbre musique des « Dents de la mer » ?",
   "bonne": "John Williams",
   "faux": [
    "Ennio Morricone",
    "Michel Legrand",
    "Bernard Herrmann"
   ],
   "explFaux": [
    "Ce n’est pas son œuvre.",
    "Il a composé pour Jacques Demy.",
    "Il a composé pour « Psychose »."
   ],
   "orale": "Deux notes suffisent à créer la tension.",
   "detail": ""
  },
  {
   "id": "CLA-DA-186",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel film de Jacques Demy, entièrement chanté, a reçu la Palme d’or en 1964 ?",
   "bonne": "Les Parapluies de Cherbourg",
   "faux": [
    "Les Demoiselles de Rochefort",
    "Peau d’âne",
    "Lola"
   ],
   "explFaux": [
    "Il date de 1967.",
    "Il date de 1970.",
    "Il date de 1961."
   ],
   "orale": "La musique est de Michel Legrand.",
   "detail": ""
  },
  {
   "id": "CLA-DA-187",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle émission de lettres et de chiffres est un classique de la télévision française ?",
   "bonne": "Des chiffres et des lettres",
   "faux": [
    "Questions pour un champion",
    "La Roue de la fortune",
    "Le Juste Prix"
   ],
   "explFaux": [
    "C’est un jeu de culture générale.",
    "C’est un jeu de phrases cachées.",
    "On y estime des prix."
   ],
   "orale": "On y cherche le mot le plus long.",
   "detail": ""
  },
  {
   "id": "CLA-DA-188",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel présentateur est associé pendant des années à « Questions pour un champion » ?",
   "bonne": "Julien Lepers",
   "faux": [
    "Jean-Pierre Foucault",
    "Nagui",
    "Patrick Sabatier"
   ],
   "explFaux": [
    "Il a présenté « Qui veut gagner des millions ? ».",
    "Il a présenté « N’oubliez pas les paroles ».",
    "Ce n’est pas son émission principale."
   ],
   "orale": "Samuel Étienne lui a succédé.",
   "detail": ""
  },
  {
   "id": "CLA-DA-189",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quelle série le lieutenant à l’imperméable fripé résout-il des crimes ?",
   "bonne": "Columbo",
   "faux": [
    "Kojak",
    "Magnum",
    "Maigret"
   ],
   "explFaux": [
    "Il est connu pour sa sucette.",
    "Il porte des chemises hawaïennes.",
    "Il fume la pipe."
   ],
   "orale": "Peter Falk incarne Columbo.",
   "detail": ""
  },
  {
   "id": "CLA-DA-190",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle série des années 1980 oppose les Ewing autour du pétrole ?",
   "bonne": "Dallas",
   "faux": [
    "Dynastie",
    "Santa Barbara",
    "Côte Ouest"
   ],
   "explFaux": [
    "Elle suit les Carrington.",
    "Elle suit d’autres familles.",
    "C’est une série dérivée."
   ],
   "orale": "J. R. en est le célèbre méchant.",
   "detail": ""
  },
  {
   "id": "CLA-DA-191",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui chante « La Vie en rose » ?",
   "bonne": "Édith Piaf",
   "faux": [
    "Barbara",
    "Dalida",
    "Juliette Gréco"
   ],
   "explFaux": [
    "Elle chante « L’Aigle noir ».",
    "Elle chante « Paroles, paroles ».",
    "Elle chante « Déshabillez-moi »."
   ],
   "orale": "La chanson date des années 1940.",
   "detail": ""
  },
  {
   "id": "CLA-DA-192",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel auteur-compositeur belge a chanté « Ne me quitte pas » ?",
   "bonne": "Jacques Brel",
   "faux": [
    "Salvatore Adamo",
    "Georges Brassens",
    "Arno"
   ],
   "explFaux": [
    "Il chante « Tombe la neige ».",
    "Il est français.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "La chanson date de 1959.",
   "detail": ""
  },
  {
   "id": "CLA-DA-193",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel chanteur à la moustache a écrit « Les Copains d’abord » ?",
   "bonne": "Georges Brassens",
   "faux": [
    "Jean Ferrat",
    "Léo Ferré",
    "Claude Nougaro"
   ],
   "explFaux": [
    "Il chante « La Montagne ».",
    "Il chante « Avec le temps ».",
    "Il chante « Toulouse »."
   ],
   "orale": "Brassens venait de Sète.",
   "detail": ""
  },
  {
   "id": "CLA-DA-194",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel groupe français a chanté « L’Aventurier » ?",
   "bonne": "Indochine",
   "faux": [
    "Téléphone",
    "Noir Désir",
    "Les Rita Mitsouko"
   ],
   "explFaux": [
    "Ils chantent « Ça, c’est vraiment toi ».",
    "Ils chantent « Le vent nous portera ».",
    "Ils chantent « Marcia Baïla »."
   ],
   "orale": "Le titre évoque Bob Morane.",
   "detail": ""
  },
  {
   "id": "CLA-DA-195",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel jeu de société de conquête du monde utilise des armées sur une carte ?",
   "bonne": "Risk",
   "faux": [
    "Diplomatie télévisée",
    "Carcassonne",
    "Catane"
   ],
   "explFaux": [
    "Ce n’est pas le titre de ce jeu.",
    "On y pose des tuiles de paysage.",
    "On y colonise une île."
   ],
   "orale": "Les dés décident des combats.",
   "detail": ""
  },
  {
   "id": "CLA-DA-196",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Au tarot à quatre, combien de « bouts » existe-t-il ?",
   "bonne": "Trois",
   "faux": [
    "Un",
    "Quatre",
    "Vingt et un"
   ],
   "explFaux": [
    "Il y en a plus.",
    "Il n’y en a pas quatre.",
    "C’est le nom d’un atout."
   ],
   "orale": "Le 1, le 21 et l’Excuse.",
   "detail": ""
  },
  {
   "id": "CLA-DA-197",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "À la belote, quelle carte d’atout vaut le plus ?",
   "bonne": "Le valet",
   "faux": [
    "L’as",
    "Le neuf",
    "Le roi"
   ],
   "explFaux": [
    "Il vient après le neuf à l’atout.",
    "Il est deuxième.",
    "Il vaut peu."
   ],
   "orale": "À l’atout, le valet vaut 20 points.",
   "detail": ""
  },
  {
   "id": "CLA-DA-198",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Le Grand Bleu » ?",
   "bonne": "Luc Besson",
   "faux": [
    "Jean-Jacques Annaud",
    "Leos Carax",
    "Claude Zidi"
   ],
   "explFaux": [
    "Il a réalisé « L’Ours ».",
    "Il a réalisé « Les Amants du Pont-Neuf ».",
    "Il a réalisé des comédies."
   ],
   "orale": "Le film date de 1988.",
   "detail": ""
  },
  {
   "id": "CLA-DA-199",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle actrice a joué dans « La Boum » à ses débuts ?",
   "bonne": "Sophie Marceau",
   "faux": [
    "Isabelle Adjani",
    "Charlotte Gainsbourg",
    "Vanessa Paradis"
   ],
   "explFaux": [
    "Elle n’est pas dans ce film.",
    "Elle a débuté dans « L’Effrontée » notamment.",
    "Elle a débuté par la chanson."
   ],
   "orale": "Le film date de 1980.",
   "detail": ""
  },
  {
   "id": "CLA-DA-200",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui a réalisé « Les Enfants du paradis » ?",
   "bonne": "Marcel Carné",
   "faux": [
    "Jean Renoir",
    "René Clair",
    "Sacha Guitry"
   ],
   "explFaux": [
    "Il a réalisé « La Règle du jeu ».",
    "Il a réalisé « Les Belles de nuit ».",
    "Il a réalisé « Si Versailles m’était conté »."
   ],
   "orale": "Jacques Prévert en a écrit les dialogues.",
   "detail": ""
  },
  {
   "id": "CLA-DA-201",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel acteur jouait le gendarme Cruchot ?",
   "bonne": "Louis de Funès",
   "faux": [
    "Bourvil",
    "Michel Galabru",
    "Jean Lefebvre"
   ],
   "explFaux": [
    "Il ne jouait pas ce rôle.",
    "Il jouait l’adjudant Gerber.",
    "Il jouait un autre gendarme."
   ],
   "orale": "La série débute à Saint-Tropez en 1964.",
   "detail": ""
  },
  {
   "id": "CLA-DA-202",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chanteur interprétait « La Mer » avec succès ?",
   "bonne": "Charles Trenet",
   "faux": [
    "Tino Rossi",
    "Yves Montand",
    "Maurice Chevalier"
   ],
   "explFaux": [
    "Il est célèbre pour « Petit Papa Noël ».",
    "Il est célèbre pour « Les Feuilles mortes ».",
    "Il est célèbre pour « Prosper »."
   ],
   "orale": "Trenet était surnommé le Fou chantant.",
   "detail": ""
  },
  {
   "id": "CLA-DA-203",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui chantait « Petit Papa Noël » ?",
   "bonne": "Tino Rossi",
   "faux": [
    "Luis Mariano",
    "André Claveau",
    "Georges Guétary"
   ],
   "explFaux": [
    "Il chantait l’opérette.",
    "Ce n’est pas son grand succès de Noël.",
    "Il chantait aussi l’opérette."
   ],
   "orale": "Cette chanson date de 1946.",
   "detail": ""
  },
  {
   "id": "CLA-DA-204",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chanteur d’opérette a triomphé dans « Le Chanteur de Mexico » ?",
   "bonne": "Luis Mariano",
   "faux": [
    "Tino Rossi",
    "Bourvil",
    "Charles Aznavour"
   ],
   "explFaux": [
    "Il n’a pas créé ce rôle.",
    "Il jouait aussi dans le film, pas le rôle-titre.",
    "Il n’a pas créé ce rôle."
   ],
   "orale": "Mariano était d’origine basque.",
   "detail": ""
  },
  {
   "id": "CLA-DA-205",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui chantait « Bambino » en 1956 ?",
   "bonne": "Dalida",
   "faux": [
    "Gloria Lasso",
    "Édith Piaf",
    "Line Renaud"
   ],
   "explFaux": [
    "Elle l’a aussi chantée, mais le grand succès est ailleurs.",
    "Ce n’est pas son titre.",
    "Elle chantait « Ma cabane au Canada »."
   ],
   "orale": "Ce fut le premier grand succès de Dalida.",
   "detail": ""
  },
  {
   "id": "CLA-DA-206",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chanteur d’origine arménienne a chanté « La Bohème » ?",
   "bonne": "Charles Aznavour",
   "faux": [
    "Gilbert Bécaud",
    "Serge Reggiani",
    "Enrico Macias"
   ],
   "explFaux": [
    "Il chantait « Et maintenant ».",
    "Il chantait « Les Loups sont entrés dans Paris ».",
    "Il est d’origine algérienne."
   ],
   "orale": "Aznavour a chanté jusqu’à 94 ans.",
   "detail": ""
  },
  {
   "id": "CLA-DA-207",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel présentateur animait « La Piste aux étoiles » et le cirque à la télé ?",
   "bonne": "Roger Lanzac",
   "faux": [
    "Guy Lux",
    "Léon Zitrone",
    "Jacques Martin"
   ],
   "explFaux": [
    "Il animait « Intervilles ».",
    "Il commentait de grands événements.",
    "Il animait « L’École des fans »."
   ],
   "orale": "L’émission a marqué la télévision d’autrefois.",
   "detail": ""
  },
  {
   "id": "CLA-DA-208",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel animateur est associé à « Intervilles » ?",
   "bonne": "Guy Lux",
   "faux": [
    "Pierre Bellemare",
    "Michel Drucker",
    "Armand Jammot"
   ],
   "explFaux": [
    "Il est connu pour ses récits.",
    "Il est connu pour ses émissions de variétés.",
    "Il créa d’autres jeux."
   ],
   "orale": "Les vachettes faisaient partie du spectacle.",
   "detail": ""
  },
  {
   "id": "CLA-DA-209",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui animait « L’École des fans » ?",
   "bonne": "Jacques Martin",
   "faux": [
    "Michel Drucker",
    "Guy Lux",
    "Patrick Sébastien"
   ],
   "explFaux": [
    "Il animait « Champs-Élysées ».",
    "Il animait « Intervilles ».",
    "Il animait « Le Plus Grand Cabaret du monde »."
   ],
   "orale": "Des enfants y chantaient devant une vedette.",
   "detail": ""
  },
  {
   "id": "CLA-DA-210",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle émission dominicale de variétés Michel Drucker a-t-il longtemps animée ?",
   "bonne": "Vivement dimanche",
   "faux": [
    "Champs de courses",
    "Le Petit Rapporteur",
    "La Chance aux chansons"
   ],
   "explFaux": [
    "Ce n’est pas son titre.",
    "Il était de Jacques Martin.",
    "Elle était de Pascal Sevran."
   ],
   "orale": "Le canapé rouge est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-211",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel acteur incarnait Don Camillo ?",
   "bonne": "Fernandel",
   "faux": [
    "Gino Cervi",
    "Raimu",
    "Jean Gabin"
   ],
   "explFaux": [
    "Il jouait Peppone.",
    "Il mourut avant ces films.",
    "Il n’a pas tenu ce rôle."
   ],
   "orale": "Le curé affronte le maire Peppone.",
   "detail": ""
  },
  {
   "id": "CLA-DA-212",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quel film Jean Gabin partage-t-il l’affiche avec Bourvil en livrant du porc à Paris ?",
   "bonne": "La Traversée de Paris",
   "faux": [
    "Le Président",
    "Un singe en hiver",
    "Les Vieux de la vieille"
   ],
   "explFaux": [
    "Il porte sur la politique.",
    "Gabin y joue avec Belmondo.",
    "Bourvil n’y est pas."
   ],
   "orale": "Le film date de 1956.",
   "detail": ""
  },
  {
   "id": "CLA-DA-213",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle actrice française jouait dans « Et Dieu… créa la femme » ?",
   "bonne": "Brigitte Bardot",
   "faux": [
    "Michèle Morgan",
    "Martine Carol",
    "Simone Signoret"
   ],
   "explFaux": [
    "Elle est connue pour « Le Quai des brumes ».",
    "Elle jouait « Lola Montès ».",
    "Elle jouait « Casque d’or »."
   ],
   "orale": "Le film de Vadim date de 1956.",
   "detail": ""
  },
  {
   "id": "CLA-DA-214",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé et joué dans « Mon oncle » ?",
   "bonne": "Jacques Tati",
   "faux": [
    "Pierre Étaix",
    "Sacha Guitry",
    "Robert Dhéry"
   ],
   "explFaux": [
    "Il a travaillé avec Tati mais n’a pas réalisé ce film.",
    "Il n’a pas fait ce film.",
    "Il a réalisé « La Belle Américaine »."
   ],
   "orale": "Monsieur Hulot en est le héros.",
   "detail": ""
  },
  {
   "id": "CLA-DA-215",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel est le principe du jeu « Quitte ou double » ?",
   "bonne": "Doubler ses gains ou tout perdre",
   "faux": [
    "Deviner un prix",
    "Former un mot",
    "Chanter la suite"
   ],
   "explFaux": [
    "C’est « Le Juste Prix ».",
    "C’est un jeu de lettres.",
    "C’est un jeu musical."
   ],
   "orale": "Le candidat peut s’arrêter avant de risquer.",
   "detail": ""
  },
  {
   "id": "CLA-DA-216",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle danse à trois temps est typique des bals ?",
   "bonne": "La valse",
   "faux": [
    "Le tango",
    "Le twist",
    "La marche"
   ],
   "explFaux": [
    "Il se danse sur un autre rythme.",
    "Il est à quatre temps.",
    "Elle n’est pas à trois temps."
   ],
   "orale": "La valse se compte un, deux, trois.",
   "detail": ""
  },
  {
   "id": "CLA-DA-217",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle danse associe-t-on au bal musette et à l’accordéon ?",
   "bonne": "La java",
   "faux": [
    "Le hip-hop",
    "La salsa",
    "Le break"
   ],
   "explFaux": [
    "C’est une culture plus récente.",
    "Elle vient des Caraïbes et de New York.",
    "C’est une danse de rue."
   ],
   "orale": "La java est liée au bal musette.",
   "detail": ""
  },
  {
   "id": "CLA-DA-218",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel jeu se joue avec des cartons de numéros tirés au hasard ?",
   "bonne": "Le loto",
   "faux": [
    "Les dames",
    "La belote",
    "Les dominos"
   ],
   "explFaux": [
    "On y déplace des pions.",
    "C’est un jeu de cartes.",
    "On y assemble des points."
   ],
   "orale": "On crie « quine » pour une ligne.",
   "detail": ""
  },
  {
   "id": "CLA-DA-219",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Au Scrabble en français, combien de lettres chaque joueur garde-t-il sur son chevalet ?",
   "bonne": "Sept",
   "faux": [
    "Cinq",
    "Neuf",
    "Dix"
   ],
   "explFaux": [
    "C’est trop peu.",
    "C’est trop.",
    "C’est trop."
   ],
   "orale": "Placer ses sept lettres rapporte un bonus.",
   "detail": ""
  },
  {
   "id": "CLA-DA-220",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle émission de chansons animait Pascal Sevran ?",
   "bonne": "La Chance aux chansons",
   "faux": [
    "Taratata",
    "Âge tendre et tête de bois",
    "Numéro un"
   ],
   "explFaux": [
    "Elle est animée par Nagui.",
    "Elle était d’Albert Raisner.",
    "Elle était des Carpentier."
   ],
   "orale": "Elle mettait à l’honneur la chanson française.",
   "detail": ""
  },
  {
   "id": "CLA-DA-221",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Au jeu de l’oie, qu’est-ce qui fait avancer le pion ?",
   "bonne": "Les dés",
   "faux": [
    "Un sifflet",
    "Une raquette",
    "Une toupie musicale"
   ],
   "explFaux": [
    "Il ne fait pas avancer.",
    "Ce n’est pas ce jeu.",
    "Ce n’est pas la règle classique."
   ],
   "orale": "On avance du nombre de cases indiqué.",
   "detail": ""
  },
  {
   "id": "CLA-DA-222",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que doit-on reconstituer au jeu de « memory » ?",
   "bonne": "Des paires d’images",
   "faux": [
    "Des tours de cubes",
    "Des mots croisés",
    "Des colliers"
   ],
   "explFaux": [
    "Ce n’est pas le but.",
    "Ce n’est pas le but.",
    "Ce n’est pas le but."
   ],
   "orale": "On retourne deux cartes pour trouver les mêmes.",
   "detail": ""
  },
  {
   "id": "CLA-DA-223",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on les petites pièces rectangulaires avec des points ?",
   "bonne": "Les dominos",
   "faux": [
    "Les billes",
    "Les jetons de loto",
    "Les quilles"
   ],
   "explFaux": [
    "Elles sont rondes.",
    "Ils portent des numéros.",
    "On les renverse."
   ],
   "orale": "On assemble les côtés qui ont le même nombre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-224",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Au jeu de la marelle, comment avance-t-on ?",
   "bonne": "En sautant sur des cases",
   "faux": [
    "En nageant",
    "En pédalant",
    "En rampant"
   ],
   "explFaux": [
    "La marelle se trace au sol.",
    "Il n’y a pas de vélo.",
    "Ce n’est pas la règle."
   ],
   "orale": "On saute souvent à cloche-pied.",
   "detail": ""
  },
  {
   "id": "CLA-DA-225",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui fait apparaître un lapin dans un chapeau ?",
   "bonne": "Le magicien",
   "faux": [
    "Le boulanger",
    "Le maçon",
    "Le pompier"
   ],
   "explFaux": [
    "Il fait du pain.",
    "Il construit des murs.",
    "Il éteint les feux."
   ],
   "orale": "C’est un tour de magie classique.",
   "detail": ""
  },
  {
   "id": "CLA-DA-226",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que tient souvent le magicien pour faire ses tours ?",
   "bonne": "Une baguette",
   "faux": [
    "Une louche",
    "Un râteau",
    "Un marteau"
   ],
   "explFaux": [
    "Elle sert à la soupe.",
    "Il sert au jardin.",
    "Il sert à bricoler."
   ],
   "orale": "La baguette magique accompagne le tour.",
   "detail": ""
  },
  {
   "id": "CLA-DA-227",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le grand toit de toile du cirque ?",
   "bonne": "Le chapiteau",
   "faux": [
    "La tente de camping",
    "Le préau",
    "La véranda"
   ],
   "explFaux": [
    "Elle est petite.",
    "Il est à l’école.",
    "Elle est contre une maison."
   ],
   "orale": "Le spectacle a lieu sous le chapiteau.",
   "detail": ""
  },
  {
   "id": "CLA-DA-228",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait-on avec des craies de couleur dans la cour ?",
   "bonne": "Des dessins au sol",
   "faux": [
    "De la soupe",
    "Des avions réels",
    "De la musique"
   ],
   "explFaux": [
    "Les craies ne se mangent pas.",
    "C’est impossible.",
    "La craie n’est pas un instrument."
   ],
   "orale": "La pluie efface les dessins.",
   "detail": ""
  },
  {
   "id": "CLA-DA-229",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la fête où l’on cherche des œufs en chocolat ?",
   "bonne": "Pâques",
   "faux": [
    "Noël",
    "Halloween",
    "La Chandeleur"
   ],
   "explFaux": [
    "On y reçoit des cadeaux au sapin.",
    "On y cherche des bonbons.",
    "On y fait des crêpes."
   ],
   "orale": "La chasse aux œufs est à Pâques.",
   "detail": ""
  },
  {
   "id": "CLA-DA-230",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que mange-t-on traditionnellement à la Chandeleur ?",
   "bonne": "Des crêpes",
   "faux": [
    "Une bûche",
    "Des œufs en chocolat",
    "Une galette des Rois"
   ],
   "explFaux": [
    "C’est à Noël.",
    "C’est à Pâques.",
    "C’est à l’Épiphanie."
   ],
   "orale": "On fait sauter les crêpes.",
   "detail": ""
  },
  {
   "id": "CLA-DA-231",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que cherche-t-on dans la galette des Rois ?",
   "bonne": "La fève",
   "faux": [
    "Une bille",
    "Un bouton",
    "Une clé"
   ],
   "explFaux": [
    "Ce n’est pas la tradition.",
    "Ce n’est pas la tradition.",
    "Ce n’est pas la tradition."
   ],
   "orale": "Celui qui trouve la fève est roi ou reine.",
   "detail": ""
  },
  {
   "id": "CLA-DA-232",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "À quelle fête met-on un sapin décoré ?",
   "bonne": "Noël",
   "faux": [
    "Pâques",
    "La fête des Mères",
    "Le 14 juillet"
   ],
   "explFaux": [
    "On cherche des œufs.",
    "On offre des cadeaux aux mamans.",
    "On regarde des feux d’artifice."
   ],
   "orale": "Le sapin brille à Noël.",
   "detail": ""
  },
  {
   "id": "CLA-DA-233",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "À quelle fête creuse-t-on des citrouilles ?",
   "bonne": "Halloween",
   "faux": [
    "Pâques",
    "Noël",
    "La Chandeleur"
   ],
   "explFaux": [
    "On y voit des œufs.",
    "On y voit des sapins.",
    "On y voit des crêpes."
   ],
   "orale": "Halloween se fête le 31 octobre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-234",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que souffle-t-on sur un gâteau d’anniversaire ?",
   "bonne": "Des bougies",
   "faux": [
    "Des ballons",
    "Des fleurs",
    "Des cuillères"
   ],
   "explFaux": [
    "On les gonfle.",
    "On les sent.",
    "Elles servent à manger."
   ],
   "orale": "On fait un vœu en soufflant.",
   "detail": ""
  },
  {
   "id": "CLA-DA-235",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel jouet fait voler le vent au bout d’une ficelle ?",
   "bonne": "Un cerf-volant",
   "faux": [
    "Un yo-yo",
    "Une toupie",
    "Un hochet"
   ],
   "explFaux": [
    "Il monte et descend à la main.",
    "Elle tourne au sol.",
    "C’est un jouet de bébé."
   ],
   "orale": "Il faut du vent pour le faire voler.",
   "detail": ""
  },
  {
   "id": "CLA-DA-236",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on les jouets avec des briques qui s’emboîtent d’une célèbre marque danoise ?",
   "bonne": "Lego",
   "faux": [
    "Playmobil",
    "Barbie",
    "Puzzle"
   ],
   "explFaux": [
    "Ce sont surtout des figurines, d’une marque allemande.",
    "C’est une poupée.",
    "Ce sont des pièces plates."
   ],
   "orale": "Avec les briques, on construit ce qu’on veut.",
   "detail": ""
  },
  {
   "id": "CLA-DA-237",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait-on avec une corde à sauter ?",
   "bonne": "On saute par-dessus",
   "faux": [
    "On pêche",
    "On coud",
    "On dessine"
   ],
   "explFaux": [
    "Ce n’est pas un fil de pêche.",
    "Elle est trop grosse.",
    "Elle n’écrit pas."
   ],
   "orale": "On peut sauter seul ou à plusieurs.",
   "detail": ""
  },
  {
   "id": "CLA-DA-238",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans « Un, deux, trois, soleil », que faut-il faire quand le meneur se retourne ?",
   "bonne": "Ne plus bouger",
   "faux": [
    "Courir",
    "Chanter",
    "S’asseoir toujours"
   ],
   "explFaux": [
    "On serait vu.",
    "Ce n’est pas la règle.",
    "Il suffit de rester immobile."
   ],
   "orale": "Celui qui bouge recommence.",
   "detail": ""
  },
  {
   "id": "CLA-DA-239",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quelle poupée célèbre a été lancée aux États-Unis en 1959 ?",
   "bonne": "Barbie",
   "faux": [
    "Corolle",
    "Poupette",
    "Matriochka"
   ],
   "explFaux": [
    "C’est une marque française.",
    "Ce n’est pas elle.",
    "C’est une poupée russe traditionnelle."
   ],
   "orale": "Barbie est fabriquée par Mattel.",
   "detail": ""
  },
  {
   "id": "CLA-DA-240",
   "theme": "TH_CLA_DA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on les spectacles avec des poupées que l’on anime ?",
   "bonne": "Des marionnettes",
   "faux": [
    "Des feux d’artifice",
    "Des défilés",
    "Des concerts"
   ],
   "explFaux": [
    "Ce sont des fusées lumineuses.",
    "On y marche.",
    "On y écoute de la musique."
   ],
   "orale": "Le marionnettiste se cache souvent.",
   "detail": ""
  },
  {
   "id": "CLA-DA-241",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Au Scrabble, avec quoi forme-t-on des mots ?",
   "bonne": "Des lettres sur des jetons",
   "faux": [
    "Des cartes à jouer",
    "Des dés à points",
    "Des figurines"
   ],
   "explFaux": [
    "Elles ne portent pas les lettres du jeu.",
    "Ils ne forment pas de mots.",
    "Ce n’est pas ce jeu."
   ],
   "orale": "Chaque lettre a une valeur.",
   "detail": ""
  },
  {
   "id": "CLA-DA-242",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Aux échecs, quelle pièce se déplace en « L » ?",
   "bonne": "Le cavalier",
   "faux": [
    "Le fou",
    "La tour",
    "Le pion"
   ],
   "explFaux": [
    "Il va en diagonale.",
    "Elle va en ligne droite.",
    "Il avance tout droit."
   ],
   "orale": "Le cavalier peut sauter par-dessus les pièces.",
   "detail": ""
  },
  {
   "id": "CLA-DA-243",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de cases compte un échiquier ?",
   "bonne": "64",
   "faux": [
    "32",
    "100",
    "81"
   ],
   "explFaux": [
    "C’est le nombre de pièces au départ.",
    "C’est le damier des dames à la française.",
    "C’est une grille de sudoku."
   ],
   "orale": "Huit rangées de huit cases.",
   "detail": ""
  },
  {
   "id": "CLA-DA-244",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la grille de chiffres de 1 à 9 à compléter ?",
   "bonne": "Un sudoku",
   "faux": [
    "Un mot mêlé",
    "Un rébus",
    "Un labyrinthe"
   ],
   "explFaux": [
    "Il contient des lettres.",
    "C’est une devinette en images.",
    "On y cherche un chemin."
   ],
   "orale": "Chaque chiffre apparaît une fois par ligne.",
   "detail": ""
  },
  {
   "id": "CLA-DA-245",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel jeu vidéo fait-on des courses avec des carapaces à lancer ?",
   "bonne": "Mario Kart",
   "faux": [
    "Gran Turismo",
    "Need for Speed",
    "Forza"
   ],
   "explFaux": [
    "Il n’a pas de carapaces.",
    "Il n’a pas de carapaces.",
    "Il n’a pas de carapaces."
   ],
   "orale": "Les carapaces ralentissent les adversaires.",
   "detail": ""
  },
  {
   "id": "CLA-DA-246",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel hérisson bleu court très vite dans les jeux vidéo ?",
   "bonne": "Sonic",
   "faux": [
    "Mario",
    "Kirby",
    "Crash"
   ],
   "explFaux": [
    "C’est un plombier.",
    "C’est une boule rose.",
    "C’est un bandicoot."
   ],
   "orale": "Sonic ramasse des anneaux.",
   "detail": ""
  },
  {
   "id": "CLA-DA-247",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans Tetris, que fait-on disparaître ?",
   "bonne": "Des lignes complètes",
   "faux": [
    "Des ennemis",
    "Des cartes",
    "Des pièces d’or"
   ],
   "explFaux": [
    "Il n’y en a pas.",
    "Ce n’est pas ce jeu.",
    "Ce n’est pas le but."
   ],
   "orale": "On emboîte les formes qui tombent.",
   "detail": ""
  },
  {
   "id": "CLA-DA-248",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle créature verte de Minecraft explose près du joueur ?",
   "bonne": "Le creeper",
   "faux": [
    "Le zombie",
    "L’enderman",
    "Le squelette"
   ],
   "explFaux": [
    "Il attaque sans exploser.",
    "Il se téléporte.",
    "Il tire des flèches."
   ],
   "orale": "Son sifflement annonce le danger.",
   "detail": ""
  },
  {
   "id": "CLA-DA-249",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Avec quel partenaire McFly fait-il ses vidéos de défis ?",
   "bonne": "Carlito",
   "faux": [
    "Cyprien",
    "Squeezie",
    "Norman"
   ],
   "explFaux": [
    "Il fait ses propres vidéos.",
    "Il fait ses propres vidéos.",
    "Il fait ses propres vidéos."
   ],
   "orale": "McFly et Carlito sont connus pour leurs défis.",
   "detail": ""
  },
  {
   "id": "CLA-DA-250",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle émission des coachs se retournent-ils dans leur fauteuil ?",
   "bonne": "The Voice",
   "faux": [
    "Koh-Lanta",
    "Top Chef",
    "Danse avec les stars"
   ],
   "explFaux": [
    "C’est une émission d’aventure.",
    "C’est un concours de cuisine.",
    "C’est un concours de danse."
   ],
   "orale": "Les auditions se font à l’aveugle.",
   "detail": ""
  },
  {
   "id": "CLA-DA-251",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle émission française met en compétition des chefs cuisiniers ?",
   "bonne": "Top Chef",
   "faux": [
    "The Voice",
    "Fort Boyard",
    "Ninja Warrior"
   ],
   "explFaux": [
    "C’est du chant.",
    "Ce sont des épreuves dans un fort.",
    "C’est un parcours sportif."
   ],
   "orale": "Les candidats passent des épreuves culinaires.",
   "detail": ""
  },
  {
   "id": "CLA-DA-252",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle le monstre vert grincheux héros d’un film de DreamWorks ?",
   "bonne": "Shrek",
   "faux": [
    "Hulk",
    "Yoda",
    "Le Grinch"
   ],
   "explFaux": [
    "C’est un héros Marvel.",
    "C’est un maître Jedi.",
    "Il vient d’une autre histoire."
   ],
   "orale": "Shrek vit dans un marais.",
   "detail": ""
  },
  {
   "id": "CLA-DA-253",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans les films Harry Potter, quel sport joue-t-on sur des balais ?",
   "bonne": "Le Quidditch",
   "faux": [
    "Le polo",
    "Le hockey",
    "Le Blitzball"
   ],
   "explFaux": [
    "Il se joue à cheval.",
    "Il se joue avec des crosses sur sol ou glace.",
    "Il vient d’un jeu vidéo."
   ],
   "orale": "L’attrapeur cherche le Vif d’or.",
   "detail": ""
  },
  {
   "id": "CLA-DA-254",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle saga de films met en scène Katniss Everdeen ?",
   "bonne": "Hunger Games",
   "faux": [
    "Divergente",
    "Le Labyrinthe",
    "Twilight"
   ],
   "explFaux": [
    "Son héroïne s’appelle Tris.",
    "Son héros s’appelle Thomas.",
    "Son héroïne s’appelle Bella."
   ],
   "orale": "Katniss est archère.",
   "detail": ""
  },
  {
   "id": "CLA-DA-255",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel acteur joue Harry Potter au cinéma ?",
   "bonne": "Daniel Radcliffe",
   "faux": [
    "Rupert Grint",
    "Tom Felton",
    "Elijah Wood"
   ],
   "explFaux": [
    "Il joue Ron.",
    "Il joue Drago.",
    "Il joue Frodon."
   ],
   "orale": "Il avait onze ans au premier film.",
   "detail": ""
  },
  {
   "id": "CLA-DA-256",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans « Star Wars », qui est le père de Luke Skywalker ?",
   "bonne": "Dark Vador",
   "faux": [
    "Obi-Wan Kenobi",
    "Han Solo",
    "Yoda"
   ],
   "explFaux": [
    "C’est son maître.",
    "C’est son ami.",
    "C’est un maître Jedi."
   ],
   "orale": "La révélation est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-257",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel robot doré accompagne R2-D2 ?",
   "bonne": "C-3PO",
   "faux": [
    "Wall-E",
    "BB-8",
    "K-2SO"
   ],
   "explFaux": [
    "Il vient d’un autre film.",
    "Il est rond et blanc et orange.",
    "Il est sombre."
   ],
   "orale": "C-3PO parle de très nombreuses langues.",
   "detail": ""
  },
  {
   "id": "CLA-DA-258",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel super-héros est mordu par une araignée ?",
   "bonne": "Spider-Man",
   "faux": [
    "Batman",
    "Superman",
    "Flash"
   ],
   "explFaux": [
    "Il n’a pas de pouvoir venant d’une morsure.",
    "Il vient de Krypton.",
    "Il est frappé par la foudre."
   ],
   "orale": "Peter Parker devient Spider-Man.",
   "detail": ""
  },
  {
   "id": "CLA-DA-259",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel héros masqué vit à Gotham City ?",
   "bonne": "Batman",
   "faux": [
    "Superman",
    "Iron Man",
    "Aquaman"
   ],
   "explFaux": [
    "Il vit à Metropolis.",
    "Il est chez Marvel.",
    "Il vit dans les mers."
   ],
   "orale": "Bruce Wayne est Batman.",
   "detail": ""
  },
  {
   "id": "CLA-DA-260",
   "theme": "TH_CLA_DA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans Pokémon, comment appelle-t-on la boule qui sert à capturer ?",
   "bonne": "Une Poké Ball",
   "faux": [
    "Un cristal",
    "Une lampe",
    "Un filet magique"
   ],
   "explFaux": [
    "Ce n’est pas l’objet.",
    "Ce n’est pas l’objet.",
    "Ce n’est pas l’objet habituel."
   ],
   "orale": "On la lance vers le Pokémon.",
   "detail": ""
  },
  {
   "id": "CLA-DA-261",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel groupe britannique a chanté « Bohemian Rhapsody » ?",
   "bonne": "Queen",
   "faux": [
    "The Who",
    "Pink Floyd",
    "The Police"
   ],
   "explFaux": [
    "Ils ont chanté « My Generation ».",
    "Ils ont chanté « Money ».",
    "Ils ont chanté « Roxanne »."
   ],
   "orale": "Freddie Mercury en est l’auteur.",
   "detail": ""
  },
  {
   "id": "CLA-DA-262",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel chanteur a interprété « Formidable » ?",
   "bonne": "Stromae",
   "faux": [
    "Orelsan",
    "Soprano",
    "Vianney"
   ],
   "explFaux": [
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre."
   ],
   "orale": "Le clip fut tourné dans la rue à Bruxelles.",
   "detail": ""
  },
  {
   "id": "CLA-DA-263",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel rappeur normand a sorti « Basique » ?",
   "bonne": "Orelsan",
   "faux": [
    "Nekfeu",
    "Bigflo",
    "Lomepal"
   ],
   "explFaux": [
    "Ce n’est pas son titre.",
    "Il forme un duo avec Oli.",
    "Ce n’est pas son titre."
   ],
   "orale": "Orelsan vient de Caen.",
   "detail": ""
  },
  {
   "id": "CLA-DA-264",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel duo de rappeurs toulousains est formé de deux frères ?",
   "bonne": "Bigflo et Oli",
   "faux": [
    "PNL",
    "IAM",
    "NTM"
   ],
   "explFaux": [
    "Ce sont deux frères de l’Essonne.",
    "C’est un groupe marseillais.",
    "C’est un duo de Seine-Saint-Denis."
   ],
   "orale": "Ils viennent de Toulouse.",
   "detail": ""
  },
  {
   "id": "CLA-DA-265",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel groupe de rap marseillais a chanté « Je danse le Mia » ?",
   "bonne": "IAM",
   "faux": [
    "NTM",
    "La Fonky Family",
    "Sniper"
   ],
   "explFaux": [
    "Il vient de Seine-Saint-Denis.",
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre."
   ],
   "orale": "Le titre évoque les années 1980.",
   "detail": ""
  },
  {
   "id": "CLA-DA-266",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle chanteuse belge a interprété « Balance ton quoi » ?",
   "bonne": "Angèle",
   "faux": [
    "Lous and the Yakuza",
    "Selah Sue",
    "Maurane"
   ],
   "explFaux": [
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre.",
    "Elle est d’une autre génération."
   ],
   "orale": "Angèle est la sœur de Roméo Elvis.",
   "detail": ""
  },
  {
   "id": "CLA-DA-267",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel chanteur canadien a sorti « Blinding Lights » ?",
   "bonne": "The Weeknd",
   "faux": [
    "Justin Bieber",
    "Drake",
    "Shawn Mendes"
   ],
   "explFaux": [
    "Il est canadien, mais ce n’est pas son titre.",
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre."
   ],
   "orale": "La chanson date de 2019.",
   "detail": ""
  },
  {
   "id": "CLA-DA-268",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle série d’animation pour adultes suit la famille Simpson ?",
   "bonne": "Les Simpson",
   "faux": [
    "South Park",
    "Les Griffin",
    "American Dad"
   ],
   "explFaux": [
    "Elle suit des enfants du Colorado.",
    "Elle suit une autre famille.",
    "Elle suit la famille Smith."
   ],
   "orale": "Homer travaille à la centrale nucléaire.",
   "detail": ""
  },
  {
   "id": "CLA-DA-269",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle série le lycéen Otis a-t-il une mère sexologue ?",
   "bonne": "Sex Education",
   "faux": [
    "Skins",
    "Heartstopper",
    "Élite"
   ],
   "explFaux": [
    "Elle n’a pas ce héros.",
    "Elle suit Nick et Charlie.",
    "Elle est espagnole."
   ],
   "orale": "La série est diffusée sur Netflix.",
   "detail": ""
  },
  {
   "id": "CLA-DA-270",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans la série « Mercredi », de quelle famille vient l’héroïne ?",
   "bonne": "La famille Addams",
   "faux": [
    "La famille Munster",
    "La famille Cullen",
    "La famille Weasley"
   ],
   "explFaux": [
    "C’est « Les Monstres ».",
    "Elle vient de Twilight.",
    "Elle vient de Harry Potter."
   ],
   "orale": "Jenna Ortega joue Mercredi.",
   "detail": ""
  },
  {
   "id": "CLA-DA-271",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle série coréenne met en scène des jeux d’enfants mortels ?",
   "bonne": "Squid Game",
   "faux": [
    "Alice in Borderland",
    "All of Us Are Dead",
    "Kingdom"
   ],
   "explFaux": [
    "Elle est japonaise.",
    "Elle parle de zombies.",
    "C’est une série historique de zombies."
   ],
   "orale": "Le survivant gagne une somme énorme.",
   "detail": ""
  },
  {
   "id": "CLA-DA-272",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel réalisateur a signé « Edward aux mains d’argent » ?",
   "bonne": "Tim Burton",
   "faux": [
    "Guillermo del Toro",
    "Wes Anderson",
    "Terry Gilliam"
   ],
   "explFaux": [
    "Il a réalisé « Le Labyrinthe de Pan ».",
    "Il a réalisé « The Grand Budapest Hotel ».",
    "Il a réalisé « Brazil »."
   ],
   "orale": "Johnny Depp y joue Edward.",
   "detail": ""
  },
  {
   "id": "CLA-DA-273",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film montre Marty McFly voyager en DeLorean ?",
   "bonne": "Retour vers le futur",
   "faux": [
    "Terminator",
    "L’Armée des douze singes",
    "Les Visiteurs"
   ],
   "explFaux": [
    "Son voyageur est un robot.",
    "Le voyage n’est pas en DeLorean.",
    "Les héros viennent du Moyen Âge."
   ],
   "orale": "La voiture doit atteindre 88 miles à l’heure.",
   "detail": ""
  },
  {
   "id": "CLA-DA-274",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel film un petit extraterrestre veut « téléphoner maison » ?",
   "bonne": "E.T.",
   "faux": [
    "Alien",
    "Men in Black",
    "Rencontres du troisième type"
   ],
   "explFaux": [
    "La créature y est dangereuse.",
    "Il suit des agents.",
    "Le personnage célèbre n’y est pas."
   ],
   "orale": "Spielberg l’a réalisé en 1982.",
   "detail": ""
  },
  {
   "id": "CLA-DA-275",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film d’horreur met en scène un clown nommé Grippe-Sou ?",
   "bonne": "Ça",
   "faux": [
    "Scream",
    "Halloween",
    "Joker"
   ],
   "explFaux": [
    "Son tueur porte un masque blanc.",
    "Son tueur est Michael Myers.",
    "C’est un autre clown."
   ],
   "orale": "Le film adapte Stephen King.",
   "detail": ""
  },
  {
   "id": "CLA-DA-276",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel jeu de société demande de dessiner pour faire deviner ?",
   "bonne": "Pictionary",
   "faux": [
    "Trivial Pursuit",
    "Monopoly",
    "Cluedo"
   ],
   "explFaux": [
    "On y répond à des questions.",
    "On y achète des rues.",
    "On y enquête."
   ],
   "orale": "Il est interdit d’écrire des lettres.",
   "detail": ""
  },
  {
   "id": "CLA-DA-277",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel jeu faut-il mimer et faire deviner des personnalités en trois manches ?",
   "bonne": "Time’s Up",
   "faux": [
    "Uno",
    "Dobble",
    "Azul"
   ],
   "explFaux": [
    "C’est un jeu de cartes de couleurs.",
    "On repère des symboles.",
    "On pose des carreaux."
   ],
   "orale": "Chaque manche est plus restrictive.",
   "detail": ""
  },
  {
   "id": "CLA-DA-278",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel jeu consiste à retirer des blocs d’une tour sans la faire tomber ?",
   "bonne": "Jenga",
   "faux": [
    "Mikado",
    "Puissance 4",
    "Rummikub"
   ],
   "explFaux": [
    "On retire des baguettes.",
    "On aligne des jetons.",
    "On pose des tuiles numérotées."
   ],
   "orale": "La tour devient de plus en plus fragile.",
   "detail": ""
  },
  {
   "id": "CLA-DA-279",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Au Puissance 4, combien de jetons faut-il aligner ?",
   "bonne": "Quatre",
   "faux": [
    "Trois",
    "Cinq",
    "Six"
   ],
   "explFaux": [
    "C’est le morpion.",
    "Il n’en faut pas cinq.",
    "C’est trop."
   ],
   "orale": "L’alignement peut être en diagonale.",
   "detail": ""
  },
  {
   "id": "CLA-DA-280",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans Catane, quelle ressource n’est pas une carte du jeu de base ?",
   "bonne": "L’or",
   "faux": [
    "Le bois",
    "Le blé",
    "L’argile"
   ],
   "explFaux": [
    "Il en fait partie.",
    "Il en fait partie.",
    "Elle en fait partie."
   ],
   "orale": "Les ressources sont bois, argile, laine, blé et minerai.",
   "detail": ""
  },
  {
   "id": "CLA-DA-281",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel réalisateur a signé les films « Dune » sortis depuis 2021 ?",
   "bonne": "Denis Villeneuve",
   "faux": [
    "Christopher Nolan",
    "Ridley Scott",
    "David Lynch"
   ],
   "explFaux": [
    "Il n’a pas réalisé ces films.",
    "Il a réalisé « Seul sur Mars ».",
    "Il a réalisé l’adaptation de 1984."
   ],
   "orale": "Timothée Chalamet joue Paul Atréides.",
   "detail": ""
  },
  {
   "id": "CLA-DA-282",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle réalisatrice a signé le film « Barbie » ?",
   "bonne": "Greta Gerwig",
   "faux": [
    "Sofia Coppola",
    "Chloé Zhao",
    "Olivia Wilde"
   ],
   "explFaux": [
    "Elle a réalisé « Lost in Translation ».",
    "Elle a réalisé « Nomadland ».",
    "Elle a réalisé « Booksmart »."
   ],
   "orale": "Margot Robbie joue Barbie.",
   "detail": ""
  },
  {
   "id": "CLA-DA-283",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film français a remporté la Palme d’or en 2021 ?",
   "bonne": "Titane",
   "faux": [
    "Annette",
    "Les Olympiades",
    "BAC Nord"
   ],
   "explFaux": [
    "Il n’a pas eu la Palme.",
    "Il n’a pas eu la Palme.",
    "Il n’était pas en compétition."
   ],
   "orale": "Julia Ducournau l’a réalisé.",
   "detail": ""
  },
  {
   "id": "CLA-DA-284",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film de Justine Triet a eu la Palme d’or en 2023 ?",
   "bonne": "Anatomie d’une chute",
   "faux": [
    "Sibyl",
    "Victoria",
    "La Zone d’intérêt"
   ],
   "explFaux": [
    "Il date de 2019.",
    "Il date de 2016.",
    "Il est de Jonathan Glazer."
   ],
   "orale": "Le film a aussi obtenu un Oscar du scénario.",
   "detail": ""
  },
  {
   "id": "CLA-DA-285",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle série raconte les luttes d’une famille propriétaire d’un empire des médias ?",
   "bonne": "Succession",
   "faux": [
    "Mad Men",
    "The Crown",
    "Billions"
   ],
   "explFaux": [
    "Elle suit des publicitaires.",
    "Elle suit la famille royale.",
    "Elle oppose un procureur et un financier."
   ],
   "orale": "Les enfants Roy veulent prendre la suite.",
   "detail": ""
  },
  {
   "id": "CLA-DA-286",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle série britannique suit la vie d’Élisabeth II ?",
   "bonne": "The Crown",
   "faux": [
    "Downton Abbey",
    "Victoria",
    "Bridgerton"
   ],
   "explFaux": [
    "Elle suit une famille aristocratique fictive.",
    "Elle suit la reine du 19e siècle.",
    "C’est une romance historique fictive."
   ],
   "orale": "Plusieurs actrices jouent la reine.",
   "detail": ""
  },
  {
   "id": "CLA-DA-287",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle série post-apocalyptique est tirée d’un jeu vidéo avec Joel et Ellie ?",
   "bonne": "The Last of Us",
   "faux": [
    "The Walking Dead",
    "Fallout",
    "Arcane"
   ],
   "explFaux": [
    "Elle vient d’une bande dessinée.",
    "Elle a d’autres héros.",
    "C’est une série animée."
   ],
   "orale": "Pedro Pascal joue Joel.",
   "detail": ""
  },
  {
   "id": "CLA-DA-288",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel jeu a été élu jeu de l’année aux Game Awards 2023 ?",
   "bonne": "Baldur’s Gate 3",
   "faux": [
    "Elden Ring",
    "Hogwarts Legacy",
    "Starfield"
   ],
   "explFaux": [
    "Il fut élu en 2022.",
    "Il ne l’a pas emporté.",
    "Il ne l’a pas emporté."
   ],
   "orale": "Larian en est le studio.",
   "detail": ""
  },
  {
   "id": "CLA-DA-289",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel studio a créé « The Witcher 3 » ?",
   "bonne": "CD Projekt Red",
   "faux": [
    "Ubisoft",
    "Bethesda",
    "BioWare"
   ],
   "explFaux": [
    "Il édite « Assassin’s Creed ».",
    "Il édite « Skyrim ».",
    "Il a créé « Mass Effect »."
   ],
   "orale": "Le studio est polonais.",
   "detail": ""
  },
  {
   "id": "CLA-DA-290",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle entreprise française édite « Assassin’s Creed » ?",
   "bonne": "Ubisoft",
   "faux": [
    "Ankama",
    "Quantic Dream",
    "Focus"
   ],
   "explFaux": [
    "Elle a créé « Dofus ».",
    "Elle a créé « Detroit ».",
    "Ce n’est pas son titre."
   ],
   "orale": "La saga traverse l’Histoire.",
   "detail": ""
  },
  {
   "id": "CLA-DA-291",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "De quelle région vient le rappeur SCH ?",
   "bonne": "La région de Marseille",
   "faux": [
    "La région de Lille",
    "La Bretagne",
    "L’Alsace"
   ],
   "explFaux": [
    "Il n’en vient pas.",
    "Il n’en vient pas.",
    "Il n’en vient pas."
   ],
   "orale": "SCH est d’Aubagne.",
   "detail": ""
  },
  {
   "id": "CLA-DA-292",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle chanteuse a sorti « Dernière danse » ?",
   "bonne": "Indila",
   "faux": [
    "Zaz",
    "Louane",
    "Tal"
   ],
   "explFaux": [
    "Elle chante « Je veux ».",
    "Elle chante « Avenir ».",
    "Ce n’est pas son titre."
   ],
   "orale": "La chanson date de 2013.",
   "detail": ""
  },
  {
   "id": "CLA-DA-293",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle chanteuse a popularisé « Je veux » en 2010 ?",
   "bonne": "Zaz",
   "faux": [
    "Camille",
    "Olivia Ruiz",
    "Christine and the Queens"
   ],
   "explFaux": [
    "Ce n’est pas son titre.",
    "Elle chante « La Femme chocolat ».",
    "C’est un autre univers."
   ],
   "orale": "Sa voix éraillée l’a fait connaître.",
   "detail": ""
  },
  {
   "id": "CLA-DA-294",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel album a révélé Christine and the Queens en 2014 ?",
   "bonne": "Chaleur humaine",
   "faux": [
    "Racine carrée",
    "Brol",
    "Civilisation"
   ],
   "explFaux": [
    "C’est un album de Stromae.",
    "C’est un album d’Angèle.",
    "C’est un album d’Orelsan."
   ],
   "orale": "La chanson « Christine » en est tirée.",
   "detail": ""
  },
  {
   "id": "CLA-DA-295",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle humoriste a joué le spectacle « Madame Foresti » ?",
   "bonne": "Florence Foresti",
   "faux": [
    "Blanche Gardin",
    "Muriel Robin",
    "Camille Lellouche"
   ],
   "explFaux": [
    "Ses spectacles portent d’autres titres.",
    "C’est une autre génération.",
    "Ce n’est pas son spectacle."
   ],
   "orale": "Foresti a aussi présenté les César.",
   "detail": ""
  },
  {
   "id": "CLA-DA-296",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel humoriste a joué le spectacle « L’autre c’est moi » ?",
   "bonne": "Gad Elmaleh",
   "faux": [
    "Jamel Debbouze",
    "Dany Boon",
    "Franck Dubosc"
   ],
   "explFaux": [
    "Ses spectacles ont d’autres titres.",
    "Il a joué « À s’baraque et en ch’ti ».",
    "Il a joué « Romantique »."
   ],
   "orale": "Chouchou est un de ses personnages.",
   "detail": ""
  },
  {
   "id": "CLA-DA-297",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a lancé le Jamel Comedy Club ?",
   "bonne": "Jamel Debbouze",
   "faux": [
    "Gad Elmaleh",
    "Dany Boon",
    "Franck Dubosc"
   ],
   "explFaux": [
    "Ce n’est pas son club.",
    "Ce n’est pas son club.",
    "Ce n’est pas son club."
   ],
   "orale": "Le club a révélé de nombreux talents.",
   "detail": ""
  },
  {
   "id": "CLA-DA-298",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film d’Éric Toledano et Olivier Nakache se passe pendant un mariage ?",
   "bonne": "Le Sens de la fête",
   "faux": [
    "Hors normes",
    "Samba",
    "Nos jours heureux"
   ],
   "explFaux": [
    "Il parle d’accompagnement de jeunes autistes.",
    "Il suit un sans-papiers.",
    "Il se passe en colonie."
   ],
   "orale": "Jean-Pierre Bacri y est traiteur.",
   "detail": ""
  },
  {
   "id": "CLA-DA-299",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Astérix et Obélix : Mission Cléopâtre » ?",
   "bonne": "Alain Chabat",
   "faux": [
    "Claude Zidi",
    "Thomas Langmann",
    "Guillaume Canet"
   ],
   "explFaux": [
    "Il a réalisé le premier film.",
    "Il a coréalisé le troisième.",
    "Il a réalisé « L’Empire du Milieu »."
   ],
   "orale": "Le film est sorti en 2002.",
   "detail": ""
  },
  {
   "id": "CLA-DA-300",
   "theme": "TH_CLA_DA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle comédie de 2014 traite des mariages mixtes dans la famille Verneuil ?",
   "bonne": "Qu’est-ce qu’on a fait au Bon Dieu ?",
   "faux": [
    "La Famille Bélier",
    "Papa ou maman",
    "Les Tuche"
   ],
   "explFaux": [
    "Elle parle d’une famille sourde.",
    "Elle parle d’un divorce.",
    "Ils parlent d’une famille de gagnants au loto."
   ],
   "orale": "Christian Clavier y joue le père.",
   "detail": ""
  },
  {
   "id": "CLA-DA-301",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel film de 1993 envoie un chevalier et son serviteur dans le présent ?",
   "bonne": "Les Visiteurs",
   "faux": [
    "Hibernatus",
    "La Folie des grandeurs",
    "Le Bossu"
   ],
   "explFaux": [
    "Le héros y est congelé.",
    "L’intrigue est en Espagne.",
    "C’est un film de cape et d’épée."
   ],
   "orale": "Jean Reno et Christian Clavier en sont les héros.",
   "detail": ""
  },
  {
   "id": "CLA-DA-302",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel film un groupe de vacanciers part au ski après le Club Med ?",
   "bonne": "Les Bronzés font du ski",
   "faux": [
    "Les Bronzés",
    "Papy fait de la résistance",
    "Viens chez moi, j’habite chez une copine"
   ],
   "explFaux": [
    "Le premier se passe en Côte d’Ivoire.",
    "Il se passe pendant l’Occupation.",
    "Il se passe en ville."
   ],
   "orale": "C’est la troupe du Splendid.",
   "detail": ""
  },
  {
   "id": "CLA-DA-303",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Le Père Noël est une ordure » au cinéma ?",
   "bonne": "Jean-Marie Poiré",
   "faux": [
    "Patrice Leconte",
    "Claude Zidi",
    "Gérard Oury"
   ],
   "explFaux": [
    "Il a réalisé « Les Bronzés ».",
    "Il a réalisé « Les Ripoux ».",
    "Il a réalisé « Rabbi Jacob »."
   ],
   "orale": "La pièce fut créée par le Splendid.",
   "detail": ""
  },
  {
   "id": "CLA-DA-304",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Les Aventures de Rabbi Jacob » ?",
   "bonne": "Gérard Oury",
   "faux": [
    "Jean Girault",
    "Édouard Molinaro",
    "Philippe de Broca"
   ],
   "explFaux": [
    "Il a réalisé la série des Gendarmes.",
    "Il a réalisé « Oscar ».",
    "Il a réalisé « L’Homme de Rio »."
   ],
   "orale": "Louis de Funès y est Victor Pivert.",
   "detail": ""
  },
  {
   "id": "CLA-DA-305",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel film de 1962 avec Belmondo et Gabin se passe à Tigreville ?",
   "bonne": "Un singe en hiver",
   "faux": [
    "Le Président",
    "Mélodie en sous-sol",
    "Cent mille dollars au soleil"
   ],
   "explFaux": [
    "Belmondo n’y joue pas.",
    "Gabin y joue avec Delon.",
    "Gabin n’y est pas."
   ],
   "orale": "Le film adapte Antoine Blondin.",
   "detail": ""
  },
  {
   "id": "CLA-DA-306",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel film Belmondo joue-t-il Michel Poiccard ?",
   "bonne": "À bout de souffle",
   "faux": [
    "Pierrot le fou",
    "L’Homme de Rio",
    "Le Doulos"
   ],
   "explFaux": [
    "Son personnage s’appelle Ferdinand.",
    "Son personnage s’appelle Adrien.",
    "Son personnage s’appelle Silien."
   ],
   "orale": "Godard l’a réalisé en 1960.",
   "detail": ""
  },
  {
   "id": "CLA-DA-307",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « Les 400 Coups » ?",
   "bonne": "François Truffaut",
   "faux": [
    "Jean-Luc Godard",
    "Claude Chabrol",
    "Louis Malle"
   ],
   "explFaux": [
    "Il a réalisé « Le Mépris ».",
    "Il a réalisé « Le Beau Serge ».",
    "Il a réalisé « Zazie dans le métro »."
   ],
   "orale": "Antoine Doinel en est le héros.",
   "detail": ""
  },
  {
   "id": "CLA-DA-308",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel film de 1986 adapté de Pagnol réunit Montand et Depardieu ?",
   "bonne": "Jean de Florette",
   "faux": [
    "La Gloire de mon père",
    "La Femme du boulanger",
    "Regain"
   ],
   "explFaux": [
    "Il date de 1990.",
    "Elle date de 1938.",
    "Il date de 1937."
   ],
   "orale": "Claude Berri l’a réalisé.",
   "detail": ""
  },
  {
   "id": "CLA-DA-309",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle émission de débats littéraires Bernard Pivot animait-il ?",
   "bonne": "Apostrophes",
   "faux": [
    "Le Grand Échiquier",
    "Cinq colonnes à la une",
    "La Grande Librairie"
   ],
   "explFaux": [
    "Elle était de Jacques Chancel.",
    "C’est un magazine d’information.",
    "Elle fut animée par François Busnel."
   ],
   "orale": "Elle passait le vendredi soir.",
   "detail": ""
  },
  {
   "id": "CLA-DA-310",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel présentateur animait « Le Grand Échiquier » ?",
   "bonne": "Jacques Chancel",
   "faux": [
    "Bernard Pivot",
    "Michel Polac",
    "Frédéric Mitterrand"
   ],
   "explFaux": [
    "Il animait « Apostrophes ».",
    "Il animait « Droit de réponse ».",
    "Il animait d’autres émissions."
   ],
   "orale": "Chancel animait aussi « Radioscopie ».",
   "detail": ""
  },
  {
   "id": "CLA-DA-311",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle série française des années 1990 suit un commissaire joué par Roger Hanin ?",
   "bonne": "Navarro",
   "faux": [
    "Julie Lescaut",
    "Maigret",
    "Une femme d’honneur"
   ],
   "explFaux": [
    "Son héroïne est jouée par Véronique Genest.",
    "Il est joué par Bruno Cremer dans ces années.",
    "Son héroïne est Corinne Touzet."
   ],
   "orale": "Les « mulets » entourent Navarro.",
   "detail": ""
  },
  {
   "id": "CLA-DA-312",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel feuilleton marseillais débute en 2004 sur France 3 ?",
   "bonne": "Plus belle la vie",
   "faux": [
    "Sous le soleil",
    "Demain nous appartient",
    "Un si grand soleil"
   ],
   "explFaux": [
    "Il se passe à Saint-Tropez.",
    "Il se passe à Sète.",
    "Il se passe à Montpellier."
   ],
   "orale": "Le quartier du Mistral est fictif.",
   "detail": ""
  },
  {
   "id": "CLA-DA-313",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel chanteur a sorti « Aline » en 1965 ?",
   "bonne": "Christophe",
   "faux": [
    "Hervé Vilard",
    "Claude François",
    "Adamo"
   ],
   "explFaux": [
    "Il chante « Capri, c’est fini ».",
    "Il chante « Belles ! Belles ! Belles ! ».",
    "Il chante « Inch’Allah »."
   ],
   "orale": "C’est un slow très célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-314",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui chantait « Capri, c’est fini » ?",
   "bonne": "Hervé Vilard",
   "faux": [
    "Christophe",
    "Frank Alamo",
    "Michel Delpech"
   ],
   "explFaux": [
    "Il chante « Aline ».",
    "Ce n’est pas son titre.",
    "Il chante « Pour un flirt »."
   ],
   "orale": "La chanson date de 1965.",
   "detail": ""
  },
  {
   "id": "CLA-DA-315",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui chantait « Comme d’habitude » avant sa version anglaise « My Way » ?",
   "bonne": "Claude François",
   "faux": [
    "Sardou",
    "Johnny Hallyday",
    "Bécaud"
   ],
   "explFaux": [
    "Ce n’est pas son titre original.",
    "Il ne l’a pas créée.",
    "Il chantait « Nathalie »."
   ],
   "orale": "Paul Anka écrivit le texte anglais.",
   "detail": ""
  },
  {
   "id": "CLA-DA-316",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle chanteuse a interprété « Göttingen » ?",
   "bonne": "Barbara",
   "faux": [
    "Juliette Gréco",
    "Mireille Mathieu",
    "Françoise Hardy"
   ],
   "explFaux": [
    "Elle ne l’a pas créée.",
    "Ce n’est pas son titre.",
    "Elle chante « Tous les garçons et les filles »."
   ],
   "orale": "La chanson célèbre la réconciliation.",
   "detail": ""
  },
  {
   "id": "CLA-DA-317",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui chantait « Tous les garçons et les filles » ?",
   "bonne": "Françoise Hardy",
   "faux": [
    "Sylvie Vartan",
    "Sheila",
    "France Gall"
   ],
   "explFaux": [
    "Elle chante « La plus belle pour aller danser ».",
    "Elle chante « L’école est finie ».",
    "Elle chante « Poupée de cire »."
   ],
   "orale": "Ce titre de 1962 l’a révélée.",
   "detail": ""
  },
  {
   "id": "CLA-DA-318",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a remporté l’Eurovision en 1965 avec « Poupée de cire, poupée de son » ?",
   "bonne": "France Gall",
   "faux": [
    "Marie Myriam",
    "Isabelle Aubret",
    "Frida Boccara"
   ],
   "explFaux": [
    "Elle gagna en 1977.",
    "Elle gagna en 1962.",
    "Elle gagna en 1969."
   ],
   "orale": "Elle chantait pour le Luxembourg.",
   "detail": ""
  },
  {
   "id": "CLA-DA-319",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle chanteuse a offert à la France l’Eurovision en 1977 ?",
   "bonne": "Marie Myriam",
   "faux": [
    "France Gall",
    "Amina",
    "Joëlle Ursull"
   ],
   "explFaux": [
    "Elle gagna en 1965 pour le Luxembourg.",
    "Elle termina deuxième en 1991.",
    "Elle termina deuxième en 1990."
   ],
   "orale": "Sa chanson était « L’Oiseau et l’Enfant ».",
   "detail": ""
  },
  {
   "id": "CLA-DA-320",
   "theme": "TH_CLA_DA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Au bridge, combien de cartes reçoit chaque joueur ?",
   "bonne": "Treize",
   "faux": [
    "Huit",
    "Cinq",
    "Dix-huit"
   ],
   "explFaux": [
    "C’est la belote.",
    "C’est une main de poker.",
    "C’est au tarot à quatre."
   ],
   "orale": "Les 52 cartes sont partagées en quatre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-321",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Sur quelle station Zappy Max animait-il « Quitte ou double » ?",
   "bonne": "Radio Luxembourg",
   "faux": [
    "France Culture",
    "FIP",
    "Radio Nova"
   ],
   "explFaux": [
    "Ce n’est pas la station du jeu.",
    "Elle est plus tardive.",
    "Elle est plus tardive."
   ],
   "orale": "Radio Luxembourg est l’ancêtre de RTL.",
   "detail": ""
  },
  {
   "id": "CLA-DA-322",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel comique a rendu célèbre le sketch du « Schmilblick » ?",
   "bonne": "Coluche",
   "faux": [
    "Fernand Raynaud",
    "Raymond Devos",
    "Thierry Le Luron"
   ],
   "explFaux": [
    "Il a créé « Le 22 à Asnières ».",
    "Il est connu pour les jeux de mots.",
    "Il était surtout imitateur."
   ],
   "orale": "Le mot venait de Pierre Dac.",
   "detail": ""
  },
  {
   "id": "CLA-DA-323",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui est l’auteur du sketch « Le 22 à Asnières » ?",
   "bonne": "Fernand Raynaud",
   "faux": [
    "Coluche",
    "Raymond Devos",
    "Robert Lamoureux"
   ],
   "explFaux": [
    "Il est plus tardif.",
    "Il a créé « Sens interdit ».",
    "Il a créé « La chasse au canard »."
   ],
   "orale": "On essaie d’obtenir un numéro au téléphone.",
   "detail": ""
  },
  {
   "id": "CLA-DA-324",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel humoriste était célèbre pour « La mer démontée » ?",
   "bonne": "Raymond Devos",
   "faux": [
    "Fernand Raynaud",
    "Bourvil",
    "Francis Blanche"
   ],
   "explFaux": [
    "Ses sketchs sont d’un autre style.",
    "Il est connu pour ses chansons comiques.",
    "Il est connu pour ses canulars."
   ],
   "orale": "Devos jonglait avec les mots.",
   "detail": ""
  },
  {
   "id": "CLA-DA-325",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel duo comique a créé le sketch du « Sâr Rabindranath Duval » ?",
   "bonne": "Pierre Dac et Francis Blanche",
   "faux": [
    "Poiret et Serrault",
    "Grosso et Modo",
    "Roger Pierre et Jean-Marc Thibault"
   ],
   "explFaux": [
    "Ils sont connus pour « La Cage aux folles ».",
    "Ce sont des seconds rôles.",
    "Ils ont d’autres sketchs."
   ],
   "orale": "« Il peut le dire ! » est resté célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-326",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle pièce puis film avec Michel Serrault se passe dans un cabaret de Saint-Tropez ?",
   "bonne": "La Cage aux folles",
   "faux": [
    "Oscar",
    "Boeing Boeing",
    "Le Dîner de cons"
   ],
   "explFaux": [
    "L’action se passe chez un industriel.",
    "L’action concerne des hôtesses.",
    "L’action se passe à Paris."
   ],
   "orale": "Serrault y joue Zaza Napoli.",
   "detail": ""
  },
  {
   "id": "CLA-DA-327",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui jouait le père colérique dans « Oscar » ?",
   "bonne": "Louis de Funès",
   "faux": [
    "Bourvil",
    "Fernandel",
    "Bernard Blier"
   ],
   "explFaux": [
    "Il n’y joue pas.",
    "Il n’y joue pas.",
    "Il n’y tient pas ce rôle."
   ],
   "orale": "La pièce fut un grand succès.",
   "detail": ""
  },
  {
   "id": "CLA-DA-328",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chanteur interprétait « Les Feuilles mortes » au cinéma et sur scène ?",
   "bonne": "Yves Montand",
   "faux": [
    "Charles Trenet",
    "Tino Rossi",
    "Léo Ferré"
   ],
   "explFaux": [
    "Il est connu pour « La Mer ».",
    "Il est connu pour « Marinella ».",
    "Il est connu pour « Paris canaille »."
   ],
   "orale": "Paroles de Prévert, musique de Kosma.",
   "detail": ""
  },
  {
   "id": "CLA-DA-329",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chanteur était surnommé « Monsieur 100 000 volts » ?",
   "bonne": "Gilbert Bécaud",
   "faux": [
    "Claude François",
    "Johnny Hallyday",
    "Charles Aznavour"
   ],
   "explFaux": [
    "Il n’avait pas ce surnom.",
    "On l’appelle l’idole des jeunes.",
    "Il n’avait pas ce surnom."
   ],
   "orale": "Il enflammait l’Olympia.",
   "detail": ""
  },
  {
   "id": "CLA-DA-330",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle salle parisienne est célèbre pour ses lettres rouges et ses chanteurs ?",
   "bonne": "L’Olympia",
   "faux": [
    "L’Opéra Garnier",
    "La Comédie-Française",
    "Le Lido"
   ],
   "explFaux": [
    "Il accueille surtout l’opéra et la danse.",
    "C’est un théâtre.",
    "C’est un cabaret de revues."
   ],
   "orale": "Bruno Coquatrix l’a relancée.",
   "detail": ""
  },
  {
   "id": "CLA-DA-331",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel cabaret de Montmartre est connu pour son moulin ?",
   "bonne": "Le Moulin-Rouge",
   "faux": [
    "Le Lido",
    "Le Crazy Horse",
    "Le Lapin agile"
   ],
   "explFaux": [
    "Il était aux Champs-Élysées.",
    "Il n’a pas de moulin.",
    "C’est un petit cabaret sans moulin."
   ],
   "orale": "Le French cancan y est célèbre.",
   "detail": ""
  },
  {
   "id": "CLA-DA-332",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel spectacle a fait connaître Joséphine Baker à Paris en 1925 ?",
   "bonne": "La Revue nègre",
   "faux": [
    "Holiday on Ice",
    "Les Ballets russes",
    "Starmania"
   ],
   "explFaux": [
    "C’est un spectacle sur glace.",
    "Ils sont antérieurs et différents.",
    "C’est un opéra-rock des années 1970."
   ],
   "orale": "Baker fit sensation à Paris.",
   "detail": ""
  },
  {
   "id": "CLA-DA-333",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel opéra-rock de Berger et Plamondon se passe à Monopolis ?",
   "bonne": "Starmania",
   "faux": [
    "Notre-Dame de Paris",
    "La Révolution française",
    "Les Dix Commandements"
   ],
   "explFaux": [
    "Il est de Plamondon et Cocciante.",
    "Il raconte 1789.",
    "Ils sont d’Obispo."
   ],
   "orale": "« Le Blues du businessman » en fait partie.",
   "detail": ""
  },
  {
   "id": "CLA-DA-334",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel groupe a chanté « Les Trois Cloches » avec Édith Piaf ?",
   "bonne": "Les Compagnons de la chanson",
   "faux": [
    "Les Frères Jacques",
    "Les Quatre Barbus",
    "Les Surfs"
   ],
   "explFaux": [
    "Ils ne l’ont pas créée avec Piaf.",
    "Ce n’est pas eux.",
    "Ils sont des années 1960."
   ],
   "orale": "Le groupe comptait neuf chanteurs.",
   "detail": ""
  },
  {
   "id": "CLA-DA-335",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle actrice était Angélique, marquise des anges ?",
   "bonne": "Michèle Mercier",
   "faux": [
    "Martine Carol",
    "Mylène Demongeot",
    "Claudine Auger"
   ],
   "explFaux": [
    "Elle jouait « Caroline chérie ».",
    "Elle jouait Milady.",
    "Elle fut une James Bond girl."
   ],
   "orale": "Robert Hossein y jouait Joffrey.",
   "detail": ""
  },
  {
   "id": "CLA-DA-336",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel acteur jouait à la fois Fantômas et le journaliste Fandor ?",
   "bonne": "Jean Marais",
   "faux": [
    "Louis de Funès",
    "Raymond Pellegrin",
    "Gérard Philipe"
   ],
   "explFaux": [
    "Il jouait le commissaire Juve.",
    "Il prêtait sa voix à Fantômas.",
    "Il mourut en 1959."
   ],
   "orale": "Jean Marais tenait les deux rôles.",
   "detail": ""
  },
  {
   "id": "CLA-DA-337",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui incarnait « Fanfan la Tulipe » en 1952 ?",
   "bonne": "Gérard Philipe",
   "faux": [
    "Jean Marais",
    "Georges Marchal",
    "Daniel Gélin"
   ],
   "explFaux": [
    "Il jouait « Le Capitan ».",
    "Il jouait d’autres héros.",
    "Ce n’est pas lui."
   ],
   "orale": "Gina Lollobrigida était sa partenaire.",
   "detail": ""
  },
  {
   "id": "CLA-DA-338",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle émission pour enfants des années 1960 montrait Nounours ?",
   "bonne": "Bonne nuit les petits",
   "faux": [
    "Le Manège enchanté",
    "La Piste aux étoiles",
    "L’Île aux enfants"
   ],
   "explFaux": [
    "Son héros est Pollux.",
    "C’est du cirque.",
    "Son héros est Casimir."
   ],
   "orale": "Nicolas et Pimprenelle écoutaient Nounours.",
   "detail": ""
  },
  {
   "id": "CLA-DA-339",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle émission montrait le chien Pollux ?",
   "bonne": "Le Manège enchanté",
   "faux": [
    "Bonne nuit les petits",
    "Les Shadoks",
    "Kiri le clown"
   ],
   "explFaux": [
    "On y voit Nounours.",
    "Ce sont d’étranges oiseaux.",
    "Ce n’est pas Pollux."
   ],
   "orale": "Zébulon sautait sur son ressort.",
   "detail": ""
  },
  {
   "id": "CLA-DA-340",
   "theme": "TH_CLA_DA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle série de 1968 d’étranges oiseaux pompaient-ils sans cesse ?",
   "bonne": "Les Shadoks",
   "faux": [
    "Les Barbapapa",
    "Colargol",
    "Chapi Chapo"
   ],
   "explFaux": [
    "Ce sont des formes changeantes.",
    "C’est un ours chanteur.",
    "Ce sont deux petits personnages."
   ],
   "orale": "Claude Piéplu en était la voix.",
   "detail": ""
  }
 ]
};
