/** Banque de questions de l’édition Basketball (générée par scripts/importer-trivial.ts depuis les classeurs Excel : ne pas modifier à la main). */
import type { Banque } from '../banque';

export const BANQUE_BASKET: Banque = {
 "edition": {
  "id": "ED_BAS",
  "nom": "Basketball"
 },
 "themes": [
  {
   "id": "TH_BAS_EDF",
   "nom": "Équipe de France M/F",
   "emoji": "🇫🇷",
   "couleur": "#3b82f6"
  },
  {
   "id": "TH_BAS_NBA",
   "nom": "NBA et WNBA",
   "emoji": "⭐",
   "couleur": "#ec4899"
  },
  {
   "id": "TH_BAS_CLU",
   "nom": "Clubs français et européens",
   "emoji": "🏀",
   "couleur": "#facc15"
  },
  {
   "id": "TH_BAS_REG",
   "nom": "Règles et arbitrage",
   "emoji": "📏",
   "couleur": "#92400e"
  },
  {
   "id": "TH_BAS_LEG",
   "nom": "Légendes",
   "emoji": "👑",
   "couleur": "#22c55e"
  },
  {
   "id": "TH_BAS_CUL",
   "nom": "Culture basket",
   "emoji": "🎬",
   "couleur": "#f97316"
  }
 ],
 "questions": [
  {
   "id": "BAS-EDF-001",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quelle couleur est le surnom des équipes de France ?",
   "bonne": "Bleu",
   "faux": [
    "Orange",
    "Rose",
    "Gris"
   ],
   "explFaux": [
    "Ce n’est pas leur surnom.",
    "Ce n’est pas leur surnom.",
    "Ce n’est pas leur surnom."
   ],
   "orale": "On dit les Bleus et les Bleues.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-002",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment surnomme-t-on l’équipe de France féminine ?",
   "bonne": "Les Bleues",
   "faux": [
    "Les Rouges",
    "Les Roses",
    "Les Vertes"
   ],
   "explFaux": [
    "Ce n’est pas leur surnom.",
    "Ce n’est pas leur surnom.",
    "Ce n’est pas leur surnom."
   ],
   "orale": "Elles portent les couleurs de la France.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-003",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment surnomme-t-on l’équipe de France masculine ?",
   "bonne": "Les Bleus",
   "faux": [
    "Les Jaunes",
    "Les Noirs",
    "Les Blancs seulement"
   ],
   "explFaux": [
    "Ce n’est pas leur surnom.",
    "Ce sont les All Blacks au rugby.",
    "Ce n’est pas leur surnom."
   ],
   "orale": "Le surnom vient de la couleur du maillot.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-004",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi joue l’équipe de France de basket ?",
   "bonne": "Un ballon",
   "faux": [
    "Un palet",
    "Une raquette",
    "Un volant"
   ],
   "explFaux": [
    "C’est le hockey.",
    "C’est le tennis.",
    "C’est le badminton."
   ],
   "orale": "Le basket se joue avec un ballon.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-005",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de joueuses d’une équipe sont sur le terrain en basket à cinq ?",
   "bonne": "Cinq",
   "faux": [
    "Trois",
    "Sept",
    "Onze"
   ],
   "explFaux": [
    "C’est le basket 3x3.",
    "C’est le handball.",
    "C’est le football."
   ],
   "orale": "Chaque équipe aligne cinq joueuses.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-006",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où doit-on envoyer le ballon pour marquer ?",
   "bonne": "Dans le panier",
   "faux": [
    "Dans un but",
    "Par-dessus un filet",
    "Dans un trou au sol"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le volley.",
    "C’est le golf."
   ],
   "orale": "Le ballon doit passer dans le cercle.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-007",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est la mascotte traditionnelle du sport français ?",
   "bonne": "Le coq",
   "faux": [
    "Le kangourou",
    "Le panda",
    "Le lion"
   ],
   "explFaux": [
    "Il symbolise l’Australie.",
    "Il n’est pas le symbole français.",
    "Il symbolise d’autres pays."
   ],
   "orale": "Le coq est un symbole de la France.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-008",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelles sont les couleurs du drapeau porté par les supporters français ?",
   "bonne": "Bleu, blanc, rouge",
   "faux": [
    "Vert, blanc, rouge",
    "Noir, jaune, rouge",
    "Rouge et blanc"
   ],
   "explFaux": [
    "C’est l’Italie.",
    "C’est la Belgique.",
    "C’est par exemple la Pologne."
   ],
   "orale": "C’est le drapeau tricolore.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-009",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que reçoit l’équipe qui termine deuxième d’une grande compétition ?",
   "bonne": "Des médailles d’argent",
   "faux": [
    "Des médailles d’or",
    "Des médailles de bronze",
    "Des ceintures"
   ],
   "explFaux": [
    "L’or est pour la première.",
    "Le bronze est pour la troisième.",
    "Ce n’est pas l’usage."
   ],
   "orale": "L’argent récompense la deuxième place.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-010",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel pays joue-t-on quand les Bleus sont « à domicile » ?",
   "bonne": "En France",
   "faux": [
    "Au Japon",
    "Au Canada",
    "En Chine"
   ],
   "explFaux": [
    "Ce serait à l’extérieur.",
    "Ce serait à l’extérieur.",
    "Ce serait à l’extérieur."
   ],
   "orale": "Ils jouent chez eux.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-011",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui donne les consignes à l’équipe sur le banc ?",
   "bonne": "L’entraîneur",
   "faux": [
    "L’arbitre",
    "Le spectateur",
    "Le vendeur de billets"
   ],
   "explFaux": [
    "Il fait respecter les règles.",
    "Il regarde le match.",
    "Il vend les places."
   ],
   "orale": "L’entraîneur prépare les joueurs.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-012",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle l’action de faire rebondir le ballon en avançant ?",
   "bonne": "Le dribble",
   "faux": [
    "Le smash",
    "Le plaquage",
    "Le corner"
   ],
   "explFaux": [
    "C’est le volley ou le tennis.",
    "C’est le rugby.",
    "C’est le football."
   ],
   "orale": "On dribble pour se déplacer avec le ballon.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-013",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel grand Français du basket est surnommé « Wemby » ?",
   "bonne": "Victor Wembanyama",
   "faux": [
    "Tony Parker",
    "Rudy Gobert",
    "Boris Diaw"
   ],
   "explFaux": [
    "On le surnomme TP.",
    "On le surnomme Gobzilla.",
    "On le surnomme Babac."
   ],
   "orale": "Wemby est très grand.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-014",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on les personnes qui encouragent l’équipe ?",
   "bonne": "Les supporters",
   "faux": [
    "Les arbitres",
    "Les soigneurs",
    "Les marqueurs"
   ],
   "explFaux": [
    "Ils dirigent le match.",
    "Ils soignent.",
    "Ils tiennent le score."
   ],
   "orale": "Ils encouragent les joueurs.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-015",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que porte chaque joueur sur son maillot pour le reconnaître ?",
   "bonne": "Un numéro",
   "faux": [
    "Une recette",
    "Une carte",
    "Un thermomètre"
   ],
   "explFaux": [
    "Ce n’est pas sur un maillot.",
    "Ce n’est pas cela.",
    "Ce n’est pas cela."
   ],
   "orale": "Le numéro identifie le joueur.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-016",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui est le capitaine d’une équipe ?",
   "bonne": "Un joueur qui représente ses coéquipiers",
   "faux": [
    "Le chef des arbitres",
    "Le chauffeur du car",
    "Le propriétaire de la salle"
   ],
   "explFaux": [
    "Il n’arbitre pas.",
    "Il conduit le car.",
    "Ce n’est pas un joueur."
   ],
   "orale": "Il parle au nom de l’équipe.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-017",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel hymne chante-t-on avant les matchs de la France ?",
   "bonne": "La Marseillaise",
   "faux": [
    "La Brabançonne",
    "God Save the King",
    "La Macarena"
   ],
   "explFaux": [
    "C’est la Belgique.",
    "C’est le Royaume-Uni.",
    "C’est une chanson de danse."
   ],
   "orale": "C’est l’hymne national.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-018",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que font les joueurs après un bon panier pour se féliciter ?",
   "bonne": "Ils se tapent dans la main",
   "faux": [
    "Ils quittent la salle",
    "Ils se disputent",
    "Ils s’endorment"
   ],
   "explFaux": [
    "Le match continue.",
    "Ce n’est pas fair-play.",
    "Ils restent concentrés."
   ],
   "orale": "C’est un geste d’équipe.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-019",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel lieu couvert joue-t-on les matchs de basket ?",
   "bonne": "Un gymnase ou une salle",
   "faux": [
    "Une piscine",
    "Une patinoire gelée",
    "Un vélodrome découvert"
   ],
   "explFaux": [
    "On y nage.",
    "On y patine.",
    "On y fait du vélo."
   ],
   "orale": "On joue sur un parquet.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-020",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que doit-on respecter pour bien jouer ?",
   "bonne": "Les règles et les adversaires",
   "faux": [
    "Seulement son équipe",
    "Aucune règle",
    "Uniquement le score"
   ],
   "explFaux": [
    "Il faut respecter tout le monde.",
    "Il y a des règles.",
    "Le respect compte aussi."
   ],
   "orale": "Le fair-play est essentiel.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-021",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel meneur français est surnommé « TP » ?",
   "bonne": "Tony Parker",
   "faux": [
    "Thomas Heurtel",
    "Théo Maledon",
    "Tariq Abdul-Wahad"
   ],
   "explFaux": [
    "Il n’a pas ce surnom célèbre.",
    "Il n’a pas ce surnom.",
    "Il n’a pas ce surnom."
   ],
   "orale": "Il a été le leader des Bleus.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-022",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "En quelle année les Bleus ont-ils été champions d’Europe pour la première fois ?",
   "bonne": "2013",
   "faux": [
    "2005",
    "2019",
    "2022"
   ],
   "explFaux": [
    "Ils ont fini troisièmes.",
    "C’était une médaille mondiale.",
    "Ils ont fini deuxièmes."
   ],
   "orale": "Ils ont gagné en Slovénie.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-023",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle médaille les Bleus ont-ils obtenue aux JO de Paris 2024 ?",
   "bonne": "L’argent",
   "faux": [
    "L’or",
    "Le bronze",
    "Aucune"
   ],
   "explFaux": [
    "Les Américains l’ont gagnée.",
    "La Serbie a eu le bronze.",
    "Ils sont montés sur le podium."
   ],
   "orale": "Ils ont perdu la finale contre les États-Unis.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-024",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle médaille les Bleues ont-elles obtenue aux JO de Paris 2024 ?",
   "bonne": "L’argent",
   "faux": [
    "L’or",
    "Le bronze",
    "Aucune"
   ],
   "explFaux": [
    "Les Américaines l’ont gagnée.",
    "L’Australie a eu le bronze.",
    "Elles sont montées sur le podium."
   ],
   "orale": "Elles ont perdu la finale d’un seul point.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-025",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Contre quel pays les Bleues ont-elles joué la finale du Mondial 2026 ?",
   "bonne": "Les États-Unis",
   "faux": [
    "L’Allemagne",
    "La Chine",
    "La Belgique"
   ],
   "explFaux": [
    "Elle fut battue en demi-finale.",
    "Elle fut battue en quart.",
    "Ce n’était pas l’adversaire."
   ],
   "orale": "Les Américaines ont gagné 97 à 79.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-026",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville s’est joué le Mondial féminin 2026 ?",
   "bonne": "Berlin",
   "faux": [
    "Sydney",
    "Madrid",
    "Paris"
   ],
   "explFaux": [
    "Sydney l’a accueilli en 2022.",
    "Tenerife l’a accueilli en 2018.",
    "Paris a eu les JO 2024."
   ],
   "orale": "La finale eut lieu en septembre 2026.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-027",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel pivot français a plusieurs fois été élu meilleur défenseur NBA ?",
   "bonne": "Rudy Gobert",
   "faux": [
    "Joakim Lauvergne",
    "Ian Mahinmi",
    "Kevin Séraphin"
   ],
   "explFaux": [
    "Il n’a pas eu ce titre.",
    "Il n’a pas eu ce titre.",
    "Il n’a pas eu ce titre."
   ],
   "orale": "Gobert est une référence en défense.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-028",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle joueuse était surnommée l’âme des « Braqueuses » en 2012 ?",
   "bonne": "Céline Dumerc",
   "faux": [
    "Sandrine Gruda",
    "Isabelle Yacoubou",
    "Emmeline Ndongue"
   ],
   "explFaux": [
    "Elle était de l’équipe sans être ce symbole.",
    "Elle jouait intérieure.",
    "Elle jouait intérieure."
   ],
   "orale": "La meneuse fut décisive à Londres.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-029",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on le championnat continental disputé par les Bleus ?",
   "bonne": "L’EuroBasket",
   "faux": [
    "La Copa América",
    "La CAN",
    "La Ligue des nations"
   ],
   "explFaux": [
    "Elle concerne l’Amérique.",
    "Elle concerne l’Afrique.",
    "Elle concerne d’autres sports."
   ],
   "orale": "C’est le championnat d’Europe.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-030",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle fédération gère les équipes de France de basket ?",
   "bonne": "La FFBB",
   "faux": [
    "La FFF",
    "La FFHB",
    "La FFN"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le handball.",
    "C’est la natation."
   ],
   "orale": "C’est la Fédération française de basketball.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-031",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle équipe a battu les Bleus en finale des JO de Tokyo ?",
   "bonne": "Les États-Unis",
   "faux": [
    "La Slovénie",
    "L’Australie",
    "L’Espagne"
   ],
   "explFaux": [
    "Elle fut battue en demi-finale.",
    "Elle a eu le bronze.",
    "Elle fut éliminée avant."
   ],
   "orale": "La France a pris l’argent.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-032",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel Français a réussi un contre décisif contre la Slovénie à Tokyo ?",
   "bonne": "Nicolas Batum",
   "faux": [
    "Evan Fournier",
    "Nando De Colo",
    "Frank Ntilikina"
   ],
   "explFaux": [
    "Il brillait surtout en attaque.",
    "Ce n’est pas lui.",
    "Ce n’est pas lui."
   ],
   "orale": "Son contre a envoyé la France en finale.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-033",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Où se sont jouées les finales olympiques de basket en 2024 ?",
   "bonne": "À Paris, à Bercy",
   "faux": [
    "À Marseille",
    "À Nice",
    "À Bordeaux"
   ],
   "explFaux": [
    "Elle n’a pas eu les finales.",
    "Elle n’a pas eu les finales.",
    "Elle n’a pas eu les finales."
   ],
   "orale": "L’Arena de Bercy a accueilli les finales.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-034",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a porté haut les Bleus en 2024 avec 26 points en finale ?",
   "bonne": "Victor Wembanyama",
   "faux": [
    "Rudy Gobert",
    "Isaïa Cordinier",
    "Andrew Albicy"
   ],
   "explFaux": [
    "Il a peu marqué.",
    "Il n’a pas marqué autant.",
    "Il n’a pas marqué autant."
   ],
   "orale": "Il a brillé face aux Américains.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-035",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle discipline à trois contre trois est aussi jouée par la France aux JO ?",
   "bonne": "Le basket 3x3",
   "faux": [
    "Le streethockey",
    "Le futsal",
    "Le beach-volley"
   ],
   "explFaux": [
    "C’est un autre sport.",
    "C’est du football à cinq.",
    "C’est du volley."
   ],
   "orale": "Elle se joue sur un seul panier.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-036",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle Française a été capitaine au Mondial 2026 ?",
   "bonne": "Gabby Williams",
   "faux": [
    "Céline Dumerc",
    "Edwige Lawson",
    "Yannick Souvré"
   ],
   "explFaux": [
    "Elle a pris sa retraite.",
    "Elle a arrêté depuis longtemps.",
    "Elle jouait dans les années 2000."
   ],
   "orale": "Elle a mené le collectif à Berlin.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-037",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de points vaut un tir réussi derrière la grande ligne ?",
   "bonne": "Trois",
   "faux": [
    "Deux",
    "Un",
    "Quatre"
   ],
   "explFaux": [
    "C’est un panier proche.",
    "C’est un lancer franc.",
    "Ce barème n’existe pas."
   ],
   "orale": "C’est le tir à trois points.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-038",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel pays est un grand rival des Bleus, champion olympique plusieurs fois ?",
   "bonne": "Les États-Unis",
   "faux": [
    "Le Luxembourg",
    "L’Islande",
    "Malte"
   ],
   "explFaux": [
    "Ils sont peu titrés.",
    "Elle est peu titrée.",
    "Elle est peu titrée."
   ],
   "orale": "Ils dominent le basket olympique.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-039",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle compétition mondiale se joue tous les quatre ans hors JO ?",
   "bonne": "La Coupe du monde FIBA",
   "faux": [
    "La Coupe Davis",
    "La Ryder Cup",
    "Le Tournoi des Six Nations"
   ],
   "explFaux": [
    "C’est le tennis.",
    "C’est le golf.",
    "C’est le rugby."
   ],
   "orale": "La FIBA l’organise.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-040",
   "theme": "TH_BAS_EDF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle jeune intérieure française joue en WNBA et était au Mondial 2026 ?",
   "bonne": "Dominique Malonga",
   "faux": [
    "Sandrine Gruda",
    "Endy Miyem",
    "Héléna Ciak"
   ],
   "explFaux": [
    "Elle a joué en WNBA bien avant.",
    "Elle n’y évoluait pas.",
    "Elle n’y évoluait pas."
   ],
   "orale": "Elle fut draftée par Seattle en 2025.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-041",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Contre quel pays les Bleus ont-ils gagné la finale de l’EuroBasket 2013 ?",
   "bonne": "La Lituanie",
   "faux": [
    "L’Espagne",
    "La Serbie",
    "La Grèce"
   ],
   "explFaux": [
    "Elle fut battue en demi-finale.",
    "Ce n’était pas l’adversaire.",
    "Ce n’était pas l’adversaire."
   ],
   "orale": "La France s’est imposée à Ljubljana.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-042",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui fut élu meilleur joueur de l’EuroBasket 2013 ?",
   "bonne": "Tony Parker",
   "faux": [
    "Nicolas Batum",
    "Boris Diaw",
    "Alexis Ajinça"
   ],
   "explFaux": [
    "Ce n’est pas lui.",
    "Ce n’est pas lui.",
    "Ce n’est pas lui."
   ],
   "orale": "Parker a dominé le tournoi.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-043",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle place les Bleus ont-ils obtenue au Mondial 2019 ?",
   "bonne": "Troisièmes",
   "faux": [
    "Champions",
    "Deuxièmes",
    "Huitièmes"
   ],
   "explFaux": [
    "L’Espagne a gagné.",
    "L’Argentine fut deuxième.",
    "Ils sont montés sur le podium."
   ],
   "orale": "Ils ont battu l’Australie pour le bronze.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-044",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle grande nation les Bleus ont-ils éliminée en quart du Mondial 2019 ?",
   "bonne": "Les États-Unis",
   "faux": [
    "L’Espagne",
    "La Serbie",
    "L’Australie"
   ],
   "explFaux": [
    "Elle fut championne.",
    "La France ne l’a pas sortie là.",
    "Elle fut adversaire pour le bronze."
   ],
   "orale": "Ce fut un exploit retentissant.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-045",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année les Bleues ont-elles gagné l’Euro pour la première fois ?",
   "bonne": "2001",
   "faux": [
    "1993",
    "2009",
    "2015"
   ],
   "explFaux": [
    "Elles ont fini deuxièmes.",
    "C’est leur second titre.",
    "Elles ont fini deuxièmes."
   ],
   "orale": "Elles ont triomphé en France.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-046",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année les Bleues ont-elles remporté leur second Euro ?",
   "bonne": "2009",
   "faux": [
    "2001",
    "2013",
    "2019"
   ],
   "explFaux": [
    "C’est le premier.",
    "Elles ont fini deuxièmes.",
    "Elles ont fini deuxièmes."
   ],
   "orale": "Le titre fut gagné en Lettonie.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-047",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle médaille les Bleues ont-elles gagnée aux JO de Londres 2012 ?",
   "bonne": "L’argent",
   "faux": [
    "L’or",
    "Le bronze",
    "Aucune"
   ],
   "explFaux": [
    "Les Américaines l’ont eu.",
    "L’Australie l’a eu.",
    "Elles ont été médaillées."
   ],
   "orale": "Les Braqueuses ont perdu contre les États-Unis.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-048",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle médaille les Bleues ont-elles remportée aux JO de Tokyo ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "Les Américaines l’ont eu.",
    "Le Japon l’a eu.",
    "Elles ont été médaillées."
   ],
   "orale": "Elles ont battu la Serbie pour le podium.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-049",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a entraîné les Bleus de 2009 à 2024 ?",
   "bonne": "Vincent Collet",
   "faux": [
    "Claude Bergeaud",
    "Frédéric Fauthoux",
    "Alain Weisz"
   ],
   "explFaux": [
    "Il dirigeait avant lui.",
    "Il lui a succédé.",
    "Il dirigeait au début des années 2000."
   ],
   "orale": "Il a gagné de nombreuses médailles.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-050",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a succédé à Vincent Collet à la tête des Bleus ?",
   "bonne": "Frédéric Fauthoux",
   "faux": [
    "Jean-Aimé Toupane",
    "Laurent Sciarra",
    "Pierre Vincent"
   ],
   "explFaux": [
    "Il a dirigé les Bleues.",
    "Il n’a pas eu le poste.",
    "Il a dirigé les Bleues."
   ],
   "orale": "L’ancien meneur de Pau a pris la suite.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-051",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui entraînait les Bleues aux JO de Paris 2024 ?",
   "bonne": "Jean-Aimé Toupane",
   "faux": [
    "Pierre Vincent",
    "Valérie Garnier",
    "Vincent Collet"
   ],
   "explFaux": [
    "Il dirigeait en 2012.",
    "Elle dirigeait avant lui.",
    "Il entraînait les hommes."
   ],
   "orale": "Il a mené l’équipe jusqu’à l’argent.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-052",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui entraînait les « Braqueuses » en 2012 ?",
   "bonne": "Pierre Vincent",
   "faux": [
    "Jacques Monclar",
    "Valérie Garnier",
    "Alain Jardel"
   ],
   "explFaux": [
    "Il est entraîneur masculin et consultant.",
    "Elle a pris la suite.",
    "Il dirigeait auparavant."
   ],
   "orale": "Il a mené les Bleues à l’argent.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-053",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel arrière français fut vedette en Euroligue et longtemps chez les Bleus ?",
   "bonne": "Nando De Colo",
   "faux": [
    "Joffrey Lauvergne",
    "Louis Labeyrie",
    "Moustapha Fall"
   ],
   "explFaux": [
    "C’est un intérieur.",
    "C’est un intérieur.",
    "C’est un pivot."
   ],
   "orale": "Il fut MVP de l’Euroligue en 2016.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-054",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel score serré a marqué la finale féminine olympique 2024 ?",
   "bonne": "67-66 pour les États-Unis",
   "faux": [
    "80-60 pour la France",
    "90-70 pour les États-Unis",
    "50-49 pour la France"
   ],
   "explFaux": [
    "La France n’a pas gagné.",
    "L’écart fut bien moindre.",
    "La France n’a pas gagné."
   ],
   "orale": "Un point a séparé les équipes.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-055",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle équipe a battu les Bleus en finale de l’EuroBasket 2022 ?",
   "bonne": "L’Espagne",
   "faux": [
    "La Pologne",
    "L’Allemagne",
    "La Serbie"
   ],
   "explFaux": [
    "Elle fut battue en demi-finale.",
    "Elle a eu le bronze.",
    "Elle fut éliminée avant."
   ],
   "orale": "La France a pris l’argent.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-056",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a gagné l’EuroBasket masculin 2025 ?",
   "bonne": "L’Allemagne",
   "faux": [
    "La France",
    "La Turquie",
    "La Grèce"
   ],
   "explFaux": [
    "Elle fut éliminée en huitièmes.",
    "Elle fut finaliste.",
    "Elle a eu le bronze."
   ],
   "orale": "L’Allemagne a battu la Turquie.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-057",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a gagné l’EuroBasket féminin 2025 ?",
   "bonne": "La Belgique",
   "faux": [
    "La France",
    "L’Espagne",
    "L’Italie"
   ],
   "explFaux": [
    "Elle a fini quatrième.",
    "Elle fut finaliste.",
    "Elle a eu le bronze."
   ],
   "orale": "Les Belges ont conservé leur titre.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-058",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel intérieur passeur fut capitaine des Bleus et joua aux Spurs ?",
   "bonne": "Boris Diaw",
   "faux": [
    "Ronny Turiaf",
    "Johan Petro",
    "Mickaël Piétrus"
   ],
   "explFaux": [
    "Il n’a pas joué aux Spurs ainsi.",
    "Il n’y a pas joué.",
    "C’était un arrière ailier."
   ],
   "orale": "Son intelligence de jeu est célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-059",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle joueuse française fut une grande marqueuse passée par Ekaterinbourg ?",
   "bonne": "Sandrine Gruda",
   "faux": [
    "Céline Dumerc",
    "Gaëlle Skrela",
    "Florence Lepron"
   ],
   "explFaux": [
    "C’est une meneuse.",
    "Elle n’y a pas fait carrière ainsi.",
    "Elle n’y a pas fait carrière."
   ],
   "orale": "L’intérieure martiniquaise a brillé en Europe.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-060",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle arrière spectaculaire est connue pour ses passes et tirs lointains ?",
   "bonne": "Marine Johannès",
   "faux": [
    "Isabelle Yacoubou",
    "Héléna Ciak",
    "Nwal-Endéné Miyem"
   ],
   "explFaux": [
    "C’est une intérieure.",
    "C’est une intérieure.",
    "C’est une ailière-forte."
   ],
   "orale": "Son jeu créatif enthousiasme.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-061",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Avant 2000, quand les Bleus avaient-ils eu leur seule médaille olympique ?",
   "bonne": "1948",
   "faux": [
    "1924",
    "1964",
    "1984"
   ],
   "explFaux": [
    "Le basket n’était pas au programme officiel.",
    "Ils n’ont pas eu de médaille.",
    "Ils n’ont pas eu de médaille."
   ],
   "orale": "C’était l’argent à Londres.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-062",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Contre qui les Bleus ont-ils joué la finale olympique de Sydney 2000 ?",
   "bonne": "Les États-Unis",
   "faux": [
    "La Lituanie",
    "La Russie",
    "L’Espagne"
   ],
   "explFaux": [
    "Elle a eu le bronze.",
    "Ce n’était pas l’adversaire.",
    "Ce n’était pas l’adversaire."
   ],
   "orale": "Les Américains l’ont emporté.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-063",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel joueur des années 1990-2000 était surnommé « le Roi » ?",
   "bonne": "Antoine Rigaudeau",
   "faux": [
    "Stéphane Risacher",
    "Yann Bonato",
    "Frédéric Weis"
   ],
   "explFaux": [
    "Il n’avait pas ce surnom.",
    "Il n’avait pas ce surnom.",
    "Il n’avait pas ce surnom."
   ],
   "orale": "Sa classe lui valut ce surnom.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-064",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pivot français fut survolé par Vince Carter en 2000 ?",
   "bonne": "Frédéric Weis",
   "faux": [
    "Jim Bilba",
    "Cyril Julian",
    "Ronny Turiaf"
   ],
   "explFaux": [
    "Ce n’est pas lui.",
    "Ce n’est pas lui.",
    "Il n’était pas de ce match."
   ],
   "orale": "Ce dunk est resté célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-065",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel score avait la finale olympique masculine de 2024 ?",
   "bonne": "98-87 pour les États-Unis",
   "faux": [
    "87-85 pour la France",
    "110-70 pour les États-Unis",
    "75-74 pour la France"
   ],
   "explFaux": [
    "La France n’a pas gagné.",
    "La finale fut plus serrée.",
    "La France n’a pas gagné."
   ],
   "orale": "Stephen Curry a été décisif.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-066",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays les Bleus ont-ils battu en demi-finale en 2024 ?",
   "bonne": "L’Allemagne",
   "faux": [
    "La Serbie",
    "Le Canada",
    "L’Australie"
   ],
   "explFaux": [
    "Elle a affronté les États-Unis.",
    "Il fut sorti en quart.",
    "Elle fut sortie en quart."
   ],
   "orale": "Ils ont battu les champions du monde.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-067",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Français a dunké sur LeBron James en finale 2024 ?",
   "bonne": "Guerschon Yabusele",
   "faux": [
    "Mathias Lessort",
    "Bilal Coulibaly",
    "Matthew Strazel"
   ],
   "explFaux": [
    "Il n’est pas l’auteur.",
    "Il n’est pas l’auteur.",
    "C’est un meneur."
   ],
   "orale": "L’action a fait le tour du monde.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-068",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui a réussi une action à quatre points contre le Japon en 2024 ?",
   "bonne": "Matthew Strazel",
   "faux": [
    "Frank Ntilikina",
    "Nicolas Batum",
    "Isaïa Cordinier"
   ],
   "explFaux": [
    "Ce n’est pas lui.",
    "Ce n’est pas lui.",
    "Ce n’est pas lui."
   ],
   "orale": "Son tir a permis d’arracher la prolongation.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-069",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel meilleur marqueur historique des Bleus jouait dans les années 1970-1980 ?",
   "bonne": "Hervé Dubuisson",
   "faux": [
    "Richard Dacoury",
    "Stéphane Ostrowski",
    "Éric Beugnot"
   ],
   "explFaux": [
    "Il n’a pas ce record.",
    "Il n’a pas ce record.",
    "Il n’a pas ce record."
   ],
   "orale": "Son total de points est resté célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-070",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Combien de médailles de bronze mondiales les hommes avaient-ils en 2023 ?",
   "bonne": "Deux",
   "faux": [
    "Zéro",
    "Cinq",
    "Sept"
   ],
   "explFaux": [
    "Ils en avaient.",
    "C’est trop.",
    "C’est trop."
   ],
   "orale": "Ils les ont gagnées en 2014 et 2019.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-071",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Contre qui les Bleus ont-ils gagné le bronze mondial en 2014 ?",
   "bonne": "La Lituanie",
   "faux": [
    "La Serbie",
    "Les États-Unis",
    "Le Brésil"
   ],
   "explFaux": [
    "Elle fut finaliste.",
    "Ils furent champions.",
    "Ce n’était pas l’adversaire."
   ],
   "orale": "Cela s’est passé en Espagne.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-072",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quelle joueuse a fait sensation à Berlin, intérieure de grande taille ?",
   "bonne": "Dominique Malonga",
   "faux": [
    "Sandrine Gruda",
    "Céline Dumerc",
    "Cathy Melain"
   ],
   "explFaux": [
    "Elle n’est pas la révélation.",
    "Elle est retraitée.",
    "Elle est retraitée."
   ],
   "orale": "Elle incarne la nouvelle génération.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-073",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle Française a remporté le titre WNBA 2026 avec Golden State ?",
   "bonne": "Gabby Williams",
   "faux": [
    "Marine Johannès",
    "Iliana Rupert",
    "Carla Leite"
   ],
   "explFaux": [
    "Elle n’a pas été titrée en 2026.",
    "Son titre date de 2022.",
    "Elle n’a pas été titrée."
   ],
   "orale": "Elle fut aussi MVP des finales.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-074",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Française a gagné un titre WNBA avec Las Vegas en 2022 ?",
   "bonne": "Iliana Rupert",
   "faux": [
    "Marine Johannès",
    "Valériane Ayayi",
    "Sarah Michel"
   ],
   "explFaux": [
    "Elle jouait à New York.",
    "Elle n’y était pas.",
    "Elle n’y était pas."
   ],
   "orale": "Elle était dans l’effectif des Aces.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-075",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "En quelle année les Bleues ont-elles gagné leur première médaille mondiale ?",
   "bonne": "1953",
   "faux": [
    "1970",
    "1994",
    "2012"
   ],
   "explFaux": [
    "C’est un podium européen.",
    "Ce n’est pas la date.",
    "Ce fut un podium olympique."
   ],
   "orale": "C’était le bronze au Chili.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-076",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quelle équipe de Françaises a-t-on appelée « les Braqueuses » ?",
   "bonne": "Celle de 2012",
   "faux": [
    "Celle de 1953",
    "Celle de 2001",
    "Celle de 2025"
   ],
   "explFaux": [
    "Le surnom est plus récent.",
    "Elles furent championnes sans ce nom.",
    "Le surnom date d’avant."
   ],
   "orale": "Leurs victoires arrachées ont donné le nom.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-077",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quel Français fut choisi numéro 1 de la draft NBA 2023 ?",
   "bonne": "Victor Wembanyama",
   "faux": [
    "Zaccharie Risacher",
    "Bilal Coulibaly",
    "Killian Hayes"
   ],
   "explFaux": [
    "Il fut numéro 1 en 2024.",
    "Il fut choisi septième.",
    "Il fut drafté en 2020."
   ],
   "orale": "Les Spurs l’ont sélectionné.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-078",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Français fut choisi numéro 1 de la draft NBA 2024 ?",
   "bonne": "Zaccharie Risacher",
   "faux": [
    "Alexandre Sarr",
    "Tidjane Salaün",
    "Pacôme Dadiet"
   ],
   "explFaux": [
    "Il fut choisi deuxième.",
    "Il fut choisi sixième.",
    "Il fut choisi plus loin."
   ],
   "orale": "Atlanta l’a sélectionné.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-079",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quelle compétition les Bleues n’avaient jamais gagnée avant 2026 et ont manquée en finale ?",
   "bonne": "La Coupe du monde",
   "faux": [
    "L’EuroBasket",
    "Les Jeux méditerranéens",
    "Les qualifications"
   ],
   "explFaux": [
    "Elles l’ont gagné deux fois.",
    "Ce n’est pas la compétition visée.",
    "Ce n’est pas un titre."
   ],
   "orale": "Elles ont pris l’argent à Berlin.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-080",
   "theme": "TH_BAS_EDF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel pays s’est joué le Mondial masculin 2019 ?",
   "bonne": "La Chine",
   "faux": [
    "L’Espagne",
    "La Turquie",
    "Les Philippines seules"
   ],
   "explFaux": [
    "Elle l’a accueilli en 2014.",
    "Elle l’a accueilli en 2010.",
    "Elles l’ont coorganisé en 2023."
   ],
   "orale": "Les Bleus y ont pris le bronze.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-081",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Combien de titres européens les Bleues comptent-elles à la fin 2026 ?",
   "bonne": "Deux",
   "faux": [
    "Zéro",
    "Cinq",
    "Huit"
   ],
   "explFaux": [
    "Elles ont déjà gagné.",
    "C’est trop.",
    "C’est beaucoup trop."
   ],
   "orale": "Elles ont gagné en 2001 et 2009.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-082",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Combien de titres européens les Bleus comptent-ils à la fin 2026 ?",
   "bonne": "Un",
   "faux": [
    "Zéro",
    "Trois",
    "Cinq"
   ],
   "explFaux": [
    "Ils ont gagné une fois.",
    "C’est trop.",
    "C’est beaucoup trop."
   ],
   "orale": "Leur sacre date de 2013.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-083",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui était surnommé « la Dac » au CSP Limoges et chez les Bleus ?",
   "bonne": "Richard Dacoury",
   "faux": [
    "Hervé Dubuisson",
    "Jacques Monclar",
    "Philippe Szanyiel"
   ],
   "explFaux": [
    "Il n’avait pas ce surnom.",
    "Il n’avait pas ce surnom.",
    "Il n’avait pas ce surnom."
   ],
   "orale": "Son surnom vient de son nom.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-084",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel joueur emblématique de Villeurbanne fut sacré « basketteur français du siècle » ?",
   "bonne": "Alain Gilles",
   "faux": [
    "Richard Dacoury",
    "Hervé Dubuisson",
    "Robert Busnel"
   ],
   "explFaux": [
    "Il n’a pas eu cet honneur.",
    "Il n’a pas eu cet honneur.",
    "Il fut joueur puis dirigeant."
   ],
   "orale": "Meneur légendaire de l’ASVEL.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-085",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Français fut le premier à être drafté puis à jouer en NBA en 1997 ?",
   "bonne": "Tariq Abdul-Wahad",
   "faux": [
    "Tony Parker",
    "Jérôme Moïso",
    "Mickaël Piétrus"
   ],
   "explFaux": [
    "Il est arrivé en 2001.",
    "Il est arrivé en 2000.",
    "Il est arrivé en 2003."
   ],
   "orale": "Il évoluait à Sacramento.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-086",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle meneuse fut une figure des Bleues autour du titre de 2001 ?",
   "bonne": "Yannick Souvré",
   "faux": [
    "Céline Dumerc",
    "Marine Johannès",
    "Olivia Epoupa"
   ],
   "explFaux": [
    "Elle débutait alors.",
    "Elle était enfant.",
    "Elle était enfant."
   ],
   "orale": "Elle fut capitaine de l’équipe.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-087",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Contre quel pays les Bleues ont-elles perdu la finale de l’Euro 2013 à Orchies ?",
   "bonne": "L’Espagne",
   "faux": [
    "La Turquie",
    "La Serbie",
    "La Russie"
   ],
   "explFaux": [
    "Elle eut le bronze.",
    "Elle fut titrée en 2015.",
    "Ce n’était pas l’adversaire."
   ],
   "orale": "La finale se joua d’un point dans le Nord.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-088",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Où s’est déroulé l’EuroBasket masculin 2013 ?",
   "bonne": "En Slovénie",
   "faux": [
    "En Lituanie",
    "En Espagne",
    "En Pologne"
   ],
   "explFaux": [
    "Elle l’accueillit en 2011.",
    "Elle accueillit le Mondial 2014.",
    "Elle l’accueillit en 2009."
   ],
   "orale": "La finale eut lieu à Ljubljana.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-089",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "En quelle année les hommes ont-ils eu l’argent à l’Euro en Lituanie ?",
   "bonne": "2011",
   "faux": [
    "2005",
    "2009",
    "2017"
   ],
   "explFaux": [
    "Ils eurent le bronze en Serbie.",
    "Ils ne montèrent pas sur le podium.",
    "Ils furent éliminés tôt."
   ],
   "orale": "Ils ont perdu contre l’Espagne.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-090",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle médaille les hommes ont-ils gagnée à l’Euro 2015 à Lille ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "L’Espagne l’a gagné.",
    "La Lituanie fut deuxième.",
    "Ils ont été médaillés."
   ],
   "orale": "Ils ont battu la Serbie pour la troisième place.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-091",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel stade du Nord accueillit la phase finale de l’Euro 2015 ?",
   "bonne": "Le stade Pierre-Mauroy",
   "faux": [
    "Le Parc des Princes",
    "Le Vélodrome",
    "La Meinau"
   ],
   "explFaux": [
    "Il est à Paris.",
    "Il est à Marseille.",
    "Il est à Strasbourg."
   ],
   "orale": "Il fut transformé en immense salle.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-092",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel sélectionneur masculin dirigeait l’équipe médaillée en 2005 ?",
   "bonne": "Claude Bergeaud",
   "faux": [
    "Alain Weisz",
    "Vincent Collet",
    "Michel Gomez"
   ],
   "explFaux": [
    "Il dirigeait juste avant.",
    "Il arriva en 2009.",
    "Il dirigeait plus tôt."
   ],
   "orale": "Les Bleus eurent le bronze.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-093",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel sélectionneur dirigeait les Bleus à Sydney 2000 ?",
   "bonne": "Jean-Pierre de Vincenzi",
   "faux": [
    "Michel Gomez",
    "Alain Weisz",
    "Claude Bergeaud"
   ],
   "explFaux": [
    "Il dirigeait auparavant.",
    "Il prit la suite.",
    "Il arriva plus tard."
   ],
   "orale": "Il mena l’équipe à l’argent.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-094",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel ancien Bleu est devenu président de l’ASVEL ?",
   "bonne": "Tony Parker",
   "faux": [
    "Michael Jordan",
    "Dirk Nowitzki",
    "Pau Gasol"
   ],
   "explFaux": [
    "Il a possédé une franchise NBA.",
    "Il est allemand.",
    "Il est espagnol."
   ],
   "orale": "Il dirige le club villeurbannais.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-095",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Stéphane Risacher, médaillé en 2000, est le père de quel joueur ?",
   "bonne": "Zaccharie Risacher",
   "faux": [
    "Alexandre Sarr",
    "Bilal Coulibaly",
    "Killian Hayes"
   ],
   "explFaux": [
    "Il n’est pas son fils.",
    "Il n’est pas son fils.",
    "Il n’est pas son fils."
   ],
   "orale": "Zaccharie fut numéro 1 de la draft 2024.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-096",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel sport la mère de Victor Wembanyama a-t-elle pratiqué et enseigné ?",
   "bonne": "Le basket",
   "faux": [
    "Le judo",
    "La natation",
    "L’escrime"
   ],
   "explFaux": [
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport.",
    "Ce n’est pas son sport."
   ],
   "orale": "Elle a joué et entraîné au basket.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-097",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel maillot numéro portait surtout Tony Parker chez les Bleus et aux Spurs ?",
   "bonne": "Le 9",
   "faux": [
    "Le 23",
    "Le 1",
    "Le 41"
   ],
   "explFaux": [
    "C’est celui de Jordan.",
    "Ce n’est pas le sien.",
    "C’est celui de Nowitzki."
   ],
   "orale": "Son 9 est célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-098",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Français fut le premier champion NBA ?",
   "bonne": "Tony Parker",
   "faux": [
    "Boris Diaw",
    "Ronny Turiaf",
    "Ian Mahinmi"
   ],
   "explFaux": [
    "Il gagna en 2014.",
    "Il gagna en 2012.",
    "Il gagna en 2011."
   ],
   "orale": "Il gagna avec les Spurs en 2003.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-099",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle médaille les Bleues ont-elles obtenue à l’Euro 2023 ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "La Belgique a eu l’or.",
    "L’Espagne a eu l’argent.",
    "Elles sont montées sur le podium."
   ],
   "orale": "Elles ont gagné le match pour la troisième place.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-100",
   "theme": "TH_BAS_EDF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle médaille les hommes ont-ils gagnée au Mondial 2014 en Espagne ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "Les États-Unis ont eu l’or.",
    "La Serbie a eu l’argent.",
    "Ils sont montés sur le podium."
   ],
   "orale": "Ce fut leur première médaille mondiale.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-101",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "En quelle année les basketteurs français ont-ils eu l’argent olympique à Londres ?",
   "bonne": "1948",
   "faux": [
    "1936",
    "1960",
    "1972"
   ],
   "explFaux": [
    "Elle n’eut pas de médaille.",
    "Elle n’eut pas de médaille.",
    "Elle n’y eut pas de médaille."
   ],
   "orale": "La France perdit la finale contre les États-Unis.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-102",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dirigeant et entraîneur a donné son nom à un trophée de la Coupe de France ?",
   "bonne": "Robert Busnel",
   "faux": [
    "Raymond Kopa",
    "Jacques Anquetil",
    "Jean Borotra"
   ],
   "explFaux": [
    "C’était un footballeur.",
    "C’était un cycliste.",
    "C’était un tennisman."
   ],
   "orale": "Il fut une grande figure du basket.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-103",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel géant français des années 1950-60 mesurait environ 2,18 m ?",
   "bonne": "Jean-Claude Lefebvre",
   "faux": [
    "Alain Gilles",
    "Jacques Cachemire",
    "Roger Antoine"
   ],
   "explFaux": [
    "Il était meneur.",
    "Il était ailier.",
    "Il était de taille moyenne."
   ],
   "orale": "Sa taille impressionnait.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-104",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel Bleu des années 1970 portait le nom évoquant un tissu ?",
   "bonne": "Jacques Cachemire",
   "faux": [
    "Alain Gilles",
    "Éric Beugnot",
    "Michel Audureau"
   ],
   "explFaux": [
    "Son nom n’est pas un tissu.",
    "Son nom n’est pas un tissu.",
    "Son nom n’est pas un tissu."
   ],
   "orale": "Il fut un ailier spectaculaire.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-105",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville d’Auvergne a dominé le basket féminin avec les « Demoiselles » ?",
   "bonne": "Clermont-Ferrand",
   "faux": [
    "Vichy",
    "Aurillac",
    "Le Puy"
   ],
   "explFaux": [
    "Elle n’a pas eu cette série.",
    "Elle n’a pas eu cette série.",
    "Elle n’a pas eu cette série."
   ],
   "orale": "Le Clermont UC a enchaîné les titres.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-106",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle grande joueuse, surnommée « Jacky », dominait dans les années 1970 ?",
   "bonne": "Jacky Chazalon",
   "faux": [
    "Jeannie Longo",
    "Colette Besson",
    "Christine Caron"
   ],
   "explFaux": [
    "Elle est cycliste.",
    "Elle courait le 400 m.",
    "Elle nageait."
   ],
   "orale": "Elle fut la vedette de Clermont et des Bleues.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-107",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle autre star du Clermont UC jouait aux côtés de Jacky Chazalon ?",
   "bonne": "Élisabeth Riffiod",
   "faux": [
    "Céline Dumerc",
    "Yannick Souvré",
    "Cathy Melain"
   ],
   "explFaux": [
    "Elle est née bien après.",
    "Elle a joué plus tard.",
    "Elle a joué plus tard."
   ],
   "orale": "Elle était une intérieure réputée.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-108",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Élisabeth Riffiod est la mère de quel champion NBA français ?",
   "bonne": "Boris Diaw",
   "faux": [
    "Tony Parker",
    "Joakim Noah",
    "Rudy Gobert"
   ],
   "explFaux": [
    "Sa mère est néerlandaise.",
    "Sa mère a été Miss Suède.",
    "Sa mère s’appelle Corinne."
   ],
   "orale": "Boris a hérité du goût du jeu.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-109",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle médaille l’équipe féminine a-t-elle gagnée à l’Euro 1970 ?",
   "bonne": "L’argent",
   "faux": [
    "L’or",
    "Le bronze",
    "Aucune"
   ],
   "explFaux": [
    "L’URSS a gagné.",
    "Elles firent mieux.",
    "Elles montèrent sur le podium."
   ],
   "orale": "Ce fut un grand moment pour Clermont et les Bleues.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-110",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel pays de l’Est dominait le basket européen féminin à cette époque ?",
   "bonne": "L’URSS",
   "faux": [
    "La Suisse",
    "La Norvège",
    "Le Portugal"
   ],
   "explFaux": [
    "Elle ne dominait pas.",
    "Elle ne dominait pas.",
    "Il ne dominait pas."
   ],
   "orale": "Elle enchaînait les titres.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-111",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel grand club de la région lyonnaise a fourni de nombreux internationaux ?",
   "bonne": "L’ASVEL Villeurbanne",
   "faux": [
    "Le Stade de Reims",
    "L’AS Saint-Étienne",
    "Le Red Star"
   ],
   "explFaux": [
    "C’est un club de football.",
    "C’est un club de football.",
    "C’est un club de football."
   ],
   "orale": "Le club villeurbannais est historique.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-112",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel organisme public diffusait le sport à la télévision dans les années 1960 ?",
   "bonne": "L’ORTF",
   "faux": [
    "Canal+",
    "beIN Sports",
    "La chaîne L’Équipe"
   ],
   "explFaux": [
    "Elle date de 1984.",
    "Elle date de 2012.",
    "Elle est récente."
   ],
   "orale": "La télévision publique montrait les grands matchs.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-113",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel ancien international est devenu un consultant télé réputé ?",
   "bonne": "Jacques Monclar",
   "faux": [
    "Raymond Kopa",
    "Roger Couderc",
    "Michel Drucker"
   ],
   "explFaux": [
    "C’était un footballeur.",
    "C’était un journaliste de rugby.",
    "C’est un animateur."
   ],
   "orale": "Il commente le basket.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-114",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel entraîneur a mené Limoges au titre européen en 1993 ?",
   "bonne": "Božidar Maljković",
   "faux": [
    "Željko Obradović",
    "Dušan Ivković",
    "Ettore Messina"
   ],
   "explFaux": [
    "Il n’entraînait pas Limoges.",
    "Il n’entraînait pas Limoges.",
    "Il n’entraînait pas Limoges."
   ],
   "orale": "Sa défense a fait la différence.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-115",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel ailier réputé pour sa défense fut un pilier de Pau et des Bleus ?",
   "bonne": "Jim Bilba",
   "faux": [
    "Antoine Rigaudeau",
    "Laurent Sciarra",
    "Frédéric Weis"
   ],
   "explFaux": [
    "C’était un arrière créateur.",
    "C’était un meneur.",
    "C’était un pivot."
   ],
   "orale": "Jim Bilba était un défenseur redouté.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-116",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quels frères Gadou ont marqué le basket béarnais et les Bleus ?",
   "bonne": "Didier et Thierry",
   "faux": [
    "Yvan et Patrick",
    "André et Guy",
    "Jules et Paul"
   ],
   "explFaux": [
    "Ce n’est pas leur prénom.",
    "Ce n’est pas leur prénom.",
    "Ce n’est pas leur prénom."
   ],
   "orale": "Les deux ont joué à Pau.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-117",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle médaille les Bleus ont-ils eue à l’Euro 1959 à Istanbul ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "L’URSS domina.",
    "La Tchécoslovaquie fut bien placée.",
    "Elle monta sur le podium."
   ],
   "orale": "La France finit troisième.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-118",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel meneur fut un artisan de l’argent olympique de 2000 ?",
   "bonne": "Laurent Sciarra",
   "faux": [
    "Thomas Heurtel",
    "Andrew Albicy",
    "Frank Ntilikina"
   ],
   "explFaux": [
    "Il a débuté plus tard.",
    "Il a débuté plus tard.",
    "Il est né en 1998."
   ],
   "orale": "Il a marqué le tournoi de Sydney.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-119",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Où se trouve le temple parisien du sport surnommé « Coubertin » ?",
   "bonne": "À Paris, près du Parc des Princes",
   "faux": [
    "À Lyon",
    "À Lille",
    "À Brest"
   ],
   "explFaux": [
    "Ce n’est pas celui-là.",
    "Ce n’est pas celui-là.",
    "Ce n’est pas celui-là."
   ],
   "orale": "Le stade Pierre-de-Coubertin a vu bien des matchs.",
   "detail": ""
  },
  {
   "id": "BAS-EDF-120",
   "theme": "TH_BAS_EDF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle médaille les hommes ont-ils gagnée à l’Euro 1949 au Caire ?",
   "bonne": "L’argent",
   "faux": [
    "L’or",
    "Le bronze",
    "Aucune"
   ],
   "explFaux": [
    "L’Égypte a gagné.",
    "La Grèce a fini troisième.",
    "Elle est montée sur le podium."
   ],
   "orale": "La France a fini deuxième.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-001",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel pays se joue la plus grande partie de la NBA ?",
   "bonne": "Les États-Unis",
   "faux": [
    "Le Japon",
    "Le Brésil",
    "L’Italie"
   ],
   "explFaux": [
    "Elle ne s’y joue pas.",
    "Elle ne s’y joue pas.",
    "Elle ne s’y joue pas."
   ],
   "orale": "La NBA est la grande ligue américaine.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-002",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la ligue professionnelle féminine américaine ?",
   "bonne": "La WNBA",
   "faux": [
    "La NFL",
    "La NHL",
    "La MLB"
   ],
   "explFaux": [
    "C’est le football américain.",
    "C’est le hockey.",
    "C’est le baseball."
   ],
   "orale": "Le W rappelle « women ».",
   "detail": ""
  },
  {
   "id": "BAS-NBA-003",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est le symbole de l’équipe des Chicago Bulls ?",
   "bonne": "Un taureau",
   "faux": [
    "Un aigle",
    "Un requin",
    "Un lapin"
   ],
   "explFaux": [
    "Ce n’est pas leur logo.",
    "Ce n’est pas leur logo.",
    "Ce n’est pas leur logo."
   ],
   "orale": "Bulls veut dire taureaux.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-004",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville jouent les Lakers ?",
   "bonne": "Los Angeles",
   "faux": [
    "Paris",
    "Londres",
    "Tokyo"
   ],
   "explFaux": [
    "Ils n’y sont pas.",
    "Ils n’y sont pas.",
    "Ils n’y sont pas."
   ],
   "orale": "Ils portent souvent jaune et violet.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-005",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville jouent les Knicks ?",
   "bonne": "New York",
   "faux": [
    "Miami",
    "Boston",
    "Dallas"
   ],
   "explFaux": [
    "C’est la ville du Heat.",
    "C’est la ville des Celtics.",
    "C’est la ville des Mavericks."
   ],
   "orale": "Ils jouent au Madison Square Garden.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-006",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle équipe a son nom lié aux « guerriers » ?",
   "bonne": "Les Golden State Warriors",
   "faux": [
    "Les Miami Heat",
    "Les Utah Jazz",
    "Les Orlando Magic"
   ],
   "explFaux": [
    "Heat veut dire chaleur.",
    "Jazz est une musique.",
    "Magic veut dire magie."
   ],
   "orale": "Warriors signifie guerriers.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-007",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un « dunk » ?",
   "bonne": "Mettre le ballon dans le panier en sautant très haut",
   "faux": [
    "Lancer le ballon dehors",
    "Courir sans ballon",
    "S’asseoir sur le banc"
   ],
   "explFaux": [
    "Ce n’est pas un panier.",
    "Ce n’est pas un tir.",
    "Ce n’est pas une action de jeu."
   ],
   "orale": "C’est un geste spectaculaire.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-008",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle fête réunit les stars de la NBA pendant la saison ?",
   "bonne": "Le All-Star Game",
   "faux": [
    "Halloween",
    "La Chandeleur",
    "Le Tour de France"
   ],
   "explFaux": [
    "C’est une fête d’octobre.",
    "C’est la fête des crêpes.",
    "C’est du cyclisme."
   ],
   "orale": "Les meilleurs joueurs s’y affrontent.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-009",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel grand joueur français joue aux San Antonio Spurs ?",
   "bonne": "Victor Wembanyama",
   "faux": [
    "Kylian Mbappé",
    "Teddy Riner",
    "Antoine Dupont"
   ],
   "explFaux": [
    "Il joue au football.",
    "C’est un judoka.",
    "Il joue au rugby."
   ],
   "orale": "Il est très grand et talentueux.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-010",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle couleur a le ballon de NBA ?",
   "bonne": "Orange-brun",
   "faux": [
    "Blanc",
    "Vert",
    "Bleu ciel"
   ],
   "explFaux": [
    "C’est plutôt le volley.",
    "Ce n’est pas sa couleur.",
    "Ce n’est pas sa couleur."
   ],
   "orale": "Il est en général orangé.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-011",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que gagne la meilleure équipe de la saison NBA après les finales ?",
   "bonne": "Un trophée de champion",
   "faux": [
    "Un chapeau de paille",
    "Une voiture en bois",
    "Un vélo"
   ],
   "explFaux": [
    "Ce n’est pas la récompense.",
    "Ce n’est pas la récompense.",
    "Ce n’est pas la récompense."
   ],
   "orale": "Le trophée porte le nom de Larry O’Brien.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-012",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quelle équipe a un nom qui désigne des frelons en anglais ?",
   "bonne": "Les Charlotte Hornets",
   "faux": [
    "Les Toronto Raptors",
    "Les Denver Nuggets",
    "Les Phoenix Suns"
   ],
   "explFaux": [
    "Ce nom évoque un dinosaure.",
    "Nuggets signifie pépites.",
    "Suns signifie soleils."
   ],
   "orale": "Hornets signifie frelons.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-013",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle équipe a un dinosaure comme symbole ?",
   "bonne": "Les Toronto Raptors",
   "faux": [
    "Les Boston Celtics",
    "Les Houston Rockets",
    "Les Brooklyn Nets"
   ],
   "explFaux": [
    "Leur symbole est un lutin.",
    "Ce sont des fusées.",
    "Ce sont des filets."
   ],
   "orale": "Raptor évoque un dinosaure.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-014",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le prénom du célèbre joueur Jordan ?",
   "bonne": "Michael",
   "faux": [
    "Kevin",
    "Stephen",
    "Kobe"
   ],
   "explFaux": [
    "C’est Kevin Durant.",
    "C’est Stephen Curry.",
    "C’est Kobe Bryant."
   ],
   "orale": "Michael Jordan est une légende.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-015",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel joueur est célèbre pour ses tirs de très loin chez les Warriors ?",
   "bonne": "Stephen Curry",
   "faux": [
    "Shaquille O’Neal",
    "Rudy Gobert",
    "Dikembe Mutombo"
   ],
   "explFaux": [
    "C’était un pivot près du panier.",
    "C’est un défenseur près du panier.",
    "C’était un contreur."
   ],
   "orale": "Curry est un immense tireur.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-016",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de paniers y a-t-il sur un terrain NBA complet ?",
   "bonne": "Deux",
   "faux": [
    "Un",
    "Quatre",
    "Six"
   ],
   "explFaux": [
    "C’est le 3x3.",
    "Ils ne servent pas au match.",
    "Ce serait trop."
   ],
   "orale": "Il y en a un de chaque côté.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-017",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "En quelle saison commence généralement la WNBA ?",
   "bonne": "Au printemps",
   "faux": [
    "En plein hiver",
    "À Noël",
    "En février"
   ],
   "explFaux": [
    "Ce n’est pas la période.",
    "Ce n’est pas la période.",
    "Ce n’est pas la période."
   ],
   "orale": "La saison débute vers mai.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-018",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle ville est associée à l’équipe « Heat » ?",
   "bonne": "Miami",
   "faux": [
    "Chicago",
    "Denver",
    "Seattle"
   ],
   "explFaux": [
    "C’est la ville des Bulls.",
    "C’est la ville des Nuggets.",
    "C’est la ville du Storm."
   ],
   "orale": "Il fait chaud à Miami.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-019",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le surnom de LeBron James ?",
   "bonne": "Le King",
   "faux": [
    "Le Chat",
    "Le Professeur",
    "La Fusée"
   ],
   "explFaux": [
    "Ce n’est pas son surnom.",
    "Ce n’est pas son surnom.",
    "Ce n’est pas son surnom."
   ],
   "orale": "On l’appelle « King James ».",
   "detail": ""
  },
  {
   "id": "BAS-NBA-020",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle l’arrêt demandé par un entraîneur ?",
   "bonne": "Un temps mort",
   "faux": [
    "Un corner",
    "Une mêlée",
    "Un hors-jeu"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le rugby.",
    "C’est le football."
   ],
   "orale": "Il permet de donner des consignes.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-021",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a remporté le titre NBA 2026 ?",
   "bonne": "Les New York Knicks",
   "faux": [
    "Les San Antonio Spurs",
    "Les Boston Celtics",
    "Les Denver Nuggets"
   ],
   "explFaux": [
    "Ils ont perdu la finale.",
    "Ils n’ont pas gagné en 2026.",
    "Leur titre date de 2023."
   ],
   "orale": "Ils ont battu les Spurs en finale.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-022",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a remporté le titre WNBA 2026 ?",
   "bonne": "Les Golden State Valkyries",
   "faux": [
    "Les Las Vegas Aces",
    "Les New York Liberty",
    "Le Seattle Storm"
   ],
   "explFaux": [
    "Elles n’ont pas gagné en 2026.",
    "Leur titre date de 2024.",
    "Il n’a pas gagné en 2026."
   ],
   "orale": "C’est leur premier titre.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-023",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui fut élu meilleur joueur des finales NBA 2026 ?",
   "bonne": "Jalen Brunson",
   "faux": [
    "Victor Wembanyama",
    "Karl-Anthony Towns",
    "Josh Hart"
   ],
   "explFaux": [
    "Il a perdu la finale.",
    "Il n’a pas eu le trophée.",
    "Il n’a pas eu le trophée."
   ],
   "orale": "Il a marqué 45 points au match décisif.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-024",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle équipe a le plus de titres NBA ?",
   "bonne": "Les Boston Celtics",
   "faux": [
    "Les Chicago Bulls",
    "Les Miami Heat",
    "Les Utah Jazz"
   ],
   "explFaux": [
    "Ils en ont six.",
    "Il en a trois.",
    "Ils n’en ont aucun."
   ],
   "orale": "Ils comptent 18 titres.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-025",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de titres Michael Jordan a-t-il gagnés avec les Bulls ?",
   "bonne": "Six",
   "faux": [
    "Deux",
    "Neuf",
    "Onze"
   ],
   "explFaux": [
    "C’est trop peu.",
    "C’est trop.",
    "C’est le total de Bill Russell."
   ],
   "orale": "Il gagna deux séries de trois.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-026",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel numéro est le plus lié à Michael Jordan ?",
   "bonne": "23",
   "faux": [
    "7",
    "10",
    "99"
   ],
   "explFaux": [
    "Ce n’est pas le sien.",
    "Ce n’est pas le sien.",
    "Ce n’est pas le sien."
   ],
   "orale": "Son maillot 23 est mythique.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-027",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Avec quelle équipe Kobe Bryant a-t-il joué toute sa carrière NBA ?",
   "bonne": "Les Lakers",
   "faux": [
    "Les Celtics",
    "Les Knicks",
    "Les Spurs"
   ],
   "explFaux": [
    "Il n’y a pas joué.",
    "Il n’y a pas joué.",
    "Il n’y a pas joué."
   ],
   "orale": "Il y a passé vingt saisons.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-028",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel Français est quadruple champion NBA avec les Spurs ?",
   "bonne": "Tony Parker",
   "faux": [
    "Nicolas Batum",
    "Rudy Gobert",
    "Evan Fournier"
   ],
   "explFaux": [
    "Il n’a pas été champion.",
    "Il n’a pas été champion.",
    "Il n’a pas été champion."
   ],
   "orale": "Il a gagné en 2003, 2005, 2007 et 2014.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-029",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle grande joueuse de Phoenix détient de nombreux records WNBA ?",
   "bonne": "Diana Taurasi",
   "faux": [
    "Serena Williams",
    "Megan Rapinoe",
    "Simone Biles"
   ],
   "explFaux": [
    "C’est une joueuse de tennis.",
    "C’est une footballeuse.",
    "C’est une gymnaste."
   ],
   "orale": "Elle est la meilleure marqueuse historique.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-030",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle jeune star a fait exploser la popularité de la WNBA en 2024 ?",
   "bonne": "Caitlin Clark",
   "faux": [
    "Sue Bird",
    "Lisa Leslie",
    "Candace Parker"
   ],
   "explFaux": [
    "Elle avait pris sa retraite.",
    "Elle avait pris sa retraite.",
    "Elle avait pris sa retraite."
   ],
   "orale": "La joueuse d’Indiana est très suivie.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-031",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de temps dure un quart-temps en NBA ?",
   "bonne": "12 minutes",
   "faux": [
    "10 minutes",
    "15 minutes",
    "20 minutes"
   ],
   "explFaux": [
    "C’est la règle FIBA.",
    "Ce n’est pas la règle.",
    "C’est une mi-temps en NCAA."
   ],
   "orale": "La NBA joue quatre fois douze minutes.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-032",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel surnom avait l’équipe olympique américaine de 1992 ?",
   "bonne": "La Dream Team",
   "faux": [
    "Les All Blacks",
    "La Roja",
    "Les Invincibles de fer"
   ],
   "explFaux": [
    "C’est le rugby néo-zélandais.",
    "C’est l’Espagne au football.",
    "Ce n’était pas son surnom."
   ],
   "orale": "Elle réunissait Jordan, Magic et Bird.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-033",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville jouent les Celtics ?",
   "bonne": "Boston",
   "faux": [
    "Chicago",
    "Atlanta",
    "Houston"
   ],
   "explFaux": [
    "C’est la ville des Bulls.",
    "C’est la ville des Hawks.",
    "C’est la ville des Rockets."
   ],
   "orale": "Ils portent le vert.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-034",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel joueur grec est surnommé « Greek Freak » ?",
   "bonne": "Giannis Antetokounmpo",
   "faux": [
    "Nikola Jokić",
    "Luka Dončić",
    "Domantas Sabonis"
   ],
   "explFaux": [
    "Il est serbe.",
    "Il est slovène.",
    "Il est lituanien."
   ],
   "orale": "Il fut champion avec Milwaukee en 2021.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-035",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel pivot serbe est célèbre pour ses passes ?",
   "bonne": "Nikola Jokić",
   "faux": [
    "Joel Embiid",
    "Rudy Gobert",
    "Anthony Davis"
   ],
   "explFaux": [
    "Il est né au Cameroun.",
    "Il est français.",
    "Il est américain."
   ],
   "orale": "Il joue à Denver.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-036",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle franchise canadienne évolue en NBA ?",
   "bonne": "Toronto",
   "faux": [
    "Montréal",
    "Vancouver",
    "Ottawa"
   ],
   "explFaux": [
    "Elle n’a pas d’équipe NBA.",
    "Les Grizzlies sont partis en 2001.",
    "Elle n’a pas d’équipe NBA."
   ],
   "orale": "Les Raptors sont à Toronto.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-037",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel Français, ailier, a joué longtemps aux Clippers et à Portland ?",
   "bonne": "Nicolas Batum",
   "faux": [
    "Frank Ntilikina",
    "Killian Hayes",
    "Sekou Doumbouya"
   ],
   "explFaux": [
    "Il n’a pas ce parcours.",
    "Il n’a pas ce parcours.",
    "Il n’a pas ce parcours."
   ],
   "orale": "Batum a fait une longue carrière NBA.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-038",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la sélection annuelle des jeunes joueurs ?",
   "bonne": "La draft",
   "faux": [
    "La relégation",
    "La mêlée",
    "Le mercato estival seul"
   ],
   "explFaux": [
    "La NBA n’a pas de relégation.",
    "C’est le rugby.",
    "Ce terme vise les transferts."
   ],
   "orale": "Les franchises y choisissent à tour de rôle.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-039",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel joueur a dépassé le record de points en saison régulière en 2023 ?",
   "bonne": "LeBron James",
   "faux": [
    "Stephen Curry",
    "Kevin Durant",
    "James Harden"
   ],
   "explFaux": [
    "Il ne détient pas ce record.",
    "Il ne le détient pas.",
    "Il ne le détient pas."
   ],
   "orale": "Il a dépassé Kareem Abdul-Jabbar.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-040",
   "theme": "TH_BAS_NBA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle équipe de WNBA est basée à New York ?",
   "bonne": "Le Liberty",
   "faux": [
    "Le Sky",
    "Le Fever",
    "Le Mercury"
   ],
   "explFaux": [
    "Il est à Chicago.",
    "Il est à Indiana.",
    "Il est à Phoenix."
   ],
   "orale": "Elle joue à Brooklyn.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-041",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qui détient le record de points dans un match NBA ?",
   "bonne": "Wilt Chamberlain",
   "faux": [
    "Kobe Bryant",
    "Michael Jordan",
    "LeBron James"
   ],
   "explFaux": [
    "Son record personnel est 81.",
    "Son record est 69.",
    "Son record est 61."
   ],
   "orale": "Il en a marqué 100 en 1962.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-042",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de points Kobe Bryant a-t-il marqués en 2006 contre Toronto ?",
   "bonne": "81",
   "faux": [
    "100",
    "61",
    "50"
   ],
   "explFaux": [
    "C’est Chamberlain.",
    "Ce n’est pas ce match.",
    "Ce n’est pas ce match."
   ],
   "orale": "C’est l’un des plus hauts totaux de l’histoire.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-043",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui détient le record de titres NBA comme joueur ?",
   "bonne": "Bill Russell",
   "faux": [
    "Michael Jordan",
    "Kareem Abdul-Jabbar",
    "Magic Johnson"
   ],
   "explFaux": [
    "Il en a six.",
    "Il en a six.",
    "Il en a cinq."
   ],
   "orale": "Il en a gagné onze avec Boston.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-044",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui est le meilleur passeur de l’histoire NBA ?",
   "bonne": "John Stockton",
   "faux": [
    "Magic Johnson",
    "Jason Kidd",
    "Chris Paul"
   ],
   "explFaux": [
    "Il est derrière au total.",
    "Il est derrière.",
    "Il est derrière."
   ],
   "orale": "Il a fait carrière à Utah.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-045",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel duo a marqué les années 1980 ?",
   "bonne": "Magic Johnson et Larry Bird",
   "faux": [
    "Curry et Durant",
    "Shaq et Kobe",
    "Jordan et Wembanyama"
   ],
   "explFaux": [
    "Ils sont plus récents.",
    "C’est autour de 2000.",
    "Ils sont d’époques différentes."
   ],
   "orale": "Leur rivalité a relancé la NBA.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-046",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle équipe a gagné 73 matchs en saison régulière 2015-2016 ?",
   "bonne": "Golden State",
   "faux": [
    "Chicago",
    "San Antonio",
    "Cleveland"
   ],
   "explFaux": [
    "Son record était 72.",
    "Elle en a gagné 67.",
    "Elle a gagné le titre sans ce record."
   ],
   "orale": "C’est le record de la ligue.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-047",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel trophée porte le nom du champion NBA ?",
   "bonne": "Le Larry O’Brien Trophy",
   "faux": [
    "La Coupe Davis",
    "Le Vince Lombardi Trophy",
    "La Coupe Stanley"
   ],
   "explFaux": [
    "C’est le tennis.",
    "C’est le football américain.",
    "C’est le hockey."
   ],
   "orale": "Il porte le nom d’un ancien commissaire.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-048",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui est le commissaire de la NBA depuis 2014 ?",
   "bonne": "Adam Silver",
   "faux": [
    "David Stern",
    "Gary Bettman",
    "Roger Goodell"
   ],
   "explFaux": [
    "Il l’a précédé.",
    "Il dirige la NHL.",
    "Il dirige la NFL."
   ],
   "orale": "Il a succédé à David Stern.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-049",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En quelle année la WNBA a-t-elle joué sa première saison ?",
   "bonne": "1997",
   "faux": [
    "1976",
    "1989",
    "2005"
   ],
   "explFaux": [
    "C’est trop tôt.",
    "C’est trop tôt.",
    "C’est trop tard."
   ],
   "orale": "Elle fut soutenue par la NBA.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-050",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle franchise a dominé les premières saisons WNBA avec quatre titres ?",
   "bonne": "Les Houston Comets",
   "faux": [
    "Le Los Angeles Sparks",
    "Le Detroit Shock",
    "Le Minnesota Lynx"
   ],
   "explFaux": [
    "Il a gagné en 2001 et 2002.",
    "Son premier titre date de 2003.",
    "Ses titres sont plus tardifs."
   ],
   "orale": "Elles ont gagné de 1997 à 2000.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-051",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle joueuse est liée au premier dunk en match WNBA ?",
   "bonne": "Lisa Leslie",
   "faux": [
    "Sheryl Swoopes",
    "Sue Bird",
    "Cynthia Cooper"
   ],
   "explFaux": [
    "Elle n’est pas connue pour cela.",
    "C’est une meneuse.",
    "Elle n’est pas connue pour cela."
   ],
   "orale": "Elle l’a réussi en 2002.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-052",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle meneuse a gagné quatre titres avec Seattle ?",
   "bonne": "Sue Bird",
   "faux": [
    "Diana Taurasi",
    "Candace Parker",
    "Tamika Catchings"
   ],
   "explFaux": [
    "Elle joua à Phoenix.",
    "Elle n’a pas fait carrière à Seattle.",
    "Elle joua à Indiana."
   ],
   "orale": "Elle y a fait toute sa carrière WNBA.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-053",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qui a remporté le titre NBA 2025 ?",
   "bonne": "Oklahoma City",
   "faux": [
    "Indiana",
    "Boston",
    "Denver"
   ],
   "explFaux": [
    "Il fut finaliste.",
    "Son titre date de 2024.",
    "Son titre date de 2023."
   ],
   "orale": "Le Thunder a battu les Pacers en sept matchs.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-054",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a remporté le titre NBA 2024 ?",
   "bonne": "Les Boston Celtics",
   "faux": [
    "Les Dallas Mavericks",
    "Les Miami Heat",
    "Les Denver Nuggets"
   ],
   "explFaux": [
    "Ils furent finalistes.",
    "Ils furent finalistes en 2023.",
    "Ils avaient gagné en 2023."
   ],
   "orale": "Ils ont battu Dallas.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-055",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel Slovène star a été transféré aux Lakers en 2025 ?",
   "bonne": "Luka Dončić",
   "faux": [
    "Goran Dragić",
    "Nikola Vučević",
    "Jusuf Nurkić"
   ],
   "explFaux": [
    "Il avait arrêté.",
    "Il est monténégrin.",
    "Il est bosnien."
   ],
   "orale": "Ce transfert a surpris le monde du basket.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-056",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel Français a remporté un titre NBA avec San Antonio en 2014 ?",
   "bonne": "Boris Diaw",
   "faux": [
    "Ronny Turiaf",
    "Joakim Noah",
    "Kevin Séraphin"
   ],
   "explFaux": [
    "Son titre date de 2012.",
    "Il n’a pas été champion.",
    "Il n’a pas été champion."
   ],
   "orale": "Il jouait avec Parker.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-057",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qui a été élu rookie de l’année 2024 ?",
   "bonne": "Victor Wembanyama",
   "faux": [
    "Chet Holmgren",
    "Brandon Miller",
    "Scoot Henderson"
   ],
   "explFaux": [
    "Il a fini deuxième.",
    "Il a fini troisième.",
    "Il ne l’a pas eu."
   ],
   "orale": "Il a été élu à l’unanimité.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-058",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Combien de franchises compte la NBA en 2026 ?",
   "bonne": "30",
   "faux": [
    "20",
    "40",
    "16"
   ],
   "explFaux": [
    "C’est trop peu.",
    "C’est trop.",
    "C’est le nombre en play-offs."
   ],
   "orale": "Elles sont réparties en deux conférences.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-059",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appellent les deux conférences NBA ?",
   "bonne": "Est et Ouest",
   "faux": [
    "Nord et Sud",
    "Atlantique et Indienne",
    "Or et Argent"
   ],
   "explFaux": [
    "Ce n’est pas la division.",
    "Ce n’est pas la division.",
    "Ce n’est pas la division."
   ],
   "orale": "Les vainqueurs s’affrontent en finale.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-060",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel joueur a pour surnom « Shaq » ?",
   "bonne": "Shaquille O’Neal",
   "faux": [
    "Charles Barkley",
    "Patrick Ewing",
    "Tim Duncan"
   ],
   "explFaux": [
    "On l’appelle « Sir Charles ».",
    "Ce n’est pas son surnom.",
    "On l’appelle « The Big Fundamental »."
   ],
   "orale": "Il a dominé à Orlando puis aux Lakers.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-061",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qui fut le premier choix de la draft NBA 2003 ?",
   "bonne": "LeBron James",
   "faux": [
    "Carmelo Anthony",
    "Dwyane Wade",
    "Darko Miličić"
   ],
   "explFaux": [
    "Il fut troisième.",
    "Il fut cinquième.",
    "Il fut deuxième."
   ],
   "orale": "Cleveland l’a choisi.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-062",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qui détient le record de tirs à trois points réussis en NBA ?",
   "bonne": "Stephen Curry",
   "faux": [
    "Ray Allen",
    "Reggie Miller",
    "James Harden"
   ],
   "explFaux": [
    "Il détenait le record avant.",
    "Il est plus loin.",
    "Il est derrière."
   ],
   "orale": "Il a largement dépassé les anciens records.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-063",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui est le meilleur contreur de l’histoire NBA ?",
   "bonne": "Hakeem Olajuwon",
   "faux": [
    "Dikembe Mutombo",
    "Rudy Gobert",
    "Tim Duncan"
   ],
   "explFaux": [
    "Il est deuxième.",
    "Il est derrière.",
    "Il est derrière."
   ],
   "orale": "Il a brillé à Houston.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-064",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé des triple-doubles de moyenne sur la saison 2016-2017 ?",
   "bonne": "Russell Westbrook",
   "faux": [
    "James Harden",
    "LeBron James",
    "Ben Simmons"
   ],
   "explFaux": [
    "Il fut deuxième au vote.",
    "Il ne l’a pas fait.",
    "Il ne l’a pas fait."
   ],
   "orale": "Il fut élu MVP cette année-là.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-065",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel joueur a remporté le MVP NBA 2025 ?",
   "bonne": "Shai Gilgeous-Alexander",
   "faux": [
    "Nikola Jokić",
    "Giannis Antetokounmpo",
    "Jayson Tatum"
   ],
   "explFaux": [
    "Il fut deuxième.",
    "Il fut troisième.",
    "Il ne l’a pas eu."
   ],
   "orale": "Le Canadien a mené OKC au titre.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-066",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quelle joueuse fut MVP WNBA plusieurs fois avec Las Vegas ?",
   "bonne": "A’ja Wilson",
   "faux": [
    "Breanna Stewart",
    "Elena Delle Donne",
    "Kelsey Plum"
   ],
   "explFaux": [
    "Elle joue à New York.",
    "Elle a joué à Washington.",
    "Elle n’a pas eu ce palmarès."
   ],
   "orale": "La pivot est une référence.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-067",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel joueur a été suspendu lors de la bagarre « Malice at the Palace » ?",
   "bonne": "Ron Artest",
   "faux": [
    "Kobe Bryant",
    "Tim Duncan",
    "Steve Nash"
   ],
   "explFaux": [
    "Il n’était pas impliqué.",
    "Il n’était pas impliqué.",
    "Il n’était pas impliqué."
   ],
   "orale": "L’incident a eu lieu en 2004.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-068",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a marqué le tir du titre 2016 pour Cleveland ?",
   "bonne": "Kyrie Irving",
   "faux": [
    "LeBron James",
    "Kevin Love",
    "J.R. Smith"
   ],
   "explFaux": [
    "Il a signé un contre célèbre.",
    "Il a défendu sur Curry.",
    "Il n’a pas mis ce tir."
   ],
   "orale": "Son tir à trois points a fait la différence.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-069",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pays a vu naître Hakeem Olajuwon ?",
   "bonne": "Le Nigeria",
   "faux": [
    "Le Sénégal",
    "Le Cameroun",
    "Le Congo"
   ],
   "explFaux": [
    "Il n’y est pas né.",
    "C’est le pays d’Embiid.",
    "C’est le pays de Mutombo."
   ],
   "orale": "Il est arrivé aux États-Unis pour étudier.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-070",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quel Allemand a fait toute sa carrière à Dallas ?",
   "bonne": "Dirk Nowitzki",
   "faux": [
    "Dennis Schröder",
    "Detlef Schrempf",
    "Franz Wagner"
   ],
   "explFaux": [
    "Il a changé d’équipe souvent.",
    "Il a joué ailleurs.",
    "Il joue à Orlando."
   ],
   "orale": "Il fut champion en 2011.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-071",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quelle superstar chinoise a joué à Houston ?",
   "bonne": "Yao Ming",
   "faux": [
    "Yi Jianlian",
    "Wang Zhizhi",
    "Jeremy Lin"
   ],
   "explFaux": [
    "Il n’y fut pas une superstar.",
    "Il joua ailleurs.",
    "Il est américain."
   ],
   "orale": "Le pivot mesurait 2,29 m.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-072",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Canadien fut deux fois MVP avec Phoenix ?",
   "bonne": "Steve Nash",
   "faux": [
    "Andrew Wiggins",
    "Jamal Murray",
    "Vince Carter"
   ],
   "explFaux": [
    "Il n’a pas été MVP.",
    "Il n’a pas été MVP.",
    "Il est américain."
   ],
   "orale": "Il fut élu en 2005 et 2006.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-073",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quelle règle limite les salaires d’une franchise ?",
   "bonne": "Le plafond salarial",
   "faux": [
    "La relégation",
    "Le fair-play de l’UEFA",
    "La taxe d’habitation"
   ],
   "explFaux": [
    "Elle n’existe pas en NBA.",
    "Il concerne le football.",
    "Elle ne concerne pas le sport."
   ],
   "orale": "Il cherche à équilibrer les équipes.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-074",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Combien de secondes dure la possession en NBA ?",
   "bonne": "24",
   "faux": [
    "30",
    "35",
    "45"
   ],
   "explFaux": [
    "Ce n’est pas la règle.",
    "Ce n’est pas la règle.",
    "Ce n’est pas la règle."
   ],
   "orale": "L’horloge de tir date de 1954.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-075",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel tournoi en cours de saison a été créé en 2023 ?",
   "bonne": "La NBA Cup",
   "faux": [
    "La Coupe Intercontinentale",
    "La Summer League",
    "Le Play-In"
   ],
   "explFaux": [
    "Elle existe depuis longtemps.",
    "Elle a lieu l’été.",
    "Il qualifie pour les play-offs."
   ],
   "orale": "Elle offre un trophée distinct.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-076",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Français, choisi en 2024, joue pivot à Washington ?",
   "bonne": "Alexandre Sarr",
   "faux": [
    "Tidjane Salaün",
    "Moussa Diabaté",
    "Rayan Rupert"
   ],
   "explFaux": [
    "Il fut drafté par Charlotte.",
    "Il n’y a pas été drafté.",
    "C’est un arrière ailier."
   ],
   "orale": "Il fut deuxième choix de la draft.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-077",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle joueuse française a brillé avec le New York Liberty ?",
   "bonne": "Marine Johannès",
   "faux": [
    "Céline Dumerc",
    "Endy Miyem",
    "Valériane Ayayi"
   ],
   "explFaux": [
    "Elle n’y a pas joué.",
    "Elle n’y a pas joué.",
    "Elle n’y a pas brillé."
   ],
   "orale": "Ses passes ont séduit New York.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-078",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle ville a perdu les SuperSonics en 2008 ?",
   "bonne": "Seattle",
   "faux": [
    "Kansas City",
    "Vancouver",
    "San Diego"
   ],
   "explFaux": [
    "Elle les a perdus plus tôt.",
    "Elle a perdu les Grizzlies.",
    "Elle a perdu les Clippers."
   ],
   "orale": "La franchise est devenue le Thunder.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-079",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel entraîneur a gagné onze titres NBA ?",
   "bonne": "Phil Jackson",
   "faux": [
    "Gregg Popovich",
    "Pat Riley",
    "Red Auerbach"
   ],
   "explFaux": [
    "Il en a cinq.",
    "Il en a cinq comme entraîneur.",
    "Il en a neuf."
   ],
   "orale": "Six à Chicago et cinq aux Lakers.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-080",
   "theme": "TH_BAS_NBA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quel entraîneur a longtemps dirigé les Spurs ?",
   "bonne": "Gregg Popovich",
   "faux": [
    "Steve Kerr",
    "Erik Spoelstra",
    "Doc Rivers"
   ],
   "explFaux": [
    "Il dirige Golden State.",
    "Il dirige Miami.",
    "Il a dirigé d’autres équipes."
   ],
   "orale": "Il a mené Parker à quatre titres.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-081",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel joueur est représenté sur le logo NBA, selon l’usage admis ?",
   "bonne": "Jerry West",
   "faux": [
    "Michael Jordan",
    "Bill Russell",
    "Oscar Robertson"
   ],
   "explFaux": [
    "Son logo est celui de sa marque.",
    "Il n’a pas servi de modèle.",
    "Il n’a pas servi de modèle."
   ],
   "orale": "Sa silhouette a inspiré le dessin.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-082",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Qui a gagné six titres NBA avec six MVP des finales ?",
   "bonne": "Michael Jordan",
   "faux": [
    "LeBron James",
    "Magic Johnson",
    "Tim Duncan"
   ],
   "explFaux": [
    "Il a quatre titres.",
    "Il a cinq titres.",
    "Il a cinq titres."
   ],
   "orale": "Il n’a jamais perdu une finale.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-083",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui est le seul à avoir six MVP de saison régulière ?",
   "bonne": "Kareem Abdul-Jabbar",
   "faux": [
    "Michael Jordan",
    "LeBron James",
    "Wilt Chamberlain"
   ],
   "explFaux": [
    "Il en a cinq.",
    "Il en a quatre.",
    "Il en a quatre."
   ],
   "orale": "C’est le record de la ligue.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-084",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel tir était la signature de Kareem Abdul-Jabbar ?",
   "bonne": "Le skyhook",
   "faux": [
    "Le fadeaway",
    "Le floater",
    "Le eurostep"
   ],
   "explFaux": [
    "Il est associé à Jordan ou Nowitzki.",
    "C’est un tir en lob des petits.",
    "C’est un déplacement."
   ],
   "orale": "Son bras roulé était imparable.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-085",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "En quelle année l’ABA a-t-elle fusionné en partie avec la NBA ?",
   "bonne": "1976",
   "faux": [
    "1967",
    "1984",
    "1992"
   ],
   "explFaux": [
    "C’est sa création.",
    "Ce n’est pas la date.",
    "Ce n’est pas la date."
   ],
   "orale": "Quatre équipes ont rejoint la NBA.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-086",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Qui a annoncé sa séropositivité en 1991 ?",
   "bonne": "Magic Johnson",
   "faux": [
    "Larry Bird",
    "Isiah Thomas",
    "Karl Malone"
   ],
   "explFaux": [
    "Il n’est pas concerné.",
    "Il n’est pas concerné.",
    "Il n’est pas concerné."
   ],
   "orale": "Son annonce a marqué le monde entier.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-087",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel surnom avaient les Pistons de la fin des années 1980 ?",
   "bonne": "Les Bad Boys",
   "faux": [
    "Le Showtime",
    "Les Splash Brothers",
    "La Dream Team"
   ],
   "explFaux": [
    "C’étaient les Lakers.",
    "C’est le duo de Golden State.",
    "C’est l’équipe olympique."
   ],
   "orale": "Leur défense était très dure.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-088",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel surnom avaient les Lakers des années 1980 ?",
   "bonne": "Le Showtime",
   "faux": [
    "Les Bad Boys",
    "Le Grit and Grind",
    "Les Jail Blazers"
   ],
   "explFaux": [
    "Ce sont les Pistons.",
    "Ce sont les Grizzlies.",
    "Ce sont les Blazers."
   ],
   "orale": "Leur jeu rapide faisait le spectacle.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-089",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel meneur de poche de 1,60 m a brillé à Charlotte ?",
   "bonne": "Muggsy Bogues",
   "faux": [
    "Spud Webb",
    "Nate Robinson",
    "Isaiah Thomas"
   ],
   "explFaux": [
    "Il est un peu plus grand.",
    "Il est plus grand.",
    "Il est plus grand."
   ],
   "orale": "Il est le plus petit joueur de l’histoire NBA.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-090",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui a remporté le concours de dunks 1986 malgré sa petite taille ?",
   "bonne": "Spud Webb",
   "faux": [
    "Muggsy Bogues",
    "Dominique Wilkins",
    "Julius Erving"
   ],
   "explFaux": [
    "Il ne l’a pas gagné.",
    "Il fut battu.",
    "Il n’était pas ce vainqueur."
   ],
   "orale": "Il mesurait environ 1,70 m.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-091",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel ailier était surnommé « Dr J » ?",
   "bonne": "Julius Erving",
   "faux": [
    "George Gervin",
    "Elgin Baylor",
    "David Thompson"
   ],
   "explFaux": [
    "On l’appelait « Iceman ».",
    "Il n’avait pas ce surnom.",
    "On l’appelait « Skywalker »."
   ],
   "orale": "Son jeu aérien a fait école.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-092",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel duo de Utah était célèbre pour le pick and roll ?",
   "bonne": "Stockton et Malone",
   "faux": [
    "Payton et Kemp",
    "Ewing et Starks",
    "Drexler et Porter"
   ],
   "explFaux": [
    "Ils jouaient à Seattle.",
    "Ils jouaient à New York.",
    "Ils jouaient à Portland."
   ],
   "orale": "Ils ont joué ensemble de longues années.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-093",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui fut champion NBA en 1995 avec Houston au poste de pivot ?",
   "bonne": "Hakeem Olajuwon",
   "faux": [
    "Patrick Ewing",
    "David Robinson",
    "Alonzo Mourning"
   ],
   "explFaux": [
    "Il fut finaliste en 1994.",
    "Ses titres datent de 1999 et 2003.",
    "Son titre date de 2006."
   ],
   "orale": "Il a réussi le doublé 1994-1995.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-094",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle joueuse fut la première recrue signée par la WNBA et MVP à Houston ?",
   "bonne": "Sheryl Swoopes",
   "faux": [
    "Maya Moore",
    "Candace Parker",
    "Elena Delle Donne"
   ],
   "explFaux": [
    "Elle est arrivée en 2011.",
    "Elle est arrivée en 2008.",
    "Elle est arrivée en 2013."
   ],
   "orale": "Elle fut une pionnière des Comets.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-095",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle joueuse a remporté quatre titres avec le Minnesota : Maya… ?",
   "bonne": "Moore",
   "faux": [
    "Angelou",
    "Gabriel",
    "Joyce"
   ],
   "explFaux": [
    "C’était une poétesse.",
    "Elle est skieuse.",
    "C’est une nageuse ou autrice."
   ],
   "orale": "Maya Moore a aussi milité pour la justice.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-096",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel entraîneur italien est devenu champion comme adjoint aux Spurs, puis sélectionneur ?",
   "bonne": "Ettore Messina",
   "faux": [
    "Sergio Scariolo",
    "Gianmarco Pozzecco",
    "Simone Pianigiani"
   ],
   "explFaux": [
    "Il a été champion avec Toronto.",
    "Il n’a pas été aux Spurs.",
    "Il n’a pas été aux Spurs."
   ],
   "orale": "Il fut adjoint de Popovich.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-097",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle femme fut la première adjointe à temps plein en NBA : Becky… ?",
   "bonne": "Hammon",
   "faux": [
    "Lynch",
    "Sauerbrunn",
    "Johnson"
   ],
   "explFaux": [
    "C’est une autre personne.",
    "C’est une footballeuse.",
    "C’est une autre personne."
   ],
   "orale": "Elle rejoignit les Spurs en 2014.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-098",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle équipe Becky Hammon entraîne-t-elle ensuite en WNBA ?",
   "bonne": "Les Las Vegas Aces",
   "faux": [
    "Le Storm",
    "Le Liberty",
    "Le Sky"
   ],
   "explFaux": [
    "Elle ne l’entraîne pas.",
    "Elle ne l’entraîne pas.",
    "Elle ne l’entraîne pas."
   ],
   "orale": "Elle y a gagné plusieurs titres.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-099",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel tireur est connu pour le tir du titre 2013 avec Miami ?",
   "bonne": "Ray Allen",
   "faux": [
    "Mario Chalmers",
    "Shane Battier",
    "Mike Miller"
   ],
   "explFaux": [
    "Il n’a pas mis ce tir.",
    "Il n’a pas mis ce tir.",
    "Il n’a pas mis ce tir."
   ],
   "orale": "Son tir du match 6 a sauvé le Heat.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-100",
   "theme": "TH_BAS_NBA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Français fut élu au Hall of Fame Naismith en 2023 ?",
   "bonne": "Tony Parker",
   "faux": [
    "Boris Diaw",
    "Joakim Noah",
    "Antoine Rigaudeau"
   ],
   "explFaux": [
    "Il n’y est pas entré alors.",
    "Il n’y est pas entré.",
    "Il n’y est pas entré."
   ],
   "orale": "Il est le premier joueur français ainsi honoré.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-101",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Qui a inventé le basket en 1891 ?",
   "bonne": "James Naismith",
   "faux": [
    "Pierre de Coubertin",
    "William Morgan",
    "Abner Doubleday"
   ],
   "explFaux": [
    "Il a relancé les JO.",
    "Il a inventé le volley.",
    "On lui attribue à tort le baseball."
   ],
   "orale": "Ce professeur d’éducation physique était canadien.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-102",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Avec quoi furent fabriqués les premiers paniers ?",
   "bonne": "Des paniers à pêches",
   "faux": [
    "Des tonneaux",
    "Des filets de pêche en mer",
    "Des seaux à charbon"
   ],
   "explFaux": [
    "Ce n’est pas l’histoire.",
    "Ce n’est pas cela.",
    "Ce n’est pas cela."
   ],
   "orale": "D’où le nom de basket-ball.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-103",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel géant des années 1960 mesurait environ 2,16 m et marqua 100 points ?",
   "bonne": "Wilt Chamberlain",
   "faux": [
    "Bill Russell",
    "Jerry West",
    "Elgin Baylor"
   ],
   "explFaux": [
    "Il était surtout défenseur.",
    "Il était arrière.",
    "Il était ailier."
   ],
   "orale": "Son exploit date de 1962.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-104",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pivot des Celtics symbolisait la défense dans les années 1960 ?",
   "bonne": "Bill Russell",
   "faux": [
    "Bob Cousy",
    "John Havlicek",
    "Larry Bird"
   ],
   "explFaux": [
    "Il était meneur.",
    "Il était ailier.",
    "Il joua dans les années 1980."
   ],
   "orale": "Il a onze titres.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-105",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel meneur virtuose des Celtics des années 1950 ?",
   "bonne": "Bob Cousy",
   "faux": [
    "Pete Maravich",
    "Walt Frazier",
    "Magic Johnson"
   ],
   "explFaux": [
    "Il vint plus tard.",
    "Il jouait à New York.",
    "Il vint en 1979."
   ],
   "orale": "Ses passes étaient spectaculaires.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-106",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle troupe fait rire avec son basket acrobatique depuis des décennies ?",
   "bonne": "Les Harlem Globetrotters",
   "faux": [
    "Les Beatles",
    "Le Cirque Pinder",
    "Les Compagnons de la chanson"
   ],
   "explFaux": [
    "C’est un groupe musical.",
    "C’est un cirque.",
    "Ce sont des chanteurs."
   ],
   "orale": "Ils voyagent dans le monde entier.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-107",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ligue concurrente jouait avec un ballon tricolore ?",
   "bonne": "L’ABA",
   "faux": [
    "La NFL",
    "La NHL",
    "La FIFA"
   ],
   "explFaux": [
    "C’est le football américain.",
    "C’est le hockey.",
    "C’est le football."
   ],
   "orale": "Son ballon rouge, blanc et bleu est célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-108",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle équipe dominait avec George Mikan avant les années 1960 ?",
   "bonne": "Les Minneapolis Lakers",
   "faux": [
    "Les Boston Bruins",
    "Les Chicago Cubs",
    "Les New York Yankees"
   ],
   "explFaux": [
    "C’est le hockey.",
    "C’est le baseball.",
    "C’est le baseball."
   ],
   "orale": "La franchise a ensuite rejoint Los Angeles.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-109",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville les Lakers jouaient-ils à l’origine ?",
   "bonne": "Minneapolis",
   "faux": [
    "San Diego",
    "Memphis",
    "Portland"
   ],
   "explFaux": [
    "Ils n’y ont pas débuté.",
    "Ils n’y ont pas débuté.",
    "Ils n’y ont pas débuté."
   ],
   "orale": "Le nom évoque les lacs du Minnesota.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-110",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quand fut introduit le tir à trois points en NBA ?",
   "bonne": "1979",
   "faux": [
    "1954",
    "1992",
    "2001"
   ],
   "explFaux": [
    "C’est l’horloge de tir.",
    "C’est trop tard.",
    "C’est trop tard."
   ],
   "orale": "Il venait notamment de l’ABA.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-111",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel numéro 33 des Celtics était une star des années 1980 ?",
   "bonne": "Larry Bird",
   "faux": [
    "Kevin McHale",
    "Robert Parish",
    "Danny Ainge"
   ],
   "explFaux": [
    "Il portait le 32.",
    "Il portait le 00.",
    "Il portait le 44."
   ],
   "orale": "Il formait un grand trio.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-112",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel Lakers au sourire célèbre portait le numéro 32 ?",
   "bonne": "Magic Johnson",
   "faux": [
    "James Worthy",
    "Byron Scott",
    "A.C. Green"
   ],
   "explFaux": [
    "Il portait le 42.",
    "Il portait le 4.",
    "Il portait le 45."
   ],
   "orale": "Il fut cinq fois champion.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-113",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle chaussure montante portaient les basketteurs d’autrefois, au nom d’un joueur ?",
   "bonne": "La Converse Chuck Taylor",
   "faux": [
    "La botte de cheval",
    "L’espadrille",
    "La charentaise"
   ],
   "explFaux": [
    "Elle sert à monter.",
    "Elle est en toile et corde.",
    "Elle reste à la maison."
   ],
   "orale": "Chuck Taylor était joueur et vendeur.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-114",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel joueur s’appelait Lew Alcindor à ses débuts ?",
   "bonne": "Kareem Abdul-Jabbar",
   "faux": [
    "Wilt Chamberlain",
    "Bill Walton",
    "Moses Malone"
   ],
   "explFaux": [
    "Il n’a pas changé de nom.",
    "Il n’a pas changé de nom.",
    "Il n’a pas changé de nom."
   ],
   "orale": "Il changea de nom après sa conversion.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-115",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel film de 1996 réunit Michael Jordan et des dessins animés ?",
   "bonne": "Space Jam",
   "faux": [
    "Flubber",
    "Jumanji",
    "Teen Wolf"
   ],
   "explFaux": [
    "C’est un autre film.",
    "C’est un jeu magique.",
    "Il date de 1985."
   ],
   "orale": "Il joue avec des personnages de cartoon.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-116",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel commentateur a popularisé la NBA en France sur Canal+ ?",
   "bonne": "George Eddy",
   "faux": [
    "Thierry Roland",
    "Roger Couderc",
    "Léon Zitrone"
   ],
   "explFaux": [
    "Il commentait le football.",
    "Il commentait le rugby.",
    "Il commentait les cérémonies."
   ],
   "orale": "Sa voix et son accent sont célèbres.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-117",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Combien de joueurs par équipe sur le parquet en NBA ?",
   "bonne": "Cinq",
   "faux": [
    "Six",
    "Sept",
    "Neuf"
   ],
   "explFaux": [
    "C’est le volley.",
    "C’est le handball.",
    "C’est le baseball."
   ],
   "orale": "La règle est la même qu’ailleurs.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-118",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel commissaire a mondialisé la NBA pendant trente ans ?",
   "bonne": "David Stern",
   "faux": [
    "Adam Silver",
    "Pete Rozelle",
    "Juan Antonio Samaranch"
   ],
   "explFaux": [
    "Il est arrivé après.",
    "Il dirigeait la NFL.",
    "Il dirigeait le CIO."
   ],
   "orale": "Il a dirigé de 1984 à 2014.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-119",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle hauteur a le panier, en pieds américains ?",
   "bonne": "10 pieds",
   "faux": [
    "7 pieds",
    "12 pieds",
    "15 pieds"
   ],
   "explFaux": [
    "C’est trop bas.",
    "C’est trop haut.",
    "C’est beaucoup trop haut."
   ],
   "orale": "Soit 3,05 mètres.",
   "detail": ""
  },
  {
   "id": "BAS-NBA-120",
   "theme": "TH_BAS_NBA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel événement de 1992 à Barcelone fit rêver avec les stars NBA ?",
   "bonne": "La Dream Team olympique",
   "faux": [
    "La Coupe du monde de football",
    "Le Tour d’Europe",
    "L’Exposition universelle"
   ],
   "explFaux": [
    "Elle n’était pas à Barcelone.",
    "Ce n’est pas cela.",
    "Elle était à Séville."
   ],
   "orale": "Les professionnels participaient pour la première fois.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-001",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un club de basket ?",
   "bonne": "Un groupe où l’on joue ensemble",
   "faux": [
    "Un magasin de ballons",
    "Une école de cuisine",
    "Un bateau"
   ],
   "explFaux": [
    "On y vend des objets.",
    "On y cuisine.",
    "Il navigue."
   ],
   "orale": "On s’y entraîne avec des coéquipiers.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-002",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le championnat masculin français le plus élevé ?",
   "bonne": "La Betclic Élite",
   "faux": [
    "La Ligue 1",
    "Le Top 14",
    "La Formule 1"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le rugby.",
    "C’est l’automobile."
   ],
   "orale": "C’est la première division de basket.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-003",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le championnat féminin français le plus élevé ?",
   "bonne": "La Boulangère Wonderligue",
   "faux": [
    "La Première Ligue de handball",
    "Le Tour de France",
    "La Ligue Magnus"
   ],
   "explFaux": [
    "C’est le handball.",
    "C’est du cyclisme.",
    "C’est le hockey."
   ],
   "orale": "C’est la première division féminine.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-004",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui entraîne les joueurs d’un club ?",
   "bonne": "Le coach",
   "faux": [
    "Le facteur",
    "Le boulanger",
    "Le pilote"
   ],
   "explFaux": [
    "Il porte le courrier.",
    "Il fait le pain.",
    "Il conduit un avion."
   ],
   "orale": "Coach veut dire entraîneur.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-005",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où les supporters regardent-ils le match dans la salle ?",
   "bonne": "Dans les tribunes",
   "faux": [
    "Sur le parquet",
    "Dans les vestiaires",
    "Sur le panier"
   ],
   "explFaux": [
    "Le parquet est pour les joueurs.",
    "Les vestiaires servent à se changer.",
    "C’est impossible."
   ],
   "orale": "Les tribunes entourent le terrain.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-006",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la pièce où l’on se change ?",
   "bonne": "Le vestiaire",
   "faux": [
    "La cuisine",
    "Le grenier",
    "Le garage"
   ],
   "explFaux": [
    "On y prépare les repas.",
    "Il est sous le toit.",
    "On y gare les voitures."
   ],
   "orale": "Les joueurs s’y préparent.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-007",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que porte une équipe pour se distinguer de l’autre ?",
   "bonne": "Des maillots de couleurs différentes",
   "faux": [
    "Des chapeaux de fête",
    "Des bottes de neige",
    "Des lunettes de ski"
   ],
   "explFaux": [
    "Ce n’est pas la tenue.",
    "Elles gêneraient.",
    "Elles ne servent pas ici."
   ],
   "orale": "On reconnaît ses coéquipiers.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-008",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est l’objet que l’équipe veut mettre dans le panier ?",
   "bonne": "Le ballon",
   "faux": [
    "La balle de ping-pong",
    "Le volant",
    "Le palet"
   ],
   "explFaux": [
    "Elle est trop petite.",
    "C’est le badminton.",
    "C’est le hockey."
   ],
   "orale": "C’est un gros ballon.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-009",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que reçoit souvent le club qui gagne le championnat ?",
   "bonne": "Un trophée",
   "faux": [
    "Une amende",
    "Une punition",
    "Un devoir"
   ],
   "explFaux": [
    "C’est pour une faute.",
    "Ce n’est pas une récompense.",
    "Ce n’est pas une récompense."
   ],
   "orale": "Le trophée célèbre la victoire.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-010",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui siffle pendant un match ?",
   "bonne": "L’arbitre",
   "faux": [
    "Le gardien",
    "Le vendeur",
    "La mascotte"
   ],
   "explFaux": [
    "Il n’y en a pas au basket.",
    "Il vend des boissons.",
    "Elle amuse le public."
   ],
   "orale": "Il fait respecter les règles.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-011",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui amuse le public avec un grand costume ?",
   "bonne": "La mascotte",
   "faux": [
    "L’arbitre",
    "Le médecin",
    "Le marqueur"
   ],
   "explFaux": [
    "Il arbitre.",
    "Il soigne.",
    "Il note le score."
   ],
   "orale": "Elle anime la salle.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-012",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quelle ville est liée à l’ASVEL ?",
   "bonne": "Villeurbanne",
   "faux": [
    "Nice",
    "Brest",
    "Metz"
   ],
   "explFaux": [
    "Elle n’est pas de cette ville.",
    "Elle n’est pas de cette ville.",
    "Elle n’est pas de cette ville."
   ],
   "orale": "L’ASVEL est près de Lyon.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-013",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 2,
   "question": "Quelle ville est célèbre pour le basket féminin avec les « Tango » ?",
   "bonne": "Bourges",
   "faux": [
    "Ajaccio",
    "Calais",
    "Pau"
   ],
   "explFaux": [
    "Ce n’est pas le club Tango.",
    "Ce n’est pas le club Tango.",
    "C’est surtout le club masculin historique."
   ],
   "orale": "Bourges joue en orange.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-014",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait-on avant un match pour se préparer ?",
   "bonne": "Un échauffement",
   "faux": [
    "Une sieste sur le terrain",
    "Un gros repas",
    "Une partie de cartes"
   ],
   "explFaux": [
    "Ce n’est pas sûr.",
    "Ce n’est pas conseillé.",
    "Cela ne prépare pas le corps."
   ],
   "orale": "Cela prépare les muscles.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-015",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la surface en bois du terrain ?",
   "bonne": "Le parquet",
   "faux": [
    "La pelouse",
    "La piste",
    "La glace"
   ],
   "explFaux": [
    "C’est pour le football.",
    "C’est pour la course.",
    "C’est pour le patinage."
   ],
   "orale": "Le basket en salle se joue sur parquet.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-016",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "À quoi sert le tableau de marque ?",
   "bonne": "Montrer le score",
   "faux": [
    "Vendre des billets",
    "Laver le sol",
    "Gonfler les ballons"
   ],
   "explFaux": [
    "C’est la billetterie.",
    "C’est la serpillière.",
    "C’est la pompe."
   ],
   "orale": "Tout le monde voit les points.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-017",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait un joueur remplaçant ?",
   "bonne": "Il attend sur le banc pour entrer",
   "faux": [
    "Il arbitre",
    "Il vend des glaces",
    "Il quitte le club"
   ],
   "explFaux": [
    "Il n’arbitre pas.",
    "Ce n’est pas son rôle.",
    "Il reste dans l’équipe."
   ],
   "orale": "Il entre quand le coach le demande.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-018",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment fait-on une passe ?",
   "bonne": "En envoyant le ballon à un coéquipier",
   "faux": [
    "En le cachant",
    "En le gardant toujours",
    "En le donnant à l’adversaire"
   ],
   "explFaux": [
    "Ce n’est pas permis.",
    "On doit partager.",
    "Ce serait une perte."
   ],
   "orale": "La passe fait avancer le jeu.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-019",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on un jeune club ou équipe d’enfants ?",
   "bonne": "Les poussins",
   "faux": [
    "Les vétérans",
    "Les seniors",
    "Les retraités"
   ],
   "explFaux": [
    "Ils sont plus âgés.",
    "Ce sont les adultes.",
    "Ce sont les aînés."
   ],
   "orale": "Les catégories portent des noms comme celui-là.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-020",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel coéquipier faut-il aider en club ?",
   "bonne": "Tous les coéquipiers",
   "faux": [
    "Aucun",
    "Seulement le plus grand",
    "Seulement soi-même"
   ],
   "explFaux": [
    "L’entraide est essentielle.",
    "Tous comptent.",
    "Ce n’est pas l’esprit."
   ],
   "orale": "Le basket est un sport collectif.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-021",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel club a été champion de France masculin en 2026 ?",
   "bonne": "Monaco",
   "faux": [
    "Paris",
    "ASVEL",
    "Limoges"
   ],
   "explFaux": [
    "Il fut finaliste.",
    "Il n’a pas gagné en 2026.",
    "Il n’a pas gagné en 2026."
   ],
   "orale": "Monaco a battu Paris en cinq matchs.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-022",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel club a été champion de France féminin en 2026 ?",
   "bonne": "Basket Landes",
   "faux": [
    "Bourges",
    "Lyon ASVEL",
    "Villeneuve-d’Ascq"
   ],
   "explFaux": [
    "Il fut finaliste.",
    "Son titre date de 2023.",
    "Son titre date de 2024."
   ],
   "orale": "Les Landaises ont battu Bourges.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-023",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel club a remporté l’Euroligue masculine 2026 ?",
   "bonne": "Olympiakos",
   "faux": [
    "Panathinaïkos",
    "Real Madrid",
    "Monaco"
   ],
   "explFaux": [
    "Il n’a pas gagné en 2026.",
    "Il n’a pas gagné en 2026.",
    "Il n’a pas gagné."
   ],
   "orale": "Le club du Pirée a gagné à Athènes.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-024",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel Français fut élu MVP du Final Four 2026 ?",
   "bonne": "Evan Fournier",
   "faux": [
    "Nando De Colo",
    "Mathias Lessort",
    "Elie Okobo"
   ],
   "explFaux": [
    "Il ne l’a pas été en 2026.",
    "Il joue dans un autre club.",
    "Il jouait à Monaco."
   ],
   "orale": "Il a mené l’Olympiakos au titre.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-025",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quelle région se trouve le club d’Élan Béarnais ?",
   "bonne": "Autour de Pau",
   "faux": [
    "Autour de Lille",
    "Autour de Nice",
    "Autour de Brest"
   ],
   "explFaux": [
    "Ce n’est pas le Béarn.",
    "Ce n’est pas le Béarn.",
    "Ce n’est pas le Béarn."
   ],
   "orale": "L’Élan Béarnais est le grand club de Pau.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-026",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle le grand club de Limoges ?",
   "bonne": "Le CSP",
   "faux": [
    "L’OM",
    "Le LOSC",
    "Le PSG"
   ],
   "explFaux": [
    "C’est Marseille au football.",
    "C’est Lille au football.",
    "C’est Paris au football."
   ],
   "orale": "Limoges CSP est historique.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-027",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel est le principal trophée européen des clubs ?",
   "bonne": "L’Euroligue",
   "faux": [
    "La Coupe Davis",
    "La Ryder Cup",
    "Le Super Bowl"
   ],
   "explFaux": [
    "C’est le tennis.",
    "C’est le golf.",
    "C’est le football américain."
   ],
   "orale": "Les meilleurs clubs s’y affrontent.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-028",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle deuxième coupe européenne masculine porte un nom proche ?",
   "bonne": "L’EuroCup",
   "faux": [
    "L’EuroDisney",
    "L’Eurovision",
    "L’Eurostar"
   ],
   "explFaux": [
    "C’est un parc.",
    "C’est un concours musical.",
    "C’est un train."
   ],
   "orale": "Elle est organisée par l’Euroleague.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-029",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel grand club de Madrid brille aussi au basket ?",
   "bonne": "Le Real Madrid",
   "faux": [
    "L’Atlético seul",
    "Rayo Vallecano",
    "Getafe"
   ],
   "explFaux": [
    "Il n’a pas cette section réputée.",
    "Ce n’est pas un grand du basket.",
    "Ce n’est pas un grand du basket."
   ],
   "orale": "Sa section basket est très titrée.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-030",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel club de Barcelone dispute l’Euroligue ?",
   "bonne": "Le FC Barcelone",
   "faux": [
    "L’Espanyol",
    "Gérone football",
    "Le FC Porto"
   ],
   "explFaux": [
    "Il n’y joue pas.",
    "Ce n’est pas un club de Barcelone.",
    "Il est portugais."
   ],
   "orale": "La section basket du Barça est célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-031",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel club d’Athènes porte un trèfle ?",
   "bonne": "Le Panathinaïkos",
   "faux": [
    "L’Olympiakos",
    "L’AEK",
    "Le PAOK"
   ],
   "explFaux": [
    "Son emblème est un athlète couronné.",
    "Son emblème est un aigle.",
    "Il est de Salonique."
   ],
   "orale": "Le trèfle vert est son symbole.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-032",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays joue le Fenerbahçe ?",
   "bonne": "La Turquie",
   "faux": [
    "La Grèce",
    "La Serbie",
    "L’Italie"
   ],
   "explFaux": [
    "Il n’est pas grec.",
    "Il n’est pas serbe.",
    "Il n’est pas italien."
   ],
   "orale": "C’est un club d’Istanbul.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-033",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel club de la région parisienne a vite grandi et gagné l’EuroCup en 2024 ?",
   "bonne": "Paris Basketball",
   "faux": [
    "Nanterre",
    "Levallois",
    "Créteil"
   ],
   "explFaux": [
    "Il n’a pas gagné en 2024.",
    "Ce n’est pas lui.",
    "Ce n’est pas lui."
   ],
   "orale": "Le club a été fondé en 2018.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-034",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel club de la région parisienne fut champion de France en 2013 ?",
   "bonne": "Nanterre",
   "faux": [
    "Paris Basketball",
    "Antony",
    "Versailles"
   ],
   "explFaux": [
    "Il n’existait pas.",
    "Ce n’est pas lui.",
    "Ce n’est pas lui."
   ],
   "orale": "Une grande surprise à l’époque.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-035",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel ancien joueur préside l’ASVEL ?",
   "bonne": "Tony Parker",
   "faux": [
    "Boris Diaw",
    "Zinedine Zidane",
    "Teddy Riner"
   ],
   "explFaux": [
    "Il n’en est pas le président.",
    "C’est un footballeur.",
    "C’est un judoka."
   ],
   "orale": "Il a investi dans le club.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-036",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on le passage en division inférieure ?",
   "bonne": "La relégation",
   "faux": [
    "La promotion",
    "La draft",
    "La prolongation"
   ],
   "explFaux": [
    "C’est monter.",
    "C’est un recrutement américain.",
    "C’est du temps en plus."
   ],
   "orale": "Les derniers peuvent descendre.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-037",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la coupe nationale ouverte à de nombreux clubs ?",
   "bonne": "La Coupe de France",
   "faux": [
    "La Coupe du monde",
    "La Coupe d’Europe",
    "La Coupe Davis"
   ],
   "explFaux": [
    "Elle concerne les nations.",
    "Elle concerne le continent.",
    "C’est le tennis."
   ],
   "orale": "Les finales se jouent souvent à Paris.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-038",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle ville du Nord a un club féminin champion en 2024 ?",
   "bonne": "Villeneuve-d’Ascq",
   "faux": [
    "Dunkerque",
    "Calais",
    "Cambrai"
   ],
   "explFaux": [
    "Son club réputé est masculin.",
    "Ce n’est pas elle.",
    "Ce n’est pas elle."
   ],
   "orale": "L’ESBVA a été titré.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-039",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel club nordiste masculin est basé près de Dunkerque ?",
   "bonne": "Gravelines-Dunkerque",
   "faux": [
    "Le Mans",
    "Cholet",
    "Roanne"
   ],
   "explFaux": [
    "Il est dans la Sarthe.",
    "Il est en Maine-et-Loire.",
    "Il est dans la Loire."
   ],
   "orale": "Le BCM joue à Gravelines.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-040",
   "theme": "TH_BAS_CLU",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que jouent les meilleurs clubs après la saison régulière ?",
   "bonne": "Les play-offs",
   "faux": [
    "Les vacances",
    "La draft",
    "Le mercato"
   ],
   "explFaux": [
    "Elles viennent ensuite.",
    "C’est aux États-Unis.",
    "Ce sont les transferts."
   ],
   "orale": "Les play-offs désignent le champion.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-041",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club français a gagné la Coupe d’Europe des champions en 1993 ?",
   "bonne": "Limoges",
   "faux": [
    "Pau-Orthez",
    "ASVEL",
    "Antibes"
   ],
   "explFaux": [
    "Il ne l’a pas gagnée.",
    "Il ne l’a pas gagnée.",
    "Il ne l’a pas gagnée."
   ],
   "orale": "Le CSP a battu Trévise à Athènes.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-042",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Contre quel club Limoges a-t-il gagné la finale 1993 ?",
   "bonne": "Benetton Trévise",
   "faux": [
    "Real Madrid",
    "Maccabi Tel-Aviv",
    "Panathinaïkos"
   ],
   "explFaux": [
    "Il fut battu en demi-finale.",
    "Ce n’était pas l’adversaire.",
    "Ce n’était pas l’adversaire."
   ],
   "orale": "La finale fut très défensive.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-043",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club français féminin a gagné l’Euroligue en 1997 ?",
   "bonne": "Bourges",
   "faux": [
    "Valenciennes",
    "Tarbes",
    "Mirande"
   ],
   "explFaux": [
    "Ses titres datent de 2002 et 2004.",
    "Il ne l’a pas gagnée.",
    "Il ne l’a pas gagnée."
   ],
   "orale": "Ce fut le premier de ses trois titres.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-044",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Combien d’Euroligues Bourges a-t-il remportées ?",
   "bonne": "Trois",
   "faux": [
    "Une",
    "Cinq",
    "Huit"
   ],
   "explFaux": [
    "C’est plus.",
    "C’est moins.",
    "C’est beaucoup trop."
   ],
   "orale": "En 1997, 1998 et 2001.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-045",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel autre club féminin français a gagné l’Euroligue en 2002 et 2004 ?",
   "bonne": "Valenciennes",
   "faux": [
    "Lattes Montpellier",
    "Nantes",
    "Lyon"
   ],
   "explFaux": [
    "Il ne l’a pas gagnée.",
    "Il ne l’a pas gagnée.",
    "Il ne l’a pas gagnée."
   ],
   "orale": "L’USVO a dominé ces saisons.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-046",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle salle de Limoges est célèbre pour son ambiance ?",
   "bonne": "Beaublanc",
   "faux": [
    "L’Astroballe",
    "La Meilleraie",
    "Le Rhénus"
   ],
   "explFaux": [
    "Elle est à Villeurbanne.",
    "Elle est à Cholet.",
    "Il est à Strasbourg."
   ],
   "orale": "Le public limougeaud y est passionné.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-047",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle salle est liée à l’ASVEL à Villeurbanne ?",
   "bonne": "L’Astroballe",
   "faux": [
    "Beaublanc",
    "Antarès",
    "Le Prado"
   ],
   "explFaux": [
    "Elle est à Limoges.",
    "Elle est au Mans.",
    "Elle est à Bourges."
   ],
   "orale": "C’est la salle historique moderne du club.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-048",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle salle accueille Bourges ?",
   "bonne": "Le Prado",
   "faux": [
    "Beaublanc",
    "La Meilleraie",
    "Gaston-Médecin"
   ],
   "explFaux": [
    "Elle est à Limoges.",
    "Elle est à Cholet.",
    "Elle est à Monaco."
   ],
   "orale": "Le Palais des sports du Prado.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-049",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle salle de Cholet est réputée ?",
   "bonne": "La Meilleraie",
   "faux": [
    "Le Rhénus",
    "Antarès",
    "Le Sportica"
   ],
   "explFaux": [
    "Il est à Strasbourg.",
    "Elle est au Mans.",
    "Il est à Gravelines."
   ],
   "orale": "Elle a vu de nombreux talents.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-050",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club a formé de jeunes talents comme Rudy Gobert ?",
   "bonne": "Cholet",
   "faux": [
    "Monaco",
    "Paris Basketball",
    "Limoges"
   ],
   "explFaux": [
    "Il n’y a pas été formé.",
    "Il n’existait pas alors.",
    "Il n’y a pas été formé."
   ],
   "orale": "Gobert y a été formé.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-051",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Où Tony Parker a-t-il débuté en professionnel ?",
   "bonne": "Au Paris Basket Racing",
   "faux": [
    "À Limoges",
    "À Pau",
    "À Cholet"
   ],
   "explFaux": [
    "Il n’y a pas débuté.",
    "Il n’y a pas débuté.",
    "Il n’y a pas débuté."
   ],
   "orale": "Il jouait à Paris avant la draft 2001.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-052",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club a lancé Boris Diaw en professionnel ?",
   "bonne": "Pau-Orthez",
   "faux": [
    "Nanterre",
    "Le Mans",
    "Dijon"
   ],
   "explFaux": [
    "Il n’y a pas débuté.",
    "Il n’y a pas débuté.",
    "Il n’y a pas débuté."
   ],
   "orale": "Après l’INSEP, il rejoignit Pau.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-053",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel centre fédéral forme de nombreux espoirs français ?",
   "bonne": "L’INSEP",
   "faux": [
    "L’ENA",
    "Saint-Cyr",
    "L’ESSEC"
   ],
   "explFaux": [
    "C’est une école d’administration.",
    "C’est une école militaire.",
    "C’est une école de commerce."
   ],
   "orale": "Parker et Diaw y sont passés.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-054",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel club Wembanyama a-t-il joué juste avant la NBA ?",
   "bonne": "Les Metropolitans 92",
   "faux": [
    "Monaco",
    "Cholet",
    "Limoges"
   ],
   "explFaux": [
    "Il n’y a pas joué.",
    "Il n’y a pas joué.",
    "Il n’y a pas joué."
   ],
   "orale": "Il a brillé à Boulogne-Levallois en 2022-2023.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-055",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel club Wembanyama a-t-il été formé avant l’ASVEL ?",
   "bonne": "Nanterre",
   "faux": [
    "Pau",
    "Gravelines",
    "Antibes"
   ],
   "explFaux": [
    "Il n’y est pas passé.",
    "Il n’y est pas passé.",
    "Il n’y est pas passé."
   ],
   "orale": "Il a grandi au centre de formation de Nanterre.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-056",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club monégasque a été finaliste de l’Euroligue 2025 ?",
   "bonne": "L’AS Monaco",
   "faux": [
    "L’ASVEL",
    "Nice",
    "Antibes"
   ],
   "explFaux": [
    "Il ne fut pas finaliste.",
    "Il ne joue pas l’Euroligue.",
    "Il ne la joue pas."
   ],
   "orale": "Monaco a perdu contre Fenerbahçe.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-057",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club a gagné l’Euroligue 2025 ?",
   "bonne": "Fenerbahçe",
   "faux": [
    "Olympiakos",
    "Real Madrid",
    "Barcelone"
   ],
   "explFaux": [
    "Il a gagné en 2026.",
    "Il a gagné en 2023.",
    "Il n’a pas gagné en 2025."
   ],
   "orale": "Le club d’Istanbul a battu Monaco.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-058",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel club détient le plus d’Euroligues ?",
   "bonne": "Le Real Madrid",
   "faux": [
    "Le CSKA Moscou",
    "Le Panathinaïkos",
    "Le Maccabi"
   ],
   "explFaux": [
    "Il en a huit.",
    "Il en a sept.",
    "Il en a six."
   ],
   "orale": "Il en compte onze.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-059",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle compétition masculine la FIBA organise-t-elle pour les clubs ?",
   "bonne": "La Ligue des champions de basket",
   "faux": [
    "La Ligue Europa",
    "La Coupe Stanley",
    "La Copa del Rey"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le hockey.",
    "C’est la coupe d’Espagne."
   ],
   "orale": "La BCL existe depuis 2016.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-060",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que désigne le « Leaders Cup » ?",
   "bonne": "Une coupe réunissant les mieux classés à mi-saison",
   "faux": [
    "Le championnat des jeunes",
    "Un tournoi de golf",
    "La finale olympique"
   ],
   "explFaux": [
    "Ce n’est pas cela.",
    "Ce n’est pas du golf.",
    "Ce n’est pas cela."
   ],
   "orale": "Elle se joue en quelques jours.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-061",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel club français a gagné l’EuroChallenge en 2015 ?",
   "bonne": "Nanterre",
   "faux": [
    "Limoges",
    "Le Mans",
    "Dijon"
   ],
   "explFaux": [
    "Il ne l’a pas gagné.",
    "Il ne l’a pas gagné.",
    "Il ne l’a pas gagné."
   ],
   "orale": "Nanterre a continué à surprendre.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-062",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel club a réalisé le doublé champion et Coupe de France en 2012 ?",
   "bonne": "Chalon-sur-Saône",
   "faux": [
    "Orléans",
    "Roanne",
    "Hyères-Toulon"
   ],
   "explFaux": [
    "Il ne l’a pas fait alors.",
    "Son titre date de 2007.",
    "Il ne l’a pas fait."
   ],
   "orale": "L’Élan Chalon a vécu une saison historique.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-063",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel club fut champion de France en 2010 ?",
   "bonne": "Cholet",
   "faux": [
    "Roanne",
    "Gravelines",
    "Nancy"
   ],
   "explFaux": [
    "Son titre date de 2007.",
    "Il n’a pas été champion.",
    "Ses titres datent de 2008 et 2011."
   ],
   "orale": "Son premier titre de champion.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-064",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel club fut champion en 2018 ?",
   "bonne": "Le Mans",
   "faux": [
    "Monaco",
    "Strasbourg",
    "ASVEL"
   ],
   "explFaux": [
    "Il fut finaliste.",
    "Il n’a pas gagné.",
    "Il gagna en 2019."
   ],
   "orale": "Le MSB a battu Monaco.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-065",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club fut champion de France en 2025 ?",
   "bonne": "Paris Basketball",
   "faux": [
    "Monaco",
    "ASVEL",
    "Bourg-en-Bresse"
   ],
   "explFaux": [
    "Il fut finaliste.",
    "Il n’a pas gagné en 2025.",
    "Il n’a pas gagné."
   ],
   "orale": "Un premier titre pour le jeune club.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-066",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club féminin montpelliérain est surnommé les « Gazelles » ?",
   "bonne": "Lattes Montpellier",
   "faux": [
    "Charnay",
    "Angers",
    "Saint-Amand"
   ],
   "explFaux": [
    "Ce n’est pas leur surnom.",
    "Ce n’est pas leur surnom.",
    "Ce n’est pas leur surnom."
   ],
   "orale": "Le BLMA a gagné plusieurs titres.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-067",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Dans quel département joue Basket Landes ?",
   "bonne": "Les Landes",
   "faux": [
    "Le Gers",
    "La Gironde",
    "Le Tarn"
   ],
   "explFaux": [
    "Ce n’est pas le bon.",
    "Ce n’est pas le bon.",
    "Ce n’est pas le bon."
   ],
   "orale": "À Mont-de-Marsan.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-068",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle joueuse fut MVP 2026 de la Wonderligue ?",
   "bonne": "Leïla Lacan",
   "faux": [
    "Marine Johannès",
    "Nell Angloma",
    "Marine Fauthoux"
   ],
   "explFaux": [
    "Elle n’a pas eu ce prix.",
    "Elle fut meilleure jeune.",
    "Elle ne l’a pas eu."
   ],
   "orale": "La meneuse de Basket Landes a brillé.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-069",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui entraîne Basket Landes et fut primée en 2026 ?",
   "bonne": "Julie Barennes",
   "faux": [
    "Valérie Garnier",
    "Céline Dumerc",
    "Rachid Meziane"
   ],
   "explFaux": [
    "Elle n’entraîne pas ce club.",
    "Elle n’est pas coach de ce club.",
    "Il n’entraîne pas ce club."
   ],
   "orale": "Première femme élue meilleure entraîneure en LFB.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-070",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club de Bresse est surnommé la JL ?",
   "bonne": "Bourg-en-Bresse",
   "faux": [
    "Dijon",
    "Mâcon",
    "Lons"
   ],
   "explFaux": [
    "Son club est la JDA.",
    "Ce n’est pas la JL.",
    "Ce n’est pas la JL."
   ],
   "orale": "La JL Bourg joue à Ékinox.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-071",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle le club de Dijon ?",
   "bonne": "La JDA",
   "faux": [
    "La JL",
    "La SIG",
    "Le MSB"
   ],
   "explFaux": [
    "C’est Bourg.",
    "C’est Strasbourg.",
    "C’est Le Mans."
   ],
   "orale": "La Jeanne d’Arc de Dijon.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-072",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quel club porte les initiales MSB ?",
   "bonne": "Le Mans",
   "faux": [
    "Metz",
    "Marseille",
    "Montpellier"
   ],
   "explFaux": [
    "Ce n’est pas cela.",
    "Ce n’est pas cela.",
    "Ce n’est pas cela."
   ],
   "orale": "Le Mans Sarthe Basket.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-073",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club serbe de Belgrade a une ferveur célèbre, en noir et blanc ?",
   "bonne": "Le Partizan",
   "faux": [
    "L’Étoile rouge",
    "Mega",
    "FMP"
   ],
   "explFaux": [
    "Ses couleurs sont rouge et blanc.",
    "Ce n’est pas lui.",
    "Ce n’est pas lui."
   ],
   "orale": "Ses supporters sont impressionnants.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-074",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club israélien est un habitué historique des titres européens ?",
   "bonne": "Le Maccabi Tel-Aviv",
   "faux": [
    "Le Beitar",
    "Le Bnei Sakhnin",
    "L’Hapoel Haïfa football"
   ],
   "explFaux": [
    "C’est surtout du football.",
    "C’est du football.",
    "C’est du football."
   ],
   "orale": "Il compte six titres majeurs.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-075",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club russe a souvent disputé le Final Four avant 2022 ?",
   "bonne": "Le CSKA Moscou",
   "faux": [
    "Le Spartak football",
    "Le Dynamo de Kiev",
    "Le Zénith de Munich"
   ],
   "explFaux": [
    "Ce n’est pas le basket.",
    "Il est ukrainien.",
    "Ce club n’existe pas."
   ],
   "orale": "Il fut un géant de l’Euroligue.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-076",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Pourquoi les clubs russes sont-ils absents de l’Euroligue depuis 2022 ?",
   "bonne": "À cause de la suspension liée à la guerre en Ukraine",
   "faux": [
    "Faute de salles",
    "À cause d’une grève des arbitres",
    "Parce qu’ils n’aiment pas le basket"
   ],
   "explFaux": [
    "Ils ont des salles.",
    "Ce n’est pas la raison.",
    "C’est faux."
   ],
   "orale": "La compétition les a suspendus.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-077",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club italien de Milan est sponsorisé par un grand couturier ?",
   "bonne": "L’Olimpia Milan",
   "faux": [
    "La Virtus Bologne",
    "Le Brescia",
    "Trévise"
   ],
   "explFaux": [
    "Il est à Bologne.",
    "Il n’est pas à Milan.",
    "Il n’est pas à Milan."
   ],
   "orale": "Armani a soutenu le club.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-078",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club lituanien de Kaunas a une grande tradition ?",
   "bonne": "Le Žalgiris",
   "faux": [
    "Le Rytas",
    "Le Lietkabelis",
    "Le Neptūnas"
   ],
   "explFaux": [
    "Il est à Vilnius.",
    "Il est à Panevėžys.",
    "Il est à Klaipėda."
   ],
   "orale": "La Lituanie est passionnée de basket.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-079",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club turc a gagné l’Euroligue en 2021 et 2022 ?",
   "bonne": "Anadolu Efes",
   "faux": [
    "Fenerbahçe",
    "Galatasaray",
    "Beşiktaş"
   ],
   "explFaux": [
    "Son titre précédent date de 2017.",
    "Il n’a pas gagné.",
    "Il n’a pas gagné."
   ],
   "orale": "Un doublé historique.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-080",
   "theme": "TH_BAS_CLU",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel club féminin russe dominait dans les années 2000-2010 ?",
   "bonne": "Ekaterinbourg",
   "faux": [
    "Kazan football",
    "Sotchi",
    "Omsk"
   ],
   "explFaux": [
    "Ce n’est pas un club de basket.",
    "Ce n’est pas lui.",
    "Ce n’est pas lui."
   ],
   "orale": "L’UMMC a accumulé les titres.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-081",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel club français a gagné la Coupe Korać en 1984 ?",
   "bonne": "Orthez",
   "faux": [
    "Limoges",
    "ASVEL",
    "Le Mans"
   ],
   "explFaux": [
    "Ses Korać datent d’autres années.",
    "Il ne l’a pas gagnée.",
    "Il ne l’a pas gagnée."
   ],
   "orale": "Ce fut un exploit pour la petite ville béarnaise.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-082",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel club a gagné la Coupe des coupes en 1988 ?",
   "bonne": "Limoges",
   "faux": [
    "Pau",
    "Antibes",
    "Monaco"
   ],
   "explFaux": [
    "Il ne l’a pas gagnée.",
    "Il ne l’a pas gagnée.",
    "Il ne l’a pas gagnée."
   ],
   "orale": "C’est son premier titre européen.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-083",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel club de la Côte d’Azur fut champion en 1991 et 1995 ?",
   "bonne": "Antibes",
   "faux": [
    "Monaco",
    "Nice",
    "Hyères"
   ],
   "explFaux": [
    "Ses titres sont récents.",
    "Il n’a pas été champion.",
    "Il n’a pas été champion."
   ],
   "orale": "L’Olympique d’Antibes brillait alors.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-084",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle ville jouait à La Moutète avant un palais des sports ?",
   "bonne": "Orthez",
   "faux": [
    "Tarbes",
    "Dax",
    "Lourdes"
   ],
   "explFaux": [
    "Ce n’est pas elle.",
    "Ce n’est pas elle.",
    "Ce n’est pas elle."
   ],
   "orale": "La halle d’Orthez est mythique.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-085",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel entraîneur serbe est le plus titré de l’Euroligue ?",
   "bonne": "Željko Obradović",
   "faux": [
    "Božidar Maljković",
    "Dušan Ivković",
    "Svetislav Pešić"
   ],
   "explFaux": [
    "Il en a gagné moins.",
    "Il en a gagné moins.",
    "Il en a gagné moins."
   ],
   "orale": "Il a gagné avec plusieurs clubs différents.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-086",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel entraîneur a mené Limoges au sommet en 1993 ?",
   "bonne": "Maljković",
   "faux": [
    "Gomez",
    "Monclar",
    "Buffard"
   ],
   "explFaux": [
    "Il entraîna Limoges avant.",
    "Il n’entraînait pas ce titre.",
    "Il entraîna Cholet et Pau."
   ],
   "orale": "Il imposa une défense de fer.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-087",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel joueur américain fut un artisan du titre de Limoges en 1993 : Michael… ?",
   "bonne": "Young",
   "faux": [
    "Jordan",
    "Jackson",
    "Phelps"
   ],
   "explFaux": [
    "Il jouait en NBA.",
    "Il chantait.",
    "Il nage."
   ],
   "orale": "Michael Young était le meilleur marqueur.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-088",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel meneur slovène brillait avec Limoges en 1993 : Jurij… ?",
   "bonne": "Zdovc",
   "faux": [
    "Gagarine",
    "Nachbar",
    "Dončić"
   ],
   "explFaux": [
    "Il fut cosmonaute.",
    "Jurij n’est pas son prénom.",
    "Il est né bien après."
   ],
   "orale": "Zdovc dirigeait le jeu.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-089",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Comment s’appelle la fusion lyonnaise connue sous le sigle ASVEL ?",
   "bonne": "Association sportive de Villeurbanne et Éveil lyonnais",
   "faux": [
    "Amicale des sports de la ville en Loire",
    "Association des skieurs de Vénissieux",
    "Alliance sportive du Velay"
   ],
   "explFaux": [
    "Ce n’est pas le sigle.",
    "Ce n’est pas le sigle.",
    "Ce n’est pas le sigle."
   ],
   "orale": "Le sigle rappelle les deux origines.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-090",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel club compte le plus de titres de champion de France masculins ?",
   "bonne": "L’ASVEL",
   "faux": [
    "Limoges",
    "Pau-Orthez",
    "Monaco"
   ],
   "explFaux": [
    "Il est derrière.",
    "Il est derrière.",
    "Il en a bien moins."
   ],
   "orale": "Villeurbanne est le plus titré.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-091",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel président emblématique de Pau était aussi maire d’Orthez ?",
   "bonne": "Pierre Seillant",
   "faux": [
    "Claude Bez",
    "Jean-Michel Aulas",
    "Louis Nicollin"
   ],
   "explFaux": [
    "Il présidait Bordeaux au football.",
    "Il présidait Lyon.",
    "Il présidait Montpellier."
   ],
   "orale": "Il a bâti l’Élan Béarnais.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-092",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel nom porte la salle de Monaco ?",
   "bonne": "Gaston-Médecin",
   "faux": [
    "Louis-II seul",
    "La Meilleraie",
    "Pierre-de-Coubertin"
   ],
   "explFaux": [
    "C’est le nom du stade complet.",
    "Elle est à Cholet.",
    "Elle est à Paris."
   ],
   "orale": "La salle se trouve à Fontvieille.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-093",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle nouvelle grande salle parisienne accueille Paris Basketball ?",
   "bonne": "L’Adidas Arena",
   "faux": [
    "Le Parc des Princes",
    "Roland-Garros",
    "Le Stade de France"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le tennis.",
    "Il est à Saint-Denis et sert surtout aux grands stades."
   ],
   "orale": "Elle est à la porte de la Chapelle.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-094",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle salle lyonnaise de grande capacité a été ouverte fin 2023 ?",
   "bonne": "La LDLC Arena",
   "faux": [
    "La Halle Tony-Garnier",
    "Gerland",
    "La Duchère"
   ],
   "explFaux": [
    "C’est une salle de spectacle ancienne.",
    "C’est un stade.",
    "C’est un quartier."
   ],
   "orale": "Elle est à Décines.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-095",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel club féminin de Mirande a marqué les années 1980 ?",
   "bonne": "Le BAC Mirande",
   "faux": [
    "Le FC Auch",
    "Le Stade Montois",
    "L’AS Tarbes football"
   ],
   "explFaux": [
    "C’est du rugby.",
    "C’est surtout du rugby.",
    "Ce n’est pas lui."
   ],
   "orale": "La petite ville du Gers fut championne.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-096",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel club francilien a dominé le basket féminin avant Clermont : Paris Université… ?",
   "bonne": "Club",
   "faux": [
    "Racing",
    "Sporting",
    "Rowing"
   ],
   "explFaux": [
    "Ce n’est pas son nom.",
    "Ce n’est pas son nom.",
    "C’est l’aviron."
   ],
   "orale": "Le PUC a gagné plusieurs titres.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-097",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle coupe d’Europe féminine de second rang existe ?",
   "bonne": "L’EuroCoupe féminine",
   "faux": [
    "La Coupe Davis",
    "La Fed Cup",
    "La Coupe Uber"
   ],
   "explFaux": [
    "C’est le tennis masculin.",
    "C’est le tennis féminin.",
    "C’est le badminton."
   ],
   "orale": "Des clubs français y brillent.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-098",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel match ouvre la saison entre champion et vainqueur de coupe ?",
   "bonne": "Le Match des champions",
   "faux": [
    "La finale olympique",
    "Le All-Star Game",
    "Le match de gala NBA"
   ],
   "explFaux": [
    "Elle a lieu aux Jeux.",
    "Il réunit des vedettes.",
    "Ce n’est pas cela."
   ],
   "orale": "Il lance la saison.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-099",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle la deuxième division masculine française ?",
   "bonne": "Élite 2",
   "faux": [
    "Ligue 2",
    "Pro D2",
    "National 3"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le rugby.",
    "C’est plus bas."
   ],
   "orale": "L’ancienne Pro B a changé de nom.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-100",
   "theme": "TH_BAS_CLU",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel organisme gère les championnats professionnels masculins français ?",
   "bonne": "La LNB",
   "faux": [
    "La LFP",
    "La LNR",
    "La LNH"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le rugby.",
    "C’est le handball."
   ],
   "orale": "La Ligue nationale de basket.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-101",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel club de Villeurbanne dominait dans les années 1950 à 1970 ?",
   "bonne": "L’ASVEL",
   "faux": [
    "Le FC Sochaux",
    "Le Stade Toulousain",
    "Le RC Lens"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le rugby.",
    "C’est le football."
   ],
   "orale": "Il collectionnait les titres.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-102",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel surnom portaient les joueuses de Clermont ?",
   "bonne": "Les Demoiselles",
   "faux": [
    "Les Louves",
    "Les Tigresses",
    "Les Panthères"
   ],
   "explFaux": [
    "Ce n’est pas leur surnom.",
    "Ce n’est pas leur surnom.",
    "Ce n’est pas leur surnom."
   ],
   "orale": "Elles ont enchaîné les titres.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-103",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel club de Riga fut le grand rival européen de Clermont ?",
   "bonne": "Daugava Riga",
   "faux": [
    "Spartak de Prague",
    "Dynamo de Dresde",
    "Partizan de Belgrade"
   ],
   "explFaux": [
    "Il est tchèque.",
    "Il est allemand.",
    "Il est serbe."
   ],
   "orale": "Ses joueuses dominaient l’Europe.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-104",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle géante de Riga mesurait plus de 2 mètres ?",
   "bonne": "Uljana Semjonova",
   "faux": [
    "Larisa Latynina",
    "Nadia Comăneci",
    "Irina Press"
   ],
   "explFaux": [
    "C’était une gymnaste.",
    "C’était une gymnaste.",
    "C’était une athlète."
   ],
   "orale": "La pivot était presque imparable.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-105",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelles associations paroissiales ont beaucoup diffusé le basket en France ?",
   "bonne": "Les patronages",
   "faux": [
    "Les confréries de vignerons",
    "Les académies",
    "Les corporations de marins"
   ],
   "explFaux": [
    "Elles fêtent le vin.",
    "Elles réunissent des savants.",
    "Elles concernent un métier."
   ],
   "orale": "Beaucoup de jeunes y ont découvert ce sport.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-106",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel grand club omnisports parisien avait une section basket ?",
   "bonne": "Le Racing Club de France",
   "faux": [
    "Le Moulin Rouge",
    "Le Jockey Club",
    "L’Automobile Club"
   ],
   "explFaux": [
    "C’est un cabaret.",
    "C’est un cercle hippique.",
    "C’est lié à l’automobile."
   ],
   "orale": "Le Racing était omnisports.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-107",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel club de quartier parisien fut champion : le Stade… ?",
   "bonne": "Français",
   "faux": [
    "de Reims",
    "Rennais",
    "Lavallois"
   ],
   "explFaux": [
    "C’est le football.",
    "C’est le football.",
    "C’est le football."
   ],
   "orale": "Le Stade Français avait une section basket.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-108",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville fut célèbre avec le SCM au basket : Le… ?",
   "bonne": "Mans",
   "faux": [
    "Puy",
    "Havre seul",
    "Touquet"
   ],
   "explFaux": [
    "Ce n’est pas le SCM.",
    "Ce n’est pas le SCM.",
    "Ce n’est pas le SCM."
   ],
   "orale": "Le SCM Le Mans fut champion.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-109",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle ville de Touraine brillait dans les années 1970 : l’ASPO… ?",
   "bonne": "Tours",
   "faux": [
    "Blois",
    "Chinon",
    "Amboise"
   ],
   "explFaux": [
    "Ce n’est pas l’ASPO.",
    "Ce n’est pas l’ASPO.",
    "Ce n’est pas l’ASPO."
   ],
   "orale": "L’ASPO Tours fut champion.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-110",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel meneur de l’ASVEL, grand capitaine, a marqué 1960-1970 ?",
   "bonne": "Alain Gilles",
   "faux": [
    "Raymond Poulidor",
    "Michel Jazy",
    "Just Fontaine"
   ],
   "explFaux": [
    "C’était un cycliste.",
    "C’était un coureur.",
    "C’était un footballeur."
   ],
   "orale": "Il est resté fidèle à Villeurbanne.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-111",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel entraîneur de l’ASVEL, ancien international : André… ?",
   "bonne": "Buffière",
   "faux": [
    "Darrigade",
    "Boniface",
    "Kopa"
   ],
   "explFaux": [
    "C’était un cycliste.",
    "C’était un rugbyman.",
    "C’était un footballeur."
   ],
   "orale": "André Buffière fut joueur et coach.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-112",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment s’appellent les joueurs venus d’autres pays dans un club ?",
   "bonne": "Les joueurs étrangers",
   "faux": [
    "Les arbitres",
    "Les juniors",
    "Les bénévoles"
   ],
   "explFaux": [
    "Ils dirigent le jeu.",
    "Ce sont les jeunes.",
    "Ils aident le club."
   ],
   "orale": "Beaucoup sont venus des États-Unis.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-113",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel sport pratiquait-on souvent dehors sur terre battue avant les salles ?",
   "bonne": "Le basket",
   "faux": [
    "Le patinage artistique",
    "Le plongeon",
    "Le bobsleigh"
   ],
   "explFaux": [
    "Il demande de la glace.",
    "Il demande de l’eau.",
    "Il demande une piste de glace."
   ],
   "orale": "Les premiers terrains étaient en plein air.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-114",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que remplaça le parquet couvert dans bien des clubs ?",
   "bonne": "Les terrains extérieurs",
   "faux": [
    "Les piscines",
    "Les patinoires",
    "Les vélodromes"
   ],
   "explFaux": [
    "Elles restent.",
    "Elles restent.",
    "Ils restent."
   ],
   "orale": "Les salles ont changé le jeu.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-115",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle ville lorraine a un club champion en 2008 et 2011 ?",
   "bonne": "Nancy",
   "faux": [
    "Metz",
    "Épinal",
    "Verdun"
   ],
   "explFaux": [
    "Il n’a pas eu ces titres.",
    "Il n’a pas eu ces titres.",
    "Il n’a pas eu ces titres."
   ],
   "orale": "Le SLUC Nancy fut titré.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-116",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel club de la Loire a été champion en 1959 et 2007 ?",
   "bonne": "Roanne",
   "faux": [
    "Saint-Chamond",
    "Feurs",
    "Montbrison"
   ],
   "explFaux": [
    "Il n’a pas ces titres.",
    "Il n’a pas ces titres.",
    "Il n’a pas ces titres."
   ],
   "orale": "La Chorale de Roanne est historique.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-117",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle le club de Roanne ?",
   "bonne": "La Chorale",
   "faux": [
    "La Fanfare",
    "L’Orchestre",
    "La Philharmonie"
   ],
   "explFaux": [
    "Ce n’est pas son nom.",
    "Ce n’est pas son nom.",
    "Ce n’est pas son nom."
   ],
   "orale": "Son nom vient d’une société musicale et sportive.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-118",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel maillot orange a fait la renommée de Bourges ?",
   "bonne": "Les Tango",
   "faux": [
    "Les Sang et Or",
    "Les Canaris",
    "Les Verts"
   ],
   "explFaux": [
    "C’est Lens ou Perpignan.",
    "C’est Nantes au football.",
    "C’est Saint-Étienne."
   ],
   "orale": "Tango désigne cet orange.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-119",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle coupe d’Europe au nom d’un entraîneur yougoslave a existé ?",
   "bonne": "La Coupe Korać",
   "faux": [
    "La Coupe Rimet",
    "La Coupe Latine",
    "La Coupe Mitropa"
   ],
   "explFaux": [
    "C’est l’ancien Mondial de football.",
    "C’est du football.",
    "C’est du football."
   ],
   "orale": "Elle honorait Radivoj Korać, joueur yougoslave.",
   "detail": ""
  },
  {
   "id": "BAS-CLU-120",
   "theme": "TH_BAS_CLU",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle ville de porcelaine est célèbre pour son club, le CSP ?",
   "bonne": "Limoges",
   "faux": [
    "Gien",
    "Lunéville",
    "Quimper"
   ],
   "explFaux": [
    "Elle est connue pour sa faïence.",
    "Elle est connue pour sa faïence.",
    "Elle est connue pour sa faïence."
   ],
   "orale": "Le CSP est le Cercle Saint-Pierre de Limoges.",
   "detail": ""
  },
  {
   "id": "BAS-REG-001",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de joueurs par équipe sont sur le terrain au basket à cinq ?",
   "bonne": "Cinq",
   "faux": [
    "Quatre",
    "Six",
    "Onze"
   ],
   "explFaux": [
    "Il en manquerait un. La bonne réponse est « Cinq ».",
    "C’est le volley. La bonne réponse est « Cinq ».",
    "C’est le football. La bonne réponse est « Cinq »."
   ],
   "orale": "Chaque équipe aligne cinq joueurs.",
   "detail": ""
  },
  {
   "id": "BAS-REG-002",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quelle partie du corps fait-on surtout avancer le ballon ?",
   "bonne": "La main",
   "faux": [
    "Le pied",
    "La tête",
    "Le genou"
   ],
   "explFaux": [
    "Le pied est interdit volontairement.",
    "C’est le football. La bonne réponse est « La main ».",
    "Ce n’est pas la règle."
   ],
   "orale": "On dribble à la main.",
   "detail": ""
  },
  {
   "id": "BAS-REG-003",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que doit-on faire pour avancer avec le ballon ?",
   "bonne": "Dribbler",
   "faux": [
    "Le porter en courant",
    "Le pousser du pied",
    "Le cacher sous le maillot"
   ],
   "explFaux": [
    "C’est un marcher. La bonne réponse est « Dribbler ».",
    "C’est interdit. La bonne réponse est « Dribbler ».",
    "C’est interdit. La bonne réponse est « Dribbler »."
   ],
   "orale": "Le ballon doit rebondir.",
   "detail": ""
  },
  {
   "id": "BAS-REG-004",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que vaut un lancer franc réussi ?",
   "bonne": "1 point",
   "faux": [
    "2 points",
    "3 points",
    "5 points"
   ],
   "explFaux": [
    "C’est un panier proche.",
    "C’est un tir lointain.",
    "Ce panier n’existe pas."
   ],
   "orale": "Chaque lancer franc vaut un point.",
   "detail": ""
  },
  {
   "id": "BAS-REG-005",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien vaut un panier marqué près du cercle pendant le jeu ?",
   "bonne": "2 points",
   "faux": [
    "1 point",
    "4 points",
    "10 points"
   ],
   "explFaux": [
    "C’est le lancer franc.",
    "Ce barème n’existe pas.",
    "C’est beaucoup trop. La bonne réponse est « 2 points »."
   ],
   "orale": "Un panier à l’intérieur de l’arc vaut deux points.",
   "detail": ""
  },
  {
   "id": "BAS-REG-006",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui fait respecter les règles ?",
   "bonne": "L’arbitre",
   "faux": [
    "La mascotte",
    "Le public",
    "Le capitaine seul"
   ],
   "explFaux": [
    "Elle amuse. La bonne réponse est « L’arbitre ».",
    "Il encourage. La bonne réponse est « L’arbitre ».",
    "Il est joueur. La bonne réponse est « L’arbitre »."
   ],
   "orale": "L’arbitre siffle les fautes.",
   "detail": ""
  },
  {
   "id": "BAS-REG-007",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi l’arbitre arrête-t-il souvent le jeu ?",
   "bonne": "Un sifflet",
   "faux": [
    "Un tambour",
    "Une cloche à vache",
    "Un klaxon de vélo"
   ],
   "explFaux": [
    "Il est pour les supporters.",
    "Ce n’est pas l’outil. La bonne réponse est « Un sifflet ».",
    "Ce n’est pas l’outil. La bonne réponse est « Un sifflet »."
   ],
   "orale": "Le coup de sifflet arrête le jeu.",
   "detail": ""
  },
  {
   "id": "BAS-REG-008",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "A-t-on le droit de pousser un adversaire ?",
   "bonne": "Non, c’est une faute",
   "faux": [
    "Oui, toujours",
    "Oui, avec les deux mains",
    "Seulement pour s’amuser"
   ],
   "explFaux": [
    "C’est faux. La bonne réponse est « Non, c’est une faute ».",
    "C’est aussi une faute.",
    "C’est interdit. La bonne réponse est « Non, c’est une faute »."
   ],
   "orale": "Pousser est interdit.",
   "detail": ""
  },
  {
   "id": "BAS-REG-009",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment commence généralement un match ?",
   "bonne": "Par un entre-deux au centre",
   "faux": [
    "Par un penalty",
    "Par un service",
    "Par un coup de pied"
   ],
   "explFaux": [
    "C’est le football. La bonne réponse est « Par un entre-deux au centre ».",
    "C’est le volley ou le tennis.",
    "C’est le football. La bonne réponse est « Par un entre-deux au centre »."
   ],
   "orale": "L’arbitre lance le ballon en l’air.",
   "detail": ""
  },
  {
   "id": "BAS-REG-010",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que se passe-t-il si le ballon touche le sol hors des lignes ?",
   "bonne": "Il est dehors",
   "faux": [
    "On marque un point",
    "Le match se termine",
    "Rien du tout"
   ],
   "explFaux": [
    "Aucun point n’est donné.",
    "Le match continue ensuite.",
    "Le jeu s’arrête. La bonne réponse est « Il est dehors »."
   ],
   "orale": "L’autre équipe remet en jeu.",
   "detail": ""
  },
  {
   "id": "BAS-REG-011",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Peut-on donner un coup de pied volontaire dans le ballon ?",
   "bonne": "Non",
   "faux": [
    "Oui, toujours",
    "Oui, pour marquer",
    "Seulement le capitaine"
   ],
   "explFaux": [
    "C’est interdit. La bonne réponse est « Non ».",
    "On marque avec les mains.",
    "Personne n’y a droit. La bonne réponse est « Non »."
   ],
   "orale": "C’est une violation.",
   "detail": ""
  },
  {
   "id": "BAS-REG-012",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on avancer avec le ballon sans dribbler ?",
   "bonne": "Un marcher",
   "faux": [
    "Un hors-jeu",
    "Un corner",
    "Un ace"
   ],
   "explFaux": [
    "Il n’existe pas au basket.",
    "C’est le football. La bonne réponse est « Un marcher ».",
    "C’est le tennis. La bonne réponse est « Un marcher »."
   ],
   "orale": "Trop de pas, c’est un marcher.",
   "detail": ""
  },
  {
   "id": "BAS-REG-013",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qui tient le filet du panier ?",
   "bonne": "Un cercle de métal",
   "faux": [
    "Une corde à linge",
    "Un cerceau en papier",
    "Une branche"
   ],
   "explFaux": [
    "Ce n’est pas cela. La bonne réponse est « Un cercle de métal ».",
    "Il se déchirerait. La bonne réponse est « Un cercle de métal ».",
    "Ce n’est pas cela. La bonne réponse est « Un cercle de métal »."
   ],
   "orale": "Le filet pend au cercle.",
   "detail": ""
  },
  {
   "id": "BAS-REG-014",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la planche derrière le cercle ?",
   "bonne": "Le panneau",
   "faux": [
    "La barre",
    "Le filet de volley",
    "Le mur"
   ],
   "explFaux": [
    "C’est au football ou au rugby.",
    "C’est un autre sport. La bonne réponse est « Le panneau ».",
    "Ce n’est pas le terme."
   ],
   "orale": "Le ballon peut rebondir dessus.",
   "detail": ""
  },
  {
   "id": "BAS-REG-015",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait-on après un panier encaissé ?",
   "bonne": "On remet en jeu derrière la ligne de fond",
   "faux": [
    "On rentre chez soi",
    "On fait un corner",
    "On change de sport"
   ],
   "explFaux": [
    "Le match continue. La bonne réponse est « On remet en jeu derrière la ligne de fond ».",
    "C’est le football. La bonne réponse est « On remet en jeu derrière la ligne de fond ».",
    "Le match continue. La bonne réponse est « On remet en jeu derrière la ligne de fond »."
   ],
   "orale": "L’équipe qui a encaissé relance.",
   "detail": ""
  },
  {
   "id": "BAS-REG-016",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Peut-on dribbler avec les deux mains en même temps ?",
   "bonne": "Non",
   "faux": [
    "Oui, toujours",
    "Oui, en courant",
    "Seulement près du panier"
   ],
   "explFaux": [
    "C’est interdit. La bonne réponse est « Non ».",
    "C’est interdit. La bonne réponse est « Non ».",
    "C’est interdit. La bonne réponse est « Non »."
   ],
   "orale": "C’est une violation.",
   "detail": ""
  },
  {
   "id": "BAS-REG-017",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que doit faire un joueur quand l’arbitre siffle ?",
   "bonne": "S’arrêter",
   "faux": [
    "Courir plus vite",
    "Tirer encore",
    "Crier sur lui"
   ],
   "explFaux": [
    "Le jeu est suspendu. La bonne réponse est « S’arrêter ».",
    "Le panier ne compte pas en général.",
    "Il faut respecter l’arbitre."
   ],
   "orale": "Le jeu est arrêté.",
   "detail": ""
  },
  {
   "id": "BAS-REG-018",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle un contact interdit avec un adversaire ?",
   "bonne": "Une faute",
   "faux": [
    "Un but",
    "Un essai",
    "Un set"
   ],
   "explFaux": [
    "C’est le football. La bonne réponse est « Une faute ».",
    "C’est le rugby. La bonne réponse est « Une faute ».",
    "C’est le tennis. La bonne réponse est « Une faute »."
   ],
   "orale": "L’arbitre la signale.",
   "detail": ""
  },
  {
   "id": "BAS-REG-019",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que regarde-t-on pour connaître le temps qui reste ?",
   "bonne": "Le chronomètre",
   "faux": [
    "Le thermomètre",
    "La boussole",
    "Le calendrier"
   ],
   "explFaux": [
    "Il mesure la température.",
    "Elle indique le nord. La bonne réponse est « Le chronomètre ».",
    "Il donne la date. La bonne réponse est « Le chronomètre »."
   ],
   "orale": "Il décompte le temps de jeu.",
   "detail": ""
  },
  {
   "id": "BAS-REG-020",
   "theme": "TH_BAS_REG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait-on à la fin d’un match ?",
   "bonne": "On salue les adversaires",
   "faux": [
    "On se moque",
    "On emporte le panier",
    "On pousse l’arbitre"
   ],
   "explFaux": [
    "Ce n’est pas sportif. La bonne réponse est « On salue les adversaires ».",
    "Il reste en place. La bonne réponse est « On salue les adversaires ».",
    "C’est interdit. La bonne réponse est « On salue les adversaires »."
   ],
   "orale": "C’est le fair-play.",
   "detail": ""
  },
  {
   "id": "BAS-REG-021",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de temps dure un quart-temps selon les règles FIBA ?",
   "bonne": "10 minutes",
   "faux": [
    "8 minutes",
    "12 minutes",
    "20 minutes"
   ],
   "explFaux": [
    "Ce n’est pas la règle senior.",
    "C’est la NBA. La bonne réponse est « 10 minutes ».",
    "C’est trop long. La bonne réponse est « 10 minutes »."
   ],
   "orale": "Quatre fois dix minutes.",
   "detail": ""
  },
  {
   "id": "BAS-REG-022",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "En combien de secondes une équipe doit-elle tirer ?",
   "bonne": "24",
   "faux": [
    "10",
    "35",
    "60"
   ],
   "explFaux": [
    "Trop court. La bonne réponse est « 24 ».",
    "Ce n’est pas la règle FIBA.",
    "Trop long. La bonne réponse est « 24 »."
   ],
   "orale": "L’attaque dispose de 24 secondes.",
   "detail": ""
  },
  {
   "id": "BAS-REG-023",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "En combien de secondes faut-il passer le milieu de terrain ?",
   "bonne": "8",
   "faux": [
    "3",
    "12",
    "24"
   ],
   "explFaux": [
    "C’est la zone restrictive.",
    "Ce n’est pas la règle.",
    "C’est la possession. La bonne réponse est « 8 »."
   ],
   "orale": "Règle des huit secondes.",
   "detail": ""
  },
  {
   "id": "BAS-REG-024",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de secondes un attaquant peut-il rester dans la raquette ?",
   "bonne": "3",
   "faux": [
    "5",
    "8",
    "10"
   ],
   "explFaux": [
    "C’est la remise en jeu.",
    "C’est le passage du milieu.",
    "Trop long. La bonne réponse est « 3 »."
   ],
   "orale": "C’est la règle des trois secondes.",
   "detail": ""
  },
  {
   "id": "BAS-REG-025",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de fautes entraînent l’exclusion en FIBA ?",
   "bonne": "5",
   "faux": [
    "3",
    "4",
    "8"
   ],
   "explFaux": [
    "Trop tôt. La bonne réponse est « 5 ».",
    "Pas encore. La bonne réponse est « 5 ».",
    "Trop. La bonne réponse est « 5 »."
   ],
   "orale": "À la cinquième, on sort.",
   "detail": ""
  },
  {
   "id": "BAS-REG-026",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "À quelle hauteur est le cercle ?",
   "bonne": "3,05 mètres",
   "faux": [
    "2,50 mètres",
    "3,50 mètres",
    "4 mètres"
   ],
   "explFaux": [
    "Trop bas. La bonne réponse est « 3,05 mètres ».",
    "Trop haut. La bonne réponse est « 3,05 mètres ».",
    "Beaucoup trop haut. La bonne réponse est « 3,05 mètres »."
   ],
   "orale": "La hauteur est officielle.",
   "detail": ""
  },
  {
   "id": "BAS-REG-027",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de temps a-t-on pour effectuer une remise en jeu ?",
   "bonne": "5 secondes",
   "faux": [
    "2 secondes",
    "15 secondes",
    "30 secondes"
   ],
   "explFaux": [
    "Trop court. La bonne réponse est « 5 secondes ».",
    "Trop long. La bonne réponse est « 5 secondes ».",
    "Trop long. La bonne réponse est « 5 secondes »."
   ],
   "orale": "Au-delà, c’est une violation.",
   "detail": ""
  },
  {
   "id": "BAS-REG-028",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que la « reprise de dribble » ?",
   "bonne": "Recommencer à dribbler après s’être arrêté",
   "faux": [
    "Changer de main en dribblant",
    "Courir très vite",
    "Passer à un équipier"
   ],
   "explFaux": [
    "C’est permis. La bonne réponse est « Recommencer à dribbler après s’être arrêté ».",
    "C’est permis. La bonne réponse est « Recommencer à dribbler après s’être arrêté ».",
    "C’est permis. La bonne réponse est « Recommencer à dribbler après s’être arrêté »."
   ],
   "orale": "C’est interdit.",
   "detail": ""
  },
  {
   "id": "BAS-REG-029",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que le « pied de pivot » ?",
   "bonne": "Le pied qui reste au sol pendant qu’on tourne",
   "faux": [
    "Le pied qui frappe le ballon",
    "Le pied blessé",
    "Le pied du panneau"
   ],
   "explFaux": [
    "Frapper est interdit. La bonne réponse est « Le pied qui reste au sol pendant qu’on tourne ».",
    "Ce n’est pas cela. La bonne réponse est « Le pied qui reste au sol pendant qu’on tourne ».",
    "Ce n’est pas cela. La bonne réponse est « Le pied qui reste au sol pendant qu’on tourne »."
   ],
   "orale": "Il ne doit pas glisser.",
   "detail": ""
  },
  {
   "id": "BAS-REG-030",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de lancers après une faute sur un tir à 3 points manqué ?",
   "bonne": "3",
   "faux": [
    "1",
    "2",
    "4"
   ],
   "explFaux": [
    "Trop peu. La bonne réponse est « 3 ».",
    "C’est pour un tir à 2.",
    "Ce n’est pas la règle."
   ],
   "orale": "On compense les trois points possibles.",
   "detail": ""
  },
  {
   "id": "BAS-REG-031",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que se passe-t-il si un tir réussi subit une faute ?",
   "bonne": "Le panier compte et un lancer est accordé",
   "faux": [
    "Le panier est annulé",
    "Deux ballons sont utilisés",
    "Le match s’arrête"
   ],
   "explFaux": [
    "Il compte. La bonne réponse est « Le panier compte et un lancer est accordé ».",
    "C’est absurde. La bonne réponse est « Le panier compte et un lancer est accordé ».",
    "Le jeu continue. La bonne réponse est « Le panier compte et un lancer est accordé »."
   ],
   "orale": "On parle de « and one ».",
   "detail": ""
  },
  {
   "id": "BAS-REG-032",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la zone peinte sous le panier ?",
   "bonne": "La zone restrictive ou raquette",
   "faux": [
    "La surface de réparation",
    "Le rond central",
    "La zone d’en-but"
   ],
   "explFaux": [
    "C’est le football. La bonne réponse est « La zone restrictive ou raquette ».",
    "Il est au milieu. La bonne réponse est « La zone restrictive ou raquette ».",
    "C’est le rugby. La bonne réponse est « La zone restrictive ou raquette »."
   ],
   "orale": "La règle des 3 secondes s’y applique.",
   "detail": ""
  },
  {
   "id": "BAS-REG-033",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de joueurs par équipe au basket 3x3 ?",
   "bonne": "3 sur le terrain",
   "faux": [
    "5 sur le terrain",
    "2 sur le terrain",
    "6 sur le terrain"
   ],
   "explFaux": [
    "C’est le 5x5. La bonne réponse est « 3 sur le terrain ».",
    "Trop peu. La bonne réponse est « 3 sur le terrain ».",
    "C’est le volley. La bonne réponse est « 3 sur le terrain »."
   ],
   "orale": "Plus un remplaçant.",
   "detail": ""
  },
  {
   "id": "BAS-REG-034",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Que signifie le geste des poings qui tournent ?",
   "bonne": "Un marcher",
   "faux": [
    "Un temps mort",
    "Un panier à 3 points",
    "La mi-temps"
   ],
   "explFaux": [
    "On fait un T. La bonne réponse est « Un marcher ».",
    "On lève trois doigts. La bonne réponse est « Un marcher ».",
    "Ce n’est pas ce geste."
   ],
   "orale": "Les bras tournent devant le corps.",
   "detail": ""
  },
  {
   "id": "BAS-REG-035",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Que signifie un « T » fait avec les mains ?",
   "bonne": "Temps mort ou faute technique",
   "faux": [
    "Marcher",
    "Panier accordé",
    "Double dribble"
   ],
   "explFaux": [
    "Geste différent. La bonne réponse est « Temps mort ou faute technique ».",
    "Geste différent. La bonne réponse est « Temps mort ou faute technique ».",
    "Geste différent. La bonne réponse est « Temps mort ou faute technique »."
   ],
   "orale": "Le signe dépend du contexte.",
   "detail": ""
  },
  {
   "id": "BAS-REG-036",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que se passe-t-il en cas d’égalité à la fin du match officiel ?",
   "bonne": "Une prolongation",
   "faux": [
    "Un tirage au sort",
    "Des tirs au but",
    "Match nul"
   ],
   "explFaux": [
    "Ce n’est pas la règle.",
    "C’est le football. La bonne réponse est « Une prolongation ».",
    "Il faut un vainqueur. La bonne réponse est « Une prolongation »."
   ],
   "orale": "On joue cinq minutes de plus.",
   "detail": ""
  },
  {
   "id": "BAS-REG-037",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien dure une prolongation FIBA ?",
   "bonne": "5 minutes",
   "faux": [
    "2 minutes",
    "10 minutes",
    "15 minutes"
   ],
   "explFaux": [
    "Trop court. La bonne réponse est « 5 minutes ».",
    "C’est un quart-temps. La bonne réponse est « 5 minutes ».",
    "Trop long. La bonne réponse est « 5 minutes »."
   ],
   "orale": "Autant qu’il en faut.",
   "detail": ""
  },
  {
   "id": "BAS-REG-038",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que le goaltending ?",
   "bonne": "Gêner illégalement un tir en phase descendante",
   "faux": [
    "Protéger le ballon",
    "Tirer de loin",
    "Changer de joueur"
   ],
   "explFaux": [
    "C’est permis. La bonne réponse est « Gêner illégalement un tir en phase descendante ».",
    "C’est permis. La bonne réponse est « Gêner illégalement un tir en phase descendante ».",
    "C’est permis. La bonne réponse est « Gêner illégalement un tir en phase descendante »."
   ],
   "orale": "Le panier est alors accordé.",
   "detail": ""
  },
  {
   "id": "BAS-REG-039",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Peut-on revenir dans sa moitié avec le ballon après avoir passé le milieu ?",
   "bonne": "Non, c’est un retour en zone",
   "faux": [
    "Oui, toujours",
    "Oui, le capitaine",
    "Seulement en courant"
   ],
   "explFaux": [
    "C’est interdit. La bonne réponse est « Non, c’est un retour en zone ».",
    "Pas d’exception. La bonne réponse est « Non, c’est un retour en zone ».",
    "C’est interdit. La bonne réponse est « Non, c’est un retour en zone »."
   ],
   "orale": "C’est une violation.",
   "detail": ""
  },
  {
   "id": "BAS-REG-040",
   "theme": "TH_BAS_REG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle la faute en attaque quand on percute un défenseur placé ?",
   "bonne": "Un passage en force",
   "faux": [
    "Un goaltending",
    "Un marcher",
    "Un airball"
   ],
   "explFaux": [
    "C’est gêner un tir. La bonne réponse est « Un passage en force ».",
    "C’est une violation de pas.",
    "C’est un tir sans toucher."
   ],
   "orale": "La faute est pour l’attaquant.",
   "detail": ""
  },
  {
   "id": "BAS-REG-041",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelles sont les dimensions d’un terrain FIBA ?",
   "bonne": "28 m sur 15 m",
   "faux": [
    "40 m sur 20 m",
    "18 m sur 9 m",
    "25 m sur 12 m"
   ],
   "explFaux": [
    "C’est le handball. La bonne réponse est « 28 m sur 15 m ».",
    "C’est le volley. La bonne réponse est « 28 m sur 15 m ».",
    "Ce n’est pas la norme."
   ],
   "orale": "C’est la norme internationale.",
   "detail": ""
  },
  {
   "id": "BAS-REG-042",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "À quelle distance maximale est l’arc à 3 points en FIBA ?",
   "bonne": "6,75 m",
   "faux": [
    "5,80 m",
    "7,24 m",
    "9 m"
   ],
   "explFaux": [
    "C’est la ligne des lancers.",
    "C’est la NBA. La bonne réponse est « 6,75 m ».",
    "Trop loin. La bonne réponse est « 6,75 m »."
   ],
   "orale": "Depuis 2010 au plus haut niveau.",
   "detail": ""
  },
  {
   "id": "BAS-REG-043",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "À quelle distance du panneau est la ligne de lancer franc ?",
   "bonne": "5,80 m depuis la ligne de fond",
   "faux": [
    "3 m",
    "8 m",
    "10 m"
   ],
   "explFaux": [
    "Trop près. La bonne réponse est « 5,80 m depuis la ligne de fond ».",
    "Trop loin. La bonne réponse est « 5,80 m depuis la ligne de fond ».",
    "Trop loin. La bonne réponse est « 5,80 m depuis la ligne de fond »."
   ],
   "orale": "La mesure part de la ligne de fond.",
   "detail": ""
  },
  {
   "id": "BAS-REG-044",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "À partir de quelle faute d’équipe par quart-temps y a-t-il des lancers ?",
   "bonne": "La 5e",
   "faux": [
    "La 2e",
    "La 8e",
    "La 10e"
   ],
   "explFaux": [
    "Trop tôt. La bonne réponse est « La 5e ».",
    "Trop tard. La bonne réponse est « La 5e ».",
    "Trop tard. La bonne réponse est « La 5e »."
   ],
   "orale": "Après quatre fautes collectives.",
   "detail": ""
  },
  {
   "id": "BAS-REG-045",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de temps morts en première mi-temps en FIBA ?",
   "bonne": "2",
   "faux": [
    "1",
    "4",
    "6"
   ],
   "explFaux": [
    "Trop peu. La bonne réponse est « 2 ».",
    "Trop. La bonne réponse est « 2 ».",
    "Trop. La bonne réponse est « 2 »."
   ],
   "orale": "Deux puis trois en seconde.",
   "detail": ""
  },
  {
   "id": "BAS-REG-046",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de temps a un joueur marqué de près pour passer, tirer ou dribbler ?",
   "bonne": "5 secondes",
   "faux": [
    "3 secondes",
    "8 secondes",
    "10 secondes"
   ],
   "explFaux": [
    "C’est la raquette. La bonne réponse est « 5 secondes ».",
    "C’est le milieu. La bonne réponse est « 5 secondes ».",
    "Trop long. La bonne réponse est « 5 secondes »."
   ],
   "orale": "Règle du joueur étroitement marqué.",
   "detail": ""
  },
  {
   "id": "BAS-REG-047",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que vaut un rebond offensif pour la nouvelle horloge ?",
   "bonne": "14 secondes après que le ballon touche le cercle",
   "faux": [
    "24 secondes",
    "8 secondes",
    "35 secondes"
   ],
   "explFaux": [
    "C’est une nouvelle possession.",
    "Ce n’est pas la règle.",
    "Ce n’est pas la règle."
   ],
   "orale": "L’horloge repart à 14.",
   "detail": ""
  },
  {
   "id": "BAS-REG-048",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’une faute antisportive ?",
   "bonne": "Un contact injustifié ou dangereux",
   "faux": [
    "Une remise en jeu lente",
    "Un tir manqué",
    "Un marcher"
   ],
   "explFaux": [
    "C’est une violation. La bonne réponse est « Un contact injustifié ou dangereux ».",
    "Ce n’est pas une faute.",
    "C’est une violation. La bonne réponse est « Un contact injustifié ou dangereux »."
   ],
   "orale": "Elle donne lancers et possession.",
   "detail": ""
  },
  {
   "id": "BAS-REG-049",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Deux fautes antisportives pour un même joueur entraînent…",
   "bonne": "Sa disqualification",
   "faux": [
    "Un simple avertissement",
    "La fin du match",
    "Un point retiré"
   ],
   "explFaux": [
    "C’est plus sévère. La bonne réponse est « Sa disqualification ».",
    "Le match continue. La bonne réponse est « Sa disqualification ».",
    "Aucun point n’est retiré."
   ],
   "orale": "Il doit quitter le jeu.",
   "detail": ""
  },
  {
   "id": "BAS-REG-050",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que la « flèche » de possession alternée ?",
   "bonne": "Elle indique qui remet en jeu lors d’un entre-deux",
   "faux": [
    "La direction du vestiaire",
    "Le sens du dribble",
    "Le score"
   ],
   "explFaux": [
    "Ce n’est pas cela. La bonne réponse est « Elle indique qui remet en jeu lors d’un entre-deux ».",
    "Ce n’est pas cela. La bonne réponse est « Elle indique qui remet en jeu lors d’un entre-deux ».",
    "Il est affiché ailleurs."
   ],
   "orale": "Elle alterne après chaque usage.",
   "detail": ""
  },
  {
   "id": "BAS-REG-051",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel défaut est la « défense illégale » propre à la NBA ?",
   "bonne": "Rester plus de 3 secondes dans la raquette sans marquer quelqu’un",
   "faux": [
    "Faire une zone en FIBA",
    "Lever les bras",
    "Prendre un rebond"
   ],
   "explFaux": [
    "La zone est permise en FIBA.",
    "C’est permis. La bonne réponse est « Rester plus de 3 secondes dans la raquette sans marquer quelqu’un ».",
    "C’est permis. La bonne réponse est « Rester plus de 3 secondes dans la raquette sans marquer quelqu’un »."
   ],
   "orale": "La règle des 3 secondes défensives.",
   "detail": ""
  },
  {
   "id": "BAS-REG-052",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que la zone de non-charge ?",
   "bonne": "Un demi-cercle sous le panier",
   "faux": [
    "Le rond central",
    "La zone des bancs",
    "La ligne à 3 points"
   ],
   "explFaux": [
    "Il est au milieu. La bonne réponse est « Un demi-cercle sous le panier ».",
    "Ce sont les bancs. La bonne réponse est « Un demi-cercle sous le panier ».",
    "Elle concerne les tirs."
   ],
   "orale": "Un passage en force n’y est généralement pas sifflé.",
   "detail": ""
  },
  {
   "id": "BAS-REG-053",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que signale l’arbitre en levant trois doigts puis les deux bras ?",
   "bonne": "Un tir à 3 points réussi",
   "faux": [
    "Trois secondes",
    "Trois fautes",
    "Un temps mort"
   ],
   "explFaux": [
    "Ce geste est horizontal.",
    "« Trois fautes » ne convient pas ici. La bonne réponse est « Un tir à 3 points réussi ».",
    "C’est un T. La bonne réponse est « Un tir à 3 points réussi »."
   ],
   "orale": "Les deux bras confirment le panier.",
   "detail": ""
  },
  {
   "id": "BAS-REG-054",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qui note les points et les fautes ?",
   "bonne": "Le marqueur",
   "faux": [
    "La mascotte",
    "L’entraîneur adverse",
    "Le speaker"
   ],
   "explFaux": [
    "Elle anime. La bonne réponse est « Le marqueur ».",
    "Il coache. La bonne réponse est « Le marqueur ».",
    "Il annonce. La bonne réponse est « Le marqueur »."
   ],
   "orale": "Il tient la feuille de marque.",
   "detail": ""
  },
  {
   "id": "BAS-REG-055",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’une faute technique ?",
   "bonne": "Un comportement ou infraction sans contact de jeu",
   "faux": [
    "Un contact sur le tireur",
    "Un marcher",
    "Une panne du tableau"
   ],
   "explFaux": [
    "C’est une faute personnelle.",
    "C’est une violation. La bonne réponse est « Un comportement ou infraction sans contact de jeu ».",
    "Ce n’est pas une faute."
   ],
   "orale": "Protestations, par exemple.",
   "detail": ""
  },
  {
   "id": "BAS-REG-056",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de lancers pour une faute technique en FIBA ?",
   "bonne": "1",
   "faux": [
    "0",
    "3",
    "4"
   ],
   "explFaux": [
    "Il y en a un. La bonne réponse est « 1 ».",
    "Trop. La bonne réponse est « 1 ».",
    "Trop. La bonne réponse est « 1 »."
   ],
   "orale": "Un lancer puis reprise du jeu.",
   "detail": ""
  },
  {
   "id": "BAS-REG-057",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Pendant un lancer franc, combien de temps a le tireur ?",
   "bonne": "5 secondes",
   "faux": [
    "2 secondes",
    "10 secondes",
    "24 secondes"
   ],
   "explFaux": [
    "Trop court. La bonne réponse est « 5 secondes ».",
    "C’est la NBA. La bonne réponse est « 5 secondes ».",
    "C’est la possession. La bonne réponse est « 5 secondes »."
   ],
   "orale": "Une fois le ballon à disposition.",
   "detail": ""
  },
  {
   "id": "BAS-REG-058",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Que signifie un « airball » ?",
   "bonne": "Un tir qui ne touche ni cercle ni filet",
   "faux": [
    "Un ballon trop gonflé",
    "Une passe au sol",
    "Un dunk"
   ],
   "explFaux": [
    "Ce n’est pas cela. La bonne réponse est « Un tir qui ne touche ni cercle ni filet ».",
    "« Une passe au sol » ne convient pas ici. La bonne réponse est « Un tir qui ne touche ni cercle ni filet ».",
    "C’est un panier. La bonne réponse est « Un tir qui ne touche ni cercle ni filet »."
   ],
   "orale": "Le tir est complètement manqué.",
   "detail": ""
  },
  {
   "id": "BAS-REG-059",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Le ballon est-il dehors quand il touche la ligne ?",
   "bonne": "Oui",
   "faux": [
    "Non",
    "Seulement en prolongation",
    "Seulement au 3x3"
   ],
   "explFaux": [
    "C’est faux. La bonne réponse est « Oui ».",
    "La règle est permanente.",
    "La règle vaut partout."
   ],
   "orale": "La ligne ne fait pas partie du terrain.",
   "detail": ""
  },
  {
   "id": "BAS-REG-060",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Un pied sur la ligne à 3 points, le tir vaut…",
   "bonne": "2 points",
   "faux": [
    "3 points",
    "1 point",
    "0 point"
   ],
   "explFaux": [
    "Il faut être derrière.",
    "C’est le lancer. La bonne réponse est « 2 points ».",
    "Il compte. La bonne réponse est « 2 points »."
   ],
   "orale": "La ligne appartient à la zone à 2 points.",
   "detail": ""
  },
  {
   "id": "BAS-REG-061",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que vaut un tir derrière l’arc au 3x3 ?",
   "bonne": "2 points",
   "faux": [
    "3 points",
    "1 point",
    "4 points"
   ],
   "explFaux": [
    "C’est le 5x5. La bonne réponse est « 2 points ».",
    "C’est à l’intérieur. La bonne réponse est « 2 points ».",
    "N’existe pas. La bonne réponse est « 2 points »."
   ],
   "orale": "Les autres valent un point.",
   "detail": ""
  },
  {
   "id": "BAS-REG-062",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "À combien de points un match de 3x3 peut-il s’arrêter avant la fin ?",
   "bonne": "21",
   "faux": [
    "11",
    "50",
    "100"
   ],
   "explFaux": [
    "Trop tôt. La bonne réponse est « 21 ».",
    "Trop. La bonne réponse est « 21 ».",
    "Trop. La bonne réponse est « 21 »."
   ],
   "orale": "Le premier à 21 gagne.",
   "detail": ""
  },
  {
   "id": "BAS-REG-063",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Combien dure un match de 3x3 officiel ?",
   "bonne": "10 minutes",
   "faux": [
    "4 fois 10 minutes",
    "30 minutes",
    "45 minutes"
   ],
   "explFaux": [
    "C’est le 5x5. La bonne réponse est « 10 minutes ».",
    "Trop long. La bonne réponse est « 10 minutes ».",
    "Trop long. La bonne réponse est « 10 minutes »."
   ],
   "orale": "Une seule période.",
   "detail": ""
  },
  {
   "id": "BAS-REG-064",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle est l’horloge de tir au 3x3 ?",
   "bonne": "12 secondes",
   "faux": [
    "24 secondes",
    "8 secondes",
    "30 secondes"
   ],
   "explFaux": [
    "C’est le 5x5. La bonne réponse est « 12 secondes ».",
    "Trop court. La bonne réponse est « 12 secondes ».",
    "Trop long. La bonne réponse est « 12 secondes »."
   ],
   "orale": "Le jeu est très rapide.",
   "detail": ""
  },
  {
   "id": "BAS-REG-065",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "En FIBA, à partir de combien de fautes techniques et antisportives combinées est-on disqualifié ?",
   "bonne": "Une de chaque suffit",
   "faux": [
    "Cinq",
    "Dix",
    "Quatre"
   ],
   "explFaux": [
    "Trop. La bonne réponse est « Une de chaque suffit ».",
    "Trop. La bonne réponse est « Une de chaque suffit ».",
    "Trop. La bonne réponse est « Une de chaque suffit »."
   ],
   "orale": "Deux de ces fautes entraînent la sortie.",
   "detail": ""
  },
  {
   "id": "BAS-REG-066",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qu’est-ce que le cylindre ?",
   "bonne": "L’espace vertical qu’occupe légalement un joueur",
   "faux": [
    "La forme du poteau",
    "Le ballon gonflé",
    "Une partie du filet"
   ],
   "explFaux": [
    "Ce n’est pas cela. La bonne réponse est « L’espace vertical qu’occupe légalement un joueur ».",
    "Ce n’est pas cela. La bonne réponse est « L’espace vertical qu’occupe légalement un joueur ».",
    "Ce n’est pas cela. La bonne réponse est « L’espace vertical qu’occupe légalement un joueur »."
   ],
   "orale": "Il sert à juger les contacts.",
   "detail": ""
  },
  {
   "id": "BAS-REG-067",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Que désigne le « flopping » ?",
   "bonne": "Simuler une faute",
   "faux": [
    "Smasher",
    "Bloquer un tir",
    "Passer derrière le dos"
   ],
   "explFaux": [
    "C’est un dunk. La bonne réponse est « Simuler une faute ».",
    "C’est un contre. La bonne réponse est « Simuler une faute ».",
    "C’est une passe. La bonne réponse est « Simuler une faute »."
   ],
   "orale": "Il peut être sanctionné.",
   "detail": ""
  },
  {
   "id": "BAS-REG-068",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que le « eurostep » quand il est légal ?",
   "bonne": "Deux appuis dans des directions différentes",
   "faux": [
    "Trois pas sans dribble",
    "Un saut à cloche-pied sans fin",
    "Un dribble à deux mains"
   ],
   "explFaux": [
    "Ce serait un marcher. La bonne réponse est « Deux appuis dans des directions différentes ».",
    "C’est interdit. La bonne réponse est « Deux appuis dans des directions différentes ».",
    "C’est interdit. La bonne réponse est « Deux appuis dans des directions différentes »."
   ],
   "orale": "Il respecte la règle des deux pas.",
   "detail": ""
  },
  {
   "id": "BAS-REG-069",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Depuis 2017, que précise la FIBA sur les appuis en mouvement ?",
   "bonne": "Un pas dit « zéro » est possible à la prise de balle",
   "faux": [
    "Quatre pas sont libres",
    "Le marcher n’existe plus",
    "Le dribble est supprimé"
   ],
   "explFaux": [
    "C’est faux. La bonne réponse est « Un pas dit « zéro » est possible à la prise de balle ».",
    "Il existe. La bonne réponse est « Un pas dit « zéro » est possible à la prise de balle ».",
    "Il reste. La bonne réponse est « Un pas dit « zéro » est possible à la prise de balle »."
   ],
   "orale": "Il précède les deux appuis.",
   "detail": ""
  },
  {
   "id": "BAS-REG-070",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qu’appelle-t-on le « backcourt » ?",
   "bonne": "La zone arrière",
   "faux": [
    "La raquette",
    "Le banc",
    "La tribune"
   ],
   "explFaux": [
    "C’est la paint. La bonne réponse est « La zone arrière ».",
    "C’est le bench. La bonne réponse est « La zone arrière ».",
    "C’est le public. La bonne réponse est « La zone arrière »."
   ],
   "orale": "La moitié où l’on défend son panier.",
   "detail": ""
  },
  {
   "id": "BAS-REG-071",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui peut demander un temps mort en FIBA ?",
   "bonne": "L’entraîneur ou son adjoint",
   "faux": [
    "N’importe quel spectateur",
    "Le speaker",
    "La mascotte"
   ],
   "explFaux": [
    "« N’importe quel spectateur » ne convient pas ici. La bonne réponse est « L’entraîneur ou son adjoint ».",
    "« Le speaker » ne convient pas ici. La bonne réponse est « L’entraîneur ou son adjoint ».",
    "« La mascotte » ne convient pas ici. La bonne réponse est « L’entraîneur ou son adjoint »."
   ],
   "orale": "La demande passe par la table.",
   "detail": ""
  },
  {
   "id": "BAS-REG-072",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que permet le « challenge » entraîneur ?",
   "bonne": "Demander la revue vidéo d’une décision",
   "faux": [
    "Changer d’arbitre",
    "Ajouter un joueur",
    "Rejouer tout le match"
   ],
   "explFaux": [
    "Impossible. La bonne réponse est « Demander la revue vidéo d’une décision ».",
    "Impossible. La bonne réponse est « Demander la revue vidéo d’une décision ».",
    "Impossible. La bonne réponse est « Demander la revue vidéo d’une décision »."
   ],
   "orale": "Il est encadré.",
   "detail": ""
  },
  {
   "id": "BAS-REG-073",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Combien d’arbitres dirigent habituellement un match de haut niveau ?",
   "bonne": "3",
   "faux": [
    "1",
    "6",
    "11"
   ],
   "explFaux": [
    "Trop peu. La bonne réponse est « 3 ».",
    "Trop. La bonne réponse est « 3 ».",
    "Trop. La bonne réponse est « 3 »."
   ],
   "orale": "Ils se partagent le terrain.",
   "detail": ""
  },
  {
   "id": "BAS-REG-074",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle circonférence a environ un ballon masculin taille 7 ?",
   "bonne": "75 cm",
   "faux": [
    "55 cm",
    "95 cm",
    "110 cm"
   ],
   "explFaux": [
    "Trop petit. La bonne réponse est « 75 cm ».",
    "Trop grand. La bonne réponse est « 75 cm ».",
    "Trop grand. La bonne réponse est « 75 cm »."
   ],
   "orale": "Entre 75 et 78 cm.",
   "detail": ""
  },
  {
   "id": "BAS-REG-075",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle taille de ballon utilisent les femmes en senior ?",
   "bonne": "La taille 6",
   "faux": [
    "La taille 4",
    "La taille 7",
    "La taille 9"
   ],
   "explFaux": [
    "Pour les plus jeunes. La bonne réponse est « La taille 6 ».",
    "C’est le masculin. La bonne réponse est « La taille 6 ».",
    "N’existe pas. La bonne réponse est « La taille 6 »."
   ],
   "orale": "Un peu plus petit que celui des hommes.",
   "detail": ""
  },
  {
   "id": "BAS-REG-076",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Que se passe-t-il si le ballon reste coincé entre cercle et panneau ?",
   "bonne": "Situation d’entre-deux, selon la possession alternée",
   "faux": [
    "Deux points",
    "Fin du match",
    "Faute technique"
   ],
   "explFaux": [
    "Aucun point. La bonne réponse est « Situation d’entre-deux, selon la possession alternée ».",
    "« Fin du match » ne convient pas ici. La bonne réponse est « Situation d’entre-deux, selon la possession alternée ».",
    "« Faute technique » ne convient pas ici. La bonne réponse est « Situation d’entre-deux, selon la possession alternée »."
   ],
   "orale": "La flèche décide, avec cas particuliers.",
   "detail": ""
  },
  {
   "id": "BAS-REG-077",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qu’est-ce que la « marche » après réception à l’arrêt ?",
   "bonne": "Lever le pied de pivot avant de dribbler",
   "faux": [
    "Lever le pied libre",
    "Tourner sur le pivot",
    "Sauter pour tirer"
   ],
   "explFaux": [
    "Permis. La bonne réponse est « Lever le pied de pivot avant de dribbler ».",
    "Permis. La bonne réponse est « Lever le pied de pivot avant de dribbler ».",
    "Permis. La bonne réponse est « Lever le pied de pivot avant de dribbler »."
   ],
   "orale": "Le pivot doit attendre le dribble.",
   "detail": ""
  },
  {
   "id": "BAS-REG-078",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Au lancer franc, quand les joueurs au rebond peuvent-ils entrer ?",
   "bonne": "Quand le ballon quitte les mains du tireur",
   "faux": [
    "Avant le tir",
    "Après le panier encaissé seulement",
    "Jamais"
   ],
   "explFaux": [
    "C’est une violation. La bonne réponse est « Quand le ballon quitte les mains du tireur ».",
    "« Après le panier encaissé seulement » ne convient pas ici. La bonne réponse est « Quand le ballon quitte les mains du tireur ».",
    "Ils peuvent entrer. La bonne réponse est « Quand le ballon quitte les mains du tireur »."
   ],
   "orale": "La règle FIBA le permet.",
   "detail": ""
  },
  {
   "id": "BAS-REG-079",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Combien de joueurs par équipe au minimum pour continuer un match ?",
   "bonne": "2",
   "faux": [
    "5",
    "4",
    "1"
   ],
   "explFaux": [
    "On peut jouer à moins.",
    "On peut jouer à moins.",
    "C’est forfait par défaut."
   ],
   "orale": "À un seul joueur, le match est perdu.",
   "detail": ""
  },
  {
   "id": "BAS-REG-080",
   "theme": "TH_BAS_REG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que l’intervention sur le panier ?",
   "bonne": "Toucher le filet ou le cercle pour fausser un tir",
   "faux": [
    "Changer le filet",
    "Mesurer la hauteur",
    "Encourager le tireur"
   ],
   "explFaux": [
    "Entretien. La bonne réponse est « Toucher le filet ou le cercle pour fausser un tir ».",
    "Vérification. La bonne réponse est « Toucher le filet ou le cercle pour fausser un tir ».",
    "Permis. La bonne réponse est « Toucher le filet ou le cercle pour fausser un tir »."
   ],
   "orale": "C’est une violation.",
   "detail": ""
  },
  {
   "id": "BAS-REG-081",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle équipe de chronométrage surveille les 24 secondes ?",
   "bonne": "L’opérateur de l’horloge des tirs",
   "faux": [
    "Le speaker",
    "Le médecin",
    "Le statisticien"
   ],
   "explFaux": [
    "Il annonce. La bonne réponse est « L’opérateur de l’horloge des tirs ».",
    "Il soigne. La bonne réponse est « L’opérateur de l’horloge des tirs ».",
    "Il compile. La bonne réponse est « L’opérateur de l’horloge des tirs »."
   ],
   "orale": "Il est à la table.",
   "detail": ""
  },
  {
   "id": "BAS-REG-082",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Combien de temps morts en seconde mi-temps FIBA ?",
   "bonne": "3",
   "faux": [
    "1",
    "5",
    "7"
   ],
   "explFaux": [
    "Trop peu. La bonne réponse est « 3 ».",
    "Trop. La bonne réponse est « 3 ».",
    "Trop. La bonne réponse est « 3 »."
   ],
   "orale": "Avec une limite dans les deux dernières minutes.",
   "detail": ""
  },
  {
   "id": "BAS-REG-083",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Combien de temps dure la mi-temps FIBA ?",
   "bonne": "15 minutes",
   "faux": [
    "5 minutes",
    "30 minutes",
    "45 minutes"
   ],
   "explFaux": [
    "Trop court. La bonne réponse est « 15 minutes ».",
    "Trop long. La bonne réponse est « 15 minutes ».",
    "Beaucoup trop. La bonne réponse est « 15 minutes »."
   ],
   "orale": "C’est la durée standard.",
   "detail": ""
  },
  {
   "id": "BAS-REG-084",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Combien de joueurs peut inscrire une équipe en compétition FIBA habituelle ?",
   "bonne": "12",
   "faux": [
    "7",
    "18",
    "25"
   ],
   "explFaux": [
    "Trop peu. La bonne réponse est « 12 ».",
    "Trop. La bonne réponse est « 12 ».",
    "Trop. La bonne réponse est « 12 »."
   ],
   "orale": "Cinq sur le terrain.",
   "detail": ""
  },
  {
   "id": "BAS-REG-085",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "En quelle année la FIBA a-t-elle reculé l’arc à 6,75 m ?",
   "bonne": "2010",
   "faux": [
    "1984",
    "1996",
    "2022"
   ],
   "explFaux": [
    "C’est son introduction.",
    "Pas cette année. La bonne réponse est « 2010 ».",
    "Trop tard. La bonne réponse est « 2010 »."
   ],
   "orale": "Il était à 6,25 m.",
   "detail": ""
  },
  {
   "id": "BAS-REG-086",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "En quelle année la FIBA a-t-elle introduit le tir à 3 points ?",
   "bonne": "1984",
   "faux": [
    "1954",
    "1996",
    "2004"
   ],
   "explFaux": [
    "Trop tôt. La bonne réponse est « 1984 ».",
    "Trop tard. La bonne réponse est « 1984 ».",
    "Trop tard. La bonne réponse est « 1984 »."
   ],
   "orale": "Après la NBA.",
   "detail": ""
  },
  {
   "id": "BAS-REG-087",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "En quelle année la FIBA est-elle passée à 24 secondes ?",
   "bonne": "2000",
   "faux": [
    "1975",
    "2012",
    "2020"
   ],
   "explFaux": [
    "Trop tôt. La bonne réponse est « 2000 ».",
    "Trop tard. La bonne réponse est « 2000 ».",
    "Trop tard. La bonne réponse est « 2000 »."
   ],
   "orale": "Auparavant, c’était 30 secondes.",
   "detail": ""
  },
  {
   "id": "BAS-REG-088",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Combien de secondes durait la possession FIBA avant 24 ?",
   "bonne": "30",
   "faux": [
    "45",
    "15",
    "60"
   ],
   "explFaux": [
    "Ancienne NCAA féminine non.",
    "Trop court. La bonne réponse est « 30 ».",
    "Trop long. La bonne réponse est « 30 »."
   ],
   "orale": "La règle a accéléré le jeu.",
   "detail": ""
  },
  {
   "id": "BAS-REG-089",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Que remplacent les quatre quart-temps ?",
   "bonne": "Deux mi-temps de 20 minutes",
   "faux": [
    "Trois tiers-temps",
    "Six sets",
    "Une seule période"
   ],
   "explFaux": [
    "C’est le hockey. La bonne réponse est « Deux mi-temps de 20 minutes ».",
    "C’est un autre sport. La bonne réponse est « Deux mi-temps de 20 minutes ».",
    "« Une seule période » ne convient pas ici. La bonne réponse est « Deux mi-temps de 20 minutes »."
   ],
   "orale": "Le changement date d’environ 2000.",
   "detail": ""
  },
  {
   "id": "BAS-REG-090",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel sigle désigne la fédération internationale ?",
   "bonne": "FIBA",
   "faux": [
    "FIFA",
    "FIVB",
    "FINA"
   ],
   "explFaux": [
    "« FIFA » renvoie plutôt au football. La bonne réponse est « FIBA ».",
    "« FIVB » renvoie plutôt au volley. La bonne réponse est « FIBA ».",
    "Natation, ancien sigle."
   ],
   "orale": "Elle fixe les règles.",
   "detail": ""
  },
  {
   "id": "BAS-REG-091",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Où siège la FIBA ?",
   "bonne": "À Mies, en Suisse",
   "faux": [
    "À Paris",
    "À New York",
    "À Rome"
   ],
   "explFaux": [
    "« À Paris » ne convient pas ici. La bonne réponse est « À Mies, en Suisse ».",
    "C’est la NBA. La bonne réponse est « À Mies, en Suisse ».",
    "« À Rome » ne convient pas ici. La bonne réponse est « À Mies, en Suisse »."
   ],
   "orale": "Près de Genève.",
   "detail": ""
  },
  {
   "id": "BAS-REG-092",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Qu’appelle-t-on « bonus » ?",
   "bonne": "La situation de fautes d’équipe donnant des lancers",
   "faux": [
    "Une prime au club",
    "Un point gratuit",
    "Un temps en plus"
   ],
   "explFaux": [
    "« Une prime au club » ne convient pas ici. La bonne réponse est « La situation de fautes d’équipe donnant des lancers ».",
    "« Un point gratuit » ne convient pas ici. La bonne réponse est « La situation de fautes d’équipe donnant des lancers ».",
    "« Un temps en plus » ne convient pas ici. La bonne réponse est « La situation de fautes d’équipe donnant des lancers »."
   ],
   "orale": "Après quatre fautes collectives.",
   "detail": ""
  },
  {
   "id": "BAS-REG-093",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un « double dribble » ?",
   "bonne": "Dribbler, saisir le ballon puis redribbler",
   "faux": [
    "Dribbler vite",
    "Changer de main",
    "Dribbler entre les jambes"
   ],
   "explFaux": [
    "Permis. La bonne réponse est « Dribbler, saisir le ballon puis redribbler ».",
    "Permis. La bonne réponse est « Dribbler, saisir le ballon puis redribbler ».",
    "Permis. La bonne réponse est « Dribbler, saisir le ballon puis redribbler »."
   ],
   "orale": "C’est une violation.",
   "detail": ""
  },
  {
   "id": "BAS-REG-094",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quand un joueur disqualifié doit-il aller ?",
   "bonne": "Au vestiaire ou hors de l’enceinte de jeu",
   "faux": [
    "Sur le banc",
    "Dans la raquette",
    "Près du marqueur"
   ],
   "explFaux": [
    "« Sur le banc » ne convient pas ici. La bonne réponse est « Au vestiaire ou hors de l’enceinte de jeu ».",
    "« Dans la raquette » ne convient pas ici. La bonne réponse est « Au vestiaire ou hors de l’enceinte de jeu ».",
    "« Près du marqueur » ne convient pas ici. La bonne réponse est « Au vestiaire ou hors de l’enceinte de jeu »."
   ],
   "orale": "Il ne peut plus participer.",
   "detail": ""
  },
  {
   "id": "BAS-REG-095",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle faute est commise en bloquant un adversaire avec un écran mobile ?",
   "bonne": "Une faute offensive",
   "faux": [
    "Un marcher",
    "Un goaltending",
    "Un retour en zone"
   ],
   "explFaux": [
    "« Un marcher » ne convient pas ici. La bonne réponse est « Une faute offensive ».",
    "« Un goaltending » ne convient pas ici. La bonne réponse est « Une faute offensive ».",
    "« Un retour en zone » ne convient pas ici. La bonne réponse est « Une faute offensive »."
   ],
   "orale": "L’écran doit être immobile.",
   "detail": ""
  },
  {
   "id": "BAS-REG-096",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle mesure le 3x3 impose-t-il au ballon après un rebond défensif ?",
   "bonne": "Le sortir derrière l’arc",
   "faux": [
    "Le poser au sol",
    "Appeler l’arbitre",
    "Le donner à l’adversaire"
   ],
   "explFaux": [
    "« Le poser au sol » ne convient pas ici. La bonne réponse est « Le sortir derrière l’arc ».",
    "« Appeler l’arbitre » ne convient pas ici. La bonne réponse est « Le sortir derrière l’arc ».",
    "« Le donner à l’adversaire » ne convient pas ici. La bonne réponse est « Le sortir derrière l’arc »."
   ],
   "orale": "C’est le « clear ».",
   "detail": ""
  },
  {
   "id": "BAS-REG-097",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel ballon utilise le 3x3 ?",
   "bonne": "Taille 6 avec le poids d’une taille 7",
   "faux": [
    "Taille 5",
    "Un ballon de handball",
    "Taille 9"
   ],
   "explFaux": [
    "Jeunes. La bonne réponse est « Taille 6 avec le poids d’une taille 7 ».",
    "« Un ballon de handball » ne convient pas ici. La bonne réponse est « Taille 6 avec le poids d’une taille 7 ».",
    "N’existe pas. La bonne réponse est « Taille 6 avec le poids d’une taille 7 »."
   ],
   "orale": "C’est un ballon spécifique.",
   "detail": ""
  },
  {
   "id": "BAS-REG-098",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "La défense de zone est-elle permise en FIBA ?",
   "bonne": "Oui",
   "faux": [
    "Non",
    "Seulement 1 minute",
    "Seulement en prolongation"
   ],
   "explFaux": [
    "Faux. La bonne réponse est « Oui ».",
    "Faux. La bonne réponse est « Oui ».",
    "Faux. La bonne réponse est « Oui »."
   ],
   "orale": "Elle est courante.",
   "detail": ""
  },
  {
   "id": "BAS-REG-099",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Qu’appelle-t-on « money time » ?",
   "bonne": "Les dernières minutes décisives",
   "faux": [
    "L’heure de la paie",
    "La mi-temps",
    "La vente des billets"
   ],
   "explFaux": [
    "« L’heure de la paie » ne convient pas ici. La bonne réponse est « Les dernières minutes décisives ».",
    "« La mi-temps » ne convient pas ici. La bonne réponse est « Les dernières minutes décisives ».",
    "« La vente des billets » ne convient pas ici. La bonne réponse est « Les dernières minutes décisives »."
   ],
   "orale": "Expression populaire.",
   "detail": ""
  },
  {
   "id": "BAS-REG-100",
   "theme": "TH_BAS_REG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un « buzzer beater » ?",
   "bonne": "Un tir parti avant la sirène et réussi après",
   "faux": [
    "Un tir après la sirène",
    "Une panne de sirène",
    "Un remplaçant"
   ],
   "explFaux": [
    "Il serait refusé. La bonne réponse est « Un tir parti avant la sirène et réussi après ».",
    "« Une panne de sirène » ne convient pas ici. La bonne réponse est « Un tir parti avant la sirène et réussi après ».",
    "« Un remplaçant » ne convient pas ici. La bonne réponse est « Un tir parti avant la sirène et réussi après »."
   ],
   "orale": "Le ballon doit avoir quitté la main à temps.",
   "detail": ""
  },
  {
   "id": "BAS-REG-101",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Combien de règles d’origine James Naismith a-t-il rédigées ?",
   "bonne": "13",
   "faux": [
    "3",
    "50",
    "100"
   ],
   "explFaux": [
    "Trop peu. La bonne réponse est « 13 ».",
    "Trop. La bonne réponse est « 13 ».",
    "Trop. La bonne réponse est « 13 »."
   ],
   "orale": "Elles datent de 1891.",
   "detail": ""
  },
  {
   "id": "BAS-REG-102",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Au début, pouvait-on courir avec le ballon ?",
   "bonne": "Non",
   "faux": [
    "Oui, librement",
    "Seulement le capitaine",
    "Seulement en hiver"
   ],
   "explFaux": [
    "Interdit. La bonne réponse est « Non ».",
    "« Seulement le capitaine » ne convient pas ici. La bonne réponse est « Non ».",
    "« Seulement en hiver » ne convient pas ici. La bonne réponse est « Non »."
   ],
   "orale": "Il fallait le lancer de l’endroit reçu.",
   "detail": ""
  },
  {
   "id": "BAS-REG-103",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que fallait-il faire après un panier avec les paniers à fond fermé ?",
   "bonne": "Aller récupérer le ballon à la main",
   "faux": [
    "Rien, il tombait",
    "Changer de panier",
    "Appeler les pompiers"
   ],
   "explFaux": [
    "Il était fermé. La bonne réponse est « Aller récupérer le ballon à la main ».",
    "« Changer de panier » ne convient pas ici. La bonne réponse est « Aller récupérer le ballon à la main ».",
    "« Appeler les pompiers » ne convient pas ici. La bonne réponse est « Aller récupérer le ballon à la main »."
   ],
   "orale": "Le fond retenait le ballon.",
   "detail": ""
  },
  {
   "id": "BAS-REG-104",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel sport cousin était joué surtout par les femmes avec moins de mouvement ?",
   "bonne": "Le netball",
   "faux": [
    "Le water-polo",
    "Le curling",
    "Le golf"
   ],
   "explFaux": [
    "Dans l’eau. La bonne réponse est « Le netball ».",
    "Sur glace. La bonne réponse est « Le netball ».",
    "Club et balle. La bonne réponse est « Le netball »."
   ],
   "orale": "Né d’une variante du basket.",
   "detail": ""
  },
  {
   "id": "BAS-REG-105",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Comment revenait le jeu après chaque panier autrefois ?",
   "bonne": "Par un entre-deux au centre",
   "faux": [
    "Par un corner",
    "Par un service",
    "Par un tirage au sort écrit"
   ],
   "explFaux": [
    "« Par un corner » renvoie plutôt au football. La bonne réponse est « Par un entre-deux au centre ».",
    "« Par un service » renvoie plutôt au volley. La bonne réponse est « Par un entre-deux au centre ».",
    "« Par un tirage au sort écrit » ne convient pas ici. La bonne réponse est « Par un entre-deux au centre »."
   ],
   "orale": "Cela a été supprimé dans les années 1930.",
   "detail": ""
  },
  {
   "id": "BAS-REG-106",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle couleur avaient souvent les vieux ballons en cuir ?",
   "bonne": "Brun",
   "faux": [
    "Bleu fluo",
    "Rose",
    "Vert pomme"
   ],
   "explFaux": [
    "« Bleu fluo » ne convient pas ici. La bonne réponse est « Brun ».",
    "« Rose » ne convient pas ici. La bonne réponse est « Brun ».",
    "« Vert pomme » ne convient pas ici. La bonne réponse est « Brun »."
   ],
   "orale": "Le cuir brun dominait.",
   "detail": ""
  },
  {
   "id": "BAS-REG-107",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Que portaient certains vieux ballons et qui gênait le dribble ?",
   "bonne": "Des lacets",
   "faux": [
    "Des clochettes",
    "Des roues",
    "Des plumes"
   ],
   "explFaux": [
    "« Des clochettes » ne convient pas ici. La bonne réponse est « Des lacets ».",
    "« Des roues » ne convient pas ici. La bonne réponse est « Des lacets ».",
    "« Des plumes » ne convient pas ici. La bonne réponse est « Des lacets »."
   ],
   "orale": "La couture à lacets rendait le rebond irrégulier.",
   "detail": ""
  },
  {
   "id": "BAS-REG-108",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "En quelle année le basket masculin devint-il sport olympique officiel ?",
   "bonne": "1936",
   "faux": [
    "1900",
    "1960",
    "1984"
   ],
   "explFaux": [
    "Trop tôt. La bonne réponse est « 1936 ».",
    "Trop tard. La bonne réponse est « 1936 ».",
    "Trop tard. La bonne réponse est « 1936 »."
   ],
   "orale": "Aux Jeux de Berlin.",
   "detail": ""
  },
  {
   "id": "BAS-REG-109",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Aux JO de 1936, sur quoi jouait-on ?",
   "bonne": "En plein air sur terre battue",
   "faux": [
    "Sur glace",
    "Sur parquet chauffé",
    "Dans une piscine"
   ],
   "explFaux": [
    "« Sur glace » ne convient pas ici. La bonne réponse est « En plein air sur terre battue ».",
    "« Sur parquet chauffé » ne convient pas ici. La bonne réponse est « En plein air sur terre battue ».",
    "« Dans une piscine » ne convient pas ici. La bonne réponse est « En plein air sur terre battue »."
   ],
   "orale": "La pluie a gêné la finale.",
   "detail": ""
  },
  {
   "id": "BAS-REG-110",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Depuis quand le basket féminin est-il olympique ?",
   "bonne": "1976",
   "faux": [
    "1936",
    "1996",
    "2008"
   ],
   "explFaux": [
    "Hommes seulement. La bonne réponse est « 1976 ».",
    "Trop tard. La bonne réponse est « 1976 ».",
    "Trop tard. La bonne réponse est « 1976 »."
   ],
   "orale": "Aux Jeux de Montréal.",
   "detail": ""
  },
  {
   "id": "BAS-REG-111",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "En quelle année la FIBA a-t-elle été fondée ?",
   "bonne": "1932",
   "faux": [
    "1891",
    "1950",
    "1976"
   ],
   "explFaux": [
    "Invention du jeu. La bonne réponse est « 1932 ».",
    "Premier Mondial. La bonne réponse est « 1932 ».",
    "Trop tard. La bonne réponse est « 1932 »."
   ],
   "orale": "À Genève.",
   "detail": ""
  },
  {
   "id": "BAS-REG-112",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Où eut lieu le premier Mondial masculin en 1950 ?",
   "bonne": "En Argentine",
   "faux": [
    "En France",
    "Au Japon",
    "En Suède"
   ],
   "explFaux": [
    "« En France » ne convient pas ici. La bonne réponse est « En Argentine ».",
    "« Au Japon » ne convient pas ici. La bonne réponse est « En Argentine ».",
    "« En Suède » ne convient pas ici. La bonne réponse est « En Argentine »."
   ],
   "orale": "Le pays hôte a gagné.",
   "detail": ""
  },
  {
   "id": "BAS-REG-113",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Qui siffle aujourd’hui comme hier une faute ?",
   "bonne": "L’arbitre",
   "faux": [
    "Le maire",
    "Le curé",
    "Le facteur"
   ],
   "explFaux": [
    "« Le maire » ne convient pas ici. La bonne réponse est « L’arbitre ».",
    "« Le curé » ne convient pas ici. La bonne réponse est « L’arbitre ».",
    "« Le facteur » ne convient pas ici. La bonne réponse est « L’arbitre »."
   ],
   "orale": "Son rôle reste central.",
   "detail": ""
  },
  {
   "id": "BAS-REG-114",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment appelait-on souvent le basket en français complet ?",
   "bonne": "Basket-ball, le ballon au panier",
   "faux": [
    "La balle au mur",
    "Le ballon prisonnier",
    "La crosse"
   ],
   "explFaux": [
    "« La balle au mur » ne convient pas ici. La bonne réponse est « Basket-ball, le ballon au panier ».",
    "« Le ballon prisonnier » ne convient pas ici. La bonne réponse est « Basket-ball, le ballon au panier ».",
    "« La crosse » ne convient pas ici. La bonne réponse est « Basket-ball, le ballon au panier »."
   ],
   "orale": "Basket veut dire panier.",
   "detail": ""
  },
  {
   "id": "BAS-REG-115",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Que fait-on quand l’arbitre lève le poing ?",
   "bonne": "Il signale une faute",
   "faux": [
    "Il accorde un panier à 3",
    "Il annonce la fin",
    "Il demande à boire"
   ],
   "explFaux": [
    "Trois doigts. La bonne réponse est « Il signale une faute ».",
    "Sirène. La bonne réponse est « Il signale une faute ».",
    "« Il demande à boire » ne convient pas ici. La bonne réponse est « Il signale une faute »."
   ],
   "orale": "Le chrono s’arrête.",
   "detail": ""
  },
  {
   "id": "BAS-REG-116",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Avant 24 secondes, que pouvait-on faire en NBA avant 1954 ?",
   "bonne": "Garder longtemps le ballon",
   "faux": [
    "Jouer avec les pieds",
    "Porter le ballon",
    "Jouer à dix"
   ],
   "explFaux": [
    "« Jouer avec les pieds » ne convient pas ici. La bonne réponse est « Garder longtemps le ballon ».",
    "« Porter le ballon » ne convient pas ici. La bonne réponse est « Garder longtemps le ballon ».",
    "« Jouer à dix » ne convient pas ici. La bonne réponse est « Garder longtemps le ballon »."
   ],
   "orale": "Les scores étaient faibles.",
   "detail": ""
  },
  {
   "id": "BAS-REG-117",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel soulier à tige haute protégeait les chevilles ?",
   "bonne": "La chaussure montante",
   "faux": [
    "La pantoufle",
    "Le sabot",
    "La tong"
   ],
   "explFaux": [
    "« La pantoufle » ne convient pas ici. La bonne réponse est « La chaussure montante ».",
    "« Le sabot » ne convient pas ici. La bonne réponse est « La chaussure montante ».",
    "« La tong » ne convient pas ici. La bonne réponse est « La chaussure montante »."
   ],
   "orale": "Elle tient la cheville.",
   "detail": ""
  },
  {
   "id": "BAS-REG-118",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel record de score minimal poussa à créer l’horloge ? Un match de 1950 finit…",
   "bonne": "19 à 18",
   "faux": [
    "150 à 149",
    "90 à 88",
    "0 à 0"
   ],
   "explFaux": [
    "Très offensif. La bonne réponse est « 19 à 18 ».",
    "Ordinaire. La bonne réponse est « 19 à 18 ».",
    "Impossible. La bonne réponse est « 19 à 18 »."
   ],
   "orale": "Fort Wayne battit Minneapolis.",
   "detail": ""
  },
  {
   "id": "BAS-REG-119",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que veut dire « lancer franc » ?",
   "bonne": "Un tir sans opposition après faute",
   "faux": [
    "Un tir de l’autre bout",
    "Une passe honnête",
    "Un tir payé"
   ],
   "explFaux": [
    "« Un tir de l’autre bout » ne convient pas ici. La bonne réponse est « Un tir sans opposition après faute ».",
    "« Une passe honnête » ne convient pas ici. La bonne réponse est « Un tir sans opposition après faute ».",
    "« Un tir payé » ne convient pas ici. La bonne réponse est « Un tir sans opposition après faute »."
   ],
   "orale": "Le tireur est libre.",
   "detail": ""
  },
  {
   "id": "BAS-REG-120",
   "theme": "TH_BAS_REG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Où se place le tireur de lancer franc ?",
   "bonne": "Derrière la ligne prévue",
   "faux": [
    "Sous le panier",
    "Au milieu du terrain",
    "Dans les tribunes"
   ],
   "explFaux": [
    "« Sous le panier » ne convient pas ici. La bonne réponse est « Derrière la ligne prévue ».",
    "« Au milieu du terrain » ne convient pas ici. La bonne réponse est « Derrière la ligne prévue ».",
    "« Dans les tribunes » ne convient pas ici. La bonne réponse est « Derrière la ligne prévue »."
   ],
   "orale": "Sans franchir la ligne.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-001",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel joueur célèbre a volé jusqu’au panier avec le numéro 23 ?",
   "bonne": "Michael Jordan",
   "faux": [
    "Zinedine Zidane",
    "Roger Federer",
    "Usain Bolt"
   ],
   "explFaux": [
    "« Zinedine Zidane » renvoie plutôt au football. La bonne réponse est « Michael Jordan ».",
    "« Roger Federer » renvoie plutôt au tennis. La bonne réponse est « Michael Jordan ».",
    "« Usain Bolt » renvoie plutôt à l’athlétisme. La bonne réponse est « Michael Jordan »."
   ],
   "orale": "On le surnomme Air Jordan.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-002",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le sport de LeBron James ?",
   "bonne": "Le basket",
   "faux": [
    "Le golf",
    "La natation",
    "Le judo"
   ],
   "explFaux": [
    "« Le golf » ne convient pas ici. La bonne réponse est « Le basket ».",
    "« La natation » ne convient pas ici. La bonne réponse est « Le basket ».",
    "« Le judo » ne convient pas ici. La bonne réponse est « Le basket »."
   ],
   "orale": "C’est une grande star.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-003",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays vient Tony Parker sportivement ?",
   "bonne": "La France",
   "faux": [
    "Le Japon",
    "Le Brésil",
    "La Suède"
   ],
   "explFaux": [
    "« Le Japon » ne convient pas ici. La bonne réponse est « La France ».",
    "« Le Brésil » ne convient pas ici. La bonne réponse est « La France ».",
    "« La Suède » ne convient pas ici. La bonne réponse est « La France »."
   ],
   "orale": "Il a joué pour les Bleus.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-004",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel Français très grand est surnommé Wemby ?",
   "bonne": "Victor Wembanyama",
   "faux": [
    "Teddy Riner",
    "Léon Marchand",
    "Antoine Griezmann"
   ],
   "explFaux": [
    "« Teddy Riner » renvoie plutôt au judo. La bonne réponse est « Victor Wembanyama ».",
    "« Léon Marchand » renvoie plutôt à la natation. La bonne réponse est « Victor Wembanyama ».",
    "« Antoine Griezmann » renvoie plutôt au football. La bonne réponse est « Victor Wembanyama »."
   ],
   "orale": "Il dépasse 2,20 m.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-005",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sport pratiquait Kobe Bryant ?",
   "bonne": "Le basket",
   "faux": [
    "Le cyclisme",
    "La boxe",
    "Le ski"
   ],
   "explFaux": [
    "« Le cyclisme » ne convient pas ici. La bonne réponse est « Le basket ».",
    "« La boxe » ne convient pas ici. La bonne réponse est « Le basket ».",
    "« Le ski » ne convient pas ici. La bonne réponse est « Le basket »."
   ],
   "orale": "Il jouait aux Lakers.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-006",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel joueur tire de très loin avec un grand sourire chez les Warriors ?",
   "bonne": "Stephen Curry",
   "faux": [
    "Lionel Messi",
    "Rafael Nadal",
    "Kylian Mbappé"
   ],
   "explFaux": [
    "« Lionel Messi » renvoie plutôt au football. La bonne réponse est « Stephen Curry ».",
    "« Rafael Nadal » renvoie plutôt au tennis. La bonne réponse est « Stephen Curry ».",
    "« Kylian Mbappé » renvoie plutôt au football. La bonne réponse est « Stephen Curry »."
   ],
   "orale": "Un roi des 3 points.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-007",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel géant des Lakers était surnommé « Shaq » ?",
   "bonne": "Shaquille O’Neal",
   "faux": [
    "Muggsy Bogues",
    "Spud Webb",
    "Tony Parker"
   ],
   "explFaux": [
    "Très petit. La bonne réponse est « Shaquille O’Neal ».",
    "Petit. La bonne réponse est « Shaquille O’Neal ».",
    "Meneur. La bonne réponse est « Shaquille O’Neal »."
   ],
   "orale": "Il était très puissant.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-008",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel joueur était connu pour être tout petit, 1,60 m ?",
   "bonne": "Muggsy Bogues",
   "faux": [
    "Yao Ming",
    "Shaquille O’Neal",
    "Rudy Gobert"
   ],
   "explFaux": [
    "Très grand. La bonne réponse est « Muggsy Bogues ».",
    "Très grand. La bonne réponse est « Muggsy Bogues ».",
    "Très grand. La bonne réponse est « Muggsy Bogues »."
   ],
   "orale": "Il était très rapide.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-009",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel joueur chinois était un géant ?",
   "bonne": "Yao Ming",
   "faux": [
    "Stephen Curry",
    "Allen Iverson",
    "Tony Parker"
   ],
   "explFaux": [
    "Bien plus petit. La bonne réponse est « Yao Ming ».",
    "Plus petit. La bonne réponse est « Yao Ming ».",
    "Plus petit. La bonne réponse est « Yao Ming »."
   ],
   "orale": "Il mesurait 2,29 m.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-010",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel surnom porte le joueur Earvin Johnson ?",
   "bonne": "Magic",
   "faux": [
    "Flash",
    "Rocky",
    "Zorro"
   ],
   "explFaux": [
    "Surnom de Wade. La bonne réponse est « Magic ».",
    "« Rocky » ne convient pas ici. La bonne réponse est « Magic ».",
    "« Zorro » ne convient pas ici. La bonne réponse est « Magic »."
   ],
   "orale": "Ses passes semblaient magiques.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-011",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle joueuse française fut capitaine des « Braqueuses » ?",
   "bonne": "Céline Dumerc",
   "faux": [
    "Amélie Mauresmo",
    "Marie-José Pérec",
    "Laure Manaudou"
   ],
   "explFaux": [
    "« Amélie Mauresmo » renvoie plutôt au tennis. La bonne réponse est « Céline Dumerc ».",
    "« Marie-José Pérec » renvoie plutôt à l’athlétisme. La bonne réponse est « Céline Dumerc ».",
    "« Laure Manaudou » renvoie plutôt à la natation. La bonne réponse est « Céline Dumerc »."
   ],
   "orale": "Une grande meneuse.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-012",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le prénom de la star Antetokounmpo ?",
   "bonne": "Giannis",
   "faux": [
    "Luka",
    "Nikola",
    "Kevin"
   ],
   "explFaux": [
    "C’est Dončić. La bonne réponse est « Giannis ».",
    "C’est Jokić. La bonne réponse est « Giannis ».",
    "C’est Durant. La bonne réponse est « Giannis »."
   ],
   "orale": "Il vient de Grèce.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-013",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel grand joueur serbe est surnommé le « Joker » ?",
   "bonne": "Nikola Jokić",
   "faux": [
    "Tony Parker",
    "Kobe Bryant",
    "Dirk Nowitzki"
   ],
   "explFaux": [
    "Surnom TP. La bonne réponse est « Nikola Jokić ».",
    "Black Mamba. La bonne réponse est « Nikola Jokić ».",
    "Allemand. La bonne réponse est « Nikola Jokić »."
   ],
   "orale": "Un jeu de mots avec son nom.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-014",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal est le surnom de Kobe Bryant : le Black… ?",
   "bonne": "Mamba",
   "faux": [
    "Panda",
    "Lapin",
    "Poney"
   ],
   "explFaux": [
    "« Panda » ne convient pas ici. La bonne réponse est « Mamba ».",
    "« Lapin » ne convient pas ici. La bonne réponse est « Mamba ».",
    "« Poney » ne convient pas ici. La bonne réponse est « Mamba »."
   ],
   "orale": "Un serpent rapide.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-015",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel joueur français est surnommé « Gobzilla » ?",
   "bonne": "Rudy Gobert",
   "faux": [
    "Nicolas Batum",
    "Boris Diaw",
    "Evan Fournier"
   ],
   "explFaux": [
    "Batman. La bonne réponse est « Rudy Gobert ».",
    "Babac. La bonne réponse est « Rudy Gobert ».",
    "« Evan Fournier » ne convient pas ici. La bonne réponse est « Rudy Gobert »."
   ],
   "orale": "Il défend son panier.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-016",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on un joueur dont on parle pendant très longtemps ?",
   "bonne": "Une légende",
   "faux": [
    "Un débutant",
    "Un remplaçant",
    "Un spectateur"
   ],
   "explFaux": [
    "Il commence. La bonne réponse est « Une légende ».",
    "Il attend. La bonne réponse est « Une légende ».",
    "Il regarde. La bonne réponse est « Une légende »."
   ],
   "orale": "Il a marqué l’histoire.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-017",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel joueur allemand, grand et blond, jouait à Dallas ?",
   "bonne": "Dirk Nowitzki",
   "faux": [
    "Michael Jordan",
    "Kyrie Irving",
    "Chris Paul"
   ],
   "explFaux": [
    "Chicago. La bonne réponse est « Dirk Nowitzki ».",
    "« Kyrie Irving » ne convient pas ici. La bonne réponse est « Dirk Nowitzki ».",
    "Meneur. La bonne réponse est « Dirk Nowitzki »."
   ],
   "orale": "Il a gagné en 2011.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-018",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle grande joueuse américaine a joué des années à Phoenix ?",
   "bonne": "Diana Taurasi",
   "faux": [
    "Serena Williams",
    "Simone Biles",
    "Alex Morgan"
   ],
   "explFaux": [
    "« Serena Williams » renvoie plutôt au tennis. La bonne réponse est « Diana Taurasi ».",
    "« Simone Biles » renvoie plutôt à la gymnastique. La bonne réponse est « Diana Taurasi ».",
    "« Alex Morgan » renvoie plutôt au football. La bonne réponse est « Diana Taurasi »."
   ],
   "orale": "Une immense marqueuse.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-019",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel joueur a un numéro 30 célèbre aux Warriors ?",
   "bonne": "Stephen Curry",
   "faux": [
    "LeBron James",
    "Michael Jordan",
    "Kobe Bryant"
   ],
   "explFaux": [
    "23 ou 6. La bonne réponse est « Stephen Curry ».",
    "23. La bonne réponse est « Stephen Curry ».",
    "8 et 24. La bonne réponse est « Stephen Curry »."
   ],
   "orale": "Le 30 est le sien.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-020",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle équipe olympique de 1992 était une équipe de rêve ?",
   "bonne": "Les États-Unis",
   "faux": [
    "Le Luxembourg",
    "Monaco",
    "L’Islande"
   ],
   "explFaux": [
    "« Le Luxembourg » ne convient pas ici. La bonne réponse est « Les États-Unis ».",
    "« Monaco » ne convient pas ici. La bonne réponse est « Les États-Unis ».",
    "« L’Islande » ne convient pas ici. La bonne réponse est « Les États-Unis »."
   ],
   "orale": "La Dream Team.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-021",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui est le meilleur marqueur de l’histoire NBA en saison régulière ?",
   "bonne": "LeBron James",
   "faux": [
    "Michael Jordan",
    "Kobe Bryant",
    "Karl Malone"
   ],
   "explFaux": [
    "Derrière. La bonne réponse est « LeBron James ».",
    "Derrière. La bonne réponse est « LeBron James ».",
    "Derrière. La bonne réponse est « LeBron James »."
   ],
   "orale": "Il a dépassé Abdul-Jabbar en 2023.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-022",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel surnom a Allen Iverson ?",
   "bonne": "The Answer",
   "faux": [
    "The Truth",
    "The Glide",
    "The Dream"
   ],
   "explFaux": [
    "Paul Pierce. La bonne réponse est « The Answer ».",
    "Clyde Drexler. La bonne réponse est « The Answer ».",
    "Olajuwon. La bonne réponse est « The Answer »."
   ],
   "orale": "La « Réponse ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-023",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel Français a été MVP des finales NBA 2007 ?",
   "bonne": "Tony Parker",
   "faux": [
    "Boris Diaw",
    "Ronny Turiaf",
    "Joakim Noah"
   ],
   "explFaux": [
    "« Boris Diaw » ne convient pas ici. La bonne réponse est « Tony Parker ».",
    "« Ronny Turiaf » ne convient pas ici. La bonne réponse est « Tony Parker ».",
    "« Joakim Noah » ne convient pas ici. La bonne réponse est « Tony Parker »."
   ],
   "orale": "Premier Européen ainsi sacré.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-024",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel joueur formait un duo avec Jordan aux Bulls ?",
   "bonne": "Scottie Pippen",
   "faux": [
    "Magic Johnson",
    "Larry Bird",
    "Tim Duncan"
   ],
   "explFaux": [
    "Lakers. La bonne réponse est « Scottie Pippen ».",
    "Celtics. La bonne réponse est « Scottie Pippen ».",
    "Spurs. La bonne réponse est « Scottie Pippen »."
   ],
   "orale": "Six titres ensemble.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-025",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel joueur était surnommé « The Mailman » ?",
   "bonne": "Karl Malone",
   "faux": [
    "John Stockton",
    "Charles Barkley",
    "David Robinson"
   ],
   "explFaux": [
    "Son meneur. La bonne réponse est « Karl Malone ».",
    "Sir Charles. La bonne réponse est « Karl Malone ».",
    "L’Amiral. La bonne réponse est « Karl Malone »."
   ],
   "orale": "Il « livrait » toujours.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-026",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui était surnommé « l’Amiral » ?",
   "bonne": "David Robinson",
   "faux": [
    "Patrick Ewing",
    "Tim Duncan",
    "Dwight Howard"
   ],
   "explFaux": [
    "« Patrick Ewing » ne convient pas ici. La bonne réponse est « David Robinson ».",
    "« Tim Duncan » ne convient pas ici. La bonne réponse est « David Robinson ».",
    "« Dwight Howard » ne convient pas ici. La bonne réponse est « David Robinson »."
   ],
   "orale": "Il a fait l’académie navale.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-027",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel joueur était célèbre pour son « fadeaway » sur une jambe ?",
   "bonne": "Dirk Nowitzki",
   "faux": [
    "Shaquille O’Neal",
    "Rudy Gobert",
    "Ben Wallace"
   ],
   "explFaux": [
    "Pivot puissant. La bonne réponse est « Dirk Nowitzki ».",
    "Défenseur. La bonne réponse est « Dirk Nowitzki ».",
    "Défenseur. La bonne réponse est « Dirk Nowitzki »."
   ],
   "orale": "Un tir presque impossible à contrer.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-028",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle joueuse américaine compte six titres olympiques en 5x5 ?",
   "bonne": "Diana Taurasi",
   "faux": [
    "Candace Parker",
    "Lisa Leslie",
    "Sheryl Swoopes"
   ],
   "explFaux": [
    "Deux. La bonne réponse est « Diana Taurasi ».",
    "Quatre. La bonne réponse est « Diana Taurasi ».",
    "Trois. La bonne réponse est « Diana Taurasi »."
   ],
   "orale": "Six médailles d’or de 2004 à 2024.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-029",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel joueur a longtemps porté les Spurs avec Parker et Ginóbili ?",
   "bonne": "Tim Duncan",
   "faux": [
    "Shaquille O’Neal",
    "Kevin Garnett",
    "Paul Pierce"
   ],
   "explFaux": [
    "« Shaquille O’Neal » ne convient pas ici. La bonne réponse est « Tim Duncan ».",
    "« Kevin Garnett » ne convient pas ici. La bonne réponse est « Tim Duncan ».",
    "« Paul Pierce » ne convient pas ici. La bonne réponse est « Tim Duncan »."
   ],
   "orale": "Cinq titres.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-030",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "De quel pays vient Manu Ginóbili ?",
   "bonne": "L’Argentine",
   "faux": [
    "L’Italie",
    "L’Espagne",
    "Le Brésil"
   ],
   "explFaux": [
    "Il y a joué. La bonne réponse est « L’Argentine ».",
    "« L’Espagne » ne convient pas ici. La bonne réponse est « L’Argentine ».",
    "« Le Brésil » ne convient pas ici. La bonne réponse est « L’Argentine »."
   ],
   "orale": "Champion olympique 2004.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-031",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel Espagnol a gagné deux titres avec les Lakers ?",
   "bonne": "Pau Gasol",
   "faux": [
    "José Calderón",
    "Rudy Fernández",
    "Ricky Rubio"
   ],
   "explFaux": [
    "« José Calderón » ne convient pas ici. La bonne réponse est « Pau Gasol ».",
    "« Rudy Fernández » ne convient pas ici. La bonne réponse est « Pau Gasol ».",
    "« Ricky Rubio » ne convient pas ici. La bonne réponse est « Pau Gasol »."
   ],
   "orale": "En 2009 et 2010.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-032",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel joueur est surnommé « KD » ?",
   "bonne": "Kevin Durant",
   "faux": [
    "Kyrie Irving",
    "Kawhi Leonard",
    "Klay Thompson"
   ],
   "explFaux": [
    "Uncle Drew. La bonne réponse est « Kevin Durant ».",
    "The Klaw. La bonne réponse est « Kevin Durant ».",
    "L’autre Splash Brother."
   ],
   "orale": "Un immense scoreur.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-033",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel Celtics était surnommé « Larry Legend » ?",
   "bonne": "Larry Bird",
   "faux": [
    "Robert Parish",
    "Kevin McHale",
    "Bill Russell"
   ],
   "explFaux": [
    "Surnom Chief. La bonne réponse est « Larry Bird ».",
    "« Kevin McHale » ne convient pas ici. La bonne réponse est « Larry Bird ».",
    "« Bill Russell » ne convient pas ici. La bonne réponse est « Larry Bird »."
   ],
   "orale": "Trois titres.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-034",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel joueur a sauté avec la marque « Jumpman » ?",
   "bonne": "Michael Jordan",
   "faux": [
    "Kobe Bryant",
    "LeBron James",
    "Julius Erving"
   ],
   "explFaux": [
    "« Kobe Bryant » ne convient pas ici. La bonne réponse est « Michael Jordan ».",
    "« LeBron James » ne convient pas ici. La bonne réponse est « Michael Jordan ».",
    "« Julius Erving » ne convient pas ici. La bonne réponse est « Michael Jordan »."
   ],
   "orale": "Sa silhouette est célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-035",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Quelle joueuse australienne fut MVP WNBA trois fois ?",
   "bonne": "Lauren Jackson",
   "faux": [
    "Penny Taylor",
    "Liz Cambage",
    "Ezi Magbegor"
   ],
   "explFaux": [
    "« Penny Taylor » ne convient pas ici. La bonne réponse est « Lauren Jackson ».",
    "« Liz Cambage » ne convient pas ici. La bonne réponse est « Lauren Jackson ».",
    "« Ezi Magbegor » ne convient pas ici. La bonne réponse est « Lauren Jackson »."
   ],
   "orale": "Une grande star de Seattle.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-036",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel meneur français a été six fois All-Star NBA ?",
   "bonne": "Tony Parker",
   "faux": [
    "Frank Ntilikina",
    "Killian Hayes",
    "Théo Maledon"
   ],
   "explFaux": [
    "Il n’a jamais été All-Star.",
    "Il n’a jamais été All-Star.",
    "Il n’a jamais été All-Star."
   ],
   "orale": "Un record pour un meneur français.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-037",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel joueur est surnommé « Flash » ?",
   "bonne": "Dwyane Wade",
   "faux": [
    "Carmelo Anthony",
    "Chris Bosh",
    "Ray Allen"
   ],
   "explFaux": [
    "Melo. La bonne réponse est « Dwyane Wade ».",
    "« Chris Bosh » ne convient pas ici. La bonne réponse est « Dwyane Wade ».",
    "« Ray Allen » ne convient pas ici. La bonne réponse est « Dwyane Wade »."
   ],
   "orale": "Star de Miami.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-038",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel Grec-Nigérian a été MVP en 2019 et 2020 ?",
   "bonne": "Giannis Antetokounmpo",
   "faux": [
    "Thanásis Sloukas",
    "Níkos Gális",
    "Vassílis Spanoúlis"
   ],
   "explFaux": [
    "« Thanásis Sloukas » ne convient pas ici. La bonne réponse est « Giannis Antetokounmpo ».",
    "Retraité bien avant. La bonne réponse est « Giannis Antetokounmpo ».",
    "« Vassílis Spanoúlis » ne convient pas ici. La bonne réponse est « Giannis Antetokounmpo »."
   ],
   "orale": "Il jouait à Milwaukee.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-039",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel grand meneur jouait avec des « no-look pass » aux Lakers ?",
   "bonne": "Magic Johnson",
   "faux": [
    "Reggie Miller",
    "Dominique Wilkins",
    "Patrick Ewing"
   ],
   "explFaux": [
    "Tireur. La bonne réponse est « Magic Johnson ».",
    "Dunkeur. La bonne réponse est « Magic Johnson ».",
    "Pivot. La bonne réponse est « Magic Johnson »."
   ],
   "orale": "Le Showtime.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-040",
   "theme": "TH_BAS_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel entraîneur est surnommé le « Zen Master » ?",
   "bonne": "Phil Jackson",
   "faux": [
    "Pat Riley",
    "Red Auerbach",
    "Don Nelson"
   ],
   "explFaux": [
    "« Pat Riley » ne convient pas ici. La bonne réponse est « Phil Jackson ».",
    "Cigare célèbre. La bonne réponse est « Phil Jackson ».",
    "« Don Nelson » ne convient pas ici. La bonne réponse est « Phil Jackson »."
   ],
   "orale": "Onze titres.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-041",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le surnom de Hakeem Olajuwon ?",
   "bonne": "The Dream",
   "faux": [
    "The Glove",
    "The Iceman",
    "The Worm"
   ],
   "explFaux": [
    "Gary Payton. La bonne réponse est « The Dream ».",
    "George Gervin. La bonne réponse est « The Dream ».",
    "Dennis Rodman. La bonne réponse est « The Dream »."
   ],
   "orale": "Son jeu de jambes faisait rêver.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-042",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel rebondeur aux cheveux colorés fut champion avec Chicago ?",
   "bonne": "Dennis Rodman",
   "faux": [
    "Horace Grant",
    "Toni Kukoč",
    "Ron Harper"
   ],
   "explFaux": [
    "« Horace Grant » ne convient pas ici. La bonne réponse est « Dennis Rodman ».",
    "« Toni Kukoč » ne convient pas ici. La bonne réponse est « Dennis Rodman ».",
    "« Ron Harper » ne convient pas ici. La bonne réponse est « Dennis Rodman »."
   ],
   "orale": "Surnommé « The Worm ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-043",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel joueur fut surnommé « Sir Charles » ?",
   "bonne": "Charles Barkley",
   "faux": [
    "Charles Oakley",
    "Charles Smith",
    "Charlie Ward"
   ],
   "explFaux": [
    "« Charles Oakley » ne convient pas ici. La bonne réponse est « Charles Barkley ».",
    "« Charles Smith » ne convient pas ici. La bonne réponse est « Charles Barkley ».",
    "« Charlie Ward » ne convient pas ici. La bonne réponse est « Charles Barkley »."
   ],
   "orale": "MVP en 1993.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-044",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel Grec fut la grande star de l’Euro 1987 ?",
   "bonne": "Níkos Gális",
   "faux": [
    "Giannis Antetokounmpo",
    "Vassílis Spanoúlis",
    "Théo Papaloukás"
   ],
   "explFaux": [
    "Né après. La bonne réponse est « Níkos Gális ».",
    "Plus tard. La bonne réponse est « Níkos Gális ».",
    "Plus tard. La bonne réponse est « Níkos Gális »."
   ],
   "orale": "La Grèce fut titrée.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-045",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel Yougoslave surnommé « le Mozart du basket » mourut en 1993 ?",
   "bonne": "Dražen Petrović",
   "faux": [
    "Vlade Divac",
    "Toni Kukoč",
    "Dino Rađa"
   ],
   "explFaux": [
    "Vivant. La bonne réponse est « Dražen Petrović ».",
    "Vivant. La bonne réponse est « Dražen Petrović ».",
    "Vivant. La bonne réponse est « Dražen Petrović »."
   ],
   "orale": "Un arrière génial.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-046",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pivot lituanien passeur était une légende ?",
   "bonne": "Arvydas Sabonis",
   "faux": [
    "Šarūnas Marčiulionis",
    "Žydrūnas Ilgauskas",
    "Jonas Valančiūnas"
   ],
   "explFaux": [
    "Arrière. La bonne réponse est « Arvydas Sabonis ».",
    "« Žydrūnas Ilgauskas » ne convient pas ici. La bonne réponse est « Arvydas Sabonis ».",
    "Plus récent. La bonne réponse est « Arvydas Sabonis »."
   ],
   "orale": "Très complet.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-047",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel Soviétique marqua le panier du titre olympique 1972 ?",
   "bonne": "Alexandre Belov",
   "faux": [
    "Sergueï Belov",
    "Arvydas Sabonis",
    "Vladimir Tkachenko"
   ],
   "explFaux": [
    "« Sergueï Belov » ne convient pas ici. La bonne réponse est « Alexandre Belov ».",
    "Trop jeune. La bonne réponse est « Alexandre Belov ».",
    "« Vladimir Tkachenko » ne convient pas ici. La bonne réponse est « Alexandre Belov »."
   ],
   "orale": "Une finale très contestée.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-048",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle joueuse fut surnommée pionnière avec un dunk en 2002 ?",
   "bonne": "Lisa Leslie",
   "faux": [
    "Candace Parker",
    "Brittney Griner",
    "Sylvia Fowles"
   ],
   "explFaux": [
    "Plus tard. La bonne réponse est « Lisa Leslie ».",
    "Plus tard. La bonne réponse est « Lisa Leslie ».",
    "« Sylvia Fowles » ne convient pas ici. La bonne réponse est « Lisa Leslie »."
   ],
   "orale": "Premier en WNBA.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-049",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel joueur détient le record de 50 points de moyenne sur une saison ?",
   "bonne": "Wilt Chamberlain",
   "faux": [
    "Elgin Baylor",
    "Oscar Robertson",
    "Michael Jordan"
   ],
   "explFaux": [
    "« Elgin Baylor » ne convient pas ici. La bonne réponse est « Wilt Chamberlain ».",
    "Triple-double. La bonne réponse est « Wilt Chamberlain ».",
    "Max 37. La bonne réponse est « Wilt Chamberlain »."
   ],
   "orale": "En 1961-1962.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-050",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a le premier réussi un triple-double de moyenne sur une saison ?",
   "bonne": "Oscar Robertson",
   "faux": [
    "Magic Johnson",
    "Russell Westbrook",
    "LeBron James"
   ],
   "explFaux": [
    "« Magic Johnson » ne convient pas ici. La bonne réponse est « Oscar Robertson ».",
    "En 2017. La bonne réponse est « Oscar Robertson ».",
    "« LeBron James » ne convient pas ici. La bonne réponse est « Oscar Robertson »."
   ],
   "orale": "En 1961-1962.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-051",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel meneur est surnommé « The Glove » ?",
   "bonne": "Gary Payton",
   "faux": [
    "Jason Kidd",
    "Isiah Thomas",
    "Steve Nash"
   ],
   "explFaux": [
    "« Jason Kidd » ne convient pas ici. La bonne réponse est « Gary Payton ».",
    "« Isiah Thomas » ne convient pas ici. La bonne réponse est « Gary Payton ».",
    "« Steve Nash » ne convient pas ici. La bonne réponse est « Gary Payton »."
   ],
   "orale": "Sa défense collait.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-052",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel ancien Bleu est réputé meilleur marqueur de l’histoire de l’équipe de France ?",
   "bonne": "Hervé Dubuisson",
   "faux": [
    "Alain Gilles",
    "Richard Dacoury",
    "Stéphane Ostrowski"
   ],
   "explFaux": [
    "Il a marqué moins de points en bleu.",
    "Il a marqué moins de points en bleu.",
    "Il a marqué moins de points en bleu."
   ],
   "orale": "Il a marqué les années 1970 et 1980.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-053",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel ailier des années 80 était la « Human Highlight Film » ?",
   "bonne": "Dominique Wilkins",
   "faux": [
    "James Worthy",
    "Alex English",
    "Bernard King"
   ],
   "explFaux": [
    "« James Worthy » ne convient pas ici. La bonne réponse est « Dominique Wilkins ».",
    "« Alex English » ne convient pas ici. La bonne réponse est « Dominique Wilkins ».",
    "« Bernard King » ne convient pas ici. La bonne réponse est « Dominique Wilkins »."
   ],
   "orale": "Des dunks spectaculaires.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-054",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel arrière était célèbre pour son « crossover » ?",
   "bonne": "Allen Iverson",
   "faux": [
    "Ben Wallace",
    "Yao Ming",
    "Dikembe Mutombo"
   ],
   "explFaux": [
    "Défenseur. La bonne réponse est « Allen Iverson ».",
    "Pivot. La bonne réponse est « Allen Iverson ».",
    "Contreur. La bonne réponse est « Allen Iverson »."
   ],
   "orale": "Même Jordan s’y fit prendre.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-055",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel contreur agitait le doigt ?",
   "bonne": "Dikembe Mutombo",
   "faux": [
    "Alonzo Mourning",
    "Marcus Camby",
    "Theo Ratliff"
   ],
   "explFaux": [
    "« Alonzo Mourning » ne convient pas ici. La bonne réponse est « Dikembe Mutombo ».",
    "« Marcus Camby » ne convient pas ici. La bonne réponse est « Dikembe Mutombo ».",
    "« Theo Ratliff » ne convient pas ici. La bonne réponse est « Dikembe Mutombo »."
   ],
   "orale": "Son « non » du doigt.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-056",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle joueuse fut MVP des finales pour les Comets quatre fois ?",
   "bonne": "Cynthia Cooper",
   "faux": [
    "Sheryl Swoopes",
    "Tina Thompson",
    "Rebecca Lobo"
   ],
   "explFaux": [
    "« Sheryl Swoopes » ne convient pas ici. La bonne réponse est « Cynthia Cooper ».",
    "« Tina Thompson » ne convient pas ici. La bonne réponse est « Cynthia Cooper ».",
    "« Rebecca Lobo » ne convient pas ici. La bonne réponse est « Cynthia Cooper »."
   ],
   "orale": "De 1997 à 2000.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-057",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel entraîneur féminin de Tennessee est légendaire ?",
   "bonne": "Pat Summitt",
   "faux": [
    "Dawn Staley",
    "Kim Mulkey",
    "Tara VanDerveer"
   ],
   "explFaux": [
    "South Carolina. La bonne réponse est « Pat Summitt ».",
    "LSU. La bonne réponse est « Pat Summitt ».",
    "Stanford. La bonne réponse est « Pat Summitt »."
   ],
   "orale": "Huit titres universitaires.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-058",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel coach a entraîné Duke pendant plus de 40 ans ?",
   "bonne": "Mike Krzyzewski",
   "faux": [
    "John Wooden",
    "Dean Smith",
    "Bobby Knight"
   ],
   "explFaux": [
    "UCLA. La bonne réponse est « Mike Krzyzewski ».",
    "North Carolina. La bonne réponse est « Mike Krzyzewski ».",
    "Indiana. La bonne réponse est « Mike Krzyzewski »."
   ],
   "orale": "« Coach K ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-059",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel coach a gagné dix titres avec UCLA ?",
   "bonne": "John Wooden",
   "faux": [
    "Mike Krzyzewski",
    "Adolph Rupp",
    "Jim Calhoun"
   ],
   "explFaux": [
    "Cinq. La bonne réponse est « John Wooden ».",
    "Quatre. La bonne réponse est « John Wooden ».",
    "Trois. La bonne réponse est « John Wooden »."
   ],
   "orale": "Un record universitaire.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-060",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel joueur a marqué 8 points en 9 secondes en play-offs 1995 ?",
   "bonne": "Reggie Miller",
   "faux": [
    "John Starks",
    "Ray Allen",
    "Kyle Korver"
   ],
   "explFaux": [
    "Adversaire. La bonne réponse est « Reggie Miller ».",
    "« Ray Allen » ne convient pas ici. La bonne réponse est « Reggie Miller ».",
    "« Kyle Korver » ne convient pas ici. La bonne réponse est « Reggie Miller »."
   ],
   "orale": "Contre New York.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-061",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel joueur a réussi « The Shot » contre Cleveland en 1989 ?",
   "bonne": "Michael Jordan",
   "faux": [
    "Scottie Pippen",
    "John Paxson",
    "Craig Ehlo"
   ],
   "explFaux": [
    "« Scottie Pippen » ne convient pas ici. La bonne réponse est « Michael Jordan ».",
    "« John Paxson » ne convient pas ici. La bonne réponse est « Michael Jordan ».",
    "Le défenseur. La bonne réponse est « Michael Jordan »."
   ],
   "orale": "Un tir resté célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-062",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qui a joué malade le « Flu Game » de 1997 ?",
   "bonne": "Michael Jordan",
   "faux": [
    "Karl Malone",
    "Scottie Pippen",
    "John Stockton"
   ],
   "explFaux": [
    "Adversaire. La bonne réponse est « Michael Jordan ».",
    "« Scottie Pippen » ne convient pas ici. La bonne réponse est « Michael Jordan ».",
    "Adversaire. La bonne réponse est « Michael Jordan »."
   ],
   "orale": "38 points.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-063",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a signé le contre « The Block » en 2016 ?",
   "bonne": "LeBron James",
   "faux": [
    "Draymond Green",
    "Kevin Love",
    "Andre Iguodala"
   ],
   "explFaux": [
    "« Draymond Green » ne convient pas ici. La bonne réponse est « LeBron James ».",
    "« Kevin Love » ne convient pas ici. La bonne réponse est « LeBron James ».",
    "Le tireur. La bonne réponse est « LeBron James »."
   ],
   "orale": "Sur Iguodala.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-064",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qui a marqué 60 points pour son dernier match en 2016 ?",
   "bonne": "Kobe Bryant",
   "faux": [
    "Tim Duncan",
    "Paul Pierce",
    "Dirk Nowitzki"
   ],
   "explFaux": [
    "« Tim Duncan » ne convient pas ici. La bonne réponse est « Kobe Bryant ».",
    "« Paul Pierce » ne convient pas ici. La bonne réponse est « Kobe Bryant ».",
    "Plus tard. La bonne réponse est « Kobe Bryant »."
   ],
   "orale": "Contre Utah.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-065",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel joueur fut surnommé « Pistol » ?",
   "bonne": "Pete Maravich",
   "faux": [
    "Jerry West",
    "Rick Barry",
    "George Gervin"
   ],
   "explFaux": [
    "Mr Clutch. La bonne réponse est « Pete Maravich ».",
    "Lancers à la cuillère.",
    "Iceman. La bonne réponse est « Pete Maravich »."
   ],
   "orale": "Un showman.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-066",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel joueur tirait ses lancers à la cuillère ?",
   "bonne": "Rick Barry",
   "faux": [
    "Wilt Chamberlain seulement",
    "Larry Bird",
    "Ray Allen"
   ],
   "explFaux": [
    "Ce n’est pas sa marque.",
    "« Larry Bird » ne convient pas ici. La bonne réponse est « Rick Barry ».",
    "« Ray Allen » ne convient pas ici. La bonne réponse est « Rick Barry »."
   ],
   "orale": "Très adroit ainsi.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-067",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui était surnommé « Mr. Clutch » ?",
   "bonne": "Jerry West",
   "faux": [
    "Jerry Sloan",
    "Jerry Lucas",
    "Jerry Stackhouse"
   ],
   "explFaux": [
    "« Jerry Sloan » ne convient pas ici. La bonne réponse est « Jerry West ».",
    "« Jerry Lucas » ne convient pas ici. La bonne réponse est « Jerry West ».",
    "« Jerry Stackhouse » ne convient pas ici. La bonne réponse est « Jerry West »."
   ],
   "orale": "Décisif en fin de match.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-068",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel brésilien est une légende du scoring mondial ?",
   "bonne": "Oscar Schmidt",
   "faux": [
    "Nenê",
    "Anderson Varejão",
    "Leandro Barbosa"
   ],
   "explFaux": [
    "« Nenê » ne convient pas ici. La bonne réponse est « Oscar Schmidt ».",
    "« Anderson Varejão » ne convient pas ici. La bonne réponse est « Oscar Schmidt ».",
    "« Leandro Barbosa » ne convient pas ici. La bonne réponse est « Oscar Schmidt »."
   ],
   "orale": "« La Main sainte ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-069",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Slovène a brillé avec le Real Madrid avant de rejoindre la NBA ?",
   "bonne": "Luka Dončić",
   "faux": [
    "Andrea Bargnani",
    "Marco Belinelli",
    "Goran Dragić"
   ],
   "explFaux": [
    "Il est italien. La bonne réponse est « Luka Dončić ».",
    "Il est italien. La bonne réponse est « Luka Dončić ».",
    "Il n’a pas joué au Real."
   ],
   "orale": "MVP d’Euroligue en 2018.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-070",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel Grec est surnommé « Kill Bill » ?",
   "bonne": "Vassílis Spanoúlis",
   "faux": [
    "Dimítris Diamantídis",
    "Níkos Gális",
    "Théo Papaloukás"
   ],
   "explFaux": [
    "3D. La bonne réponse est « Vassílis Spanoúlis ».",
    "« Níkos Gális » ne convient pas ici. La bonne réponse est « Vassílis Spanoúlis ».",
    "« Théo Papaloukás » ne convient pas ici. La bonne réponse est « Vassílis Spanoúlis »."
   ],
   "orale": "Star d’Olympiakos.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-071",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel meneur lituanien a gagné l’Euroligue avec trois clubs ?",
   "bonne": "Šarūnas Jasikevičius",
   "faux": [
    "Šarūnas Marčiulionis",
    "Arvydas Sabonis",
    "Jonas Valančiūnas"
   ],
   "explFaux": [
    "Il a surtout brillé en NBA.",
    "Il n’en a pas gagné avec trois.",
    "Il a fait carrière en NBA."
   ],
   "orale": "Barcelone, Maccabi et Panathinaïkos.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-072",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel Espagnol a joué jusqu’à plus de 40 ans au Real : Felipe… ?",
   "bonne": "Reyes",
   "faux": [
    "Gonzalez",
    "Massa",
    "López"
   ],
   "explFaux": [
    "« Gonzalez » renvoie plutôt à la politique. La bonne réponse est « Reyes ».",
    "« Massa » renvoie plutôt au pilotage. La bonne réponse est « Reyes ».",
    "« López » ne convient pas ici. La bonne réponse est « Reyes »."
   ],
   "orale": "Un roi du rebond.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-073",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier Africain MVP NBA ?",
   "bonne": "Hakeem Olajuwon",
   "faux": [
    "Joel Embiid",
    "Dikembe Mutombo",
    "Serge Ibaka"
   ],
   "explFaux": [
    "En 2023. La bonne réponse est « Hakeem Olajuwon ».",
    "« Dikembe Mutombo » ne convient pas ici. La bonne réponse est « Hakeem Olajuwon ».",
    "« Serge Ibaka » ne convient pas ici. La bonne réponse est « Hakeem Olajuwon »."
   ],
   "orale": "En 1994.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-074",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle joueuse a popularisé les maillots à son nom chez Nike en 1995 ?",
   "bonne": "Sheryl Swoopes",
   "faux": [
    "Lisa Leslie",
    "Rebecca Lobo",
    "Dawn Staley"
   ],
   "explFaux": [
    "« Lisa Leslie » ne convient pas ici. La bonne réponse est « Sheryl Swoopes ».",
    "« Rebecca Lobo » ne convient pas ici. La bonne réponse est « Sheryl Swoopes ».",
    "« Dawn Staley » ne convient pas ici. La bonne réponse est « Sheryl Swoopes »."
   ],
   "orale": "La « Air Swoopes ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-075",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a réussi « The Shot » de 2019 qui rebondit quatre fois ?",
   "bonne": "Kawhi Leonard",
   "faux": [
    "Damian Lillard",
    "Kyle Lowry",
    "Jimmy Butler"
   ],
   "explFaux": [
    "« Damian Lillard » ne convient pas ici. La bonne réponse est « Kawhi Leonard ».",
    "« Kyle Lowry » ne convient pas ici. La bonne réponse est « Kawhi Leonard ».",
    "Adversaire. La bonne réponse est « Kawhi Leonard »."
   ],
   "orale": "Contre Philadelphie.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-076",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel meneur est surnommé « Point God » ?",
   "bonne": "Chris Paul",
   "faux": [
    "Kyrie Irving",
    "Derrick Rose",
    "John Wall"
   ],
   "explFaux": [
    "« Kyrie Irving » ne convient pas ici. La bonne réponse est « Chris Paul ».",
    "« Derrick Rose » ne convient pas ici. La bonne réponse est « Chris Paul ».",
    "« John Wall » ne convient pas ici. La bonne réponse est « Chris Paul »."
   ],
   "orale": "Maître à jouer.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-077",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui fut le plus jeune MVP NBA ?",
   "bonne": "Derrick Rose",
   "faux": [
    "LeBron James",
    "Wes Unseld",
    "Luka Dončić"
   ],
   "explFaux": [
    "Plus âgé. La bonne réponse est « Derrick Rose ».",
    "« Wes Unseld » ne convient pas ici. La bonne réponse est « Derrick Rose ».",
    "Pas MVP alors. La bonne réponse est « Derrick Rose »."
   ],
   "orale": "En 2011, à 22 ans.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-078",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel joueur fut surnommé « The Process » ?",
   "bonne": "Joel Embiid",
   "faux": [
    "Ben Simmons",
    "Markelle Fultz",
    "Jahlil Okafor"
   ],
   "explFaux": [
    "« Ben Simmons » ne convient pas ici. La bonne réponse est « Joel Embiid ».",
    "« Markelle Fultz » ne convient pas ici. La bonne réponse est « Joel Embiid ».",
    "« Jahlil Okafor » ne convient pas ici. La bonne réponse est « Joel Embiid »."
   ],
   "orale": "Lié au projet de Philadelphie.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-079",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel Français a été surnommé « Babac » ?",
   "bonne": "Boris Diaw",
   "faux": [
    "Nicolas Batum",
    "Mickaël Gelabale",
    "Florent Piétrus"
   ],
   "explFaux": [
    "Batman. La bonne réponse est « Boris Diaw ».",
    "« Mickaël Gelabale » ne convient pas ici. La bonne réponse est « Boris Diaw ».",
    "« Florent Piétrus » ne convient pas ici. La bonne réponse est « Boris Diaw »."
   ],
   "orale": "Un surnom affectueux.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-080",
   "theme": "TH_BAS_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quel pivot français a remporté plusieurs titres de meilleur défenseur NBA ?",
   "bonne": "Rudy Gobert",
   "faux": [
    "Joakim Lauvergne",
    "Frédéric Weis",
    "Ian Mahinmi"
   ],
   "explFaux": [
    "Il n’a pas eu ce titre.",
    "Il n’a pas joué en NBA.",
    "Il n’a pas eu ce titre."
   ],
   "orale": "Il domine sous le panier.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-081",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui est surnommé « Air France » ?",
   "bonne": "Mickaël Piétrus",
   "faux": [
    "Tony Parker",
    "Jérôme Moïso",
    "Johan Petro"
   ],
   "explFaux": [
    "TP. La bonne réponse est « Mickaël Piétrus ».",
    "« Jérôme Moïso » ne convient pas ici. La bonne réponse est « Mickaël Piétrus ».",
    "« Johan Petro » ne convient pas ici. La bonne réponse est « Mickaël Piétrus »."
   ],
   "orale": "Pour ses envolées.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-082",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel joueur a le plus de matchs NBA disputés ?",
   "bonne": "Robert Parish",
   "faux": [
    "John Stockton",
    "Kareem Abdul-Jabbar",
    "Tim Duncan"
   ],
   "explFaux": [
    "Derrière. La bonne réponse est « Robert Parish ».",
    "Derrière. La bonne réponse est « Robert Parish ».",
    "Derrière. La bonne réponse est « Robert Parish »."
   ],
   "orale": "1 611 matchs, à l’époque record.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-083",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel champion du monde 2019 fut MVP du tournoi ?",
   "bonne": "Ricky Rubio",
   "faux": [
    "Marc Gasol",
    "Luis Scola",
    "Bogdan Bogdanović"
   ],
   "explFaux": [
    "« Marc Gasol » ne convient pas ici. La bonne réponse est « Ricky Rubio ».",
    "Argentine finaliste. La bonne réponse est « Ricky Rubio ».",
    "« Bogdan Bogdanović » ne convient pas ici. La bonne réponse est « Ricky Rubio »."
   ],
   "orale": "L’Espagne fut sacrée.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-084",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui fut MVP du Mondial 2023 ?",
   "bonne": "Dennis Schröder",
   "faux": [
    "Bogdan Bogdanović",
    "Anthony Edwards",
    "Franz Wagner"
   ],
   "explFaux": [
    "Finaliste. La bonne réponse est « Dennis Schröder ».",
    "« Anthony Edwards » ne convient pas ici. La bonne réponse est « Dennis Schröder ».",
    "« Franz Wagner » ne convient pas ici. La bonne réponse est « Dennis Schröder »."
   ],
   "orale": "L’Allemagne fut championne.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-085",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui fut MVP du tournoi olympique 2024 ?",
   "bonne": "LeBron James",
   "faux": [
    "Stephen Curry",
    "Nikola Jokić",
    "Victor Wembanyama"
   ],
   "explFaux": [
    "Héros de la finale. La bonne réponse est « LeBron James ».",
    "« Nikola Jokić » ne convient pas ici. La bonne réponse est « LeBron James ».",
    "« Victor Wembanyama » ne convient pas ici. La bonne réponse est « LeBron James »."
   ],
   "orale": "À 39 ans.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-086",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Argentin fut meneur de la génération dorée et MVP des Amériques : Luis… ?",
   "bonne": "Scola",
   "faux": [
    "Fernández",
    "Suárez",
    "Miguel"
   ],
   "explFaux": [
    "« Fernández » ne convient pas ici. La bonne réponse est « Scola ».",
    "« Suárez » renvoie plutôt au football. La bonne réponse est « Scola ».",
    "« Miguel » ne convient pas ici. La bonne réponse est « Scola »."
   ],
   "orale": "Intérieur légendaire, capitaine.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-087",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Serbe fut l’un des premiers Européens stars aux Lakers ?",
   "bonne": "Vlade Divac",
   "faux": [
    "Predrag Danilović",
    "Aleksandar Đorđević",
    "Dejan Bodiroga"
   ],
   "explFaux": [
    "Plus tard. La bonne réponse est « Vlade Divac ».",
    "Peu en NBA. La bonne réponse est « Vlade Divac ».",
    "N’y joua pas. La bonne réponse est « Vlade Divac »."
   ],
   "orale": "Drafté en 1989.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-088",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel meneur serbe, champion avec Barcelone et jamais en NBA : Dejan… ?",
   "bonne": "Bodiroga",
   "faux": [
    "Stanković",
    "Lovren",
    "Milošević"
   ],
   "explFaux": [
    "« Stanković » renvoie plutôt au football. La bonne réponse est « Bodiroga ».",
    "« Lovren » renvoie plutôt au football. La bonne réponse est « Bodiroga ».",
    "« Milošević » renvoie plutôt au football. La bonne réponse est « Bodiroga »."
   ],
   "orale": "Une légende d’Europe.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-089",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel Américain d’Italie, père de Kobe : Joe… ?",
   "bonne": "Bryant",
   "faux": [
    "Dumars",
    "Johnson",
    "Smith"
   ],
   "explFaux": [
    "Pistons. La bonne réponse est « Bryant ».",
    "« Johnson » ne convient pas ici. La bonne réponse est « Bryant ».",
    "« Smith » ne convient pas ici. La bonne réponse est « Bryant »."
   ],
   "orale": "« Jellybean » a joué en Italie.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-090",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel duo de frères espagnols fut champion du monde 2006 ?",
   "bonne": "Les Gasol, Pau et Marc",
   "faux": [
    "Les Wagner",
    "Les Plumlee",
    "Les Lopez"
   ],
   "explFaux": [
    "Allemands. La bonne réponse est « Les Gasol, Pau et Marc ».",
    "Américains. La bonne réponse est « Les Gasol, Pau et Marc ».",
    "Américains. La bonne réponse est « Les Gasol, Pau et Marc »."
   ],
   "orale": "La « génération d’or ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-091",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a gagné quatre titres NBA avec trois franchises différentes ?",
   "bonne": "LeBron James",
   "faux": [
    "Kobe Bryant",
    "Tim Duncan",
    "Stephen Curry"
   ],
   "explFaux": [
    "Une seule. La bonne réponse est « LeBron James ».",
    "Une seule. La bonne réponse est « LeBron James ».",
    "Une seule. La bonne réponse est « LeBron James »."
   ],
   "orale": "Miami, Cleveland, Los Angeles.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-092",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel joueur a gagné sept titres NBA avec trois clubs : Robert… ?",
   "bonne": "Horry",
   "faux": [
    "Parish",
    "Williams",
    "Reid"
   ],
   "explFaux": [
    "Quatre. La bonne réponse est « Horry ».",
    "« Williams » ne convient pas ici. La bonne réponse est « Horry ».",
    "« Reid » ne convient pas ici. La bonne réponse est « Horry »."
   ],
   "orale": "« Big Shot Rob ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-093",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle Américaine fut championne universitaire, WNBA et olympique : Maya… ?",
   "bonne": "Moore",
   "faux": [
    "Banks",
    "Thomas",
    "Brown"
   ],
   "explFaux": [
    "« Banks » ne convient pas ici. La bonne réponse est « Moore ».",
    "« Thomas » ne convient pas ici. La bonne réponse est « Moore ».",
    "« Brown » ne convient pas ici. La bonne réponse est « Moore »."
   ],
   "orale": "Un palmarès immense.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-094",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle Australienne fut la rivale de Lisa Leslie ?",
   "bonne": "Lauren Jackson",
   "faux": [
    "Cathy Freeman",
    "Kylie Minogue",
    "Ash Barty"
   ],
   "explFaux": [
    "« Cathy Freeman » renvoie plutôt à l’athlétisme. La bonne réponse est « Lauren Jackson ».",
    "« Kylie Minogue » renvoie plutôt à la chanson. La bonne réponse est « Lauren Jackson ».",
    "« Ash Barty » renvoie plutôt au tennis. La bonne réponse est « Lauren Jackson »."
   ],
   "orale": "Une grande intérieure.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-095",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle meneuse américaine est devenue coach championne à South Carolina ?",
   "bonne": "Dawn Staley",
   "faux": [
    "Sue Bird",
    "Teresa Edwards",
    "Nancy Lieberman"
   ],
   "explFaux": [
    "« Sue Bird » ne convient pas ici. La bonne réponse est « Dawn Staley ».",
    "« Teresa Edwards » ne convient pas ici. La bonne réponse est « Dawn Staley ».",
    "« Nancy Lieberman » ne convient pas ici. La bonne réponse est « Dawn Staley »."
   ],
   "orale": "Grande joueuse puis coach.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-096",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle pionnière joua dans une ligue masculine en 1986 : Nancy… ?",
   "bonne": "Lieberman",
   "faux": [
    "Kerrigan",
    "Sinatra",
    "Reagan"
   ],
   "explFaux": [
    "« Kerrigan » renvoie plutôt au patinage. La bonne réponse est « Lieberman ».",
    "« Sinatra » renvoie plutôt à la chanson. La bonne réponse est « Lieberman ».",
    "Première dame. La bonne réponse est « Lieberman »."
   ],
   "orale": "« Lady Magic ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-097",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine de Kansas fut star des années 1980 : Lynette… ?",
   "bonne": "Woodard",
   "faux": [
    "Taylor",
    "Davis",
    "Carter"
   ],
   "explFaux": [
    "« Taylor » ne convient pas ici. La bonne réponse est « Woodard ».",
    "« Davis » ne convient pas ici. La bonne réponse est « Woodard ».",
    "« Carter » ne convient pas ici. La bonne réponse est « Woodard »."
   ],
   "orale": "Première femme chez les Globetrotters.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-098",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel pivot « Big Ticket » a gagné en 2008 ?",
   "bonne": "Kevin Garnett",
   "faux": [
    "Kendrick Perkins",
    "Paul Pierce",
    "Ray Allen"
   ],
   "explFaux": [
    "« Kendrick Perkins » ne convient pas ici. La bonne réponse est « Kevin Garnett ».",
    "The Truth. La bonne réponse est « Kevin Garnett ».",
    "Tireur. La bonne réponse est « Kevin Garnett »."
   ],
   "orale": "Avec Boston.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-099",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui était « The Truth » ?",
   "bonne": "Paul Pierce",
   "faux": [
    "Antoine Walker",
    "Rajon Rondo",
    "Sam Cassell"
   ],
   "explFaux": [
    "« Antoine Walker » ne convient pas ici. La bonne réponse est « Paul Pierce ».",
    "« Rajon Rondo » ne convient pas ici. La bonne réponse est « Paul Pierce ».",
    "« Sam Cassell » ne convient pas ici. La bonne réponse est « Paul Pierce »."
   ],
   "orale": "Surnom donné par Shaq.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-100",
   "theme": "TH_BAS_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Français fut champion universitaire américain en 2006 et 2007 ?",
   "bonne": "Joakim Noah",
   "faux": [
    "Tony Parker",
    "Boris Diaw",
    "Rudy Gobert"
   ],
   "explFaux": [
    "Il n’a pas joué en NCAA.",
    "Il n’a pas joué en NCAA.",
    "Il n’a pas joué en NCAA."
   ],
   "orale": "Avec l’université de Floride.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-101",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel géant des années 1960 marqua 100 points en un match ?",
   "bonne": "Wilt Chamberlain",
   "faux": [
    "Bill Russell",
    "Bob Pettit",
    "Jerry West"
   ],
   "explFaux": [
    "Défenseur. La bonne réponse est « Wilt Chamberlain ».",
    "« Bob Pettit » ne convient pas ici. La bonne réponse est « Wilt Chamberlain ».",
    "Arrière. La bonne réponse est « Wilt Chamberlain »."
   ],
   "orale": "En 1962.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-102",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a gagné onze titres avec Boston ?",
   "bonne": "Bill Russell",
   "faux": [
    "Bob Cousy",
    "John Havlicek",
    "Sam Jones"
   ],
   "explFaux": [
    "Six. La bonne réponse est « Bill Russell ».",
    "Huit. La bonne réponse est « Bill Russell ».",
    "Dix. La bonne réponse est « Bill Russell »."
   ],
   "orale": "Un record.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-103",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel meneur des Celtics était surnommé le « Houdini du parquet » ?",
   "bonne": "Bob Cousy",
   "faux": [
    "K.C. Jones",
    "Jo Jo White",
    "Tiny Archibald"
   ],
   "explFaux": [
    "« K.C. Jones » ne convient pas ici. La bonne réponse est « Bob Cousy ».",
    "« Jo Jo White » ne convient pas ici. La bonne réponse est « Bob Cousy ».",
    "« Tiny Archibald » ne convient pas ici. La bonne réponse est « Bob Cousy »."
   ],
   "orale": "Ses passes étaient magiques.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-104",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui fut la première grande star intérieure avec des lunettes ?",
   "bonne": "George Mikan",
   "faux": [
    "Dolph Schayes",
    "Neil Johnston",
    "Ed Macauley"
   ],
   "explFaux": [
    "« Dolph Schayes » ne convient pas ici. La bonne réponse est « George Mikan ».",
    "« Neil Johnston » ne convient pas ici. La bonne réponse est « George Mikan ».",
    "« Ed Macauley » ne convient pas ici. La bonne réponse est « George Mikan »."
   ],
   "orale": "Cinq titres avec Minneapolis.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-105",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel coach des Celtics fumait un cigare de victoire ?",
   "bonne": "Red Auerbach",
   "faux": [
    "Red Holzman",
    "Alex Hannum",
    "Bill Sharman"
   ],
   "explFaux": [
    "Knicks. La bonne réponse est « Red Auerbach ».",
    "« Alex Hannum » ne convient pas ici. La bonne réponse est « Red Auerbach ».",
    "Lakers. La bonne réponse est « Red Auerbach »."
   ],
   "orale": "Une tradition célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-106",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Qui marqua le retour blessé en finale 1970 avec les Knicks ?",
   "bonne": "Willis Reed",
   "faux": [
    "Walt Frazier",
    "Dave DeBusschere",
    "Bill Bradley"
   ],
   "explFaux": [
    "Brilla aussi. La bonne réponse est « Willis Reed ».",
    "« Dave DeBusschere » ne convient pas ici. La bonne réponse est « Willis Reed ».",
    "Futur sénateur. La bonne réponse est « Willis Reed »."
   ],
   "orale": "Son entrée galvanisa le Garden.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-107",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel meneur élégant des Knicks était surnommé « Clyde » ?",
   "bonne": "Walt Frazier",
   "faux": [
    "Earl Monroe",
    "Dick Barnett",
    "Nate Archibald"
   ],
   "explFaux": [
    "La Perle. La bonne réponse est « Walt Frazier ».",
    "« Dick Barnett » ne convient pas ici. La bonne réponse est « Walt Frazier ».",
    "« Nate Archibald » ne convient pas ici. La bonne réponse est « Walt Frazier »."
   ],
   "orale": "Pour son style.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-108",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel ailier volant de l’ABA avait une coiffure afro ?",
   "bonne": "Julius Erving",
   "faux": [
    "George McGinnis",
    "Artis Gilmore",
    "Dan Issel"
   ],
   "explFaux": [
    "« George McGinnis » ne convient pas ici. La bonne réponse est « Julius Erving ».",
    "Pivot. La bonne réponse est « Julius Erving ».",
    "« Dan Issel » ne convient pas ici. La bonne réponse est « Julius Erving »."
   ],
   "orale": "« Dr J ».",
   "detail": ""
  },
  {
   "id": "BAS-LEG-109",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel Français fut la vedette de l’ASVEL et des Bleus des années 60-70 ?",
   "bonne": "Alain Gilles",
   "faux": [
    "Alain Mimoun",
    "Alain Calmat",
    "Alain Prost"
   ],
   "explFaux": [
    "« Alain Mimoun » renvoie plutôt à l’athlétisme. La bonne réponse est « Alain Gilles ».",
    "« Alain Calmat » renvoie plutôt au patinage. La bonne réponse est « Alain Gilles ».",
    "Formule 1. La bonne réponse est « Alain Gilles »."
   ],
   "orale": "Une icône.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-110",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle Française star des années 1970 portait le prénom Jacky ?",
   "bonne": "Jacky Chazalon",
   "faux": [
    "Jacky Ickx",
    "Jacky Durand",
    "Jacky Boxberger"
   ],
   "explFaux": [
    "« Jacky Ickx » renvoie plutôt au pilotage. La bonne réponse est « Jacky Chazalon ».",
    "Cycliste. La bonne réponse est « Jacky Chazalon ».",
    "Athlète. La bonne réponse est « Jacky Chazalon »."
   ],
   "orale": "La grande dame du basket.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-111",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel pivot soviétique géant impressionnait dans les années 1980 ?",
   "bonne": "Vladimir Tkachenko",
   "faux": [
    "Lev Yachine",
    "Valeri Borzov",
    "Vassili Alexeïev"
   ],
   "explFaux": [
    "« Lev Yachine » renvoie plutôt au football. La bonne réponse est « Vladimir Tkachenko ».",
    "Sprint. La bonne réponse est « Vladimir Tkachenko ».",
    "Haltérophilie. La bonne réponse est « Vladimir Tkachenko »."
   ],
   "orale": "Plus de 2,18 m.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-112",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle Lettone géante fut imbattable avec Riga ?",
   "bonne": "Uljana Semjonova",
   "faux": [
    "Irina Rodnina",
    "Olga Korbut",
    "Galina Koulakova"
   ],
   "explFaux": [
    "« Irina Rodnina » renvoie plutôt au patinage. La bonne réponse est « Uljana Semjonova ».",
    "« Olga Korbut » renvoie plutôt à la gymnastique. La bonne réponse est « Uljana Semjonova ».",
    "« Galina Koulakova » renvoie plutôt au ski. La bonne réponse est « Uljana Semjonova »."
   ],
   "orale": "Plus de 2,10 m.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-113",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel Yougoslave a donné son nom à une coupe d’Europe ?",
   "bonne": "Radivoj Korać",
   "faux": [
    "Krešimir Ćosić",
    "Ivo Daneu",
    "Dražen Dalipagić"
   ],
   "explFaux": [
    "« Krešimir Ćosić » ne convient pas ici. La bonne réponse est « Radivoj Korać ».",
    "« Ivo Daneu » ne convient pas ici. La bonne réponse est « Radivoj Korać ».",
    "« Dražen Dalipagić » ne convient pas ici. La bonne réponse est « Radivoj Korać »."
   ],
   "orale": "Mort accidentellement en 1969.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-114",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel joueur a donné son nom aux célèbres chaussures en toile Converse ?",
   "bonne": "Chuck Taylor",
   "faux": [
    "Chuck Berry",
    "Chuck Norris",
    "Chuck Yeager"
   ],
   "explFaux": [
    "C’était un musicien. La bonne réponse est « Chuck Taylor ».",
    "C’est un acteur. La bonne réponse est « Chuck Taylor ».",
    "C’était un aviateur. La bonne réponse est « Chuck Taylor »."
   ],
   "orale": "Il en fut aussi le représentant.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-115",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel joueur fut ensuite sénateur américain ?",
   "bonne": "Bill Bradley",
   "faux": [
    "Bill Walton",
    "Bill Russell",
    "Bill Laimbeer"
   ],
   "explFaux": [
    "Commentateur. La bonne réponse est « Bill Bradley ».",
    "Entraîneur. La bonne réponse est « Bill Bradley ».",
    "Entraîneur. La bonne réponse est « Bill Bradley »."
   ],
   "orale": "Ancien des Knicks.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-116",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel pivot roux fan de rock fut champion en 1977 ?",
   "bonne": "Bill Walton",
   "faux": [
    "Dave Cowens",
    "Kent Benson",
    "Matt Guokas"
   ],
   "explFaux": [
    "Boston. La bonne réponse est « Bill Walton ».",
    "« Kent Benson » ne convient pas ici. La bonne réponse est « Bill Walton ».",
    "« Matt Guokas » ne convient pas ici. La bonne réponse est « Bill Walton »."
   ],
   "orale": "Avec Portland.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-117",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel Lakers élégant fut 19 fois All-Star ?",
   "bonne": "Kareem Abdul-Jabbar",
   "faux": [
    "Gail Goodrich",
    "Jamaal Wilkes",
    "Michael Cooper"
   ],
   "explFaux": [
    "« Gail Goodrich » ne convient pas ici. La bonne réponse est « Kareem Abdul-Jabbar ».",
    "« Jamaal Wilkes » ne convient pas ici. La bonne réponse est « Kareem Abdul-Jabbar ».",
    "« Michael Cooper » ne convient pas ici. La bonne réponse est « Kareem Abdul-Jabbar »."
   ],
   "orale": "Un record longtemps.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-118",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel arrière des Lakers inspira le logo NBA ?",
   "bonne": "Jerry West",
   "faux": [
    "Elgin Baylor",
    "Gail Goodrich",
    "Pat Riley"
   ],
   "explFaux": [
    "« Elgin Baylor » ne convient pas ici. La bonne réponse est « Jerry West ».",
    "« Gail Goodrich » ne convient pas ici. La bonne réponse est « Jerry West ».",
    "« Pat Riley » ne convient pas ici. La bonne réponse est « Jerry West »."
   ],
   "orale": "Sa silhouette.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-119",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel ailier spectaculaire des Lakers des années 60 : Elgin… ?",
   "bonne": "Baylor",
   "faux": [
    "Hayes",
    "John",
    "Howard"
   ],
   "explFaux": [
    "Elvin Hayes. La bonne réponse est « Baylor ».",
    "« John » renvoie plutôt à la chanson. La bonne réponse est « Baylor ».",
    "« Howard » ne convient pas ici. La bonne réponse est « Baylor »."
   ],
   "orale": "Un pionnier du jeu aérien.",
   "detail": ""
  },
  {
   "id": "BAS-LEG-120",
   "theme": "TH_BAS_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel intérieur des Celtics, numéro 33, brillait dans les années 1980 ?",
   "bonne": "Larry Bird",
   "faux": [
    "Moses Malone",
    "Bernard King",
    "George Gervin"
   ],
   "explFaux": [
    "Il n’a pas joué à Boston.",
    "Il n’a pas joué à Boston.",
    "Il n’a pas joué à Boston."
   ],
   "orale": "Trois titres avec Boston.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-001",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle aussi une chaussure de sport ?",
   "bonne": "Une basket",
   "faux": [
    "Une botte",
    "Une sandale",
    "Un chausson"
   ],
   "explFaux": [
    "Pour la pluie. La bonne réponse est « Une basket ».",
    "Pour l’été. La bonne réponse est « Une basket ».",
    "Pour la maison. La bonne réponse est « Une basket »."
   ],
   "orale": "Le mot vient du basket.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-002",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que veut dire « basket » en anglais ?",
   "bonne": "Panier",
   "faux": [
    "Ballon",
    "Chaussure",
    "Saut"
   ],
   "explFaux": [
    "Se dit ball. La bonne réponse est « Panier ».",
    "Se dit shoe. La bonne réponse est « Panier ».",
    "Se dit jump. La bonne réponse est « Panier »."
   ],
   "orale": "On lance dans le panier.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-003",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que veut dire « ball » ?",
   "bonne": "Ballon",
   "faux": [
    "Panier",
    "Terrain",
    "Filet"
   ],
   "explFaux": [
    "C’est basket. La bonne réponse est « Ballon ».",
    "C’est court. La bonne réponse est « Ballon ».",
    "C’est net. La bonne réponse est « Ballon »."
   ],
   "orale": "Basket-ball : panier et ballon.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-004",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on le personnage qui amuse le public ?",
   "bonne": "La mascotte",
   "faux": [
    "L’arbitre",
    "Le coach",
    "Le médecin"
   ],
   "explFaux": [
    "Il arbitre. La bonne réponse est « La mascotte ».",
    "Il entraîne. La bonne réponse est « La mascotte ».",
    "Il soigne. La bonne réponse est « La mascotte »."
   ],
   "orale": "Souvent en costume.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-005",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où peut-on jouer au basket dehors ?",
   "bonne": "Sur un playground",
   "faux": [
    "Dans une bibliothèque",
    "Sur une autoroute",
    "Dans un lac"
   ],
   "explFaux": [
    "On y lit. La bonne réponse est « Sur un playground ».",
    "Dangereux. La bonne réponse est « Sur un playground ».",
    "On y nage. La bonne réponse est « Sur un playground »."
   ],
   "orale": "Un terrain de quartier.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-006",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un « mini-basket » ?",
   "bonne": "Le basket adapté aux enfants",
   "faux": [
    "Un basket avec une balle de golf",
    "Un jeu vidéo seulement",
    "Un panier à pique-nique"
   ],
   "explFaux": [
    "« Un basket avec une balle de golf » ne convient pas ici. La bonne réponse est « Le basket adapté aux enfants ».",
    "« Un jeu vidéo seulement » ne convient pas ici. La bonne réponse est « Le basket adapté aux enfants ».",
    "« Un panier à pique-nique » ne convient pas ici. La bonne réponse est « Le basket adapté aux enfants »."
   ],
   "orale": "Panier plus bas, ballon plus petit.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-007",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que mange un sportif avant de jouer pour être en forme ?",
   "bonne": "Un repas équilibré",
   "faux": [
    "Seulement des bonbons",
    "Rien pendant trois jours",
    "Du sable"
   ],
   "explFaux": [
    "Pas suffisant. La bonne réponse est « Un repas équilibré ».",
    "Dangereux. La bonne réponse est « Un repas équilibré ».",
    "Ne se mange pas. La bonne réponse est « Un repas équilibré »."
   ],
   "orale": "Cela donne de l’énergie.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-008",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que boit-on pendant l’effort ?",
   "bonne": "De l’eau",
   "faux": [
    "De l’huile",
    "Du vinaigre",
    "De la sauce"
   ],
   "explFaux": [
    "« De l’huile » ne convient pas ici. La bonne réponse est « De l’eau ».",
    "« Du vinaigre » ne convient pas ici. La bonne réponse est « De l’eau ».",
    "« De la sauce » ne convient pas ici. La bonne réponse est « De l’eau »."
   ],
   "orale": "Il faut s’hydrater.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-009",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment s’appelle un tir où l’on enfonce le ballon dans le cercle ?",
   "bonne": "Un dunk",
   "faux": [
    "Un drible",
    "Une touche",
    "Un plaquage"
   ],
   "explFaux": [
    "Ce n’est pas un tir. La bonne réponse est « Un dunk ».",
    "« Une touche » ne convient pas ici. La bonne réponse est « Un dunk ».",
    "« Un plaquage » renvoie plutôt au rugby. La bonne réponse est « Un dunk »."
   ],
   "orale": "Très spectaculaire.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-010",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel sport se joue avec un panier ?",
   "bonne": "Le basket",
   "faux": [
    "Le tennis",
    "Le judo",
    "La natation"
   ],
   "explFaux": [
    "Raquette. La bonne réponse est « Le basket ».",
    "Tatami. La bonne réponse est « Le basket ».",
    "Piscine. La bonne réponse est « Le basket »."
   ],
   "orale": "Le panier donne son nom.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-011",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que collectionnent parfois les fans ?",
   "bonne": "Des cartes de joueurs",
   "faux": [
    "Des parquets entiers",
    "Des arbitres",
    "Des sirènes de pompiers"
   ],
   "explFaux": [
    "Impossible. La bonne réponse est « Des cartes de joueurs ».",
    "Impossible. La bonne réponse est « Des cartes de joueurs ».",
    "Rare et étrange. La bonne réponse est « Des cartes de joueurs »."
   ],
   "orale": "Les cartes sont populaires.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-012",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que porte un fan pour ressembler à son joueur ?",
   "bonne": "Son maillot",
   "faux": [
    "Son lit",
    "Sa valise",
    "Son frigo"
   ],
   "explFaux": [
    "« Son lit » ne convient pas ici. La bonne réponse est « Son maillot ».",
    "« Sa valise » ne convient pas ici. La bonne réponse est « Son maillot ».",
    "« Son frigo » ne convient pas ici. La bonne réponse est « Son maillot »."
   ],
   "orale": "Avec son numéro.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-013",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel bruit fait souvent la fin d’un quart-temps ?",
   "bonne": "La sirène",
   "faux": [
    "Le coq",
    "La cloche d’école",
    "Le miaulement"
   ],
   "explFaux": [
    "« Le coq » ne convient pas ici. La bonne réponse est « La sirène ».",
    "« La cloche d’école » ne convient pas ici. La bonne réponse est « La sirène ».",
    "« Le miaulement » ne convient pas ici. La bonne réponse est « La sirène »."
   ],
   "orale": "Le « buzzer ».",
   "detail": ""
  },
  {
   "id": "BAS-CUL-014",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel mot veut dire faire rebondir ?",
   "bonne": "Dribbler",
   "faux": [
    "Nager",
    "Pédaler",
    "Skier"
   ],
   "explFaux": [
    "Dans l’eau. La bonne réponse est « Dribbler ».",
    "Vélo. La bonne réponse est « Dribbler ».",
    "Neige. La bonne réponse est « Dribbler »."
   ],
   "orale": "Verbe du basket.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-015",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel objet faut-il gonfler ?",
   "bonne": "Le ballon",
   "faux": [
    "Le panier",
    "Le sifflet",
    "Le maillot"
   ],
   "explFaux": [
    "En métal. La bonne réponse est « Le ballon ».",
    "« Le sifflet » ne convient pas ici. La bonne réponse est « Le ballon ».",
    "Tissu. La bonne réponse est « Le ballon »."
   ],
   "orale": "Sinon il rebondit mal.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-016",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait le public quand son équipe marque ?",
   "bonne": "Il applaudit",
   "faux": [
    "Il s’endort",
    "Il part",
    "Il se cache"
   ],
   "explFaux": [
    "« Il s’endort » ne convient pas ici. La bonne réponse est « Il applaudit ».",
    "« Il part » ne convient pas ici. La bonne réponse est « Il applaudit ».",
    "« Il se cache » ne convient pas ici. La bonne réponse est « Il applaudit »."
   ],
   "orale": "Il encourage.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-017",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec qui peut-on jouer au parc ?",
   "bonne": "Avec des amis",
   "faux": [
    "Avec un réverbère seulement",
    "Avec personne jamais",
    "Avec les voitures"
   ],
   "explFaux": [
    "« Avec un réverbère seulement » ne convient pas ici. La bonne réponse est « Avec des amis ».",
    "On peut jouer à plusieurs.",
    "Dangereux. La bonne réponse est « Avec des amis »."
   ],
   "orale": "Le basket se partage.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-018",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle figure fait tourner le ballon ?",
   "bonne": "Sur le bout du doigt",
   "faux": [
    "Sous la chaussure",
    "Dans la poche",
    "Sur le plafond"
   ],
   "explFaux": [
    "« Sous la chaussure » ne convient pas ici. La bonne réponse est « Sur le bout du doigt ».",
    "Trop gros. La bonne réponse est « Sur le bout du doigt ».",
    "« Sur le plafond » ne convient pas ici. La bonne réponse est « Sur le bout du doigt »."
   ],
   "orale": "Un tour d’adresse.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-019",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le bon geste après une chute d’un copain ?",
   "bonne": "L’aider à se relever",
   "faux": [
    "Rire et partir",
    "Lui prendre ses chaussures",
    "Sauter par-dessus"
   ],
   "explFaux": [
    "« Rire et partir » ne convient pas ici. La bonne réponse est « L’aider à se relever ».",
    "« Lui prendre ses chaussures » ne convient pas ici. La bonne réponse est « L’aider à se relever ».",
    "Dangereux. La bonne réponse est « L’aider à se relever »."
   ],
   "orale": "C’est l’esprit sportif.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-020",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que lace-t-on avant de jouer ?",
   "bonne": "Ses chaussures",
   "faux": [
    "Le filet du voisin",
    "Ses cheveux avec le ballon",
    "Les gradins"
   ],
   "explFaux": [
    "« Le filet du voisin » ne convient pas ici. La bonne réponse est « Ses chaussures ».",
    "« Ses cheveux avec le ballon » ne convient pas ici. La bonne réponse est « Ses chaussures ».",
    "« Les gradins » ne convient pas ici. La bonne réponse est « Ses chaussures »."
   ],
   "orale": "On évite de trébucher.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-021",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel film de 1996 mêle Jordan et dessins animés ?",
   "bonne": "Space Jam",
   "faux": [
    "Coach Carter",
    "Air Bud",
    "Hoop Dreams"
   ],
   "explFaux": [
    "Film d’entraîneur. La bonne réponse est « Space Jam ».",
    "Un chien. La bonne réponse est « Space Jam ».",
    "Documentaire. La bonne réponse est « Space Jam »."
   ],
   "orale": "Une partie contre des extraterrestres.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-022",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel film met en scène un chien qui joue au basket ?",
   "bonne": "Air Bud",
   "faux": [
    "Beethoven",
    "Lassie",
    "Belle"
   ],
   "explFaux": [
    "Saint-bernard sans basket.",
    "Colley. La bonne réponse est « Air Bud ».",
    "« Belle » ne convient pas ici. La bonne réponse est « Air Bud »."
   ],
   "orale": "Un golden retriever doué.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-023",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle troupe fait des tours spectaculaires ?",
   "bonne": "Les Harlem Globetrotters",
   "faux": [
    "Les Daft Punk",
    "Les Power Rangers",
    "Les Bratisla Boys"
   ],
   "explFaux": [
    "« Les Daft Punk » renvoie plutôt à la musique. La bonne réponse est « Les Harlem Globetrotters ».",
    "Série. La bonne réponse est « Les Harlem Globetrotters ».",
    "Chanson comique. La bonne réponse est « Les Harlem Globetrotters »."
   ],
   "orale": "Basket et humour.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-024",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Comment dit-on en jargon un tir manqué qui ne touche rien ?",
   "bonne": "Airball",
   "faux": [
    "Swish",
    "Alley-oop",
    "Assist"
   ],
   "explFaux": [
    "Panier propre. La bonne réponse est « Airball ».",
    "Passe-dunk. La bonne réponse est « Airball ».",
    "Passe décisive. La bonne réponse est « Airball »."
   ],
   "orale": "Le public le souligne.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-025",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que veut dire « swish » ?",
   "bonne": "Panier sans toucher le cercle",
   "faux": [
    "Tir raté",
    "Faute",
    "Changement"
   ],
   "explFaux": [
    "« Tir raté » ne convient pas ici. La bonne réponse est « Panier sans toucher le cercle ».",
    "« Faute » ne convient pas ici. La bonne réponse est « Panier sans toucher le cercle ».",
    "« Changement » ne convient pas ici. La bonne réponse est « Panier sans toucher le cercle »."
   ],
   "orale": "On entend le filet.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-026",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un « alley-oop » ?",
   "bonne": "Une passe en l’air conclue en plein vol",
   "faux": [
    "Un dribble bas",
    "Un tir assis",
    "Une défense"
   ],
   "explFaux": [
    "« Un dribble bas » ne convient pas ici. La bonne réponse est « Une passe en l’air conclue en plein vol ».",
    "« Un tir assis » ne convient pas ici. La bonne réponse est « Une passe en l’air conclue en plein vol ».",
    "« Une défense » ne convient pas ici. La bonne réponse est « Une passe en l’air conclue en plein vol »."
   ],
   "orale": "Deux joueurs coordonnés.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-027",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que signifie « MVP » ?",
   "bonne": "Meilleur joueur",
   "faux": [
    "Maillot très propre",
    "Match très prolongé",
    "Meilleur vendeur de popcorn"
   ],
   "explFaux": [
    "« Maillot très propre » ne convient pas ici. La bonne réponse est « Meilleur joueur ».",
    "« Match très prolongé » ne convient pas ici. La bonne réponse est « Meilleur joueur ».",
    "« Meilleur vendeur de popcorn » ne convient pas ici. La bonne réponse est « Meilleur joueur »."
   ],
   "orale": "Most Valuable Player.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-028",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Que veut dire « coast to coast » ?",
   "bonne": "Traverser tout le terrain avec le ballon",
   "faux": [
    "Jouer à la mer",
    "Voyager en bateau",
    "Changer de club"
   ],
   "explFaux": [
    "« Jouer à la mer » ne convient pas ici. La bonne réponse est « Traverser tout le terrain avec le ballon ».",
    "« Voyager en bateau » ne convient pas ici. La bonne réponse est « Traverser tout le terrain avec le ballon ».",
    "« Changer de club » ne convient pas ici. La bonne réponse est « Traverser tout le terrain avec le ballon »."
   ],
   "orale": "D’un panier à l’autre.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-029",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle marque a lancé les Air Jordan ?",
   "bonne": "Nike",
   "faux": [
    "Adidas",
    "Puma",
    "Reebok"
   ],
   "explFaux": [
    "« Adidas » ne convient pas ici. La bonne réponse est « Nike ».",
    "« Puma » ne convient pas ici. La bonne réponse est « Nike ».",
    "« Reebok » ne convient pas ici. La bonne réponse est « Nike »."
   ],
   "orale": "En 1985.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-030",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle chaussure en toile à étoile est célèbre ?",
   "bonne": "La Converse",
   "faux": [
    "La Birkenstock",
    "La Crocs",
    "La Dr. Martens"
   ],
   "explFaux": [
    "Sandale. La bonne réponse est « La Converse ».",
    "Sabot plastique. La bonne réponse est « La Converse ».",
    "Botte. La bonne réponse est « La Converse »."
   ],
   "orale": "Née pour le sport.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-031",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel jeu vidéo annuel est consacré à la NBA ?",
   "bonne": "NBA 2K",
   "faux": [
    "Mario Kart",
    "Gran Turismo",
    "Minecraft"
   ],
   "explFaux": [
    "Course. La bonne réponse est « NBA 2K ».",
    "Course. La bonne réponse est « NBA 2K ».",
    "Construction. La bonne réponse est « NBA 2K »."
   ],
   "orale": "Très populaire.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-032",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’un « ankle breaker » ?",
   "bonne": "Un dribble qui déséquilibre fortement",
   "faux": [
    "Une blessure volontaire",
    "Une chaussure lourde",
    "Un tir de loin"
   ],
   "explFaux": [
    "« Une blessure volontaire » ne convient pas ici. La bonne réponse est « Un dribble qui déséquilibre fortement ».",
    "« Une chaussure lourde » ne convient pas ici. La bonne réponse est « Un dribble qui déséquilibre fortement ».",
    "« Un tir de loin » ne convient pas ici. La bonne réponse est « Un dribble qui déséquilibre fortement »."
   ],
   "orale": "C’est une image.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-033",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel mot désigne une passe décisive ?",
   "bonne": "Assist",
   "faux": [
    "Block",
    "Steal",
    "Rebound"
   ],
   "explFaux": [
    "Contre. La bonne réponse est « Assist ».",
    "Interception. La bonne réponse est « Assist ».",
    "Rebond. La bonne réponse est « Assist »."
   ],
   "orale": "Elle mène au panier.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-034",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que veut dire « block » ?",
   "bonne": "Un contre",
   "faux": [
    "Une passe",
    "Un tir",
    "Un dribble"
   ],
   "explFaux": [
    "Assist. La bonne réponse est « Un contre ».",
    "Shot. La bonne réponse est « Un contre ».",
    "Dribble. La bonne réponse est « Un contre »."
   ],
   "orale": "On stoppe un tir.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-035",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que veut dire « steal » ?",
   "bonne": "Une interception",
   "faux": [
    "Un rebond",
    "Une faute",
    "Un dunk"
   ],
   "explFaux": [
    "Rebound. La bonne réponse est « Une interception ».",
    "Foul. La bonne réponse est « Une interception ».",
    "Dunk. La bonne réponse est « Une interception »."
   ],
   "orale": "On vole le ballon.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-036",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que le « streetball » ?",
   "bonne": "Le basket de rue",
   "faux": [
    "Le football sur plage",
    "Le tennis en salle",
    "La course en ville"
   ],
   "explFaux": [
    "« Le football sur plage » ne convient pas ici. La bonne réponse est « Le basket de rue ».",
    "« Le tennis en salle » ne convient pas ici. La bonne réponse est « Le basket de rue ».",
    "« La course en ville » ne convient pas ici. La bonne réponse est « Le basket de rue »."
   ],
   "orale": "Style libre.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-037",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle musique est souvent liée au streetball ?",
   "bonne": "Le hip-hop",
   "faux": [
    "La valse",
    "Le chant grégorien",
    "La polka"
   ],
   "explFaux": [
    "« La valse » ne convient pas ici. La bonne réponse est « Le hip-hop ».",
    "« Le chant grégorien » ne convient pas ici. La bonne réponse est « Le hip-hop ».",
    "« La polka » ne convient pas ici. La bonne réponse est « Le hip-hop »."
   ],
   "orale": "Culture urbaine.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-038",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel manga célèbre raconte une équipe de lycée de basket ?",
   "bonne": "Slam Dunk",
   "faux": [
    "Captain Tsubasa",
    "Naruto",
    "Haikyu!!"
   ],
   "explFaux": [
    "« Captain Tsubasa » renvoie plutôt au football. La bonne réponse est « Slam Dunk ».",
    "Ninjas. La bonne réponse est « Slam Dunk ».",
    "« Haikyu!! » renvoie plutôt au volley. La bonne réponse est « Slam Dunk »."
   ],
   "orale": "De Takehiko Inoue.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-039",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que désigne un « rookie » ?",
   "bonne": "Un débutant dans la ligue",
   "faux": [
    "Un arbitre",
    "Un vétéran",
    "Un supporter"
   ],
   "explFaux": [
    "« Un arbitre » ne convient pas ici. La bonne réponse est « Un débutant dans la ligue ».",
    "« Un vétéran » ne convient pas ici. La bonne réponse est « Un débutant dans la ligue ».",
    "« Un supporter » ne convient pas ici. La bonne réponse est « Un débutant dans la ligue »."
   ],
   "orale": "Première saison.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-040",
   "theme": "TH_BAS_CUL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que veut dire « playoffs » ?",
   "bonne": "La phase finale à élimination",
   "faux": [
    "La récréation",
    "Les matchs amicaux",
    "Les essais de maillots"
   ],
   "explFaux": [
    "« La récréation » ne convient pas ici. La bonne réponse est « La phase finale à élimination ».",
    "« Les matchs amicaux » ne convient pas ici. La bonne réponse est « La phase finale à élimination ».",
    "« Les essais de maillots » ne convient pas ici. La bonne réponse est « La phase finale à élimination »."
   ],
   "orale": "Elle désigne le champion.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-041",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film avec Samuel L. Jackson montre un coach exigeant ?",
   "bonne": "Coach Carter",
   "faux": [
    "Glory Road",
    "He Got Game",
    "Blue Chips"
   ],
   "explFaux": [
    "Josh Lucas. La bonne réponse est « Coach Carter ».",
    "Denzel Washington. La bonne réponse est « Coach Carter ».",
    "Nick Nolte. La bonne réponse est « Coach Carter »."
   ],
   "orale": "Inspiré d’une histoire vraie.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-042",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel film de Spike Lee avec Ray Allen sort en 1998 ?",
   "bonne": "He Got Game",
   "faux": [
    "Do the Right Thing",
    "Malcolm X",
    "Inside Man"
   ],
   "explFaux": [
    "Pas de basket central.",
    "Biopic. La bonne réponse est « He Got Game ».",
    "Braquage. La bonne réponse est « He Got Game »."
   ],
   "orale": "Allen joue un jeune espoir.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-043",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film de 1992 oppose deux joueurs de rue ?",
   "bonne": "Les blancs ne savent pas sauter",
   "faux": [
    "Space Jam",
    "Coach Carter",
    "Semi-Pro"
   ],
   "explFaux": [
    "1996. La bonne réponse est « Les blancs ne savent pas sauter ».",
    "2005. La bonne réponse est « Les blancs ne savent pas sauter ».",
    "2008. La bonne réponse est « Les blancs ne savent pas sauter »."
   ],
   "orale": "Avec Wesley Snipes et Woody Harrelson.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-044",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle série documentaire de 2020 revient sur les Bulls ?",
   "bonne": "The Last Dance",
   "faux": [
    "Drive to Survive",
    "Break Point",
    "Sunderland ’Til I Die"
   ],
   "explFaux": [
    "F1. La bonne réponse est « The Last Dance ».",
    "« Break Point » renvoie plutôt au tennis. La bonne réponse est « The Last Dance ».",
    "« Sunderland ’Til I Die » renvoie plutôt au football. La bonne réponse est « The Last Dance »."
   ],
   "orale": "La dernière saison de 1998.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-045",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel film de 2022 Adam Sandler joue-t-il un recruteur NBA ?",
   "bonne": "Le Haut du panier",
   "faux": [
    "Uncut Gems",
    "Waterboy",
    "Click"
   ],
   "explFaux": [
    "Il y joue un bijoutier.",
    "Il traite de football américain.",
    "C’est une comédie fantastique."
   ],
   "orale": "Juancho Hernangómez y tient un rôle.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-046",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film de 2023 raconte la signature des Air Jordan ?",
   "bonne": "Air",
   "faux": [
    "Ford v Ferrari",
    "Joy",
    "Le Fondateur"
   ],
   "explFaux": [
    "Course auto. La bonne réponse est « Air ».",
    "Inventrice. La bonne réponse est « Air ».",
    "McDonald’s. La bonne réponse est « Air »."
   ],
   "orale": "Avec Matt Damon.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-047",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle série des années 1990 montre Will Smith jouer au basket ?",
   "bonne": "Le Prince de Bel-Air",
   "faux": [
    "Friends",
    "X-Files",
    "Urgences"
   ],
   "explFaux": [
    "« Friends » ne convient pas ici. La bonne réponse est « Le Prince de Bel-Air ».",
    "« X-Files » ne convient pas ici. La bonne réponse est « Le Prince de Bel-Air ».",
    "« Urgences » ne convient pas ici. La bonne réponse est « Le Prince de Bel-Air »."
   ],
   "orale": "Ses tirs sont célèbres.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-048",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel magazine français historique est consacré au basket : Maxi… ?",
   "bonne": "Basket",
   "faux": [
    "Foot",
    "Vélo",
    "Tennis"
   ],
   "explFaux": [
    "« Foot » ne convient pas ici. La bonne réponse est « Basket ».",
    "« Vélo » ne convient pas ici. La bonne réponse est « Basket ».",
    "« Tennis » ne convient pas ici. La bonne réponse est « Basket »."
   ],
   "orale": "Une référence.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-049",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qu’appelle-t-on un « poster » en argot ?",
   "bonne": "Un dunk par-dessus un adversaire",
   "faux": [
    "Une affiche de match",
    "Un tir manqué",
    "Un banc"
   ],
   "explFaux": [
    "Sens littéral. La bonne réponse est « Un dunk par-dessus un adversaire ».",
    "« Un tir manqué » ne convient pas ici. La bonne réponse est « Un dunk par-dessus un adversaire ».",
    "« Un banc » ne convient pas ici. La bonne réponse est « Un dunk par-dessus un adversaire »."
   ],
   "orale": "Le défenseur finit « sur l’affiche ».",
   "detail": ""
  },
  {
   "id": "BAS-CUL-050",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Que désigne « GOAT » ?",
   "bonne": "Le plus grand de tous les temps",
   "faux": [
    "Un débutant",
    "Une chèvre mascotte",
    "Un tir raté"
   ],
   "explFaux": [
    "« Un débutant » ne convient pas ici. La bonne réponse est « Le plus grand de tous les temps ».",
    "Jeu de mots. La bonne réponse est « Le plus grand de tous les temps ».",
    "« Un tir raté » ne convient pas ici. La bonne réponse est « Le plus grand de tous les temps »."
   ],
   "orale": "Greatest Of All Time.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-051",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que le « trash talk » ?",
   "bonne": "Provoquer verbalement l’adversaire",
   "faux": [
    "Trier les déchets",
    "Parler à l’arbitre poliment",
    "Chanter l’hymne"
   ],
   "explFaux": [
    "« Trier les déchets » ne convient pas ici. La bonne réponse est « Provoquer verbalement l’adversaire ».",
    "« Parler à l’arbitre poliment » ne convient pas ici. La bonne réponse est « Provoquer verbalement l’adversaire ».",
    "« Chanter l’hymne » ne convient pas ici. La bonne réponse est « Provoquer verbalement l’adversaire »."
   ],
   "orale": "Une guerre psychologique.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-052",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel événement du All-Star Weekend oppose les dunkeurs ?",
   "bonne": "Le Slam Dunk Contest",
   "faux": [
    "Le Skills de tennis",
    "La draft",
    "La NBA Cup"
   ],
   "explFaux": [
    "« Le Skills de tennis » ne convient pas ici. La bonne réponse est « Le Slam Dunk Contest ».",
    "Recrutement. La bonne réponse est « Le Slam Dunk Contest ».",
    "Tournoi. La bonne réponse est « Le Slam Dunk Contest »."
   ],
   "orale": "Spectacle garanti.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-053",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel artiste canadien est ambassadeur des Raptors ?",
   "bonne": "Drake",
   "faux": [
    "Justin Bieber",
    "The Weeknd",
    "Céline Dion"
   ],
   "explFaux": [
    "« Justin Bieber » ne convient pas ici. La bonne réponse est « Drake ».",
    "« The Weeknd » ne convient pas ici. La bonne réponse est « Drake ».",
    "« Céline Dion » ne convient pas ici. La bonne réponse est « Drake »."
   ],
   "orale": "Présent au bord du terrain.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-054",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel cinéaste est un célèbre fan des Knicks ?",
   "bonne": "Spike Lee",
   "faux": [
    "Steven Spielberg",
    "James Cameron",
    "Christopher Nolan"
   ],
   "explFaux": [
    "« Steven Spielberg » ne convient pas ici. La bonne réponse est « Spike Lee ».",
    "« James Cameron » ne convient pas ici. La bonne réponse est « Spike Lee ».",
    "« Christopher Nolan » ne convient pas ici. La bonne réponse est « Spike Lee »."
   ],
   "orale": "Toujours au Garden.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-055",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel acteur est un célèbre fan des Lakers ?",
   "bonne": "Jack Nicholson",
   "faux": [
    "Tom Cruise",
    "Brad Pitt",
    "Johnny Depp"
   ],
   "explFaux": [
    "« Tom Cruise » ne convient pas ici. La bonne réponse est « Jack Nicholson ».",
    "« Brad Pitt » ne convient pas ici. La bonne réponse est « Jack Nicholson ».",
    "« Johnny Depp » ne convient pas ici. La bonne réponse est « Jack Nicholson »."
   ],
   "orale": "Au premier rang.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-056",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment surnomme-t-on le Madison Square Garden ?",
   "bonne": "La Mecque du basket",
   "faux": [
    "Le Temple du golf",
    "La Bonbonnière",
    "Le Chaudron"
   ],
   "explFaux": [
    "« Le Temple du golf » ne convient pas ici. La bonne réponse est « La Mecque du basket ».",
    "« La Bonbonnière » ne convient pas ici. La bonne réponse est « La Mecque du basket ».",
    "Saint-Étienne football."
   ],
   "orale": "Salle mythique.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-057",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Que veut dire « sixième homme » ?",
   "bonne": "Le premier remplaçant majeur",
   "faux": [
    "Un sixième joueur sur le terrain",
    "L’arbitre",
    "La mascotte"
   ],
   "explFaux": [
    "Interdit. La bonne réponse est « Le premier remplaçant majeur ».",
    "« L’arbitre » ne convient pas ici. La bonne réponse est « Le premier remplaçant majeur ».",
    "« La mascotte » ne convient pas ici. La bonne réponse est « Le premier remplaçant majeur »."
   ],
   "orale": "Il change le match.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-058",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Que désigne « triple-double » ?",
   "bonne": "Dix ou plus dans trois statistiques",
   "faux": [
    "Trois paniers à deux points",
    "Trois fautes",
    "Deux prolongations"
   ],
   "explFaux": [
    "« Trois paniers à deux points » ne convient pas ici. La bonne réponse est « Dix ou plus dans trois statistiques ».",
    "« Trois fautes » ne convient pas ici. La bonne réponse est « Dix ou plus dans trois statistiques ».",
    "« Deux prolongations » ne convient pas ici. La bonne réponse est « Dix ou plus dans trois statistiques »."
   ],
   "orale": "Points, rebonds, passes par exemple.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-059",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel nom porte la danse ou célébration des doigts « trois » ?",
   "bonne": "Le signe du tir à 3 points",
   "faux": [
    "Le salut militaire",
    "La hola",
    "Le haka"
   ],
   "explFaux": [
    "« Le salut militaire » ne convient pas ici. La bonne réponse est « Le signe du tir à 3 points ».",
    "Vague du public. La bonne réponse est « Le signe du tir à 3 points ».",
    "« Le haka » renvoie plutôt au rugby. La bonne réponse est « Le signe du tir à 3 points »."
   ],
   "orale": "Trois doigts levés.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-060",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle chanson de stade typique est scandée en NBA ?",
   "bonne": "« Defense ! »",
   "faux": [
    "« Allez l’OM »",
    "« Olé » de corrida uniquement",
    "« Joyeux anniversaire »"
   ],
   "explFaux": [
    "« « Allez l’OM » » renvoie plutôt au football. La bonne réponse est « Defense ! ».",
    "« « Olé » de corrida uniquement » ne convient pas ici. La bonne réponse est « Defense ! ».",
    "« « Joyeux anniversaire » » ne convient pas ici. La bonne réponse est « Defense ! »."
   ],
   "orale": "Le public pousse à défendre.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-061",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel documentaire de 1994 suit deux espoirs de Chicago ?",
   "bonne": "Hoop Dreams",
   "faux": [
    "The Last Dance",
    "Hoosiers",
    "Rebound"
   ],
   "explFaux": [
    "2020. La bonne réponse est « Hoop Dreams ».",
    "Fiction. La bonne réponse est « Hoop Dreams ».",
    "Fiction. La bonne réponse est « Hoop Dreams »."
   ],
   "orale": "Très salué.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-062",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel film de 1986 avec Gene Hackman est un classique ?",
   "bonne": "Hoosiers",
   "faux": [
    "Glory Road",
    "Blue Chips",
    "Love and Basketball"
   ],
   "explFaux": [
    "2006. La bonne réponse est « Hoosiers ».",
    "1994. La bonne réponse est « Hoosiers ».",
    "2000. La bonne réponse est « Hoosiers »."
   ],
   "orale": "Une petite équipe de l’Indiana.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-063",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film de 2000 mêle romance et basket ?",
   "bonne": "Love and Basketball",
   "faux": [
    "Titanic",
    "Coyote Girls",
    "Gladiator"
   ],
   "explFaux": [
    "« Titanic » ne convient pas ici. La bonne réponse est « Love and Basketball ».",
    "« Coyote Girls » ne convient pas ici. La bonne réponse est « Love and Basketball ».",
    "« Gladiator » ne convient pas ici. La bonne réponse est « Love and Basketball »."
   ],
   "orale": "De Gina Prince-Bythewood.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-064",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel film raconte Texas Western en 1966 ?",
   "bonne": "Glory Road",
   "faux": [
    "Coach Carter",
    "Remember the Titans",
    "The Way Back"
   ],
   "explFaux": [
    "« Coach Carter » ne convient pas ici. La bonne réponse est « Glory Road ».",
    "Football américain. La bonne réponse est « Glory Road ».",
    "« The Way Back » ne convient pas ici. La bonne réponse est « Glory Road »."
   ],
   "orale": "Un cinq majeur noir champion.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-065",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel jeu d’arcade « NBA… » est célèbre depuis 1993 ?",
   "bonne": "Jam",
   "faux": [
    "Kart",
    "Fighter",
    "Racer"
   ],
   "explFaux": [
    "« Kart » ne convient pas ici. La bonne réponse est « Jam ».",
    "« Fighter » ne convient pas ici. La bonne réponse est « Jam ».",
    "« Racer » ne convient pas ici. La bonne réponse est « Jam »."
   ],
   "orale": "Avec « He’s on fire ».",
   "detail": ""
  },
  {
   "id": "BAS-CUL-066",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel chanteur-rappeur fut copropriétaire des Nets ?",
   "bonne": "Jay-Z",
   "faux": [
    "Eminem",
    "Kanye West",
    "Snoop Dogg"
   ],
   "explFaux": [
    "« Eminem » ne convient pas ici. La bonne réponse est « Jay-Z ».",
    "« Kanye West » ne convient pas ici. La bonne réponse est « Jay-Z ».",
    "« Snoop Dogg » ne convient pas ici. La bonne réponse est « Jay-Z »."
   ],
   "orale": "Lors du passage à Brooklyn.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-067",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle tournée de streetball filma des dribbles fous ?",
   "bonne": "AND1 Mixtape",
   "faux": [
    "Lollapalooza",
    "Holiday on Ice",
    "X Factor"
   ],
   "explFaux": [
    "« Lollapalooza » renvoie plutôt à la musique. La bonne réponse est « AND1 Mixtape ».",
    "Glace. La bonne réponse est « AND1 Mixtape ».",
    "Télé-crochet. La bonne réponse est « AND1 Mixtape »."
   ],
   "orale": "Culte dans les années 2000.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-068",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel terrain de Harlem est légendaire ?",
   "bonne": "Rucker Park",
   "faux": [
    "Central Perk",
    "Times Square",
    "Coney Island Rodeo"
   ],
   "explFaux": [
    "Café de série. La bonne réponse est « Rucker Park ».",
    "Place. La bonne réponse est « Rucker Park ».",
    "« Coney Island Rodeo » ne convient pas ici. La bonne réponse est « Rucker Park »."
   ],
   "orale": "Haut lieu du streetball.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-069",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel tournoi de rue parisien est célèbre : le… ?",
   "bonne": "Quai 54",
   "faux": [
    "36 quai des Orfèvres",
    "Paris-Roubaix",
    "Marathon de Paris"
   ],
   "explFaux": [
    "Police. La bonne réponse est « Quai 54 ».",
    "« Paris-Roubaix » renvoie plutôt au cyclisme. La bonne réponse est « Quai 54 ».",
    "Course. La bonne réponse est « Quai 54 »."
   ],
   "orale": "Créé au début des années 2000.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-070",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que le « tanking » ?",
   "bonne": "Perdre volontairement pour mieux drafter",
   "faux": [
    "Jouer en blindé",
    "Boire avant le match",
    "Dunker fort"
   ],
   "explFaux": [
    "Image. La bonne réponse est « Perdre volontairement pour mieux drafter ».",
    "« Boire avant le match » ne convient pas ici. La bonne réponse est « Perdre volontairement pour mieux drafter ».",
    "« Dunker fort » ne convient pas ici. La bonne réponse est « Perdre volontairement pour mieux drafter »."
   ],
   "orale": "Pratique critiquée.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-071",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que désigne « load management » ?",
   "bonne": "Reposer un joueur pour le préserver",
   "faux": [
    "Porter les valises",
    "Charger un ballon",
    "Gérer la billetterie"
   ],
   "explFaux": [
    "« Porter les valises » ne convient pas ici. La bonne réponse est « Reposer un joueur pour le préserver ».",
    "« Charger un ballon » ne convient pas ici. La bonne réponse est « Reposer un joueur pour le préserver ».",
    "« Gérer la billetterie » ne convient pas ici. La bonne réponse est « Reposer un joueur pour le préserver »."
   ],
   "orale": "Il fait débat.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-072",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Que signifie « clutch » ?",
   "bonne": "Décisif sous pression",
   "faux": [
    "Maladroit",
    "Blessé",
    "Remplaçant"
   ],
   "explFaux": [
    "C’est « brick ». La bonne réponse est « Décisif sous pression ».",
    "Injured. La bonne réponse est « Décisif sous pression ».",
    "Bench. La bonne réponse est « Décisif sous pression »."
   ],
   "orale": "Fin de match.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-073",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qu’appelle-t-on une « brique » ?",
   "bonne": "Un tir très raté",
   "faux": [
    "Un dunk",
    "Un gros joueur",
    "Un contre"
   ],
   "explFaux": [
    "« Un dunk » ne convient pas ici. La bonne réponse est « Un tir très raté ».",
    "« Un gros joueur » ne convient pas ici. La bonne réponse est « Un tir très raté ».",
    "« Un contre » ne convient pas ici. La bonne réponse est « Un tir très raté »."
   ],
   "orale": "Le ballon cogne fort.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-074",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que veut dire « handle » ?",
   "bonne": "La qualité de dribble",
   "faux": [
    "La poignée du panier",
    "La taille",
    "La détente"
   ],
   "explFaux": [
    "« La poignée du panier » ne convient pas ici. La bonne réponse est « La qualité de dribble ».",
    "Height. La bonne réponse est « La qualité de dribble ».",
    "Vertical. La bonne réponse est « La qualité de dribble »."
   ],
   "orale": "Maîtrise du ballon.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-075",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que veut dire « pick and roll » ?",
   "bonne": "Écran puis déplacement vers le panier",
   "faux": [
    "Choisir une musique",
    "Rouler par terre",
    "Une faute"
   ],
   "explFaux": [
    "« Choisir une musique » ne convient pas ici. La bonne réponse est « Écran puis déplacement vers le panier ».",
    "« Rouler par terre » ne convient pas ici. La bonne réponse est « Écran puis déplacement vers le panier ».",
    "« Une faute » ne convient pas ici. La bonne réponse est « Écran puis déplacement vers le panier »."
   ],
   "orale": "Action à deux.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-076",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quel surnom a la caméra du public qui fait s’embrasser ?",
   "bonne": "La Kiss Cam",
   "faux": [
    "La Dunk Cam",
    "La GoPro",
    "La VAR"
   ],
   "explFaux": [
    "« La Dunk Cam » ne convient pas ici. La bonne réponse est « La Kiss Cam ».",
    "Marque. La bonne réponse est « La Kiss Cam ».",
    "Arbitrage. La bonne réponse est « La Kiss Cam »."
   ],
   "orale": "Animation de salle.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-077",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel livre de Kobe Bryant évoque son état d’esprit : The Mamba… ?",
   "bonne": "Mentality",
   "faux": [
    "Story",
    "Diet",
    "Code"
   ],
   "explFaux": [
    "« Story » ne convient pas ici. La bonne réponse est « Mentality ».",
    "« Diet » ne convient pas ici. La bonne réponse est « Mentality ».",
    "« Code » ne convient pas ici. La bonne réponse est « Mentality »."
   ],
   "orale": "Publié en 2018.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-078",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel court métrage de Kobe a gagné un Oscar ?",
   "bonne": "Dear Basketball",
   "faux": [
    "Hair Love",
    "Piper",
    "Feast"
   ],
   "explFaux": [
    "2020. La bonne réponse est « Dear Basketball ».",
    "2017. La bonne réponse est « Dear Basketball ».",
    "2015. La bonne réponse est « Dear Basketball »."
   ],
   "orale": "En 2018.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-079",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle marque de chaussures a lancé la ligne « Curry » ?",
   "bonne": "Under Armour",
   "faux": [
    "Nike",
    "New Balance",
    "Li-Ning"
   ],
   "explFaux": [
    "Jordan. La bonne réponse est « Under Armour ».",
    "« New Balance » ne convient pas ici. La bonne réponse est « Under Armour ».",
    "Wade. La bonne réponse est « Under Armour »."
   ],
   "orale": "La ligne a marqué les années 2010.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-080",
   "theme": "TH_BAS_CUL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on une feinte suivie d’un tir en reculant ?",
   "bonne": "Un step-back",
   "faux": [
    "Un kick-off",
    "Un drop",
    "Un smash"
   ],
   "explFaux": [
    "C’est un coup d’envoi.",
    "C’est le rugby. La bonne réponse est « Un step-back ».",
    "C’est le volley ou le tennis."
   ],
   "orale": "Le joueur crée de l’espace.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-081",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel Français animait sur Canal+ avec un accent américain ?",
   "bonne": "George Eddy",
   "faux": [
    "Nagui",
    "Michel Denisot",
    "Pierre Sled"
   ],
   "explFaux": [
    "Jeux. La bonne réponse est « George Eddy ».",
    "Télé. La bonne réponse est « George Eddy ».",
    "« Pierre Sled » renvoie plutôt au football. La bonne réponse est « George Eddy »."
   ],
   "orale": "La voix de la NBA.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-082",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel slogan NBA des années 1990 : « I love this… » ?",
   "bonne": "Game",
   "faux": [
    "Ball",
    "Club",
    "Sport"
   ],
   "explFaux": [
    "« Ball » ne convient pas ici. La bonne réponse est « Game ».",
    "« Club » ne convient pas ici. La bonne réponse est « Game ».",
    "« Sport » ne convient pas ici. La bonne réponse est « Game »."
   ],
   "orale": "Campagne célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-083",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel slogan Gatorade invitait à imiter Jordan : « Be like… » ?",
   "bonne": "Mike",
   "faux": [
    "Larry",
    "Kobe",
    "Shaq"
   ],
   "explFaux": [
    "« Larry » ne convient pas ici. La bonne réponse est « Mike ».",
    "Trop jeune. La bonne réponse est « Mike ».",
    "« Shaq » ne convient pas ici. La bonne réponse est « Mike »."
   ],
   "orale": "1992.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-084",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel film de 1979 avec Julius Erving : « The Fish That Saved… » ?",
   "bonne": "Pittsburgh",
   "faux": [
    "Boston",
    "Paris",
    "Dallas"
   ],
   "explFaux": [
    "« Boston » ne convient pas ici. La bonne réponse est « Pittsburgh ».",
    "« Paris » ne convient pas ici. La bonne réponse est « Pittsburgh ».",
    "Série télé. La bonne réponse est « Pittsburgh »."
   ],
   "orale": "Comédie disco.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-085",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel film de 1980 Kareem Abdul-Jabbar joue-t-il un copilote ?",
   "bonne": "Y a-t-il un pilote dans l’avion ?",
   "faux": [
    "Airport 80",
    "Top Gun",
    "L’Aile ou la Cuisse"
   ],
   "explFaux": [
    "« Airport 80 » ne convient pas ici. La bonne réponse est « Y a-t-il un pilote dans l’avion ? ».",
    "1986. La bonne réponse est « Y a-t-il un pilote dans l’avion ? ».",
    "Comédie française. La bonne réponse est « Y a-t-il un pilote dans l’avion ? »."
   ],
   "orale": "Une parodie culte.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-086",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans quel film Kareem affronte-t-il Bruce Lee ?",
   "bonne": "Le Jeu de la mort",
   "faux": [
    "La Fureur du dragon",
    "Big Boss",
    "Opération Dragon"
   ],
   "explFaux": [
    "Chuck Norris. La bonne réponse est « Le Jeu de la mort ».",
    "« Big Boss » ne convient pas ici. La bonne réponse est « Le Jeu de la mort ».",
    "« Opération Dragon » ne convient pas ici. La bonne réponse est « Le Jeu de la mort »."
   ],
   "orale": "Combat célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-087",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel film de 1996 avec Whoopi Goldberg montre une femme coach des Knicks ?",
   "bonne": "Eddie",
   "faux": [
    "Sister Act",
    "Ghost",
    "Jumpin’ Jack Flash"
   ],
   "explFaux": [
    "Chorale. La bonne réponse est « Eddie ».",
    "Fantôme. La bonne réponse est « Eddie ».",
    "Espionnage. La bonne réponse est « Eddie »."
   ],
   "orale": "Comédie sportive.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-088",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel mot désigne les baskets devenues objets de collection ?",
   "bonne": "Sneakers",
   "faux": [
    "Sabots",
    "Mocassins",
    "Escarpins"
   ],
   "explFaux": [
    "« Sabots » ne convient pas ici. La bonne réponse est « Sneakers ».",
    "« Mocassins » ne convient pas ici. La bonne réponse est « Sneakers ».",
    "« Escarpins » ne convient pas ici. La bonne réponse est « Sneakers »."
   ],
   "orale": "Les « sneakerheads ».",
   "detail": ""
  },
  {
   "id": "BAS-CUL-089",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle marque au logo trois bandes chaussa de nombreux joueurs ?",
   "bonne": "Adidas",
   "faux": [
    "Nike",
    "Puma",
    "Asics"
   ],
   "explFaux": [
    "Virgule. La bonne réponse est « Adidas ».",
    "Félin. La bonne réponse est « Adidas ».",
    "Japonaise. La bonne réponse est « Adidas »."
   ],
   "orale": "La Superstar.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-090",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel modèle Adidas à bout coquillage vient du basket ?",
   "bonne": "La Superstar",
   "faux": [
    "La Stan Smith",
    "La Gazelle",
    "La Samba"
   ],
   "explFaux": [
    "« La Stan Smith » renvoie plutôt au tennis. La bonne réponse est « La Superstar ».",
    "Entraînement. La bonne réponse est « La Superstar ».",
    "« La Samba » renvoie plutôt au football. La bonne réponse est « La Superstar »."
   ],
   "orale": "Adoptée par le hip-hop.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-091",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel groupe de rap chanta « My Adidas » ?",
   "bonne": "Run-DMC",
   "faux": [
    "IAM",
    "NTM",
    "Public Enemy"
   ],
   "explFaux": [
    "Français. La bonne réponse est « Run-DMC ».",
    "Français. La bonne réponse est « Run-DMC ».",
    "« Public Enemy » ne convient pas ici. La bonne réponse est « Run-DMC »."
   ],
   "orale": "En 1986.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-092",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel modèle Reebok à pompe marqua les années 1990 ?",
   "bonne": "La Pump",
   "faux": [
    "La Turbo",
    "La Spring",
    "La Jet"
   ],
   "explFaux": [
    "« La Turbo » ne convient pas ici. La bonne réponse est « La Pump ».",
    "« La Spring » ne convient pas ici. La bonne réponse est « La Pump ».",
    "« La Jet » ne convient pas ici. La bonne réponse est « La Pump »."
   ],
   "orale": "On gonflait la languette.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-093",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel joueur gonflait sa Reebok au concours de dunks 1991 ?",
   "bonne": "Dee Brown",
   "faux": [
    "Spud Webb",
    "Kenny Walker",
    "Harold Miner"
   ],
   "explFaux": [
    "1986. La bonne réponse est « Dee Brown ».",
    "1989. La bonne réponse est « Dee Brown ».",
    "1993. La bonne réponse est « Dee Brown »."
   ],
   "orale": "Geste resté célèbre.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-094",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel trophée couronne le meilleur joueur des finales NBA ?",
   "bonne": "Bill Russell",
   "faux": [
    "Ballon d’or",
    "Palme d’or",
    "Maurice-Richard"
   ],
   "explFaux": [
    "« Ballon d’or » renvoie plutôt au football. La bonne réponse est « Bill Russell ».",
    "Cinéma. La bonne réponse est « Bill Russell ».",
    "Hockey. La bonne réponse est « Bill Russell »."
   ],
   "orale": "Nommé en hommage.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-095",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Où se trouve le Hall of Fame Naismith ?",
   "bonne": "Springfield",
   "faux": [
    "Chicago",
    "Boston",
    "Las Vegas"
   ],
   "explFaux": [
    "« Chicago » ne convient pas ici. La bonne réponse est « Springfield ».",
    "« Boston » ne convient pas ici. La bonne réponse est « Springfield ».",
    "« Las Vegas » ne convient pas ici. La bonne réponse est « Springfield »."
   ],
   "orale": "Ville de naissance du jeu.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-096",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle est la devise en argot « ball is… » ?",
   "bonne": "Life",
   "faux": [
    "Red",
    "Over",
    "Cold"
   ],
   "explFaux": [
    "« Red » ne convient pas ici. La bonne réponse est « Life ».",
    "« Over » ne convient pas ici. La bonne réponse est « Life ».",
    "« Cold » ne convient pas ici. La bonne réponse est « Life »."
   ],
   "orale": "La passion résumée.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-097",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel geste rituel Jordan faisait-il en attaquant ?",
   "bonne": "Tirer la langue",
   "faux": [
    "Siffler",
    "Saluer militairement",
    "Fermer un œil toujours"
   ],
   "explFaux": [
    "« Siffler » ne convient pas ici. La bonne réponse est « Tirer la langue ».",
    "« Saluer militairement » ne convient pas ici. La bonne réponse est « Tirer la langue ».",
    "« Fermer un œil toujours » ne convient pas ici. La bonne réponse est « Tirer la langue »."
   ],
   "orale": "Son image de marque.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-098",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel rituel LeBron faisait-il avant les matchs ?",
   "bonne": "Lancer de la poudre en l’air",
   "faux": [
    "Jeter son maillot",
    "Embrasser l’arbitre",
    "Faire une roue"
   ],
   "explFaux": [
    "« Jeter son maillot » ne convient pas ici. La bonne réponse est « Lancer de la poudre en l’air ».",
    "« Embrasser l’arbitre » ne convient pas ici. La bonne réponse est « Lancer de la poudre en l’air ».",
    "« Faire une roue » ne convient pas ici. La bonne réponse est « Lancer de la poudre en l’air »."
   ],
   "orale": "La poudre de craie.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-099",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel basketteur a fait un album de rap, « TP » ?",
   "bonne": "Tony Parker",
   "faux": [
    "Boris Diaw",
    "Joakim Noah",
    "Nicolas Batum"
   ],
   "explFaux": [
    "« Boris Diaw » ne convient pas ici. La bonne réponse est « Tony Parker ».",
    "« Joakim Noah » ne convient pas ici. La bonne réponse est « Tony Parker ».",
    "« Nicolas Batum » ne convient pas ici. La bonne réponse est « Tony Parker »."
   ],
   "orale": "Album sorti en 2007.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-100",
   "theme": "TH_BAS_CUL",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel mot désigne la phase finale à quatre équipes en Europe ?",
   "bonne": "Le Final Four",
   "faux": [
    "Le Grand Chelem",
    "Le Super Bowl",
    "Le Masters"
   ],
   "explFaux": [
    "C’est le tennis ou le rugby.",
    "C’est le football américain.",
    "C’est le golf. La bonne réponse est « Le Final Four »."
   ],
   "orale": "Demi-finales et finale sur un week-end.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-101",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment appelait-on les chaussures de sport en toile ?",
   "bonne": "Des tennis ou des baskets",
   "faux": [
    "Des galoches",
    "Des escarpins",
    "Des cuissardes"
   ],
   "explFaux": [
    "En bois. La bonne réponse est « Des tennis ou des baskets ».",
    "Habillées. La bonne réponse est « Des tennis ou des baskets ».",
    "Hautes bottes. La bonne réponse est « Des tennis ou des baskets »."
   ],
   "orale": "Les deux mots viennent du sport.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-102",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle troupe de basket comique faisait des tournées en France ?",
   "bonne": "Les Harlem Globetrotters",
   "faux": [
    "Les Compagnons de la chanson",
    "Les Frères Jacques",
    "Les Charlots"
   ],
   "explFaux": [
    "« Les Compagnons de la chanson » renvoie plutôt à la chanson. La bonne réponse est « Les Harlem Globetrotters ».",
    "« Les Frères Jacques » renvoie plutôt à la chanson. La bonne réponse est « Les Harlem Globetrotters ».",
    "Comiques sans basket. La bonne réponse est « Les Harlem Globetrotters »."
   ],
   "orale": "Grand spectacle familial.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-103",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel air sifflé accompagne les Globetrotters ?",
   "bonne": "Sweet Georgia Brown",
   "faux": [
    "La Vie en rose",
    "Douce France",
    "Le Beau Danube bleu"
   ],
   "explFaux": [
    "Piaf. La bonne réponse est « Sweet Georgia Brown ».",
    "Trenet. La bonne réponse est « Sweet Georgia Brown ».",
    "Strauss. La bonne réponse est « Sweet Georgia Brown »."
   ],
   "orale": "Leur musique fétiche.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-104",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Où jouaient souvent les jeunes le jeudi ?",
   "bonne": "Au patronage",
   "faux": [
    "À la Bourse",
    "Au casino",
    "À la banque"
   ],
   "explFaux": [
    "« À la Bourse » ne convient pas ici. La bonne réponse est « Au patronage ».",
    "« Au casino » ne convient pas ici. La bonne réponse est « Au patronage ».",
    "« À la banque » ne convient pas ici. La bonne réponse est « Au patronage »."
   ],
   "orale": "Jeudi sans école autrefois.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-105",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel jour n’avait-on pas classe autrefois, propice au sport ?",
   "bonne": "Le jeudi",
   "faux": [
    "Le lundi",
    "Le mardi",
    "Le vendredi"
   ],
   "explFaux": [
    "Classe. La bonne réponse est « Le jeudi ».",
    "Classe. La bonne réponse est « Le jeudi ».",
    "Classe. La bonne réponse est « Le jeudi »."
   ],
   "orale": "Remplacé par le mercredi en 1972.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-106",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel journal sportif français paraît depuis 1946 ?",
   "bonne": "L’Équipe",
   "faux": [
    "Le Figaro",
    "Libération",
    "La Croix"
   ],
   "explFaux": [
    "Généraliste. La bonne réponse est « L’Équipe ».",
    "Généraliste. La bonne réponse est « L’Équipe ».",
    "Généraliste. La bonne réponse est « L’Équipe »."
   ],
   "orale": "Il suit le basket.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-107",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel magazine sportif illustré a existé : Miroir… ?",
   "bonne": "du basket",
   "faux": [
    "des Alouettes",
    "de la mode",
    "des astres"
   ],
   "explFaux": [
    "« des Alouettes » ne convient pas ici. La bonne réponse est « du basket ».",
    "« de la mode » ne convient pas ici. La bonne réponse est « du basket ».",
    "« des astres » ne convient pas ici. La bonne réponse est « du basket »."
   ],
   "orale": "Une publication des années 1960.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-108",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment écoutait-on les résultats avant la télévision ?",
   "bonne": "À la radio",
   "faux": [
    "Sur smartphone",
    "Par satellite",
    "Sur tablette"
   ],
   "explFaux": [
    "Récent. La bonne réponse est « À la radio ».",
    "Récent. La bonne réponse est « À la radio ».",
    "Récent. La bonne réponse est « À la radio »."
   ],
   "orale": "La TSF informait.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-109",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel commentaire radio-télé s’appelait un « reportage en… » ?",
   "bonne": "direct",
   "faux": [
    "boîte",
    "bouteille",
    "papier"
   ],
   "explFaux": [
    "« boîte » ne convient pas ici. La bonne réponse est « direct ».",
    "« bouteille » ne convient pas ici. La bonne réponse est « direct ».",
    "« papier » ne convient pas ici. La bonne réponse est « direct »."
   ],
   "orale": "Vécu en même temps.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-110",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle fête de fin de saison réunissait les clubs de village ?",
   "bonne": "La kermesse",
   "faux": [
    "Le bal masqué de Venise",
    "Le Tour de France",
    "Le Salon de l’auto"
   ],
   "explFaux": [
    "« Le bal masqué de Venise » ne convient pas ici. La bonne réponse est « La kermesse ».",
    "« Le Tour de France » renvoie plutôt au cyclisme. La bonne réponse est « La kermesse ».",
    "Voitures. La bonne réponse est « La kermesse »."
   ],
   "orale": "Souvent avec des tournois.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-111",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Qui lavait souvent les maillots dans les petits clubs ?",
   "bonne": "Des bénévoles",
   "faux": [
    "Des astronautes",
    "Des ministres",
    "Des robots"
   ],
   "explFaux": [
    "« Des astronautes » ne convient pas ici. La bonne réponse est « Des bénévoles ».",
    "« Des ministres » ne convient pas ici. La bonne réponse est « Des bénévoles ».",
    "« Des robots » ne convient pas ici. La bonne réponse est « Des bénévoles »."
   ],
   "orale": "Le club vivait grâce à eux.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-112",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle tenue portait-on autrefois ?",
   "bonne": "Un short court et un maillot sans manches",
   "faux": [
    "Un costume trois pièces",
    "Une robe de bal",
    "Une armure"
   ],
   "explFaux": [
    "« Un costume trois pièces » ne convient pas ici. La bonne réponse est « Un short court et un maillot sans manches ».",
    "« Une robe de bal » ne convient pas ici. La bonne réponse est « Un short court et un maillot sans manches ».",
    "« Une armure » ne convient pas ici. La bonne réponse est « Un short court et un maillot sans manches »."
   ],
   "orale": "La mode était près du corps.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-113",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Sur quoi le coach dessine-t-il souvent ses systèmes ?",
   "bonne": "Une ardoise",
   "faux": [
    "Un tambour",
    "Une assiette",
    "Un éventail"
   ],
   "explFaux": [
    "Ce n’est pas son usage.",
    "Ce n’est pas son usage.",
    "Ce n’est pas son usage."
   ],
   "orale": "Elle sert à montrer les placements.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-114",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on la buvette du gymnase ?",
   "bonne": "La buvette",
   "faux": [
    "Le greffe",
    "La sacristie",
    "La capitainerie"
   ],
   "explFaux": [
    "Tribunal. La bonne réponse est « La buvette ».",
    "Église. La bonne réponse est « La buvette ».",
    "Port. La bonne réponse est « La buvette »."
   ],
   "orale": "On s’y retrouve.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-115",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel insigne cousait-on sur un survêtement ?",
   "bonne": "L’écusson du club",
   "faux": [
    "La Légion d’honneur d’office",
    "Le code postal",
    "La plaque d’auto"
   ],
   "explFaux": [
    "« La Légion d’honneur d’office » ne convient pas ici. La bonne réponse est « L’écusson du club ».",
    "« Le code postal » ne convient pas ici. La bonne réponse est « L’écusson du club ».",
    "« La plaque d’auto » ne convient pas ici. La bonne réponse est « L’écusson du club »."
   ],
   "orale": "Signe d’appartenance.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-116",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel film des Charlots parodie le sport ? Les Fous du…",
   "bonne": "stade",
   "faux": [
    "volant",
    "roi",
    "village"
   ],
   "explFaux": [
    "« volant » ne convient pas ici. La bonne réponse est « stade ».",
    "Jeu de cartes. La bonne réponse est « stade ».",
    "« village » ne convient pas ici. La bonne réponse est « stade »."
   ],
   "orale": "Comédie de 1972.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-117",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel dessinateur du Petit Nicolas croqua aussi le sport ?",
   "bonne": "Sempé",
   "faux": [
    "Hergé",
    "Uderzo",
    "Franquin"
   ],
   "explFaux": [
    "Tintin. La bonne réponse est « Sempé ».",
    "Astérix. La bonne réponse est « Sempé ».",
    "Gaston. La bonne réponse est « Sempé »."
   ],
   "orale": "Ses dessins sportifs sont tendres.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-118",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que gagnait-on dans les tournois de village ?",
   "bonne": "Une coupe",
   "faux": [
    "Un château",
    "Un avion",
    "Une île"
   ],
   "explFaux": [
    "« Un château » ne convient pas ici. La bonne réponse est « Une coupe ».",
    "« Un avion » ne convient pas ici. La bonne réponse est « Une coupe ».",
    "« Une île » ne convient pas ici. La bonne réponse est « Une coupe »."
   ],
   "orale": "Petit trophée, grande fierté.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-119",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que faisait la section « vétérans » ?",
   "bonne": "Jouer pour le plaisir après un certain âge",
   "faux": [
    "Soigner les animaux",
    "Vendre des timbres",
    "Réparer les routes"
   ],
   "explFaux": [
    "« Soigner les animaux » ne convient pas ici. La bonne réponse est « Jouer pour le plaisir après un certain âge ».",
    "« Vendre des timbres » ne convient pas ici. La bonne réponse est « Jouer pour le plaisir après un certain âge ».",
    "« Réparer les routes » ne convient pas ici. La bonne réponse est « Jouer pour le plaisir après un certain âge »."
   ],
   "orale": "Le basket à tout âge.",
   "detail": ""
  },
  {
   "id": "BAS-CUL-120",
   "theme": "TH_BAS_CUL",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "De quelle matière était souvent le sol des anciens terrains extérieurs ?",
   "bonne": "De la terre battue ou du bitume",
   "faux": [
    "De la moquette",
    "Du marbre",
    "De la glace"
   ],
   "explFaux": [
    "Elle ne sert pas dehors.",
    "Ce serait trop glissant.",
    "C’est pour le patinage."
   ],
   "orale": "On jouait souvent dehors.",
   "detail": ""
  }
 ]
};
