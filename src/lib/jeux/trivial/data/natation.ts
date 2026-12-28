/** Banque de questions de l’édition Natation (générée par scripts/importer-trivial.ts depuis les classeurs Excel : ne pas modifier à la main). */
import type { Banque } from '../banque';

export const BANQUE_NATATION: Banque = {
 "edition": {
  "id": "ED_NAT",
  "nom": "Natation"
 },
 "themes": [
  {
   "id": "TH_NAT_CHF",
   "nom": "Champions français",
   "emoji": "🇫🇷",
   "couleur": "#ec4899"
  },
  {
   "id": "TH_NAT_LEG",
   "nom": "Légendes internationales",
   "emoji": "👑",
   "couleur": "#facc15"
  },
  {
   "id": "TH_NAT_NAG",
   "nom": "Les nages et la technique",
   "emoji": "🏊",
   "couleur": "#3b82f6"
  }
 ],
 "questions": [
  {
   "id": "NAT-CHF-001",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel nageur français a brillé aux Jeux de Paris 2024 avec quatre titres en individuel ?",
   "bonne": "Léon Marchand",
   "faux": [
    "Alain Bernard",
    "Yannick Agnel",
    "Jean Boiteux"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Yannick Agnel est champion olympique du 200 m nage libre en 2012.",
    "Jean Boiteux est champion olympique du 400 m nage libre en 1952."
   ],
   "orale": "Il est devenu la vedette des Jeux.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-002",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle nageuse française est la sœur de Florent ?",
   "bonne": "Laure Manaudou",
   "faux": [
    "Camille Muffat",
    "Malia Metella",
    "Marie Wattel"
   ],
   "explFaux": [
    "Camille Muffat est championne olympique du 400 m nage libre en 2012.",
    "Malia Metella est vice-championne olympique du 50 m nage libre en 2004.",
    "Marie Wattel est sprinteuse française en papillon et crawl."
   ],
   "orale": "Laure et Florent sont tous deux champions olympiques.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-003",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel est le prénom du champion Marchand ?",
   "bonne": "Léon",
   "faux": [
    "Louis",
    "Lucas",
    "Léo"
   ],
   "explFaux": [
    "Louis n’est pas son prénom.",
    "Lucas n’est pas son prénom.",
    "Son prénom comporte un n à la fin."
   ],
   "orale": "Il s’appelle Léon Marchand.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-004",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville française Léon Marchand est-il né ?",
   "bonne": "Toulouse",
   "faux": [
    "Lille",
    "Brest",
    "Strasbourg"
   ],
   "explFaux": [
    "Lille est dans le Nord, il n’y est pas né.",
    "Brest est en Bretagne, il n’y est pas né.",
    "Strasbourg est en Alsace, il n’y est pas né."
   ],
   "orale": "Il a débuté aux Dauphins du TOEC.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-005",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel métal est la médaille d’un champion olympique ?",
   "bonne": "L’or",
   "faux": [
    "L’argent",
    "Le bronze",
    "Le fer"
   ],
   "explFaux": [
    "L’argent récompense le deuxième.",
    "Le bronze récompense le troisième.",
    "Il n’y a pas de médaille de fer aux Jeux."
   ],
   "orale": "Le vainqueur reçoit l’or.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-006",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel frère de Laure a été champion olympique du 50 m ?",
   "bonne": "Florent Manaudou",
   "faux": [
    "Alain Bernard",
    "Léon Marchand",
    "Amaury Leveaux"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Léon Marchand est Toulousain, roi du quatre nages aux Jeux de Paris 2024.",
    "Amaury Leveaux est vice-champion olympique du 50 m nage libre en 2008."
   ],
   "orale": "Il a gagné à Londres en 2012.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-007",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle couleur de bonnet évoque souvent l’équipe de France ?",
   "bonne": "Le bleu",
   "faux": [
    "Le rose",
    "Le marron",
    "Le gris"
   ],
   "explFaux": [
    "Le rose n’est pas la couleur nationale.",
    "Le marron n’est pas la couleur nationale.",
    "Le gris n’est pas la couleur nationale."
   ],
   "orale": "Les nageurs français sont aussi des Bleus.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-008",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où s’entraînent les champions de natation ?",
   "bonne": "Dans un bassin",
   "faux": [
    "Sur un stade de football",
    "Sur une piste de ski",
    "Dans un gymnase sec seulement"
   ],
   "explFaux": [
    "On n’y nage pas.",
    "On y glisse sur la neige.",
    "Il faut de l’eau pour nager."
   ],
   "orale": "Ils passent des heures dans l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-009",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui aide un champion à progresser chaque jour ?",
   "bonne": "Son entraîneur",
   "faux": [
    "Son facteur",
    "Son boulanger",
    "Son arbitre de tennis"
   ],
   "explFaux": [
    "Le facteur distribue le courrier.",
    "Le boulanger fait le pain.",
    "Il n’entraîne pas les nageurs."
   ],
   "orale": "L’entraîneur prépare les séances.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-010",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal illustre bien un nageur très rapide ?",
   "bonne": "Le dauphin",
   "faux": [
    "L’escargot",
    "La tortue terrestre",
    "La poule"
   ],
   "explFaux": [
    "L’escargot est très lent.",
    "Elle vit sur terre et avance lentement.",
    "La poule ne nage pas."
   ],
   "orale": "On compare souvent les champions aux dauphins.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-011",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que porte sur la poitrine un champion après la cérémonie ?",
   "bonne": "Une médaille",
   "faux": [
    "Une écharpe de maire",
    "Un tablier",
    "Un gilet de sauvetage"
   ],
   "explFaux": [
    "Elle est réservée aux élus.",
    "Il sert à cuisiner.",
    "Il sert à la sécurité en bateau."
   ],
   "orale": "La médaille est remise sur le podium.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-012",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Sur quoi montent les trois premiers ?",
   "bonne": "Le podium",
   "faux": [
    "Le plongeoir",
    "Le toboggan",
    "La planche"
   ],
   "explFaux": [
    "Il sert à plonger.",
    "Il sert à glisser.",
    "Elle sert à flotter."
   ],
   "orale": "La plus haute marche est pour le vainqueur.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-013",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel hymne entend-on quand un Français gagne l’or aux Jeux ?",
   "bonne": "La Marseillaise",
   "faux": [
    "La Brabançonne",
    "God Save the King",
    "Frère Jacques"
   ],
   "explFaux": [
    "C’est l’hymne belge.",
    "C’est l’hymne britannique.",
    "C’est une comptine."
   ],
   "orale": "On joue l’hymne du vainqueur.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-014",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel drapeau agite le public français ?",
   "bonne": "Bleu, blanc, rouge",
   "faux": [
    "Vert, blanc, rouge",
    "Noir, jaune, rouge",
    "Jaune et bleu"
   ],
   "explFaux": [
    "C’est le drapeau italien.",
    "C’est le drapeau belge.",
    "Ce sont d’autres pays, comme l’Ukraine."
   ],
   "orale": "C’est le drapeau tricolore.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-015",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville se sont déroulés les Jeux d’été de 2024 ?",
   "bonne": "Paris",
   "faux": [
    "Marseille",
    "Lyon",
    "Nice"
   ],
   "explFaux": [
    "Marseille a accueilli la voile.",
    "Lyon a accueilli du football.",
    "Nice a accueilli du football."
   ],
   "orale": "La natation s’est nagée à Nanterre, près de Paris.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-016",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un record ?",
   "bonne": "Le meilleur résultat jamais réalisé",
   "faux": [
    "La dernière place",
    "Une faute",
    "Un maillot"
   ],
   "explFaux": [
    "C’est le contraire d’une performance.",
    "Une faute peut disqualifier.",
    "C’est un vêtement."
   ],
   "orale": "Un record peut être battu un jour.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-017",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait un champion avant une course ?",
   "bonne": "Il s’échauffe",
   "faux": [
    "Il fait la sieste dans l’eau",
    "Il court sur le bord",
    "Il mange un gros repas"
   ],
   "explFaux": [
    "Ce serait dangereux.",
    "Courir fait glisser.",
    "Cela gêne l’effort."
   ],
   "orale": "L’échauffement prépare les muscles.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-018",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que dit-on d’un nageur qui gagne la course ?",
   "bonne": "Il est vainqueur",
   "faux": [
    "Il est arbitre",
    "Il est remplaçant",
    "Il est forfait"
   ],
   "explFaux": [
    "L’arbitre ne court pas.",
    "Le remplaçant attend.",
    "Le forfait ne participe pas."
   ],
   "orale": "Le vainqueur arrive le premier.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-019",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Combien de nageurs forment un relais ?",
   "bonne": "Quatre",
   "faux": [
    "Deux",
    "Six",
    "Onze"
   ],
   "explFaux": [
    "Ce serait trop peu pour un relais olympique.",
    "Ils sont moins nombreux.",
    "C’est une équipe de football."
   ],
   "orale": "Chacun nage à son tour.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-020",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait un champion qui perd ?",
   "bonne": "Il félicite le vainqueur et recommence à travailler",
   "faux": [
    "Il casse son bonnet",
    "Il quitte la piscine pour toujours",
    "Il pousse ses rivaux"
   ],
   "explFaux": [
    "La colère n’aide pas.",
    "Une défaite fait partie du sport.",
    "Ce serait antisportif."
   ],
   "orale": "C’est l’esprit sportif.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-021",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Sur quelle distance Laure Manaudou a-t-elle été championne olympique en 2004 ?",
   "bonne": "400 m nage libre",
   "faux": [
    "50 m papillon",
    "200 m brasse",
    "1500 m nage libre"
   ],
   "explFaux": [
    "Elle n’a pas gagné cette épreuve.",
    "La brasse n’était pas sa spécialité.",
    "Les femmes ne le nageaient pas aux Jeux alors."
   ],
   "orale": "C’était à Athènes.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-022",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qui a gagné le 100 m nage libre olympique en 2008 ?",
   "bonne": "Alain Bernard",
   "faux": [
    "Yannick Agnel",
    "Florent Manaudou",
    "Amaury Leveaux"
   ],
   "explFaux": [
    "Yannick Agnel est champion olympique du 200 m nage libre en 2012.",
    "Florent Manaudou est champion olympique du 50 m nage libre en 2012.",
    "Amaury Leveaux est vice-champion olympique du 50 m nage libre en 2008."
   ],
   "orale": "Il fut le premier Français champion olympique de cette course.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-023",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a remporté le 200 m nage libre aux Jeux de Londres 2012 ?",
   "bonne": "Yannick Agnel",
   "faux": [
    "Alain Bernard",
    "Léon Marchand",
    "Camille Lacourt"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Léon Marchand est Toulousain, roi du quatre nages aux Jeux de Paris 2024.",
    "Camille Lacourt est spécialiste du dos, champion du monde."
   ],
   "orale": "Il a largement dominé la finale.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-024",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a gagné le 400 m nage libre féminin à Londres 2012 ?",
   "bonne": "Camille Muffat",
   "faux": [
    "Laure Manaudou",
    "Charlotte Bonnet",
    "Coralie Balmy"
   ],
   "explFaux": [
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004.",
    "Charlotte Bonnet est spécialiste française de nage libre.",
    "Coralie Balmy est nageuse française de demi-fond."
   ],
   "orale": "La Niçoise a brillé à Londres.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-025",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville Laure Manaudou a-t-elle été sacrée en 2004 ?",
   "bonne": "Athènes",
   "faux": [
    "Sydney",
    "Pékin",
    "Atlanta"
   ],
   "explFaux": [
    "Sydney a accueilli les Jeux de 2000.",
    "Pékin a accueilli les Jeux de 2008.",
    "Atlanta a accueilli les Jeux de 1996."
   ],
   "orale": "Les Jeux de 2004 avaient lieu en Grèce.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-026",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel entraîneur américain a accompagné Léon Marchand vers ses titres ?",
   "bonne": "Bob Bowman",
   "faux": [
    "Philippe Lucas",
    "Denis Auguin",
    "Fabrice Pellerin"
   ],
   "explFaux": [
    "Il a entraîné Laure Manaudou.",
    "Il a entraîné Alain Bernard.",
    "Il a entraîné à Nice."
   ],
   "orale": "Bowman a aussi entraîné Phelps.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-027",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui entraînait Laure Manaudou lors de son titre olympique ?",
   "bonne": "Philippe Lucas",
   "faux": [
    "Bob Bowman",
    "Romain Barnier",
    "Fabrice Pellerin"
   ],
   "explFaux": [
    "Il est lié à Phelps et Marchand.",
    "Il a dirigé à Marseille.",
    "Il a entraîné Muffat et Agnel."
   ],
   "orale": "Lucas est célèbre pour son franc-parler.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-028",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de titres individuels Léon Marchand a-t-il gagnés à Paris 2024 ?",
   "bonne": "Quatre",
   "faux": [
    "Un",
    "Deux",
    "Sept"
   ],
   "explFaux": [
    "Il en a gagné davantage.",
    "Il en a gagné davantage.",
    "Ce total rappelle Spitz en 1972."
   ],
   "orale": "400 m 4 nages, 200 m papillon, 200 m brasse et 200 m 4 nages.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-029",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel relais français masculin fut champion olympique en 2012 ?",
   "bonne": "Le 4 × 100 m nage libre",
   "faux": [
    "Le 4 × 100 m 4 nages",
    "Le 4 × 200 m nage libre",
    "Le relais mixte"
   ],
   "explFaux": [
    "La France ne l’a pas gagné en 2012.",
    "La France y fut deuxième.",
    "Il n’existait pas encore aux Jeux."
   ],
   "orale": "Les Français ont dépassé les Américains.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-030",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle médaille Florent Manaudou a-t-il gagnée sur 50 m à Paris 2024 ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "Il ne l’a pas gagné en 2024.",
    "Il avait eu l’argent en 2016 et 2021.",
    "Il est bien monté sur le podium."
   ],
   "orale": "Une quatrième Olympiade avec médaille.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-031",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Quelle Française fut championne d’Europe du 100 m dos en 2026 ?",
   "bonne": "Mary-Ambre Moluh",
   "faux": [
    "Béryl Gastaldello",
    "Marie Wattel",
    "Laure Manaudou"
   ],
   "explFaux": [
    "Béryl Gastaldello est sprinteuse française, à l’aise en petit bassin.",
    "Marie Wattel est sprinteuse française en papillon et crawl.",
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004."
   ],
   "orale": "Elle a triomphé à domicile.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-032",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Sur quelle course Marchand a-t-il été champion d’Europe en 2026, en plus du 200 m papillon ?",
   "bonne": "400 m nage libre",
   "faux": [
    "100 m dos",
    "50 m brasse",
    "1500 m nage libre"
   ],
   "explFaux": [
    "Ce n’était pas son épreuve.",
    "Ce n’était pas son épreuve.",
    "Il ne l’a pas gagné."
   ],
   "orale": "Un premier titre majeur sur cette distance.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-033",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Où les Championnats d’Europe 2026 se sont-ils nagés ?",
   "bonne": "À Paris et Saint-Denis",
   "faux": [
    "À Londres",
    "À Rome",
    "À Belgrade"
   ],
   "explFaux": [
    "Londres les a accueillis en 2016.",
    "Rome les a accueillis en 2022.",
    "Belgrade les a accueillis en 2024."
   ],
   "orale": "La France recevait le continent.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-034",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle championne s’appelait « Kiki » ?",
   "bonne": "Christine Caron",
   "faux": [
    "Catherine Plewinski",
    "Camille Muffat",
    "Laure Manaudou"
   ],
   "explFaux": [
    "Catherine Plewinski est sprinteuse médaillée olympique en 1988 et 1992.",
    "Camille Muffat est championne olympique du 400 m nage libre en 2012.",
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004."
   ],
   "orale": "Elle fut très populaire dans les années 1960.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-035",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui est devenue ministre des Sports après une carrière dans les bassins ?",
   "bonne": "Roxana Maracineanu",
   "faux": [
    "Laure Manaudou",
    "Malia Metella",
    "Aurélie Muller"
   ],
   "explFaux": [
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004.",
    "Malia Metella est vice-championne olympique du 50 m nage libre en 2004.",
    "Aurélie Muller est spécialiste de l’eau libre, championne du monde du 10 km."
   ],
   "orale": "Elle fut nommée en 2018.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-036",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle discipline pratique Aurélie Muller ?",
   "bonne": "La nage en eau libre",
   "faux": [
    "Le plongeon",
    "Le water-polo",
    "La natation artistique"
   ],
   "explFaux": [
    "Elle ne plonge pas en compétition.",
    "C’est un sport collectif.",
    "Ce n’est pas sa discipline."
   ],
   "orale": "Elle nage de longues distances en milieu naturel.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-037",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel Français, spécialiste du dos, a été surnommé pour son élégance et a brillé vers 2010 ?",
   "bonne": "Camille Lacourt",
   "faux": [
    "Alain Bernard",
    "Franck Esposito",
    "Hugues Duboscq"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Franck Esposito est spécialiste du 200 m papillon.",
    "Hugues Duboscq est spécialiste de la brasse, triple médaillé olympique."
   ],
   "orale": "Il fut plusieurs fois champion du monde.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-038",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle est la nage de prédilection d’Hugues Duboscq ?",
   "bonne": "La brasse",
   "faux": [
    "Le dos",
    "Le papillon",
    "La nage libre longue"
   ],
   "explFaux": [
    "Il n’était pas dossiste.",
    "Ce n’était pas sa spécialité.",
    "Il nageait la brasse."
   ],
   "orale": "Il a gagné plusieurs médailles de bronze.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-039",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Qui fut champion du monde du 100 m papillon en 2023 ?",
   "bonne": "Maxime Grousset",
   "faux": [
    "Franck Esposito",
    "Léon Marchand",
    "Florent Manaudou"
   ],
   "explFaux": [
    "Franck Esposito est spécialiste du 200 m papillon.",
    "Léon Marchand est Toulousain, roi du quatre nages aux Jeux de Paris 2024.",
    "Florent Manaudou est champion olympique du 50 m nage libre en 2012."
   ],
   "orale": "Il s’est imposé à Fukuoka.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-040",
   "theme": "TH_NAT_CHF",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Dans quel pays s’est entraîné Léon Marchand à l’université ?",
   "bonne": "Les États-Unis",
   "faux": [
    "L’Australie",
    "Le Japon",
    "La Russie"
   ],
   "explFaux": [
    "Il n’y a pas fait ses études.",
    "Il n’y a pas fait ses études.",
    "Il n’y a pas fait ses études."
   ],
   "orale": "Il a rejoint l’université d’Arizona State.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-041",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui fut champion olympique du 400 m nage libre en 1952 ?",
   "bonne": "Jean Boiteux",
   "faux": [
    "Alex Jany",
    "Jean Taris",
    "Michel Rousseau"
   ],
   "explFaux": [
    "Alex Jany est grand sprinteur toulousain des années 1940.",
    "Jean Taris est vice-champion olympique du 400 m en 1932.",
    "Michel Rousseau est sprinteur français des années 1970."
   ],
   "orale": "Son père sauta habillé dans l’eau pour le féliciter.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-042",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle médaille Christine Caron a-t-elle obtenue en 1964 ?",
   "bonne": "L’argent",
   "faux": [
    "L’or",
    "Le bronze",
    "Aucune"
   ],
   "explFaux": [
    "Elle fut battue en finale.",
    "Elle fit mieux.",
    "Elle monta sur le podium."
   ],
   "orale": "C’était sur 100 m dos à Tokyo.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-043",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Combien de médailles Laure Manaudou a-t-elle gagnées à Athènes 2004 ?",
   "bonne": "Trois",
   "faux": [
    "Une",
    "Cinq",
    "Sept"
   ],
   "explFaux": [
    "Elle en a gagné davantage.",
    "C’est trop.",
    "C’est beaucoup trop."
   ],
   "orale": "Or sur 400 m, argent sur 800 m, bronze sur 100 m dos.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-044",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle distance Camille Muffat a-t-elle nagée pour l’argent en 2012 ?",
   "bonne": "200 m nage libre",
   "faux": [
    "50 m nage libre",
    "100 m dos",
    "200 m brasse"
   ],
   "explFaux": [
    "Ce n’était pas sa distance.",
    "Elle n’était pas dossiste.",
    "La brasse n’était pas sa nage."
   ],
   "orale": "Elle y a ajouté cette médaille à son titre du 400 m.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-045",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville Camille Muffat s’entraînait-elle ?",
   "bonne": "Nice",
   "faux": [
    "Lille",
    "Dijon",
    "Nantes"
   ],
   "explFaux": [
    "Ce n’était pas son lieu d’entraînement.",
    "Ce n’était pas son lieu d’entraînement.",
    "Ce n’était pas son lieu d’entraînement."
   ],
   "orale": "Elle nageait à l’Olympic Nice Natation.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-046",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel Français a partagé le titre mondial du 100 m dos en 2011 avec Lacourt ?",
   "bonne": "Jérémy Stravius",
   "faux": [
    "Yannick Agnel",
    "Alain Bernard",
    "Fabien Gilot"
   ],
   "explFaux": [
    "Yannick Agnel est champion olympique du 200 m nage libre en 2012.",
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Fabien Gilot est pilier des relais français de nage libre."
   ],
   "orale": "Les deux Français ont réalisé le même temps.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-047",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel relayeur a fait la dernière ligne droite gagnante en 2012 sur 4 × 100 m ?",
   "bonne": "Yannick Agnel",
   "faux": [
    "Alain Bernard",
    "Camille Lacourt",
    "Franck Esposito"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Camille Lacourt est spécialiste du dos, champion du monde.",
    "Franck Esposito est spécialiste du 200 m papillon."
   ],
   "orale": "Il a repris le relais américain.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-048",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel record Alain Bernard a-t-il battu en 2008 ?",
   "bonne": "Celui du 100 m nage libre",
   "faux": [
    "Celui du 200 m brasse",
    "Celui du 400 m 4 nages",
    "Celui du 1500 m"
   ],
   "explFaux": [
    "Il n’était pas brasseur.",
    "Ce n’était pas son domaine.",
    "Il était sprinteur."
   ],
   "orale": "Il a amélioré les records du sprint.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-049",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle médaille Roxana Maracineanu a-t-elle gagnée à Sydney 2000 ?",
   "bonne": "L’argent sur 200 m dos",
   "faux": [
    "L’or sur 100 m libre",
    "Le bronze en papillon",
    "Aucune"
   ],
   "explFaux": [
    "Elle n’a pas gagné cette course.",
    "Elle était dossiste.",
    "Elle est montée sur le podium."
   ],
   "orale": "Elle avait été championne du monde en 1998.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-050",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui fut vice-championne olympique du 50 m nage libre en 2004 ?",
   "bonne": "Malia Metella",
   "faux": [
    "Laure Manaudou",
    "Catherine Plewinski",
    "Charlotte Bonnet"
   ],
   "explFaux": [
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004.",
    "Catherine Plewinski est sprinteuse médaillée olympique en 1988 et 1992.",
    "Charlotte Bonnet est spécialiste française de nage libre."
   ],
   "orale": "La Guyanaise a brillé à Athènes.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-051",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Où Léon Marchand a-t-il battu le record du monde du 400 m 4 nages en 2023 ?",
   "bonne": "À Fukuoka",
   "faux": [
    "À Budapest",
    "À Tokyo",
    "À Doha"
   ],
   "explFaux": [
    "Il y avait été champion du monde en 2022.",
    "Il n’y a pas battu ce record.",
    "Il n’y a pas battu ce record."
   ],
   "orale": "Il a effacé un ancien record de Phelps.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-052",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel record de Phelps Marchand a-t-il effacé en 2023 ?",
   "bonne": "Le 400 m 4 nages",
   "faux": [
    "Le 100 m papillon",
    "Le 200 m nage libre",
    "Le 800 m"
   ],
   "explFaux": [
    "Marchand ne l’a pas pris alors.",
    "Ce n’était pas ce record.",
    "Phelps ne détenait pas ce record."
   ],
   "orale": "C’était un record ancien de quinze ans.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-053",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle famille compte deux champions olympiques de natation français ?",
   "bonne": "Les Manaudou",
   "faux": [
    "Les Bernard",
    "Les Marchand",
    "Les Muffat"
   ],
   "explFaux": [
    "Alain Bernard est le seul champion de ce nom ici.",
    "Seul Léon a été champion olympique.",
    "Seule Camille a été championne."
   ],
   "orale": "Laure et Florent.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-054",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle épreuve les parents de Léon Marchand ont-ils aussi pratiquée ?",
   "bonne": "La natation",
   "faux": [
    "Le judo",
    "L’escrime",
    "L’aviron"
   ],
   "explFaux": [
    "Leur sport était la natation.",
    "Leur sport était la natation.",
    "Leur sport était la natation."
   ],
   "orale": "Xavier Marchand et Céline Bonnet furent nageurs.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-055",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel père de Léon fut vice-champion du monde du 200 m 4 nages en 1998 ?",
   "bonne": "Xavier Marchand",
   "faux": [
    "Franck Esposito",
    "Stephan Caron",
    "Lionel Horter"
   ],
   "explFaux": [
    "Franck Esposito est spécialiste du 200 m papillon.",
    "Stephan Caron est médaillé de bronze du 100 m nage libre en 1988 et 1992.",
    "Il est surtout connu comme entraîneur."
   ],
   "orale": "La natation est une histoire de famille.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-056",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui fut un grand spécialiste français du 200 m papillon dans les années 1990 ?",
   "bonne": "Franck Esposito",
   "faux": [
    "Stephan Caron",
    "Hugues Duboscq",
    "Alain Bernard"
   ],
   "explFaux": [
    "Stephan Caron est médaillé de bronze du 100 m nage libre en 1988 et 1992.",
    "Hugues Duboscq est spécialiste de la brasse, triple médaillé olympique.",
    "Alain Bernard est champion olympique du 100 m nage libre en 2008."
   ],
   "orale": "L’Antibois fut plusieurs fois champion d’Europe.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-057",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle sprinteuse française a été médaillée aux Jeux de 1988 et 1992 ?",
   "bonne": "Catherine Plewinski",
   "faux": [
    "Christine Caron",
    "Malia Metella",
    "Marie Wattel"
   ],
   "explFaux": [
    "Christine Caron est surnommée Kiki, vice-championne olympique du dos en 1964.",
    "Malia Metella est vice-championne olympique du 50 m nage libre en 2004.",
    "Marie Wattel est sprinteuse française en papillon et crawl."
   ],
   "orale": "Elle excellait en crawl et papillon.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-058",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel sprinteur, compagnon de relais, a gagné l’argent du 50 m en 2008 ?",
   "bonne": "Amaury Leveaux",
   "faux": [
    "Jérémy Stravius",
    "Camille Lacourt",
    "Clément Lefert"
   ],
   "explFaux": [
    "Jérémy Stravius est champion du monde du 100 m dos en 2011.",
    "Camille Lacourt est spécialiste du dos, champion du monde.",
    "Clément Lefert est membre du relais champion olympique 2012."
   ],
   "orale": "Il nageait aussi dans le relais.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-059",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui fut un pilier des relais français, champion olympique en 2012 ?",
   "bonne": "Fabien Gilot",
   "faux": [
    "Franck Esposito",
    "Jean Boiteux",
    "Michel Rousseau"
   ],
   "explFaux": [
    "Franck Esposito est spécialiste du 200 m papillon.",
    "Jean Boiteux est champion olympique du 400 m nage libre en 1952.",
    "Michel Rousseau est sprinteur français des années 1970."
   ],
   "orale": "Il a disputé de nombreux relais.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-060",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel Français de l’eau libre a gagné le bronze du 10 km à Rio 2016 ?",
   "bonne": "Marc-Antoine Olivier",
   "faux": [
    "Camille Lacourt",
    "Fabien Gilot",
    "Alain Bernard"
   ],
   "explFaux": [
    "Camille Lacourt est spécialiste du dos, champion du monde.",
    "Fabien Gilot est pilier des relais français de nage libre.",
    "Alain Bernard est champion olympique du 100 m nage libre en 2008."
   ],
   "orale": "La course se nageait à Copacabana.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-061",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel temps symbolique Alain Bernard approchait-il en 2008 sur 100 m ?",
   "bonne": "47 secondes",
   "faux": [
    "1 minute 10",
    "30 secondes",
    "2 minutes"
   ],
   "explFaux": [
    "C’est bien trop lent au niveau mondial.",
    "Ce temps est impossible sur 100 m.",
    "C’est un temps de loisir."
   ],
   "orale": "Il a gagné en 47 secondes et des centièmes.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-062",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Française fut championne du monde du 200 m dos en 1998 ?",
   "bonne": "Roxana Maracineanu",
   "faux": [
    "Laure Manaudou",
    "Christine Caron",
    "Malia Metella"
   ],
   "explFaux": [
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004.",
    "Christine Caron est surnommée Kiki, vice-championne olympique du dos en 1964.",
    "Malia Metella est vice-championne olympique du 50 m nage libre en 2004."
   ],
   "orale": "Un titre mondial inédit pour la natation féminine française.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-063",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "En quelle année Laure Manaudou est-elle devenue championne olympique ?",
   "bonne": "2004",
   "faux": [
    "2000",
    "2008",
    "2012"
   ],
   "explFaux": [
    "Les Jeux de Sydney étaient trop tôt pour elle.",
    "À Pékin, elle n’a pas gagné.",
    "Son titre est bien antérieur."
   ],
   "orale": "Elle avait 17 ans.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-064",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En quelle année Camille Muffat a-t-elle été championne olympique ?",
   "bonne": "2012",
   "faux": [
    "2004",
    "2008",
    "2016"
   ],
   "explFaux": [
    "Elle n’avait pas encore disputé les Jeux.",
    "Elle n’y a pas gagné.",
    "Elle avait arrêté sa carrière."
   ],
   "orale": "C’était à Londres.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-065",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel nageur fut porte-drapeau français à Paris 2024 avec Mélina Robert-Michon ?",
   "bonne": "Florent Manaudou",
   "faux": [
    "Léon Marchand",
    "Alain Bernard",
    "Maxime Grousset"
   ],
   "explFaux": [
    "Léon Marchand est Toulousain, roi du quatre nages aux Jeux de Paris 2024.",
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Maxime Grousset est sprinteur spécialiste du papillon et du crawl."
   ],
   "orale": "Il portait le drapeau à l’ouverture.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-066",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle compétition se nage en bassin de 25 mètres ?",
   "bonne": "Les championnats en petit bassin",
   "faux": [
    "Les Jeux olympiques",
    "La traversée d’un lac",
    "Les championnats d’eau libre"
   ],
   "explFaux": [
    "Ils se nagent en 50 mètres.",
    "Il n’y a pas de bassin.",
    "Ils se nagent en milieu naturel."
   ],
   "orale": "Béryl Gastaldello y excelle.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-067",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a été champion olympique du 200 m brasse en 2024 ?",
   "bonne": "Léon Marchand",
   "faux": [
    "Hugues Duboscq",
    "Adam Peaty",
    "Kosuke Kitajima"
   ],
   "explFaux": [
    "Hugues Duboscq est spécialiste de la brasse, triple médaillé olympique.",
    "Adam Peaty est brasseur britannique.",
    "Kosuke Kitajima est brasseur japonais, doublé en 2004 et 2008."
   ],
   "orale": "Il a réussi le doublé papillon et brasse le même soir.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-068",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle médaille le relais 4 nages masculin français a-t-il gagnée à Paris 2024 ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "La Chine a gagné.",
    "Les États-Unis l’ont eu.",
    "La France est montée sur le podium."
   ],
   "orale": "Une cinquième médaille pour Marchand.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-069",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel club toulousain a formé Léon Marchand ?",
   "bonne": "Les Dauphins du TOEC",
   "faux": [
    "Le Stade Toulousain",
    "Le TFC",
    "Le Fenix"
   ],
   "explFaux": [
    "Il est connu pour le rugby.",
    "C’est le football.",
    "C’est le handball."
   ],
   "orale": "C’est un club historique.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-070",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel entraîneur niçois dirigeait Muffat et Agnel ?",
   "bonne": "Fabrice Pellerin",
   "faux": [
    "Philippe Lucas",
    "Bob Bowman",
    "Denis Auguin"
   ],
   "explFaux": [
    "Il entraînait Laure Manaudou.",
    "Il est américain.",
    "Il entraînait Alain Bernard."
   ],
   "orale": "Pellerin a fait de Nice une place forte.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-071",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui entraînait Alain Bernard ?",
   "bonne": "Denis Auguin",
   "faux": [
    "Philippe Lucas",
    "Bob Bowman",
    "Fabrice Pellerin"
   ],
   "explFaux": [
    "Il est lié à Laure Manaudou.",
    "Il est lié à Phelps.",
    "Il entraînait à Nice."
   ],
   "orale": "Leur travail a mené à l’or de Pékin.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-072",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel nageur français fut champion d’Europe et recordman du 50 m dans les années 2000 ?",
   "bonne": "Frédérick Bousquet",
   "faux": [
    "Jean Boiteux",
    "Franck Esposito",
    "Hugues Duboscq"
   ],
   "explFaux": [
    "Jean Boiteux est champion olympique du 400 m nage libre en 1952.",
    "Franck Esposito est spécialiste du 200 m papillon.",
    "Hugues Duboscq est spécialiste de la brasse, triple médaillé olympique."
   ],
   "orale": "Il a longtemps détenu un record du monde.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-073",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Française a amélioré le record d’Europe du 100 m dos en 2026 ?",
   "bonne": "Mary-Ambre Moluh",
   "faux": [
    "Laure Manaudou",
    "Roxana Maracineanu",
    "Christine Caron"
   ],
   "explFaux": [
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004.",
    "Roxana Maracineanu est championne du monde du 200 m dos, devenue ministre des Sports.",
    "Christine Caron est surnommée Kiki, vice-championne olympique du dos en 1964."
   ],
   "orale": "Elle l’a fait aux Europe de Paris.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-074",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel relais français a eu l’argent aux Europe 2026 avec Marchand ?",
   "bonne": "Le 4 × 200 m nage libre",
   "faux": [
    "Le 4 × 100 m libre féminin",
    "Le 4 × 50 m dos",
    "Le 10 km"
   ],
   "explFaux": [
    "Marchand ne le nage pas.",
    "Cette épreuve n’existe pas en grand bassin.",
    "Ce n’est pas un relais en bassin."
   ],
   "orale": "Marchand y a pris part.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-075",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a été le premier homme français champion olympique sur 50 m ?",
   "bonne": "Florent Manaudou",
   "faux": [
    "Alain Bernard",
    "Amaury Leveaux",
    "Frédérick Bousquet"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Amaury Leveaux est vice-champion olympique du 50 m nage libre en 2008.",
    "Frédérick Bousquet est sprinteur, spécialiste du 50 m."
   ],
   "orale": "Il s’est imposé à Londres.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-076",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Quelle championne a ensuite ouvert la voie en dos et en libre dès l’adolescence, à Athènes ?",
   "bonne": "Laure Manaudou",
   "faux": [
    "Camille Muffat",
    "Catherine Plewinski",
    "Charlotte Bonnet"
   ],
   "explFaux": [
    "Camille Muffat est championne olympique du 400 m nage libre en 2012.",
    "Catherine Plewinski est sprinteuse médaillée olympique en 1988 et 1992.",
    "Charlotte Bonnet est spécialiste française de nage libre."
   ],
   "orale": "Son succès a déclenché un engouement.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-077",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Français a gagné l’argent du 50 m aux Jeux de Tokyo ?",
   "bonne": "Florent Manaudou",
   "faux": [
    "Maxime Grousset",
    "Alain Bernard",
    "Yannick Agnel"
   ],
   "explFaux": [
    "Maxime Grousset est sprinteur spécialiste du papillon et du crawl.",
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Yannick Agnel est champion olympique du 200 m nage libre en 2012."
   ],
   "orale": "Il revenait après une pause au handball.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-078",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel sport collectif Florent Manaudou a-t-il pratiqué pendant sa pause ?",
   "bonne": "Le handball",
   "faux": [
    "Le water-polo",
    "Le basket",
    "Le rugby"
   ],
   "explFaux": [
    "Il a choisi un sport sur parquet.",
    "Ce n’est pas le sport choisi.",
    "Ce n’est pas le sport choisi."
   ],
   "orale": "Il a joué à Aix.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-079",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle nageuse française fut médaillée d’argent du 800 m à Athènes 2004 ?",
   "bonne": "Laure Manaudou",
   "faux": [
    "Camille Muffat",
    "Coralie Balmy",
    "Charlotte Bonnet"
   ],
   "explFaux": [
    "Camille Muffat est championne olympique du 400 m nage libre en 2012.",
    "Coralie Balmy est nageuse française de demi-fond.",
    "Charlotte Bonnet est spécialiste française de nage libre."
   ],
   "orale": "Elle complétait son or du 400 m.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-080",
   "theme": "TH_NAT_CHF",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qui a remporté le 200 m papillon à Paris 2024 ?",
   "bonne": "Léon Marchand",
   "faux": [
    "Franck Esposito",
    "Maxime Grousset",
    "Chad le Clos"
   ],
   "explFaux": [
    "Franck Esposito est spécialiste du 200 m papillon.",
    "Maxime Grousset est sprinteur spécialiste du papillon et du crawl.",
    "Chad le Clos est Sud-Africain spécialiste du papillon."
   ],
   "orale": "Il a devancé Kristóf Milák.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-081",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Français a été vice-champion olympique du 400 m en 1932 ?",
   "bonne": "Jean Taris",
   "faux": [
    "Jean Boiteux",
    "Alex Jany",
    "Michel Rousseau"
   ],
   "explFaux": [
    "Jean Boiteux est champion olympique du 400 m nage libre en 1952.",
    "Alex Jany est grand sprinteur toulousain des années 1940.",
    "Michel Rousseau est sprinteur français des années 1970."
   ],
   "orale": "Il fut battu de peu par Buster Crabbe.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-082",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel cinéaste a consacré un court film à Jean Taris ?",
   "bonne": "Jean Vigo",
   "faux": [
    "Jean Renoir",
    "Marcel Carné",
    "Jacques Tati"
   ],
   "explFaux": [
    "Il n’a pas signé ce film.",
    "Il n’a pas signé ce film.",
    "Il n’a pas signé ce film."
   ],
   "orale": "« Taris, roi de l’eau » date de 1931.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-083",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Toulousain fut recordman du monde dans les années 1940 ?",
   "bonne": "Alex Jany",
   "faux": [
    "Jean Boiteux",
    "Jean Taris",
    "Léon Marchand"
   ],
   "explFaux": [
    "Jean Boiteux est champion olympique du 400 m nage libre en 1952.",
    "Jean Taris est vice-champion olympique du 400 m en 1932.",
    "Léon Marchand est Toulousain, roi du quatre nages aux Jeux de Paris 2024."
   ],
   "orale": "Il brillait sur 100 et 200 m.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-084",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Français fut médaillé de bronze du 100 m à Séoul et Barcelone ?",
   "bonne": "Stephan Caron",
   "faux": [
    "Franck Esposito",
    "Alain Bernard",
    "Michel Rousseau"
   ],
   "explFaux": [
    "Franck Esposito est spécialiste du 200 m papillon.",
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Michel Rousseau est sprinteur français des années 1970."
   ],
   "orale": "Deux podiums de suite.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-085",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle médaille Franck Esposito a-t-il gagnée à Barcelone 1992 ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "Il ne l’a pas gagné.",
    "Il a fini troisième.",
    "Il est monté sur le podium."
   ],
   "orale": "C’était sur 200 m papillon.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-086",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel dossiste français fut vice-champion olympique en 1984 ?",
   "bonne": "Frédéric Delcourt",
   "faux": [
    "Camille Lacourt",
    "Jérémy Stravius",
    "Franck Schott"
   ],
   "explFaux": [
    "Camille Lacourt est spécialiste du dos, champion du monde.",
    "Jérémy Stravius est champion du monde du 100 m dos en 2011.",
    "Il n’a pas obtenu cette médaille."
   ],
   "orale": "Il a nagé le 200 m dos à Los Angeles.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-087",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Où Jean Boiteux a-t-il été sacré ?",
   "bonne": "Helsinki",
   "faux": [
    "Londres",
    "Melbourne",
    "Rome"
   ],
   "explFaux": [
    "Les Jeux de 1948 ne l’ont pas couronné.",
    "Il n’y a pas gagné.",
    "Il n’y a pas gagné."
   ],
   "orale": "Les Jeux de 1952 avaient lieu en Finlande.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-088",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle piscine parisienne porte le nom d’un ancien dirigeant et accueillit les Jeux de 1924 ?",
   "bonne": "Georges-Vallerey",
   "faux": [
    "Molitor",
    "Pontoise",
    "Deligny"
   ],
   "explFaux": [
    "Elle ouvrit en 1929.",
    "Elle n’a pas accueilli ces Jeux.",
    "C’était une piscine flottante."
   ],
   "orale": "C’est la piscine des Tourelles.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-089",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel entraîneur est connu pour ses lunettes noires et sa rigueur ?",
   "bonne": "Philippe Lucas",
   "faux": [
    "Bob Bowman",
    "Denis Auguin",
    "Romain Barnier"
   ],
   "explFaux": [
    "Il est américain et n’a pas cette image en France.",
    "Il est plus discret.",
    "Il a une autre image."
   ],
   "orale": "Sa marionnette fut célèbre.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-090",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle nageuse a arrêté puis repris après la naissance de sa fille, vers 2011 ?",
   "bonne": "Laure Manaudou",
   "faux": [
    "Camille Muffat",
    "Malia Metella",
    "Roxana Maracineanu"
   ],
   "explFaux": [
    "Camille Muffat est championne olympique du 400 m nage libre en 2012.",
    "Malia Metella est vice-championne olympique du 50 m nage libre en 2004.",
    "Roxana Maracineanu est championne du monde du 200 m dos, devenue ministre des Sports."
   ],
   "orale": "Elle a disputé les Jeux de 2012.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-091",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel frère de Malia Metella fut aussi un sprinteur international ?",
   "bonne": "Mehdy Metella",
   "faux": [
    "Amaury Leveaux",
    "Fabien Gilot",
    "Clément Lefert"
   ],
   "explFaux": [
    "Amaury Leveaux est vice-champion olympique du 50 m nage libre en 2008.",
    "Fabien Gilot est pilier des relais français de nage libre.",
    "Clément Lefert est membre du relais champion olympique 2012."
   ],
   "orale": "La Guyane a donné deux beaux nageurs.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-092",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel nageur a gagné le 4 × 100 m 4 nages mixte aux Europe 2026 avec l’équipe ?",
   "bonne": "Léon Marchand",
   "faux": [
    "Alain Bernard",
    "Yannick Agnel",
    "Florent Manaudou"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Yannick Agnel est champion olympique du 200 m nage libre en 2012.",
    "Florent Manaudou est champion olympique du 50 m nage libre en 2012."
   ],
   "orale": "Il nageait malgré un pied blessé.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-093",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle blessure Marchand avait-il avant les Europe 2026 ?",
   "bonne": "Une fracture au pied",
   "faux": [
    "Une épaule démise",
    "Une fracture du poignet",
    "Une entorse du genou"
   ],
   "explFaux": [
    "Ce n’est pas sa blessure.",
    "Ce n’est pas sa blessure.",
    "Ce n’est pas sa blessure."
   ],
   "orale": "Il a nagé malgré tout.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-094",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Combien de médailles la France a-t-elle gagnées en natation course aux Europe 2026 ?",
   "bonne": "Onze",
   "faux": [
    "Deux",
    "Vingt-cinq",
    "Quarante"
   ],
   "explFaux": [
    "Elle en a gagné bien plus.",
    "C’est trop.",
    "C’est beaucoup trop."
   ],
   "orale": "Dont quatre en or.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-095",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Française fut championne d’Europe du 200 m nage libre en 2018 ?",
   "bonne": "Charlotte Bonnet",
   "faux": [
    "Coralie Balmy",
    "Marie Wattel",
    "Béryl Gastaldello"
   ],
   "explFaux": [
    "Coralie Balmy est nageuse française de demi-fond.",
    "Marie Wattel est sprinteuse française en papillon et crawl.",
    "Béryl Gastaldello est sprinteuse française, à l’aise en petit bassin."
   ],
   "orale": "La Niçoise s’est imposée à Glasgow.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-096",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Française fut championne du monde du 10 km en eau libre en 2017 ?",
   "bonne": "Aurélie Muller",
   "faux": [
    "Charlotte Bonnet",
    "Laure Manaudou",
    "Coralie Balmy"
   ],
   "explFaux": [
    "Charlotte Bonnet est spécialiste française de nage libre.",
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004.",
    "Coralie Balmy est nageuse française de demi-fond."
   ],
   "orale": "Une belle revanche après Rio.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-097",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle médaille Laure Manaudou a-t-elle gagnée sur 100 m dos en 2004 ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "Elle a gagné l’or sur 400 m libre, pas sur 100 m dos.",
    "Son argent fut sur 800 m libre.",
    "Elle est montée sur le podium."
   ],
   "orale": "Sa troisième médaille d’Athènes.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-098",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle médaille Hugues Duboscq a-t-il gagnée sur 100 m brasse en 2004 ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "Kosuke Kitajima a gagné cette course.",
    "Il a terminé troisième.",
    "Il est monté sur le podium."
   ],
   "orale": "Il a récidivé en 2008.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-099",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle médaille Florent Manaudou a-t-il gagnée sur 50 m à Rio 2016 ?",
   "bonne": "L’argent",
   "faux": [
    "L’or",
    "Le bronze",
    "Aucune"
   ],
   "explFaux": [
    "Anthony Ervin a gagné cette finale.",
    "Il a fait mieux, deuxième.",
    "Il est monté sur le podium."
   ],
   "orale": "Il a fini à un centième du vainqueur.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-100",
   "theme": "TH_NAT_CHF",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle ville a accueilli les Jeux où Alain Bernard fut sacré ?",
   "bonne": "Pékin",
   "faux": [
    "Athènes",
    "Londres",
    "Sydney"
   ],
   "explFaux": [
    "Les Jeux d’Athènes datent de 2004.",
    "Les Jeux de Londres datent de 2012.",
    "Les Jeux de Sydney datent de 2000."
   ],
   "orale": "C’était en 2008.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-101",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel nageur français fut champion à Helsinki en 1952 ?",
   "bonne": "Jean Boiteux",
   "faux": [
    "Alain Bernard",
    "Franck Esposito",
    "Yannick Agnel"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Franck Esposito est spécialiste du 200 m papillon.",
    "Yannick Agnel est champion olympique du 200 m nage libre en 2012."
   ],
   "orale": "Une victoire restée célèbre.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-102",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui sauta tout habillé dans l’eau en 1952 ?",
   "bonne": "Le père de Jean Boiteux",
   "faux": [
    "Un arbitre finlandais",
    "Le président français",
    "Un journaliste"
   ],
   "explFaux": [
    "Ce n’est pas un officiel qui plongea.",
    "Il n’a pas sauté dans le bassin.",
    "Ce n’est pas lui."
   ],
   "orale": "La scène est entrée dans la légende.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-103",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle nageuse des années 1960 était aussi une vedette populaire ?",
   "bonne": "Christine Caron",
   "faux": [
    "Camille Muffat",
    "Laure Manaudou",
    "Marie Wattel"
   ],
   "explFaux": [
    "Camille Muffat est championne olympique du 400 m nage libre en 2012.",
    "Laure Manaudou est championne olympique du 400 m nage libre en 2004.",
    "Marie Wattel est sprinteuse française en papillon et crawl."
   ],
   "orale": "On l’appelait Kiki.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-104",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Sur quelle nage Kiki Caron brillait-elle ?",
   "bonne": "Le dos",
   "faux": [
    "La brasse",
    "Le papillon",
    "L’eau libre"
   ],
   "explFaux": [
    "Ce n’était pas sa nage principale.",
    "Ce n’était pas sa nage principale.",
    "Elle nageait en bassin."
   ],
   "orale": "Elle a détenu le record du monde du 100 m dos.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-105",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Qui fut porte-drapeau de la France à Mexico en 1968 ?",
   "bonne": "Christine Caron",
   "faux": [
    "Alain Mimoun",
    "Colette Besson",
    "Jean-Claude Killy"
   ],
   "explFaux": [
    "Il n’a pas porté le drapeau en 1968.",
    "Elle était athlète sans être porte-drapeau.",
    "Il était skieur, aux Jeux d’hiver."
   ],
   "orale": "Une nageuse à l’honneur.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-106",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel grand sprinteur toulousain d’après-guerre ?",
   "bonne": "Alex Jany",
   "faux": [
    "Alain Bernard",
    "Michel Rousseau",
    "Florent Manaudou"
   ],
   "explFaux": [
    "Alain Bernard est champion olympique du 100 m nage libre en 2008.",
    "Michel Rousseau est sprinteur français des années 1970.",
    "Florent Manaudou est champion olympique du 50 m nage libre en 2012."
   ],
   "orale": "Il a marqué les années 1940.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-107",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel nageur des années 1970 fut un grand nom du sprint français ?",
   "bonne": "Michel Rousseau",
   "faux": [
    "Jean Taris",
    "Alex Jany",
    "Stephan Caron"
   ],
   "explFaux": [
    "Jean Taris est vice-champion olympique du 400 m en 1932.",
    "Alex Jany est grand sprinteur toulousain des années 1940.",
    "Stephan Caron est médaillé de bronze du 100 m nage libre en 1988 et 1992."
   ],
   "orale": "Il a brillé au niveau européen.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-108",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle vedette de la télévision et de la natation des années 1960 portait le surnom de Kiki ?",
   "bonne": "Christine Caron",
   "faux": [
    "Christine Ockrent",
    "Sheila",
    "Sylvie Vartan"
   ],
   "explFaux": [
    "C’est une journaliste.",
    "C’est une chanteuse.",
    "C’est une chanteuse."
   ],
   "orale": "Sa popularité dépassa les bassins.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-109",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville du Japon Kiki Caron eut-elle sa médaille ?",
   "bonne": "Tokyo",
   "faux": [
    "Sapporo",
    "Osaka",
    "Nagano"
   ],
   "explFaux": [
    "Sapporo accueillit les Jeux d’hiver de 1972.",
    "Les Jeux de 1964 n’y étaient pas.",
    "Nagano accueillit ceux de 1998."
   ],
   "orale": "C’était en 1964.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-110",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel champion français a gagné l’or en 2008 à Pékin ?",
   "bonne": "Alain Bernard",
   "faux": [
    "Jean Boiteux",
    "Jean Taris",
    "Alex Jany"
   ],
   "explFaux": [
    "Jean Boiteux est champion olympique du 400 m nage libre en 1952.",
    "Jean Taris est vice-champion olympique du 400 m en 1932.",
    "Alex Jany est grand sprinteur toulousain des années 1940."
   ],
   "orale": "Un grand sprinteur d’Antibes.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-111",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui fut la première Française championne olympique de natation ?",
   "bonne": "Laure Manaudou",
   "faux": [
    "Christine Caron",
    "Catherine Plewinski",
    "Camille Muffat"
   ],
   "explFaux": [
    "Christine Caron est surnommée Kiki, vice-championne olympique du dos en 1964.",
    "Catherine Plewinski est sprinteuse médaillée olympique en 1988 et 1992.",
    "Camille Muffat est championne olympique du 400 m nage libre en 2012."
   ],
   "orale": "Elle a gagné en 2004.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-112",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Combien d’années séparent le titre de Boiteux (1952) de celui de Laure Manaudou (2004) ?",
   "bonne": "52 ans",
   "faux": [
    "10 ans",
    "30 ans",
    "80 ans"
   ],
   "explFaux": [
    "L’écart est bien plus grand.",
    "L’écart est plus grand.",
    "C’est trop."
   ],
   "orale": "La France a longtemps attendu un nouvel or.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-113",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel jeune Toulousain fait revivre l’enthousiasme depuis 2023 ?",
   "bonne": "Léon Marchand",
   "faux": [
    "Alex Jany",
    "Jean Boiteux",
    "Yannick Agnel"
   ],
   "explFaux": [
    "Alex Jany est grand sprinteur toulousain des années 1940.",
    "Jean Boiteux est champion olympique du 400 m nage libre en 1952.",
    "Yannick Agnel est champion olympique du 200 m nage libre en 2012."
   ],
   "orale": "Ses exploits ont rempli les tribunes.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-114",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle nage Jean Boiteux pratiquait-il pour son titre ?",
   "bonne": "Le crawl",
   "faux": [
    "La brasse",
    "Le papillon",
    "Le dos"
   ],
   "explFaux": [
    "Il n’était pas brasseur.",
    "Le papillon venait à peine de naître.",
    "Il n’était pas dossiste."
   ],
   "orale": "Il nageait le 400 m nage libre.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-115",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel nageur de Marseille a traversé l’actualité en étant aussi mannequin ?",
   "bonne": "Camille Lacourt",
   "faux": [
    "Jean Taris",
    "Michel Rousseau",
    "Alex Jany"
   ],
   "explFaux": [
    "Jean Taris est vice-champion olympique du 400 m en 1932.",
    "Michel Rousseau est sprinteur français des années 1970.",
    "Alex Jany est grand sprinteur toulousain des années 1940."
   ],
   "orale": "Il était très médiatisé.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-116",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle championne a ouvert la voie au dos français avant Laure ?",
   "bonne": "Christine Caron",
   "faux": [
    "Malia Metella",
    "Aurélie Muller",
    "Charlotte Bonnet"
   ],
   "explFaux": [
    "Malia Metella est vice-championne olympique du 50 m nage libre en 2004.",
    "Aurélie Muller est spécialiste de l’eau libre, championne du monde du 10 km.",
    "Charlotte Bonnet est spécialiste française de nage libre."
   ],
   "orale": "Quarante ans avant Athènes.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-117",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel père et fils Marchand ont nagé au haut niveau ?",
   "bonne": "Xavier et Léon",
   "faux": [
    "Jean et Alex",
    "Alain et Yannick",
    "Franck et Stephan"
   ],
   "explFaux": [
    "Ce sont Boiteux et Jany, sans lien entre eux.",
    "Ce sont Bernard et Agnel.",
    "Ce sont Esposito et Caron."
   ],
   "orale": "Deux générations de champions.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-118",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel sportif français populaire des Jeux de Paris était surnommé le « nouveau Phelps » ?",
   "bonne": "Léon Marchand",
   "faux": [
    "Florent Manaudou",
    "Maxime Grousset",
    "Alain Bernard"
   ],
   "explFaux": [
    "Florent Manaudou est champion olympique du 50 m nage libre en 2012.",
    "Maxime Grousset est sprinteur spécialiste du papillon et du crawl.",
    "Alain Bernard est champion olympique du 100 m nage libre en 2008."
   ],
   "orale": "La comparaison vient de sa polyvalence.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-119",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle médaille Catherine Plewinski a-t-elle gagnée à Séoul en 1988 ?",
   "bonne": "Le bronze",
   "faux": [
    "L’or",
    "L’argent",
    "Aucune"
   ],
   "explFaux": [
    "Elle a terminé troisième du 100 m libre.",
    "Elle a terminé troisième.",
    "Elle est montée sur le podium."
   ],
   "orale": "C’était sur 100 m nage libre.",
   "detail": ""
  },
  {
   "id": "NAT-CHF-120",
   "theme": "TH_NAT_CHF",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Dans quel pays Jean Boiteux a-t-il été sacré champion olympique ?",
   "bonne": "La Finlande",
   "faux": [
    "La Suède",
    "L’Italie",
    "L’Australie"
   ],
   "explFaux": [
    "Les Jeux de 1952 n’y avaient pas lieu.",
    "Rome a accueilli les Jeux en 1960.",
    "Melbourne les a accueillis en 1956."
   ],
   "orale": "À Helsinki.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-001",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel Américain est le nageur le plus médaillé des Jeux ?",
   "bonne": "Michael Phelps",
   "faux": [
    "Mark Spitz",
    "Ian Thorpe",
    "Alexander Popov"
   ],
   "explFaux": [
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Alexander Popov est sprinteur russe des années 1990."
   ],
   "orale": "Il compte 28 médailles olympiques.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-002",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays vient Michael Phelps ?",
   "bonne": "Les États-Unis",
   "faux": [
    "La France",
    "La Chine",
    "Le Brésil"
   ],
   "explFaux": [
    "Il n’est pas français.",
    "Il n’est pas chinois.",
    "Il n’est pas brésilien."
   ],
   "orale": "Il est né à Baltimore.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-003",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel champion nageur a ensuite joué Tarzan ?",
   "bonne": "Johnny Weissmuller",
   "faux": [
    "Michael Phelps",
    "Mark Spitz",
    "Duke Kahanamoku"
   ],
   "explFaux": [
    "Michael Phelps est Américain aux 23 titres olympiques.",
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Duke Kahanamoku est champion hawaïen et pionnier du surf."
   ],
   "orale": "Son cri de Tarzan est célèbre.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-004",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment surnommait-on l’Australien Ian Thorpe ?",
   "bonne": "La Torpille",
   "faux": [
    "L’Escargot",
    "Le Panda",
    "Le Kangourou volant"
   ],
   "explFaux": [
    "Il était au contraire très rapide.",
    "Ce n’était pas son surnom.",
    "Ce n’était pas son surnom."
   ],
   "orale": "Thorpedo en anglais.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-005",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle grande championne américaine aime les longues distances ?",
   "bonne": "Katie Ledecky",
   "faux": [
    "Sarah Sjöström",
    "Inge de Bruijn",
    "Katinka Hosszú"
   ],
   "explFaux": [
    "Sarah Sjöström est sprinteuse suédoise.",
    "Inge de Bruijn est sprinteuse néerlandaise, star de 2000.",
    "Katinka Hosszú est Hongroise surnommée « la Dame de fer »."
   ],
   "orale": "Elle domine le 800 et le 1500 m.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-006",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel nageur portait une moustache célèbre en 1972 ?",
   "bonne": "Mark Spitz",
   "faux": [
    "Michael Phelps",
    "Caeleb Dressel",
    "Ryan Lochte"
   ],
   "explFaux": [
    "Michael Phelps est Américain aux 23 titres olympiques.",
    "Caeleb Dressel est sprinteur américain, cinq titres à Tokyo.",
    "Ryan Lochte est Américain polyvalent, rival de Phelps."
   ],
   "orale": "Il a gagné sept titres cette année-là.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-007",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle jeune Canadienne a beaucoup gagné en 2024 ?",
   "bonne": "Summer McIntosh",
   "faux": [
    "Dawn Fraser",
    "Kornelia Ender",
    "Janet Evans"
   ],
   "explFaux": [
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m.",
    "Kornelia Ender est Est-Allemande, quatre titres en 1976.",
    "Janet Evans est Américaine de demi-fond, vedette en 1988."
   ],
   "orale": "Elle a gagné trois titres à Paris.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-008",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays vient Ian Thorpe ?",
   "bonne": "L’Australie",
   "faux": [
    "L’Autriche",
    "Le Canada",
    "La Suède"
   ],
   "explFaux": [
    "Les noms se ressemblent mais c’est faux.",
    "Il n’est pas canadien.",
    "Il n’est pas suédois."
   ],
   "orale": "L’Australie est un grand pays de natation.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-009",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays vient Sarah Sjöström ?",
   "bonne": "La Suède",
   "faux": [
    "La Suisse",
    "Le Kenya",
    "L’Inde"
   ],
   "explFaux": [
    "Elle n’est pas suisse.",
    "Elle n’est pas kényane.",
    "Elle n’est pas indienne."
   ],
   "orale": "Elle est une grande sprinteuse.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-010",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’ont en commun Phelps, Ledecky et Marchand ?",
   "bonne": "Ils sont champions olympiques de natation",
   "faux": [
    "Ils sont footballeurs",
    "Ils sont skieurs",
    "Ils sont chanteurs"
   ],
   "explFaux": [
    "Ils sont nageurs.",
    "Ils sont nageurs.",
    "Ils sont nageurs."
   ],
   "orale": "Tous ont gagné l’or dans l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-011",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle grande étendue d’eau Gertrude Ederle a-t-elle traversée ?",
   "bonne": "La Manche",
   "faux": [
    "L’océan Pacifique",
    "Le désert du Sahara",
    "La piscine du quartier"
   ],
   "explFaux": [
    "C’est bien trop vaste.",
    "Il n’y a pas d’eau à traverser.",
    "L’exploit était en mer."
   ],
   "orale": "Elle a relié la France à l’Angleterre.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-012",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel champion venait des îles Hawaï ?",
   "bonne": "Duke Kahanamoku",
   "faux": [
    "Vladimir Salnikov",
    "Michael Gross",
    "Kosuke Kitajima"
   ],
   "explFaux": [
    "Vladimir Salnikov est nageur soviétique de longue distance.",
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Kosuke Kitajima est brasseur japonais, doublé en 2004 et 2008."
   ],
   "orale": "Il a aussi fait connaître le surf.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-013",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays vient le brasseur Adam Peaty ?",
   "bonne": "Le Royaume-Uni",
   "faux": [
    "L’Espagne",
    "Le Mexique",
    "L’Égypte"
   ],
   "explFaux": [
    "Il n’est pas espagnol.",
    "Il n’est pas mexicain.",
    "Il n’est pas égyptien."
   ],
   "orale": "Il est anglais.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-014",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle championne hongroise est surnommée « la Dame de fer » ?",
   "bonne": "Katinka Hosszú",
   "faux": [
    "Krisztina Egerszegi",
    "Yana Klochkova",
    "Natalie Coughlin"
   ],
   "explFaux": [
    "Krisztina Egerszegi est dossiste hongroise, cinq titres olympiques.",
    "Yana Klochkova est Ukrainienne spécialiste du quatre nages.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos."
   ],
   "orale": "Elle enchaînait beaucoup de courses.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-015",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays vient le champion Kosuke Kitajima ?",
   "bonne": "Le Japon",
   "faux": [
    "La Norvège",
    "L’Italie",
    "Le Maroc"
   ],
   "explFaux": [
    "Il n’est pas norvégien.",
    "Il n’est pas italien.",
    "Il n’est pas marocain."
   ],
   "orale": "Il est brasseur.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-016",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel nageur était surnommé « l’Albatros » pour ses grands bras ?",
   "bonne": "Michael Gross",
   "faux": [
    "Adam Peaty",
    "Chad le Clos",
    "Aaron Peirsol"
   ],
   "explFaux": [
    "Adam Peaty est brasseur britannique.",
    "Chad le Clos est Sud-Africain spécialiste du papillon.",
    "Aaron Peirsol est dossiste américain."
   ],
   "orale": "L’albatros a de très grandes ailes.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-017",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel nageur célèbre pour son courage nagea lentement mais jusqu’au bout en 2000 ?",
   "bonne": "Éric Moussambani",
   "faux": [
    "Ian Thorpe",
    "Grant Hackett",
    "Pieter van den Hoogenband"
   ],
   "explFaux": [
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Pieter van den Hoogenband est Néerlandais, champion du 100 m en 2000 et 2004."
   ],
   "orale": "Le public l’a encouragé.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-018",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle nageuse australienne a gagné le 100 m trois Jeux de suite ?",
   "bonne": "Dawn Fraser",
   "faux": [
    "Shane Gould",
    "Janet Evans",
    "Kristin Otto"
   ],
   "explFaux": [
    "Shane Gould est Australienne, trois titres individuels en 1972.",
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Kristin Otto est Est-Allemande, six titres en 1988."
   ],
   "orale": "En 1956, 1960 et 1964.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-019",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quel pays vient Pan Zhanle ?",
   "bonne": "La Chine",
   "faux": [
    "La Belgique",
    "Le Chili",
    "La Grèce"
   ],
   "explFaux": [
    "Il n’est pas belge.",
    "Il n’est pas chilien.",
    "Il n’est pas grec."
   ],
   "orale": "Il est un grand sprinteur.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-020",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel grand sprinteur américain a brillé à Tokyo ?",
   "bonne": "Caeleb Dressel",
   "faux": [
    "Mark Spitz",
    "Johnny Weissmuller",
    "Matt Biondi"
   ],
   "explFaux": [
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Johnny Weissmuller est champion des années 1920 devenu Tarzan au cinéma.",
    "Matt Biondi est sprinteur américain des années 1980."
   ],
   "orale": "Il a gagné cinq titres.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-021",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de titres olympiques Michael Phelps a-t-il remportés ?",
   "bonne": "23",
   "faux": [
    "8",
    "12",
    "40"
   ],
   "explFaux": [
    "C’est son total aux seuls Jeux de Pékin.",
    "Il en a bien plus.",
    "C’est trop."
   ],
   "orale": "Aucun sportif n’en a autant.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-022",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de titres Phelps a-t-il gagnés à Pékin 2008 ?",
   "bonne": "8",
   "faux": [
    "5",
    "7",
    "12"
   ],
   "explFaux": [
    "Il en a gagné davantage.",
    "C’était le record de Spitz qu’il a dépassé.",
    "C’est trop."
   ],
   "orale": "Un record sur une seule édition.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-023",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de titres Mark Spitz a-t-il gagnés à Munich ?",
   "bonne": "7",
   "faux": [
    "3",
    "9",
    "12"
   ],
   "explFaux": [
    "Il en a gagné plus.",
    "C’est trop.",
    "C’est beaucoup trop."
   ],
   "orale": "Chacun avec un record du monde.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-024",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a entraîné Michael Phelps ?",
   "bonne": "Bob Bowman",
   "faux": [
    "Philippe Lucas",
    "Denis Auguin",
    "Fabrice Pellerin"
   ],
   "explFaux": [
    "Il a entraîné Laure Manaudou.",
    "Il a entraîné Alain Bernard.",
    "Il a entraîné à Nice."
   ],
   "orale": "Leur duo a duré toute sa carrière.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-025",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a battu Phelps sur 200 m papillon à Londres ?",
   "bonne": "Chad le Clos",
   "faux": [
    "Ryan Lochte",
    "Michael Gross",
    "Ian Thorpe"
   ],
   "explFaux": [
    "Ryan Lochte est Américain polyvalent, rival de Phelps.",
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Ian Thorpe est Australien surnommé « la Torpille »."
   ],
   "orale": "De cinq centièmes.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-026",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel Australien de 17 ans a brillé à Sydney 2000 ?",
   "bonne": "Ian Thorpe",
   "faux": [
    "Grant Hackett",
    "Alexander Popov",
    "Caeleb Dressel"
   ],
   "explFaux": [
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Alexander Popov est sprinteur russe des années 1990.",
    "Caeleb Dressel est sprinteur américain, cinq titres à Tokyo."
   ],
   "orale": "Il a gagné le 400 m dès le premier soir.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-027",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Quel sprinteur russe a doublé 50 et 100 m en 1992 et 1996 ?",
   "bonne": "Alexander Popov",
   "faux": [
    "Vladimir Salnikov",
    "Matt Biondi",
    "Pieter van den Hoogenband"
   ],
   "explFaux": [
    "Vladimir Salnikov est nageur soviétique de longue distance.",
    "Matt Biondi est sprinteur américain des années 1980.",
    "Pieter van den Hoogenband est Néerlandais, champion du 100 m en 2000 et 2004."
   ],
   "orale": "Un style d’une grande pureté.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-028",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Quel Néerlandais a battu Thorpe sur 200 m à Sydney ?",
   "bonne": "Pieter van den Hoogenband",
   "faux": [
    "Grant Hackett",
    "Michael Gross",
    "Ryan Lochte"
   ],
   "explFaux": [
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Ryan Lochte est Américain polyvalent, rival de Phelps."
   ],
   "orale": "Il a aussi gagné le 100 m.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-029",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Quelle Néerlandaise a gagné trois titres en 2000 ?",
   "bonne": "Inge de Bruijn",
   "faux": [
    "Kristin Otto",
    "Sarah Sjöström",
    "Dawn Fraser"
   ],
   "explFaux": [
    "Kristin Otto est Est-Allemande, six titres en 1988.",
    "Sarah Sjöström est sprinteuse suédoise.",
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m."
   ],
   "orale": "Une sprinteuse explosive.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-030",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Quelle Est-Allemande a gagné six titres à Séoul ?",
   "bonne": "Kristin Otto",
   "faux": [
    "Kornelia Ender",
    "Janet Evans",
    "Krisztina Egerszegi"
   ],
   "explFaux": [
    "Kornelia Ender est Est-Allemande, quatre titres en 1976.",
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Krisztina Egerszegi est dossiste hongroise, cinq titres olympiques."
   ],
   "orale": "Son époque est marquée par le dopage d’État.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-031",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Quelle Hongroise a gagné le 200 m dos en 1988, 1992 et 1996 ?",
   "bonne": "Krisztina Egerszegi",
   "faux": [
    "Katinka Hosszú",
    "Yana Klochkova",
    "Kristin Otto"
   ],
   "explFaux": [
    "Katinka Hosszú est Hongroise surnommée « la Dame de fer ».",
    "Yana Klochkova est Ukrainienne spécialiste du quatre nages.",
    "Kristin Otto est Est-Allemande, six titres en 1988."
   ],
   "orale": "Championne dès 14 ans.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-032",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel brasseur britannique a gagné le 100 m en 2016 et 2021 ?",
   "bonne": "Adam Peaty",
   "faux": [
    "Kosuke Kitajima",
    "Chad le Clos",
    "Aaron Peirsol"
   ],
   "explFaux": [
    "Kosuke Kitajima est brasseur japonais, doublé en 2004 et 2008.",
    "Chad le Clos est Sud-Africain spécialiste du papillon.",
    "Aaron Peirsol est dossiste américain."
   ],
   "orale": "Il a révolutionné la brasse.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-033",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel Japonais a fait deux fois le doublé 100 et 200 m brasse ?",
   "bonne": "Kosuke Kitajima",
   "faux": [
    "Adam Peaty",
    "Pan Zhanle",
    "Ryan Lochte"
   ],
   "explFaux": [
    "Adam Peaty est brasseur britannique.",
    "Pan Zhanle est sprinteur chinois, champion du 100 m en 2024.",
    "Ryan Lochte est Américain polyvalent, rival de Phelps."
   ],
   "orale": "En 2004 puis 2008.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-034",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui fut le premier à nager le 100 m en moins d’une minute ?",
   "bonne": "Johnny Weissmuller",
   "faux": [
    "Mark Spitz",
    "Duke Kahanamoku",
    "Matt Biondi"
   ],
   "explFaux": [
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Duke Kahanamoku est champion hawaïen et pionnier du surf.",
    "Matt Biondi est sprinteur américain des années 1980."
   ],
   "orale": "En 1922.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-035",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine a traversé la Manche en 1926 ?",
   "bonne": "Gertrude Ederle",
   "faux": [
    "Janet Evans",
    "Natalie Coughlin",
    "Katie Ledecky"
   ],
   "explFaux": [
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos.",
    "Katie Ledecky est Américaine, reine du demi-fond."
   ],
   "orale": "Elle a battu les temps des hommes d’alors.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-036",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 3,
   "question": "Qui a traversé la Manche le premier, en 1875 ?",
   "bonne": "Matthew Webb",
   "faux": [
    "Johnny Weissmuller",
    "Duke Kahanamoku",
    "Vladimir Salnikov"
   ],
   "explFaux": [
    "Johnny Weissmuller est champion des années 1920 devenu Tarzan au cinéma.",
    "Duke Kahanamoku est champion hawaïen et pionnier du surf.",
    "Vladimir Salnikov est nageur soviétique de longue distance."
   ],
   "orale": "Ce capitaine anglais a mis près de 22 heures.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-037",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle Américaine compte neuf titres olympiques après Paris ?",
   "bonne": "Katie Ledecky",
   "faux": [
    "Janet Evans",
    "Natalie Coughlin",
    "Summer McIntosh"
   ],
   "explFaux": [
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos.",
    "Summer McIntosh est prodige canadienne, trois titres à Paris 2024."
   ],
   "orale": "Un record féminin en natation.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-038",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel Américain a souvent été le rival de Phelps en 4 nages ?",
   "bonne": "Ryan Lochte",
   "faux": [
    "Aaron Peirsol",
    "Matt Biondi",
    "Caeleb Dressel"
   ],
   "explFaux": [
    "Aaron Peirsol est dossiste américain.",
    "Matt Biondi est sprinteur américain des années 1980.",
    "Caeleb Dressel est sprinteur américain, cinq titres à Tokyo."
   ],
   "orale": "Les deux ont livré de beaux duels.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-039",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel Sud-Africain nage le papillon avec brio ?",
   "bonne": "Chad le Clos",
   "faux": [
    "Michael Gross",
    "Grant Hackett",
    "Adam Peaty"
   ],
   "explFaux": [
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Adam Peaty est brasseur britannique."
   ],
   "orale": "Champion olympique en 2012.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-040",
   "theme": "TH_NAT_LEG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "De quel pays vient Katinka Hosszú ?",
   "bonne": "La Hongrie",
   "faux": [
    "La Pologne",
    "La Turquie",
    "La Finlande"
   ],
   "explFaux": [
    "Elle n’est pas polonaise.",
    "Elle n’est pas turque.",
    "Elle n’est pas finlandaise."
   ],
   "orale": "Elle a gagné trois titres à Rio.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-041",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel dossiste américain a gagné les 100 et 200 m dos à Athènes ?",
   "bonne": "Aaron Peirsol",
   "faux": [
    "Ryan Lochte",
    "Michael Phelps",
    "Matt Biondi"
   ],
   "explFaux": [
    "Ryan Lochte est Américain polyvalent, rival de Phelps.",
    "Michael Phelps est Américain aux 23 titres olympiques.",
    "Matt Biondi est sprinteur américain des années 1980."
   ],
   "orale": "Il fut une référence du dos.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-042",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui fut le premier à passer sous les 15 minutes au 1500 m ?",
   "bonne": "Vladimir Salnikov",
   "faux": [
    "Grant Hackett",
    "Mark Spitz",
    "Michael Gross"
   ],
   "explFaux": [
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Michael Gross est Allemand surnommé « l’Albatros »."
   ],
   "orale": "C’était à Moscou en 1980.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-043",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel Australien a gagné le 1500 m en 2000 et 2004 ?",
   "bonne": "Grant Hackett",
   "faux": [
    "Ian Thorpe",
    "Vladimir Salnikov",
    "Pieter van den Hoogenband"
   ],
   "explFaux": [
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Vladimir Salnikov est nageur soviétique de longue distance.",
    "Pieter van den Hoogenband est Néerlandais, champion du 100 m en 2000 et 2004."
   ],
   "orale": "Un géant du demi-fond.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-044",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine fut la vedette du demi-fond en 1988 ?",
   "bonne": "Janet Evans",
   "faux": [
    "Katie Ledecky",
    "Dawn Fraser",
    "Shane Gould"
   ],
   "explFaux": [
    "Katie Ledecky est Américaine, reine du demi-fond.",
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m.",
    "Shane Gould est Australienne, trois titres individuels en 1972."
   ],
   "orale": "Son style à haute fréquence était célèbre.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-045",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle Australienne a gagné cinq médailles à 15 ans à Munich ?",
   "bonne": "Shane Gould",
   "faux": [
    "Dawn Fraser",
    "Kornelia Ender",
    "Inge de Bruijn"
   ],
   "explFaux": [
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m.",
    "Kornelia Ender est Est-Allemande, quatre titres en 1976.",
    "Inge de Bruijn est sprinteuse néerlandaise, star de 2000."
   ],
   "orale": "Dont trois en or.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-046",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle Est-Allemande a brillé à Montréal ?",
   "bonne": "Kornelia Ender",
   "faux": [
    "Kristin Otto",
    "Krisztina Egerszegi",
    "Sarah Sjöström"
   ],
   "explFaux": [
    "Kristin Otto est Est-Allemande, six titres en 1988.",
    "Krisztina Egerszegi est dossiste hongroise, cinq titres olympiques.",
    "Sarah Sjöström est sprinteuse suédoise."
   ],
   "orale": "Quatre titres en 1976.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-047",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle Ukrainienne a doublé les titres en 4 nages en 2000 et 2004 ?",
   "bonne": "Yana Klochkova",
   "faux": [
    "Katinka Hosszú",
    "Krisztina Egerszegi",
    "Natalie Coughlin"
   ],
   "explFaux": [
    "Katinka Hosszú est Hongroise surnommée « la Dame de fer ».",
    "Krisztina Egerszegi est dossiste hongroise, cinq titres olympiques.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos."
   ],
   "orale": "La reine du 4 nages.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-048",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel Américain a gagné sept médailles, dont cinq titres, à Séoul ?",
   "bonne": "Matt Biondi",
   "faux": [
    "Mark Spitz",
    "Michael Phelps",
    "Caeleb Dressel"
   ],
   "explFaux": [
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Michael Phelps est Américain aux 23 titres olympiques.",
    "Caeleb Dressel est sprinteur américain, cinq titres à Tokyo."
   ],
   "orale": "Il fut la star de 1988.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-049",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel nageur a brillé avec le 100 m libre en 46 secondes 40 à Paris ?",
   "bonne": "Pan Zhanle",
   "faux": [
    "Caeleb Dressel",
    "Alexander Popov",
    "Pieter van den Hoogenband"
   ],
   "explFaux": [
    "Caeleb Dressel est sprinteur américain, cinq titres à Tokyo.",
    "Alexander Popov est sprinteur russe des années 1990.",
    "Pieter van den Hoogenband est Néerlandais, champion du 100 m en 2000 et 2004."
   ],
   "orale": "Un record du monde impressionnant.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-050",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel relayeur américain a permis à Phelps de garder l’or à Pékin ?",
   "bonne": "Jason Lezak",
   "faux": [
    "Ryan Lochte",
    "Aaron Peirsol",
    "Matt Biondi"
   ],
   "explFaux": [
    "Ryan Lochte est Américain polyvalent, rival de Phelps.",
    "Aaron Peirsol est dossiste américain.",
    "Matt Biondi est sprinteur américain des années 1980."
   ],
   "orale": "Sa dernière ligne droite est légendaire.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-051",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui fut battu d’un centième par Phelps sur 100 m papillon en 2008 ?",
   "bonne": "Milorad Čavić",
   "faux": [
    "Chad le Clos",
    "Michael Gross",
    "Ryan Lochte"
   ],
   "explFaux": [
    "Chad le Clos est Sud-Africain spécialiste du papillon.",
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Ryan Lochte est Américain polyvalent, rival de Phelps."
   ],
   "orale": "L’arrivée la plus serrée.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-052",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel surnom a Katinka Hosszú ?",
   "bonne": "La Dame de fer",
   "faux": [
    "La Torpille",
    "L’Albatros",
    "La Sirène de Budapest"
   ],
   "explFaux": [
    "C’est Ian Thorpe.",
    "C’est Michael Gross.",
    "Ce n’est pas son surnom connu."
   ],
   "orale": "Pour son endurance.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-053",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle nageuse américaine a remporté douze médailles olympiques entre 2004 et 2012 ?",
   "bonne": "Natalie Coughlin",
   "faux": [
    "Janet Evans",
    "Katie Ledecky",
    "Inge de Bruijn"
   ],
   "explFaux": [
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Katie Ledecky est Américaine, reine du demi-fond.",
    "Inge de Bruijn est sprinteuse néerlandaise, star de 2000."
   ],
   "orale": "Très complète, forte en dos.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-054",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine a aussi douze médailles de 1984 à 2008, à 41 ans pour la dernière ?",
   "bonne": "Dara Torres",
   "faux": [
    "Janet Evans",
    "Natalie Coughlin",
    "Katie Ledecky"
   ],
   "explFaux": [
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos.",
    "Katie Ledecky est Américaine, reine du demi-fond."
   ],
   "orale": "Une longévité exceptionnelle.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-055",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui a gagné le 100 m nage libre à Rio 2016 ?",
   "bonne": "Kyle Chalmers",
   "faux": [
    "Ian Thorpe",
    "Caeleb Dressel",
    "Pan Zhanle"
   ],
   "explFaux": [
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Caeleb Dressel est sprinteur américain, cinq titres à Tokyo.",
    "Pan Zhanle est sprinteur chinois, champion du 100 m en 2024."
   ],
   "orale": "Il avait 18 ans.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-056",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a gagné le 100 m libre à Tokyo ?",
   "bonne": "Caeleb Dressel",
   "faux": [
    "Pan Zhanle",
    "Alexander Popov",
    "Matt Biondi"
   ],
   "explFaux": [
    "Pan Zhanle est sprinteur chinois, champion du 100 m en 2024.",
    "Alexander Popov est sprinteur russe des années 1990.",
    "Matt Biondi est sprinteur américain des années 1980."
   ],
   "orale": "Sa puissance au départ a fait la différence.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-057",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Qui est la première femme à avoir nagé le 100 m en moins d’une minute ?",
   "bonne": "Dawn Fraser",
   "faux": [
    "Shane Gould",
    "Kornelia Ender",
    "Kristin Otto"
   ],
   "explFaux": [
    "Shane Gould est Australienne, trois titres individuels en 1972.",
    "Kornelia Ender est Est-Allemande, quatre titres en 1976.",
    "Kristin Otto est Est-Allemande, six titres en 1988."
   ],
   "orale": "En 1962.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-058",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel Américain dit « le Duke » a gagné l’or en 1912 ?",
   "bonne": "Duke Kahanamoku",
   "faux": [
    "Johnny Weissmuller",
    "Mark Spitz",
    "Matt Biondi"
   ],
   "explFaux": [
    "Johnny Weissmuller est champion des années 1920 devenu Tarzan au cinéma.",
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Matt Biondi est sprinteur américain des années 1980."
   ],
   "orale": "Il popularisa le battement de jambes rapide.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-059",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle Suédoise a gagné le 50 et le 100 m à Paris 2024 ?",
   "bonne": "Sarah Sjöström",
   "faux": [
    "Inge de Bruijn",
    "Summer McIntosh",
    "Katie Ledecky"
   ],
   "explFaux": [
    "Inge de Bruijn est sprinteuse néerlandaise, star de 2000.",
    "Summer McIntosh est prodige canadienne, trois titres à Paris 2024.",
    "Katie Ledecky est Américaine, reine du demi-fond."
   ],
   "orale": "À 30 ans, un doublé superbe.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-060",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADO"
   ],
   "difficulte": 3,
   "question": "Quel Allemand a gagné le 200 m libre en 1984 ?",
   "bonne": "Michael Gross",
   "faux": [
    "Michael Phelps",
    "Ian Thorpe",
    "Pieter van den Hoogenband"
   ],
   "explFaux": [
    "Michael Phelps est Américain aux 23 titres olympiques.",
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Pieter van den Hoogenband est Néerlandais, champion du 100 m en 2000 et 2004."
   ],
   "orale": "L’Albatros brillait aussi en papillon.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-061",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Australienne a gagné sept médailles à Tokyo ?",
   "bonne": "Emma McKeon",
   "faux": [
    "Dawn Fraser",
    "Shane Gould",
    "Summer McIntosh"
   ],
   "explFaux": [
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m.",
    "Shane Gould est Australienne, trois titres individuels en 1972.",
    "Summer McIntosh est prodige canadienne, trois titres à Paris 2024."
   ],
   "orale": "Dont quatre en or.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-062",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle Australienne a doublé 200 et 400 m libre à Tokyo, surnommée « Terminator » ?",
   "bonne": "Ariarne Titmus",
   "faux": [
    "Emma McKeon",
    "Kaylee McKeown",
    "Mollie O’Callaghan"
   ],
   "explFaux": [
    "Emma McKeon est sprinteuse australienne.",
    "Kaylee McKeown est dossiste australienne.",
    "Mollie O’Callaghan est Australienne spécialiste du 200 m libre."
   ],
   "orale": "Elle a battu Ledecky.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-063",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle dossiste australienne a doublé 100 et 200 m dos en 2021 et 2024 ?",
   "bonne": "Kaylee McKeown",
   "faux": [
    "Emma McKeon",
    "Ariarne Titmus",
    "Natalie Coughlin"
   ],
   "explFaux": [
    "Emma McKeon est sprinteuse australienne.",
    "Ariarne Titmus est Australienne spécialiste des 200 et 400 m.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos."
   ],
   "orale": "Un quatre sur quatre rare.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-064",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Qui a gagné le 100 m dos hommes à Paris 2024 ?",
   "bonne": "Thomas Ceccon",
   "faux": [
    "Aaron Peirsol",
    "Ryan Lochte",
    "Adam Peaty"
   ],
   "explFaux": [
    "Aaron Peirsol est dossiste américain.",
    "Ryan Lochte est Américain polyvalent, rival de Phelps.",
    "Adam Peaty est brasseur britannique."
   ],
   "orale": "L’Italien s’est imposé.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-065",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Roumain a gagné le 200 m libre à Paris ?",
   "bonne": "David Popovici",
   "faux": [
    "Pan Zhanle",
    "Michael Gross",
    "Ian Thorpe"
   ],
   "explFaux": [
    "Pan Zhanle est sprinteur chinois, champion du 100 m en 2024.",
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Ian Thorpe est Australien surnommé « la Torpille »."
   ],
   "orale": "Une grande étoile européenne.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-066",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel Hongrois a gagné le 200 m papillon à Tokyo ?",
   "bonne": "Kristóf Milák",
   "faux": [
    "Chad le Clos",
    "Michael Phelps",
    "Michael Gross"
   ],
   "explFaux": [
    "Chad le Clos est Sud-Africain spécialiste du papillon.",
    "Michael Phelps est Américain aux 23 titres olympiques.",
    "Michael Gross est Allemand surnommé « l’Albatros »."
   ],
   "orale": "Il a aussi détenu le record du monde.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-067",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Sud-Africaine a gagné le 200 m brasse à Tokyo avec un record du monde ?",
   "bonne": "Tatjana Schoenmaker",
   "faux": [
    "Yana Klochkova",
    "Katinka Hosszú",
    "Sarah Sjöström"
   ],
   "explFaux": [
    "Yana Klochkova est Ukrainienne spécialiste du quatre nages.",
    "Katinka Hosszú est Hongroise surnommée « la Dame de fer ».",
    "Sarah Sjöström est sprinteuse suédoise."
   ],
   "orale": "Une émotion forte.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-068",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel Tunisien de 18 ans a créé la surprise à Tokyo sur 400 m ?",
   "bonne": "Ahmed Hafnaoui",
   "faux": [
    "Oussama Mellouli",
    "Grant Hackett",
    "Vladimir Salnikov"
   ],
   "explFaux": [
    "Champion du 1500 m en 2008, il n’a pas créé cette surprise.",
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Vladimir Salnikov est nageur soviétique de longue distance."
   ],
   "orale": "Parti d’une ligne extérieure.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-069",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Lituanienne fut championne olympique à 15 ans en 2012 ?",
   "bonne": "Rūta Meilutytė",
   "faux": [
    "Summer McIntosh",
    "Shane Gould",
    "Sarah Sjöström"
   ],
   "explFaux": [
    "Summer McIntosh est prodige canadienne, trois titres à Paris 2024.",
    "Shane Gould est Australienne, trois titres individuels en 1972.",
    "Sarah Sjöström est sprinteuse suédoise."
   ],
   "orale": "Sur 100 m brasse.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-070",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Chinois controversé a brillé en demi-fond dans les années 2010 ?",
   "bonne": "Sun Yang",
   "faux": [
    "Pan Zhanle",
    "Kosuke Kitajima",
    "Grant Hackett"
   ],
   "explFaux": [
    "Pan Zhanle est sprinteur chinois, champion du 100 m en 2024.",
    "Kosuke Kitajima est brasseur japonais, doublé en 2004 et 2008.",
    "Grant Hackett est Australien spécialiste du 1500 m."
   ],
   "orale": "Il fut ensuite suspendu.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-071",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel Britannique fut champion du 200 m libre à Tokyo ?",
   "bonne": "Tom Dean",
   "faux": [
    "Adam Peaty",
    "Ian Thorpe",
    "Chad le Clos"
   ],
   "explFaux": [
    "Adam Peaty est brasseur britannique.",
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Chad le Clos est Sud-Africain spécialiste du papillon."
   ],
   "orale": "Avec Duncan Scott deuxième.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-072",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel Italien a gagné le 1500 m en 2016 ?",
   "bonne": "Gregorio Paltrinieri",
   "faux": [
    "Thomas Ceccon",
    "Grant Hackett",
    "Vladimir Salnikov"
   ],
   "explFaux": [
    "Thomas Ceccon est dossiste italien.",
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Vladimir Salnikov est nageur soviétique de longue distance."
   ],
   "orale": "Il brille aussi en eau libre.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-073",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel Singapourien a battu Phelps en 2016 ?",
   "bonne": "Joseph Schooling",
   "faux": [
    "Chad le Clos",
    "Kosuke Kitajima",
    "Pan Zhanle"
   ],
   "explFaux": [
    "Chad le Clos est Sud-Africain spécialiste du papillon.",
    "Kosuke Kitajima est brasseur japonais, doublé en 2004 et 2008.",
    "Pan Zhanle est sprinteur chinois, champion du 100 m en 2024."
   ],
   "orale": "Sur 100 m papillon.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-074",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine fut championne du 100 m dos en 2012 à 17 ans : Missy… ?",
   "bonne": "Franklin",
   "faux": [
    "Elliott",
    "Higgins",
    "Robertson"
   ],
   "explFaux": [
    "C’est une rappeuse.",
    "C’est une autre personne.",
    "C’est une autre personne."
   ],
   "orale": "Elle a gagné quatre titres à Londres.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-075",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine fut la première Afro-Américaine championne olympique individuelle en natation ?",
   "bonne": "Simone Manuel",
   "faux": [
    "Simone Biles",
    "Natalie Coughlin",
    "Dara Torres"
   ],
   "explFaux": [
    "C’est une gymnaste.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos.",
    "Elle n’est pas la nageuse concernée."
   ],
   "orale": "Sur 100 m en 2016.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-076",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qui détient le surnom de « GOAT » des bassins ?",
   "bonne": "Michael Phelps",
   "faux": [
    "Ian Thorpe",
    "Mark Spitz",
    "Caeleb Dressel"
   ],
   "explFaux": [
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Caeleb Dressel est sprinteur américain, cinq titres à Tokyo."
   ],
   "orale": "Au vu de son palmarès.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-077",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel nageur russe a doublé les titres en dos à Tokyo ?",
   "bonne": "Evgeny Rylov",
   "faux": [
    "Alexander Popov",
    "Vladimir Salnikov",
    "Aaron Peirsol"
   ],
   "explFaux": [
    "Alexander Popov est sprinteur russe des années 1990.",
    "Vladimir Salnikov est nageur soviétique de longue distance.",
    "Aaron Peirsol est dossiste américain."
   ],
   "orale": "100 et 200 m dos.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-078",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel Américain a gagné le 800 m libre à Tokyo grâce à son finish ?",
   "bonne": "Bobby Finke",
   "faux": [
    "Ryan Lochte",
    "Grant Hackett",
    "Michael Phelps"
   ],
   "explFaux": [
    "Ryan Lochte est Américain polyvalent, rival de Phelps.",
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Michael Phelps est Américain aux 23 titres olympiques."
   ],
   "orale": "Il est célèbre pour son dernier sprint.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-079",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Australienne a gagné le 200 m nage libre à Paris 2024 ?",
   "bonne": "Mollie O’Callaghan",
   "faux": [
    "Dawn Fraser",
    "Shane Gould",
    "Katie Ledecky"
   ],
   "explFaux": [
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m.",
    "Shane Gould est Australienne, trois titres individuels en 1972.",
    "Katie Ledecky est Américaine, reine du demi-fond."
   ],
   "orale": "Elle a devancé Ariarne Titmus.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-080",
   "theme": "TH_NAT_LEG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle Australienne a gagné le 50 m libre à Tokyo et a brillé en relais ?",
   "bonne": "Emma McKeon",
   "faux": [
    "Ariarne Titmus",
    "Kaylee McKeown",
    "Dawn Fraser"
   ],
   "explFaux": [
    "Ariarne Titmus est Australienne spécialiste des 200 et 400 m.",
    "Kaylee McKeown est dossiste australienne.",
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m."
   ],
   "orale": "Elle a dominé le sprint.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-081",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel nageur américain fut champion avant de devenir sauveteur à l’écran : Buster… ?",
   "bonne": "Crabbe",
   "faux": [
    "Keaton",
    "Douglas",
    "Posey"
   ],
   "explFaux": [
    "C’est un acteur comique, pas un champion de natation.",
    "C’est un boxeur.",
    "C’est un joueur de baseball."
   ],
   "orale": "Il incarna aussi Flash Gordon.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-082",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle nageuse américaine est devenue vedette des films aquatiques ?",
   "bonne": "Esther Williams",
   "faux": [
    "Gertrude Ederle",
    "Janet Evans",
    "Dawn Fraser"
   ],
   "explFaux": [
    "Gertrude Ederle est première femme à traverser la Manche à la nage.",
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m."
   ],
   "orale": "Ses ballets nautiques ont marqué Hollywood.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-083",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine a gagné trois titres à Mexico 1968 ?",
   "bonne": "Debbie Meyer",
   "faux": [
    "Janet Evans",
    "Shane Gould",
    "Katie Ledecky"
   ],
   "explFaux": [
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Shane Gould est Australienne, trois titres individuels en 1972.",
    "Katie Ledecky est Américaine, reine du demi-fond."
   ],
   "orale": "Sur 200, 400 et 800 m.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-084",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Australien fut triple champion olympique dans les années 1950 : Murray… ?",
   "bonne": "Rose",
   "faux": [
    "Walker",
    "Gray",
    "Murdoch"
   ],
   "explFaux": [
    "C’est un autre nom.",
    "C’est un autre nom.",
    "C’est un magnat de la presse."
   ],
   "orale": "Il brillait en demi-fond.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-085",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Néerlandaise fut la star des bassins à Berlin en 1936 ?",
   "bonne": "Rie Mastenbroek",
   "faux": [
    "Inge de Bruijn",
    "Dawn Fraser",
    "Kristin Otto"
   ],
   "explFaux": [
    "Inge de Bruijn est sprinteuse néerlandaise, star de 2000.",
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m.",
    "Kristin Otto est Est-Allemande, six titres en 1988."
   ],
   "orale": "Elle a gagné trois titres.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-086",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Japonais est appelé « le poisson volant » d’après-guerre ?",
   "bonne": "Hironoshin Furuhashi",
   "faux": [
    "Kosuke Kitajima",
    "Daiya Seto",
    "Ryosuke Irie"
   ],
   "explFaux": [
    "Kosuke Kitajima est brasseur japonais, doublé en 2004 et 2008.",
    "Il est contemporain.",
    "Il est contemporain."
   ],
   "orale": "Ses records ont redonné fierté au Japon.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-087",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine compte douze médailles dont la dernière à 41 ans ?",
   "bonne": "Dara Torres",
   "faux": [
    "Janet Evans",
    "Natalie Coughlin",
    "Katie Ledecky"
   ],
   "explFaux": [
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos.",
    "Katie Ledecky est Américaine, reine du demi-fond."
   ],
   "orale": "À Pékin en 2008.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-088",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Canadien a gagné le 100 m brasse en 1984 : Victor… ?",
   "bonne": "Davis",
   "faux": [
    "Hugo",
    "Mature",
    "Borge"
   ],
   "explFaux": [
    "C’est un écrivain.",
    "C’est un acteur.",
    "C’est un pianiste."
   ],
   "orale": "Il a brillé sur 200 m brasse à Los Angeles.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-089",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Allemand de l’Est domina le dos de 1968 à 1976 ?",
   "bonne": "Roland Matthes",
   "faux": [
    "Michael Gross",
    "Aaron Peirsol",
    "Alexander Popov"
   ],
   "explFaux": [
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Aaron Peirsol est dossiste américain.",
    "Alexander Popov est sprinteur russe des années 1990."
   ],
   "orale": "Longtemps invaincu.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-090",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Surinamais a battu Biondi sur 100 m papillon en 1988 ?",
   "bonne": "Anthony Nesty",
   "faux": [
    "Chad le Clos",
    "Michael Gross",
    "Pablo Morales"
   ],
   "explFaux": [
    "Chad le Clos est Sud-Africain spécialiste du papillon.",
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Il a gagné en 1992."
   ],
   "orale": "Premier titre de son pays.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-091",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qui a gagné le 100 m papillon en 1992 après un retour ?",
   "bonne": "Pablo Morales",
   "faux": [
    "Matt Biondi",
    "Anthony Nesty",
    "Michael Gross"
   ],
   "explFaux": [
    "Matt Biondi est sprinteur américain des années 1980.",
    "Il fut troisième.",
    "Michael Gross est Allemand surnommé « l’Albatros »."
   ],
   "orale": "Il revenait après avoir arrêté.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-092",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Américain a gagné le 100 m libre en 1976 : Jim… ?",
   "bonne": "Montgomery",
   "faux": [
    "Morrison",
    "Carrey",
    "Jones"
   ],
   "explFaux": [
    "C’est un chanteur.",
    "C’est un acteur.",
    "C’est un nom courant."
   ],
   "orale": "Premier sous les 50 secondes.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-093",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Australienne fut championne dans les années 1990-2000 : Susie… ?",
   "bonne": "O’Neill",
   "faux": [
    "Wong",
    "Boyle",
    "Quatro"
   ],
   "explFaux": [
    "C’est une artiste.",
    "C’est une chanteuse.",
    "C’est une rockeuse."
   ],
   "orale": "Surnommée « Madame Papillon ».",
   "detail": ""
  },
  {
   "id": "NAT-LEG-094",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Chinoise fut championne du 100 m libre en 1992 : Zhuang… ?",
   "bonne": "Yong",
   "faux": [
    "Zedong",
    "Zi",
    "Wei"
   ],
   "explFaux": [
    "C’est un pongiste.",
    "C’est un philosophe antique.",
    "Ce n’est pas son nom."
   ],
   "orale": "Une des premières stars chinoises.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-095",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Espagnol a gagné le 200 m dos en 1992 : Martín… ?",
   "bonne": "López-Zubero",
   "faux": [
    "Fiz",
    "Indurain",
    "Delgado"
   ],
   "explFaux": [
    "C’est un marathonien.",
    "C’est un cycliste.",
    "C’est un cycliste."
   ],
   "orale": "Il a brillé à Barcelone.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-096",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Irlandaise a gagné trois titres à Atlanta, puis fut suspendue : Michelle… ?",
   "bonne": "Smith",
   "faux": [
    "Obama",
    "Pfeiffer",
    "Yeoh"
   ],
   "explFaux": [
    "C’est une ancienne première dame.",
    "C’est une actrice.",
    "C’est une actrice."
   ],
   "orale": "Son palmarès reste controversé.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-097",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Néo-Zélandais a gagné les 200 et 400 m libre en 1996 ?",
   "bonne": "Danyon Loader",
   "faux": [
    "Ian Thorpe",
    "Grant Hackett",
    "Michael Gross"
   ],
   "explFaux": [
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Grant Hackett est Australien spécialiste du 1500 m.",
    "Michael Gross est Allemand surnommé « l’Albatros »."
   ],
   "orale": "Il a réussi le doublé à Atlanta.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-098",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel Américain a gagné le 200 m dos et a marqué le dos en 1996 : Brad… ?",
   "bonne": "Bridgewater",
   "faux": [
    "Pitt",
    "Gilbert",
    "Friedel"
   ],
   "explFaux": [
    "C’est un acteur.",
    "C’est un entraîneur de tennis.",
    "C’est un footballeur."
   ],
   "orale": "Champion à Atlanta.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-099",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Sud-Africaine fut championne du 100 m brasse en 1996 : Penny… ?",
   "bonne": "Heyns",
   "faux": [
    "Lane",
    "Marshall",
    "Oleksiak"
   ],
   "explFaux": [
    "C’est un personnage.",
    "C’est une réalisatrice.",
    "C’est une Canadienne."
   ],
   "orale": "Doublé 100 et 200 m.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-100",
   "theme": "TH_NAT_LEG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle Américaine a remporté quatre titres à Londres à 17 ans ?",
   "bonne": "Missy Franklin",
   "faux": [
    "Janet Evans",
    "Natalie Coughlin",
    "Dara Torres"
   ],
   "explFaux": [
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Natalie Coughlin est Américaine polyvalente, forte en dos.",
    "Dara Torres est sprinteuse américaine à la très longue carrière."
   ],
   "orale": "Une grande dossiste.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-101",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Qui fut le célèbre Tarzan sorti des bassins ?",
   "bonne": "Johnny Weissmuller",
   "faux": [
    "Mark Spitz",
    "Duke Kahanamoku",
    "Matt Biondi"
   ],
   "explFaux": [
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Duke Kahanamoku est champion hawaïen et pionnier du surf.",
    "Matt Biondi est sprinteur américain des années 1980."
   ],
   "orale": "Cinq titres olympiques avant Hollywood.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-102",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Aux Jeux de quelle ville Mark Spitz a-t-il brillé en 1972 ?",
   "bonne": "Munich",
   "faux": [
    "Mexico",
    "Montréal",
    "Moscou"
   ],
   "explFaux": [
    "C’étaient les Jeux de 1968.",
    "C’étaient ceux de 1976.",
    "C’étaient ceux de 1980."
   ],
   "orale": "Il en est reparti avec sept titres.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-103",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel champion des années 1970 posait avec ses médailles autour du cou ?",
   "bonne": "Mark Spitz",
   "faux": [
    "Michael Gross",
    "Ian Thorpe",
    "Alexander Popov"
   ],
   "explFaux": [
    "Michael Gross est Allemand surnommé « l’Albatros ».",
    "Ian Thorpe est Australien surnommé « la Torpille ».",
    "Alexander Popov est sprinteur russe des années 1990."
   ],
   "orale": "La photo a fait le tour du monde.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-104",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle « sirène » d’Hollywood fut d’abord championne de natation ?",
   "bonne": "Esther Williams",
   "faux": [
    "Marilyn Monroe",
    "Grace Kelly",
    "Audrey Hepburn"
   ],
   "explFaux": [
    "Elle n’était pas championne.",
    "Elle n’était pas nageuse de compétition.",
    "Elle n’était pas nageuse."
   ],
   "orale": "Ses films sont restés célèbres.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-105",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle Australienne dominait le sprint vers 1960 ?",
   "bonne": "Dawn Fraser",
   "faux": [
    "Shane Gould",
    "Inge de Bruijn",
    "Sarah Sjöström"
   ],
   "explFaux": [
    "Shane Gould est Australienne, trois titres individuels en 1972.",
    "Inge de Bruijn est sprinteuse néerlandaise, star de 2000.",
    "Sarah Sjöström est sprinteuse suédoise."
   ],
   "orale": "Une personnalité très populaire.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-106",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Qui a gagné le 100 m en 1924 à Paris ?",
   "bonne": "Johnny Weissmuller",
   "faux": [
    "Duke Kahanamoku",
    "Mark Spitz",
    "Matt Biondi"
   ],
   "explFaux": [
    "Duke Kahanamoku est champion hawaïen et pionnier du surf.",
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Matt Biondi est sprinteur américain des années 1980."
   ],
   "orale": "Il battit Kahanamoku.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-107",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel pays dominait souvent la natation avec l’Australie ?",
   "bonne": "Les États-Unis",
   "faux": [
    "La Suisse",
    "Le Portugal",
    "L’Islande"
   ],
   "explFaux": [
    "Elle n’est pas une grande puissance des bassins.",
    "Il a peu de titres.",
    "Elle a peu de titres."
   ],
   "orale": "Une rivalité classique.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-108",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle Allemagne fut au cœur d’un dopage organisé ?",
   "bonne": "L’Allemagne de l’Est",
   "faux": [
    "L’Allemagne de l’Ouest",
    "L’Autriche",
    "La Suisse"
   ],
   "explFaux": [
    "Le système d’État connu est celui de l’Est.",
    "Elle n’est pas concernée par ce système.",
    "Elle n’est pas concernée."
   ],
   "orale": "Des archives l’ont montré après 1990.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-109",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle traversée Matthew Webb a-t-il réussie ?",
   "bonne": "La Manche",
   "faux": [
    "L’Atlantique",
    "La Méditerranée d’un bout à l’autre",
    "Le lac de Genève"
   ],
   "explFaux": [
    "Personne ne l’a traversé ainsi à l’époque.",
    "C’est bien trop long.",
    "Ce n’est pas son exploit célèbre."
   ],
   "orale": "En 1875.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-110",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle nageuse reçut un triomphe à New York après avoir traversé la Manche ?",
   "bonne": "Gertrude Ederle",
   "faux": [
    "Dawn Fraser",
    "Kristin Otto",
    "Janet Evans"
   ],
   "explFaux": [
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m.",
    "Kristin Otto est Est-Allemande, six titres en 1988.",
    "Janet Evans est Américaine de demi-fond, vedette en 1988."
   ],
   "orale": "C’était en 1926.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-111",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel Hawaïen fit découvrir le surf au monde ?",
   "bonne": "Duke Kahanamoku",
   "faux": [
    "Johnny Weissmuller",
    "Mark Spitz",
    "Buster Crabbe"
   ],
   "explFaux": [
    "Johnny Weissmuller est champion des années 1920 devenu Tarzan au cinéma.",
    "Mark Spitz est Américain aux sept titres en 1972.",
    "Il était nageur et acteur."
   ],
   "orale": "Un grand ambassadeur des îles.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-112",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel style Weissmuller utilisait-il ?",
   "bonne": "Le crawl",
   "faux": [
    "La brasse",
    "Le papillon",
    "La nage indienne"
   ],
   "explFaux": [
    "Il brillait en nage libre.",
    "Il n’existait pas encore.",
    "Elle était déjà dépassée."
   ],
   "orale": "La tête haute, très rapide.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-113",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel Britannique fut champion de brasse à Moscou : Duncan… ?",
   "bonne": "Goodhew",
   "faux": [
    "Disney",
    "Edwards",
    "James"
   ],
   "explFaux": [
    "C’est un nom de studio.",
    "C’est un sauteur à ski connu sous un surnom.",
    "Ce n’est pas le nageur."
   ],
   "orale": "Reconnaissable à son crâne chauve.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-114",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel nageur soviétique a brillé en 1980 puis en 1988 ?",
   "bonne": "Vladimir Salnikov",
   "faux": [
    "Alexander Popov",
    "Lev Yachine",
    "Valeri Borzov"
   ],
   "explFaux": [
    "Alexander Popov est sprinteur russe des années 1990.",
    "C’était un gardien de football.",
    "C’était un sprinteur d’athlétisme."
   ],
   "orale": "Un retour très applaudi.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-115",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel Allemand de l’Ouest brillait en 1984 ?",
   "bonne": "Michael Gross",
   "faux": [
    "Roland Matthes",
    "Franz Beckenbauer",
    "Boris Becker"
   ],
   "explFaux": [
    "Roland Matthes est dossiste est-allemand.",
    "C’était un footballeur.",
    "C’était un tennisman."
   ],
   "orale": "L’Albatros.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-116",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle jeune Australienne fit sensation en 1972 ?",
   "bonne": "Shane Gould",
   "faux": [
    "Dawn Fraser",
    "Kornelia Ender",
    "Olga Korbut"
   ],
   "explFaux": [
    "Dawn Fraser est Australienne, trois titres de suite sur 100 m.",
    "Kornelia Ender est Est-Allemande, quatre titres en 1976.",
    "C’était une gymnaste."
   ],
   "orale": "Elle avait 15 ans.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-117",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel événement entoura les Jeux de 1980 à Moscou ?",
   "bonne": "Un boycott mené par les États-Unis",
   "faux": [
    "Une absence de piscine",
    "Une annulation totale",
    "L’arrivée du papillon"
   ],
   "explFaux": [
    "Les épreuves ont bien eu lieu.",
    "Les Jeux ont eu lieu.",
    "Le papillon existait déjà."
   ],
   "orale": "Plusieurs champions n’y furent pas.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-118",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel maillot les nageuses portaient-elles autrefois ?",
   "bonne": "Un maillot une pièce en tissu",
   "faux": [
    "Une combinaison en polyuréthane",
    "Une combinaison de ski",
    "Un kimono"
   ],
   "explFaux": [
    "Ces combinaisons datent des années 2000.",
    "On ne nage pas avec.",
    "C’est une tenue japonaise."
   ],
   "orale": "Les tissus ont beaucoup évolué.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-119",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Qui fit sensation en 1968 avec trois titres en demi-fond ?",
   "bonne": "Debbie Meyer",
   "faux": [
    "Katie Ledecky",
    "Janet Evans",
    "Gertrude Ederle"
   ],
   "explFaux": [
    "Katie Ledecky est Américaine, reine du demi-fond.",
    "Janet Evans est Américaine de demi-fond, vedette en 1988.",
    "Gertrude Ederle est première femme à traverser la Manche à la nage."
   ],
   "orale": "Elle avait 16 ans.",
   "detail": ""
  },
  {
   "id": "NAT-LEG-120",
   "theme": "TH_NAT_LEG",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle nage Esther Williams a-t-elle mise en scène au cinéma ?",
   "bonne": "Des ballets aquatiques",
   "faux": [
    "Des courses de ski",
    "Des combats de boxe",
    "Des courses de chevaux"
   ],
   "explFaux": [
    "Il s’agit d’un sport de neige.",
    "Ce n’est pas un spectacle aquatique.",
    "Ce n’est pas un spectacle aquatique."
   ],
   "orale": "Ses chorégraphies annonçaient la natation artistique.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-001",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quelle nage avance-t-on allongé sur le dos ?",
   "bonne": "Le dos crawlé",
   "faux": [
    "La brasse",
    "Le papillon",
    "Le crawl"
   ],
   "explFaux": [
    "La brasse se nage sur le ventre.",
    "Le papillon se nage sur le ventre.",
    "Le crawl se nage sur le ventre."
   ],
   "orale": "On regarde le plafond en battant des jambes.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-002",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle nage ressemble aux mouvements d’une grenouille ?",
   "bonne": "La brasse",
   "faux": [
    "Le crawl",
    "Le dos crawlé",
    "Le papillon"
   ],
   "explFaux": [
    "En crawl, les jambes battent l’une après l’autre.",
    "En dos, les jambes battent aussi en alternance.",
    "En papillon, les jambes ondulent ensemble."
   ],
   "orale": "Les jambes se plient puis poussent, comme une grenouille.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-003",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle nage porte le nom d’un insecte ?",
   "bonne": "Le papillon",
   "faux": [
    "La brasse",
    "Le crawl",
    "Le dos crawlé"
   ],
   "explFaux": [
    "La brasse ne désigne pas un insecte.",
    "Crawl vient d’un mot anglais signifiant ramper.",
    "Le dos désigne une partie du corps."
   ],
   "orale": "Les deux bras passent ensemble au-dessus de l’eau, comme des ailes.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-004",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Avec quoi protège-t-on ses yeux sous l’eau ?",
   "bonne": "Des lunettes de natation",
   "faux": [
    "Un bonnet",
    "Des palmes",
    "Une planche"
   ],
   "explFaux": [
    "Le bonnet couvre les cheveux.",
    "Les palmes se mettent aux pieds.",
    "La planche aide à flotter."
   ],
   "orale": "Elles empêchent l’eau d’entrer dans les yeux.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-005",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que met-on souvent sur ses cheveux à la piscine ?",
   "bonne": "Un bonnet de bain",
   "faux": [
    "Un casque de vélo",
    "Un chapeau de paille",
    "Une cagoule en laine"
   ],
   "explFaux": [
    "Le casque protège à vélo.",
    "Le chapeau sert contre le soleil.",
    "La laine s’alourdirait dans l’eau."
   ],
   "orale": "Il garde les cheveux en place.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-006",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que tient-on dans les mains pour travailler les jambes ?",
   "bonne": "Une planche",
   "faux": [
    "Un tuba",
    "Un plot",
    "Une ligne d’eau"
   ],
   "explFaux": [
    "Le tuba sert à respirer.",
    "Le plot est l’endroit d’où l’on plonge.",
    "La ligne d’eau sépare les couloirs."
   ],
   "orale": "La planche soutient les bras pendant qu’on bat des pieds.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-007",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que font les jambes en crawl ?",
   "bonne": "Des battements alternés",
   "faux": [
    "Un ciseau de grenouille",
    "Des sauts joints",
    "Elles restent immobiles"
   ],
   "explFaux": [
    "Ce mouvement est celui de la brasse.",
    "On ne saute pas en nageant.",
    "Les jambes aident à rester à plat et à avancer."
   ],
   "orale": "Une jambe monte pendant que l’autre descend.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-008",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment respire-t-on quand on nage ?",
   "bonne": "On inspire hors de l’eau",
   "faux": [
    "On inspire sous l’eau",
    "On ne respire jamais",
    "On respire avec les pieds"
   ],
   "explFaux": [
    "Sous l’eau, on avalerait de l’eau.",
    "Le nageur a besoin d’air régulièrement.",
    "On respire avec la bouche et le nez."
   ],
   "orale": "On prend l’air la tête tournée ou levée, puis on souffle dans l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-009",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait-on avec l’air quand le visage est dans l’eau ?",
   "bonne": "On souffle doucement",
   "faux": [
    "On aspire fort",
    "On avale de l’eau",
    "On gonfle les joues pour toujours"
   ],
   "explFaux": [
    "Aspirer ferait entrer de l’eau.",
    "Avaler de l’eau n’aide pas à nager.",
    "Il faut vider l’air pour en reprendre."
   ],
   "orale": "Les bulles montrent que l’on souffle.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-010",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on l’entrée dans l’eau la tête la première ?",
   "bonne": "Un plongeon",
   "faux": [
    "Une bombe",
    "Une glissade sur les pieds",
    "Un virage"
   ],
   "explFaux": [
    "La bombe se fait recroquevillé.",
    "Les pieds entrent alors en premier.",
    "Le virage se fait au bout du bassin."
   ],
   "orale": "On entre mains puis tête, là où c’est profond et autorisé.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-011",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on le couloir où l’on nage ?",
   "bonne": "Une ligne d’eau",
   "faux": [
    "Une piste de ski",
    "Un toboggan",
    "Un vestiaire"
   ],
   "explFaux": [
    "La piste de ski est sur la neige.",
    "Le toboggan sert à glisser.",
    "Le vestiaire sert à se changer."
   ],
   "orale": "Des flotteurs séparent les couloirs.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-012",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quand on fait l’étoile sur l’eau, que fait-on ?",
   "bonne": "On flotte bras et jambes écartés",
   "faux": [
    "On coule au fond",
    "On court dans le bassin",
    "On saute du bord"
   ],
   "explFaux": [
    "L’étoile sert à rester en surface.",
    "On ne court pas dans l’eau pour faire l’étoile.",
    "Le saut est une entrée dans l’eau."
   ],
   "orale": "Le corps détendu flotte mieux.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-013",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel objet long et souple aide les débutants à flotter ?",
   "bonne": "Une frite",
   "faux": [
    "Un plot",
    "Une corde à sauter",
    "Un sifflet"
   ],
   "explFaux": [
    "Le plot est fixe au bord du bassin.",
    "La corde ne flotte pas assez.",
    "Le sifflet sert à donner des signaux."
   ],
   "orale": "La frite en mousse soutient le corps.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-014",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que met-on aux pieds pour avancer plus vite à l’entraînement ?",
   "bonne": "Des palmes",
   "faux": [
    "Des bottes",
    "Des patins",
    "Des chaussettes"
   ],
   "explFaux": [
    "Les bottes se rempliraient d’eau.",
    "Les patins servent sur la glace ou le sol.",
    "Elles ne poussent pas davantage d’eau."
   ],
   "orale": "Elles agrandissent la surface qui pousse l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-015",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que faut-il faire avant d’aller dans le bassin ?",
   "bonne": "Se doucher",
   "faux": [
    "Manger un gâteau dans l’eau",
    "Garder ses chaussures",
    "Courir sur le bord"
   ],
   "explFaux": [
    "La nourriture salirait le bassin.",
    "Les chaussures apportent de la saleté.",
    "Courir fait glisser."
   ],
   "orale": "La douche garde l’eau propre.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-016",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle partie du corps tire surtout l’eau en crawl ?",
   "bonne": "Les bras",
   "faux": [
    "Les oreilles",
    "Le nez",
    "Les genoux seuls"
   ],
   "explFaux": [
    "Les oreilles ne propulsent pas.",
    "Le nez sert à souffler.",
    "Les genoux participent peu à la propulsion."
   ],
   "orale": "Chaque bras va chercher l’eau loin devant.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-017",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment doit être le corps pour bien glisser ?",
   "bonne": "Allongé et droit",
   "faux": [
    "Assis",
    "Debout",
    "Roulé en boule"
   ],
   "explFaux": [
    "Assis, on s’enfonce et on freine.",
    "Debout, on avance très mal.",
    "En boule, on ne glisse pas vers l’avant."
   ],
   "orale": "Un corps allongé rencontre moins de résistance.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-018",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que touche-t-on pour finir une course ?",
   "bonne": "Le mur",
   "faux": [
    "Le plafond",
    "Le fond",
    "La chaise du juge"
   ],
   "explFaux": [
    "Le plafond est hors d’atteinte.",
    "La course se juge au mur.",
    "La chaise ne fait pas partie de la course."
   ],
   "orale": "L’arrivée se fait en touchant le mur du bassin.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-019",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que fait-on au bout du bassin pour repartir ?",
   "bonne": "Un virage",
   "faux": [
    "Un entre-deux",
    "Un service",
    "Un drapeau"
   ],
   "explFaux": [
    "C’est un terme de basket.",
    "C’est un terme de tennis ou de volley.",
    "Le drapeau ne relance pas le nageur."
   ],
   "orale": "On pousse sur le mur avec les pieds.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-020",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où nage-t-on quand on débute et qu’on veut avoir pied ?",
   "bonne": "Dans le petit bain",
   "faux": [
    "Dans la fosse à plongeon",
    "En pleine mer",
    "Dans une rivière"
   ],
   "explFaux": [
    "La fosse est très profonde.",
    "La mer a des vagues et des courants.",
    "La rivière peut avoir du courant."
   ],
   "orale": "L’eau y est peu profonde.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-021",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de nages officielles trouve-t-on dans une épreuve de quatre nages ?",
   "bonne": "Quatre",
   "faux": [
    "Deux",
    "Trois",
    "Six"
   ],
   "explFaux": [
    "Deux nages ne suffisent pas au nom.",
    "Il en manquerait une.",
    "Il n’y en a pas six."
   ],
   "orale": "Papillon, dos, brasse et nage libre.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-022",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle nage choisit-on presque toujours en nage libre ?",
   "bonne": "Le crawl",
   "faux": [
    "La brasse",
    "Le dos crawlé",
    "Le papillon"
   ],
   "explFaux": [
    "La brasse est la plus lente des quatre.",
    "Le dos est moins rapide que le crawl.",
    "Le papillon fatigue vite et reste plus lent."
   ],
   "orale": "C’est la nage la plus rapide.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-023",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quel ordre commence un 4 nages individuel ?",
   "bonne": "Par le papillon",
   "faux": [
    "Par le dos",
    "Par la brasse",
    "Par le crawl"
   ],
   "explFaux": [
    "Le dos vient en deuxième.",
    "La brasse vient en troisième.",
    "La nage libre termine la course."
   ],
   "orale": "L’ordre est papillon, dos, brasse, nage libre.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-024",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Par quelle nage commence un relais 4 nages ?",
   "bonne": "Le dos",
   "faux": [
    "Le papillon",
    "La brasse",
    "Le crawl"
   ],
   "explFaux": [
    "Le papillon est le troisième relais.",
    "La brasse est le deuxième relais.",
    "Le crawl termine le relais."
   ],
   "orale": "Le dos part en premier car le départ se fait dans l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-025",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle nage impose un départ dans l’eau ?",
   "bonne": "Le dos",
   "faux": [
    "Le crawl",
    "La brasse",
    "Le papillon"
   ],
   "explFaux": [
    "En crawl, on plonge du plot.",
    "En brasse, on plonge du plot.",
    "En papillon, on plonge du plot."
   ],
   "orale": "Le nageur tient les poignées du plot.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-026",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "En brasse, comment bougent les bras ?",
   "bonne": "Ensemble et de façon symétrique",
   "faux": [
    "L’un après l’autre",
    "Un seul bras à la fois",
    "Ils restent le long du corps"
   ],
   "explFaux": [
    "L’alternance caractérise le crawl et le dos.",
    "Nager à un bras n’est pas permis en course.",
    "Les bras participent à la propulsion."
   ],
   "orale": "La symétrie est exigée par le règlement.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-027",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment doit-on toucher le mur en brasse ?",
   "bonne": "Des deux mains en même temps",
   "faux": [
    "D’une seule main",
    "Avec la tête",
    "Avec un pied"
   ],
   "explFaux": [
    "Une main suffit en crawl, pas en brasse.",
    "La tête ne valide pas l’arrivée.",
    "Le pied sert au virage en crawl et en dos."
   ],
   "orale": "La même règle vaut en papillon.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-028",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Qu’appelle-t-on la culbute ?",
   "bonne": "Un virage en roulade avant",
   "faux": [
    "Un plongeon arrière",
    "Une respiration",
    "Un échauffement"
   ],
   "explFaux": [
    "Ce n’est pas une entrée dans l’eau.",
    "Ce n’est pas une façon de respirer.",
    "C’est un geste technique de virage."
   ],
   "orale": "Le nageur roule puis pousse le mur avec les pieds.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-029",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel mouvement de jambes accompagne le papillon ?",
   "bonne": "L’ondulation",
   "faux": [
    "Le ciseau de brasse",
    "Le pédalage",
    "Le battement alterné"
   ],
   "explFaux": [
    "Le ciseau de brasse n’est pas permis en papillon.",
    "Le pédalage sert à rester sur place.",
    "Le battement alterné est celui du crawl."
   ],
   "orale": "Les deux jambes bougent ensemble comme une queue de dauphin.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-030",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que désigne la « coulée » ?",
   "bonne": "La glisse sous l’eau après un départ ou un virage",
   "faux": [
    "Une fuite du bassin",
    "La douche avant la course",
    "Le temps de repos"
   ],
   "explFaux": [
    "Il ne s’agit pas d’une fuite.",
    "La douche n’est pas un geste de course.",
    "Le repos est la récupération."
   ],
   "orale": "Le corps gainé garde la vitesse.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-031",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel matériel permet de respirer sans tourner la tête ?",
   "bonne": "Le tuba frontal",
   "faux": [
    "Le pull-buoy",
    "Les plaquettes",
    "La planche"
   ],
   "explFaux": [
    "Le pull-buoy se place entre les jambes.",
    "Les plaquettes se mettent aux mains.",
    "La planche soutient les bras."
   ],
   "orale": "Il passe devant le visage.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-032",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Où place-t-on un pull-buoy ?",
   "bonne": "Entre les cuisses",
   "faux": [
    "Sur la tête",
    "Sous le menton",
    "Autour du poignet"
   ],
   "explFaux": [
    "Sur la tête, il ne servirait à rien.",
    "Le menton n’en a pas besoin.",
    "Au poignet, il gênerait la nage."
   ],
   "orale": "Il fait flotter les jambes pour travailler les bras.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-033",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "À quoi servent les plaquettes ?",
   "bonne": "À renforcer le travail des bras",
   "faux": [
    "À mesurer la température",
    "À protéger les yeux",
    "À boucher les oreilles"
   ],
   "explFaux": [
    "C’est le rôle d’un thermomètre.",
    "Les lunettes protègent les yeux.",
    "Des bouchons protègent les oreilles."
   ],
   "orale": "Elles augmentent la surface d’appui des mains.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-034",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle longueur a un bassin olympique ?",
   "bonne": "50 mètres",
   "faux": [
    "25 mètres",
    "33 mètres",
    "100 mètres"
   ],
   "explFaux": [
    "25 mètres est le petit bassin.",
    "Cette longueur n’est pas olympique.",
    "Aucun bassin officiel de course ne mesure 100 mètres."
   ],
   "orale": "C’est le grand bassin des Jeux.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-035",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Combien de longueurs font 100 mètres en bassin de 50 mètres ?",
   "bonne": "Deux",
   "faux": [
    "Une",
    "Quatre",
    "Dix"
   ],
   "explFaux": [
    "Une longueur ne fait que 50 mètres.",
    "Quatre longueurs font 200 mètres.",
    "Dix longueurs font 500 mètres."
   ],
   "orale": "Deux fois 50 mètres.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-036",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que veut dire « nage libre » en compétition ?",
   "bonne": "On peut choisir sa nage",
   "faux": [
    "On peut partir quand on veut",
    "On peut sortir de son couloir",
    "On peut s’accrocher aux lignes"
   ],
   "explFaux": [
    "Le départ est donné pour tous.",
    "Chacun doit rester dans son couloir.",
    "S’aider des lignes est interdit."
   ],
   "orale": "Presque tous choisissent le crawl.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-037",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quel signal donne le départ d’une course ?",
   "bonne": "Un signal sonore",
   "faux": [
    "Un feu vert de voiture",
    "Un applaudissement",
    "Un coup de gong libre"
   ],
   "explFaux": [
    "Les bassins n’utilisent pas ce feu.",
    "Le public ne donne pas le départ.",
    "Le départ est géré par le starter."
   ],
   "orale": "Il suit le commandement « à vos marques ».",
   "detail": ""
  },
  {
   "id": "NAT-NAG-038",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Que doit faire le nageur à « à vos marques » ?",
   "bonne": "Se placer et rester immobile",
   "faux": [
    "Plonger aussitôt",
    "Saluer le public",
    "Boire de l’eau"
   ],
   "explFaux": [
    "Plonger avant le signal est une faute.",
    "Le salut se fait avant.",
    "Ce n’est plus le moment."
   ],
   "orale": "L’immobilité évite un faux départ.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-039",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle nage fait lever les deux bras hors de l’eau ensemble ?",
   "bonne": "Le papillon",
   "faux": [
    "La brasse",
    "Le crawl",
    "Le dos crawlé"
   ],
   "explFaux": [
    "En brasse, les bras restent surtout dans l’eau.",
    "En crawl, ils reviennent l’un après l’autre.",
    "En dos, ils alternent aussi."
   ],
   "orale": "Les bras reviennent en même temps par-dessus l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-040",
   "theme": "TH_NAT_NAG",
   "ages": [
    "PREADO"
   ],
   "difficulte": 1,
   "question": "Quelle nage permet de garder le visage hors de l’eau en continu ?",
   "bonne": "Le dos crawlé",
   "faux": [
    "Le papillon",
    "Le crawl",
    "La brasse de compétition"
   ],
   "explFaux": [
    "Le visage replonge à chaque cycle.",
    "Le visage est dans l’eau entre les inspirations.",
    "La tête s’immerge à chaque mouvement."
   ],
   "orale": "Sur le dos, la bouche reste à l’air.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-041",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle distance maximale peut-on parcourir sous l’eau après un virage en crawl ?",
   "bonne": "15 mètres",
   "faux": [
    "5 mètres",
    "25 mètres",
    "La longueur entière"
   ],
   "explFaux": [
    "La limite est plus généreuse.",
    "La limite est plus courte.",
    "Le règlement l’interdit."
   ],
   "orale": "La tête doit avoir refait surface à 15 mètres.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-042",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En brasse, combien de temps la tête peut-elle rester sous l’eau par cycle ?",
   "bonne": "Elle doit émerger à chaque cycle",
   "faux": [
    "Trois cycles de suite",
    "Toute la longueur",
    "Elle ne doit jamais s’immerger"
   ],
   "explFaux": [
    "Trois cycles sans émerger sont interdits.",
    "La brasse sous l’eau n’est pas permise ainsi.",
    "La tête peut s’immerger entre deux respirations."
   ],
   "orale": "Un cycle comprend un mouvement de bras et un de jambes.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-043",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que permet la coulée de brasse au départ ?",
   "bonne": "Un mouvement de bras complet jusqu’aux cuisses",
   "faux": [
    "Dix mouvements de papillon",
    "Une nage sur le dos",
    "Un battement de crawl prolongé"
   ],
   "explFaux": [
    "Une seule ondulation est admise.",
    "La brasse se nage sur le ventre.",
    "Le battement alterné n’est pas autorisé."
   ],
   "orale": "Elle inclut aussi une ondulation et un ciseau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-044",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que désigne l’amplitude ?",
   "bonne": "La distance parcourue à chaque cycle de bras",
   "faux": [
    "Le nombre de cycles par minute",
    "La largeur du bassin",
    "La profondeur de l’eau"
   ],
   "explFaux": [
    "Cela s’appelle la fréquence.",
    "La largeur ne décrit pas la nage.",
    "La profondeur ne décrit pas la nage."
   ],
   "orale": "Une grande amplitude montre une nage efficace.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-045",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que désigne la fréquence de nage ?",
   "bonne": "Le nombre de cycles par unité de temps",
   "faux": [
    "La distance par cycle",
    "Le nombre de séances par an",
    "La température de l’eau"
   ],
   "explFaux": [
    "C’est l’amplitude.",
    "Cela relève du planning.",
    "Cela ne mesure pas un geste."
   ],
   "orale": "Le nageur l’ajuste selon la distance.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-046",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que le gainage apporte au nageur ?",
   "bonne": "Un corps stable et hydrodynamique",
   "faux": [
    "Des mains plus grandes",
    "Une meilleure vue",
    "Un bassin plus court"
   ],
   "explFaux": [
    "La taille des mains ne change pas.",
    "Il n’agit pas sur la vision.",
    "La distance reste la même."
   ],
   "orale": "Les muscles profonds gardent l’alignement.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-047",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "En crawl, quand inspire-t-on ?",
   "bonne": "En tournant la tête sur le côté",
   "faux": [
    "En relevant le buste entier",
    "La tête au fond",
    "Uniquement au virage"
   ],
   "explFaux": [
    "Relever le buste freine beaucoup.",
    "Au fond, il n’y a pas d’air.",
    "La course impose de respirer en nageant."
   ],
   "orale": "La bouche sort dans le creux formé près de la tête.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-048",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qu’appelle-t-on la respiration trois temps ?",
   "bonne": "Inspirer tous les trois mouvements de bras",
   "faux": [
    "Inspirer trois fois de suite",
    "Nager trois secondes",
    "Respirer trois fois par longueur"
   ],
   "explFaux": [
    "Trois inspirations d’affilée ne sont pas le principe.",
    "Le mot temps désigne ici les bras.",
    "Le rythme suit les bras, pas la longueur."
   ],
   "orale": "Elle fait alterner le côté d’inspiration.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-049",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quel est l’intérêt de la culbute en crawl ?",
   "bonne": "Faire demi-tour plus vite",
   "faux": [
    "Se reposer au mur",
    "Changer de nage",
    "Respirer longuement"
   ],
   "explFaux": [
    "On ne s’arrête pas pendant la culbute.",
    "On garde la même nage.",
    "On souffle pendant la roulade."
   ],
   "orale": "La roulade évite de s’arrêter.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-050",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "En dos, que peut faire le nageur au virage ?",
   "bonne": "Se retourner sur le ventre juste avant une culbute",
   "faux": [
    "Toucher des deux mains obligatoirement",
    "S’arrêter et s’asseoir",
    "Nager toute la suite en brasse"
   ],
   "explFaux": [
    "Cette obligation concerne brasse et papillon.",
    "S’arrêter ainsi n’est pas un virage.",
    "La course reste une course de dos."
   ],
   "orale": "Il doit repartir sur le dos.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-051",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "En relais, quand le nageur suivant peut-il quitter le plot ?",
   "bonne": "Quand son équipier touche le mur",
   "faux": [
    "Dès que son équipier approche",
    "Après dix secondes",
    "Quand il le souhaite"
   ],
   "explFaux": [
    "Partir avant le contact disqualifie.",
    "Attendre ferait perdre du temps sans règle.",
    "Le départ dépend de l’arrivée du relayeur."
   ],
   "orale": "Ses pieds doivent encore toucher le plot au moment du contact.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-052",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que désigne un « split » ?",
   "bonne": "Un temps intermédiaire",
   "faux": [
    "Un maillot",
    "Un virage raté",
    "Un type de plot"
   ],
   "explFaux": [
    "Ce n’est pas un équipement.",
    "Ce n’est pas une faute.",
    "Ce n’est pas du matériel."
   ],
   "orale": "Il montre l’allure sur chaque portion.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-053",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Quelle nage est généralement la plus lente en compétition ?",
   "bonne": "La brasse",
   "faux": [
    "Le crawl",
    "Le papillon",
    "Le dos crawlé"
   ],
   "explFaux": [
    "Le crawl est la plus rapide.",
    "Le papillon est la deuxième plus rapide.",
    "Le dos est plus rapide que la brasse."
   ],
   "orale": "Le retour des bras et jambes freine dans l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-054",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle nage est la deuxième plus rapide sur 100 mètres ?",
   "bonne": "Le papillon",
   "faux": [
    "Le dos crawlé",
    "La brasse",
    "La nage indienne"
   ],
   "explFaux": [
    "Le dos est un peu plus lent.",
    "La brasse est la plus lente.",
    "Elle n’est pas une épreuve."
   ],
   "orale": "Il suit le crawl sur les courtes distances.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-055",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Pourquoi les lignes d’eau ont-elles des flotteurs ?",
   "bonne": "Pour atténuer les vagues",
   "faux": [
    "Pour chauffer l’eau",
    "Pour compter les nageurs",
    "Pour servir d’appui"
   ],
   "explFaux": [
    "Ils ne produisent pas de chaleur.",
    "Ils ne comptent rien.",
    "S’y appuyer est interdit en course."
   ],
   "orale": "Moins de remous, c’est une nage plus équitable.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-056",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "À quoi sert la ligne noire au fond du bassin ?",
   "bonne": "À nager droit",
   "faux": [
    "À marquer la profondeur",
    "À signaler le départ",
    "À séparer deux clubs"
   ],
   "explFaux": [
    "La profondeur est indiquée autrement.",
    "Le départ est sonore.",
    "Elle marque le milieu d’un couloir."
   ],
   "orale": "Le nageur la suit des yeux.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-057",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que signalent les drapeaux tendus au-dessus du bassin ?",
   "bonne": "L’approche du mur en dos",
   "faux": [
    "La victoire",
    "La température",
    "Un bassin fermé"
   ],
   "explFaux": [
    "Ils sont là pendant toute la course.",
    "Ils ne mesurent rien.",
    "Le bassin est bien ouvert."
   ],
   "orale": "Placés à 5 mètres, ils aident à compter les bras.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-058",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce qu’un travail « éducatif » ?",
   "bonne": "Un exercice qui isole un point technique",
   "faux": [
    "Une course officielle",
    "Un cours en classe",
    "Une sieste"
   ],
   "explFaux": [
    "Il ne donne pas de classement.",
    "Il se fait dans l’eau.",
    "C’est un travail actif."
   ],
   "orale": "Il aide à corriger un geste.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-059",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que fait une « godille » ?",
   "bonne": "De petits mouvements de mains qui créent des appuis",
   "faux": [
    "Des battements de pieds très forts",
    "Un saut du plot",
    "Une apnée prolongée"
   ],
   "explFaux": [
    "Elle concerne surtout les mains.",
    "Elle se fait dans l’eau.",
    "Elle n’oblige pas à bloquer sa respiration."
   ],
   "orale": "Elle développe la sensation de l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-060",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADO"
   ],
   "difficulte": 1,
   "question": "Que veut dire nager en « fractionné » ?",
   "bonne": "Alterner efforts et récupérations",
   "faux": [
    "Nager sans jamais s’arrêter",
    "Nager avec un seul bras",
    "Changer de piscine"
   ],
   "explFaux": [
    "Cela décrit un effort continu.",
    "C’est un éducatif.",
    "Le mot concerne la séance."
   ],
   "orale": "C’est une base de l’entraînement.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-061",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Que signifie le terme « catch » ou prise d’eau ?",
   "bonne": "La phase où la main trouve un appui avant de tirer",
   "faux": [
    "L’arrivée au mur",
    "La sortie du bassin",
    "Le faux départ"
   ],
   "explFaux": [
    "L’arrivée est le toucher.",
    "La sortie n’est pas une phase de nage.",
    "C’est une faute de départ."
   ],
   "orale": "L’avant-bras se place pour pousser l’eau vers l’arrière.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-062",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle position des bras qualifie-t-on de « coude haut » ?",
   "bonne": "Un coude qui reste au-dessus de la main pendant l’appui",
   "faux": [
    "Un coude plaqué au ventre",
    "Un bras tendu vers le fond",
    "Un coude hors de l’eau au virage"
   ],
   "explFaux": [
    "Ce geste perdrait l’appui.",
    "Un bras tendu vers le fond pousse mal.",
    "La notion concerne la traction."
   ],
   "orale": "Elle donne une grande surface de poussée.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-063",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’une nage « en rattrapé » ?",
   "bonne": "Un bras attend que l’autre le rejoigne devant",
   "faux": [
    "Rejoindre un adversaire",
    "Nager après un faux départ",
    "Récupérer son bonnet"
   ],
   "explFaux": [
    "Le mot désigne un mouvement, pas un duel.",
    "Il n’y a pas de lien avec le départ.",
    "Cela n’a rien à voir avec le matériel."
   ],
   "orale": "C’est un éducatif de crawl pour allonger la nage.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-064",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que désigne la phase de « retour » des bras ?",
   "bonne": "Le trajet du bras vers l’avant après la poussée",
   "faux": [
    "Le retour au vestiaire",
    "Le demi-tour",
    "La fin de la course"
   ],
   "explFaux": [
    "Elle concerne la nage, pas la sortie.",
    "Le demi-tour est le virage.",
    "Elle se répète à chaque cycle."
   ],
   "orale": "En crawl, il se fait hors de l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-065",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’appelle-t-on le roulis en crawl ?",
   "bonne": "La rotation du corps autour de son axe",
   "faux": [
    "Les vagues du bassin",
    "Une roulade au mur",
    "Le bruit de l’eau"
   ],
   "explFaux": [
    "Les vagues viennent de l’eau.",
    "La roulade est la culbute.",
    "Le bruit n’est pas une technique."
   ],
   "orale": "Il facilite la respiration et l’allonge.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-066",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quelle technique de jambes de brasse domine aujourd’hui ?",
   "bonne": "Un ciseau avec pieds tournés vers l’extérieur",
   "faux": [
    "Un battement alterné",
    "Une ondulation continue",
    "Un pédalage"
   ],
   "explFaux": [
    "C’est la technique du crawl.",
    "C’est celle du papillon.",
    "C’est celle du water-polo."
   ],
   "orale": "Les pieds en flexion accrochent l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-067",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel pédalage permet de rester haut sur place ?",
   "bonne": "Le rétropédalage",
   "faux": [
    "Le battement de dos",
    "L’ondulation",
    "La coulée ventrale"
   ],
   "explFaux": [
    "Le battement sert surtout à avancer.",
    "L’ondulation propulse vers l’avant.",
    "La coulée est une glisse."
   ],
   "orale": "Il est essentiel en water-polo.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-068",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel départ de dos a changé avec l’ajout d’un appui ?",
   "bonne": "Le départ avec repose-pieds réglable",
   "faux": [
    "Le départ assis sur le plot",
    "Le départ debout sur la ligne d’eau",
    "Le départ couru"
   ],
   "explFaux": [
    "Il n’existe pas en compétition.",
    "Les lignes ne portent pas un nageur.",
    "On ne court pas sur un bassin."
   ],
   "orale": "Un rebord évite de glisser sur le mur.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-069",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel départ se fait avec un pied en avant et un en arrière ?",
   "bonne": "Le track start",
   "faux": [
    "Le départ arraché des deux pieds",
    "Le départ en dos",
    "Le départ de relais lancé"
   ],
   "explFaux": [
    "Les deux pieds y sont au bord.",
    "Il se fait dans l’eau.",
    "Ce terme désigne le moment du départ."
   ],
   "orale": "La cale arrière du plot aide à pousser.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-070",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Que signifie « gagner en hydrodynamisme » ?",
   "bonne": "Réduire la résistance de l’eau",
   "faux": [
    "Augmenter sa masse",
    "Boire davantage",
    "Allonger le bassin"
   ],
   "explFaux": [
    "La masse ne réduit pas la traînée.",
    "Boire n’agit pas sur la forme.",
    "La distance ne change pas."
   ],
   "orale": "La position profilée limite la traînée.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-071",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel type de séries développe surtout la VO2 max ?",
   "bonne": "Des efforts intenses répétés",
   "faux": [
    "Une sieste active",
    "Une nage très lente continue",
    "Des étirements au sec"
   ],
   "explFaux": [
    "Elle ne sollicite pas assez le cœur.",
    "Elle vise surtout l’endurance ou la récupération.",
    "Ils n’élèvent pas assez l’effort."
   ],
   "orale": "Elles développent la puissance aérobie.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-072",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Que désigne le « seuil » à l’entraînement ?",
   "bonne": "Une allure soutenue proche de l’accumulation de lactate",
   "faux": [
    "Le bord du bassin",
    "La porte du vestiaire",
    "Le temps minimal de douche"
   ],
   "explFaux": [
    "Il s’agit d’une notion physiologique.",
    "Le mot n’a pas ce sens ici.",
    "La douche n’entre pas dans l’allure."
   ],
   "orale": "Elle améliore la capacité à tenir l’effort.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-073",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce que l’affûtage ?",
   "bonne": "La baisse de charge avant un objectif",
   "faux": [
    "L’aiguisage des plaquettes",
    "Une hausse maximale de volume la veille",
    "L’arrêt complet pendant des mois"
   ],
   "explFaux": [
    "Le terme est figuré.",
    "Cela fatiguerait le nageur.",
    "La forme se perdrait."
   ],
   "orale": "Il permet d’arriver frais.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-074",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que signifie « negative split » ?",
   "bonne": "La seconde moitié est plus rapide que la première",
   "faux": [
    "Une disqualification",
    "La première moitié est deux fois plus rapide",
    "Un temps sous zéro"
   ],
   "explFaux": [
    "Ce n’est pas une sanction.",
    "C’est l’inverse de l’idée.",
    "Un chrono ne peut pas être négatif."
   ],
   "orale": "C’est une gestion d’allure prudente.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-075",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "En papillon, combien d’ondulations fait-on souvent par cycle de bras ?",
   "bonne": "Deux",
   "faux": [
    "Zéro",
    "Cinq",
    "Huit"
   ],
   "explFaux": [
    "Sans jambes, la nage s’effondre.",
    "Ce rythme est trop rapide.",
    "Ce rythme n’est pas tenable."
   ],
   "orale": "L’une à l’entrée des mains, l’autre à la poussée.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-076",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que provoque une tête trop relevée en crawl ?",
   "bonne": "Les jambes s’enfoncent",
   "faux": [
    "Les bras s’allongent",
    "La vitesse double",
    "Le bassin monte hors de l’eau"
   ],
   "explFaux": [
    "La position de tête n’allonge pas les bras.",
    "La résistance augmente, on ralentit.",
    "Le bassin a plutôt tendance à couler."
   ],
   "orale": "L’alignement du corps se casse.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-077",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle distance d’ondulation sous l’eau est autorisée en papillon après le départ ?",
   "bonne": "15 mètres au maximum",
   "faux": [
    "25 mètres",
    "35 mètres",
    "Aucune"
   ],
   "explFaux": [
    "La limite est inférieure.",
    "La limite est bien inférieure.",
    "La coulée est permise."
   ],
   "orale": "La tête doit ensuite percer la surface.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-078",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "En crawl, à quoi sert surtout le battement sur les longues distances ?",
   "bonne": "À équilibrer le corps en économisant l’énergie",
   "faux": [
    "À produire toute la vitesse",
    "À remplacer la respiration",
    "À freiner"
   ],
   "explFaux": [
    "Les bras dominent la propulsion.",
    "Il ne fournit pas d’air.",
    "Il ne sert pas à ralentir."
   ],
   "orale": "Les bras assurent l’essentiel de la propulsion.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-079",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 1,
   "question": "Qu’est-ce que l’apnée ?",
   "bonne": "Un arrêt volontaire de la respiration",
   "faux": [
    "Une crampe",
    "Un virage",
    "Un type de maillot"
   ],
   "explFaux": [
    "La crampe est une contraction musculaire.",
    "Le virage est un geste de nage.",
    "Ce n’est pas un équipement."
   ],
   "orale": "Elle doit toujours être pratiquée sous surveillance.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-080",
   "theme": "TH_NAT_NAG",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Que désigne une nage « hybride » à l’entraînement ?",
   "bonne": "Des bras d’une nage avec des jambes d’une autre",
   "faux": [
    "Une course avec un bateau",
    "Une nage en combinaison seulement",
    "Un relais mixte"
   ],
   "explFaux": [
    "Il n’y a pas de bateau.",
    "La tenue ne définit pas l’exercice.",
    "Le relais mixte réunit femmes et hommes."
   ],
   "orale": "Elle développe la coordination.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-081",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle nage a longtemps été enseignée la première en France ?",
   "bonne": "La brasse",
   "faux": [
    "Le papillon",
    "Le dos crawlé",
    "Le crawl de compétition"
   ],
   "explFaux": [
    "C’est la plus récente des quatre.",
    "Il s’apprenait souvent ensuite.",
    "Il s’est répandu au XXe siècle."
   ],
   "orale": "Elle permettait de garder la tête hors de l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-082",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "De quelle nage le papillon est-il issu ?",
   "bonne": "De la brasse",
   "faux": [
    "Du dos",
    "Du water-polo",
    "Du plongeon"
   ],
   "explFaux": [
    "Le dos n’est pas son origine.",
    "C’est un sport collectif.",
    "C’est une discipline à part."
   ],
   "orale": "Des brasseurs ont ramené les bras hors de l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-083",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quand le papillon est-il devenu une nage distincte en compétition ?",
   "bonne": "Dans les années 1950",
   "faux": [
    "Dans les années 1900",
    "Dans les années 1980",
    "En 2010"
   ],
   "explFaux": [
    "C’est bien trop tôt.",
    "Il existait déjà depuis longtemps.",
    "Il était déjà olympique depuis des décennies."
   ],
   "orale": "Il a été séparé de la brasse vers 1953.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-084",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Qu’est-ce que le « trudgeon » ?",
   "bonne": "Une ancienne nage à bras alternés",
   "faux": [
    "Un virage moderne",
    "Un type de plot",
    "Une faute de brasse"
   ],
   "explFaux": [
    "Le virage moderne est la culbute.",
    "Ce n’est pas un équipement.",
    "Ce n’est pas une infraction."
   ],
   "orale": "Il précède le crawl.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-085",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "La nage indienne se fait surtout…",
   "bonne": "Sur le côté avec un ciseau de jambes",
   "faux": [
    "Sur le dos en battant",
    "En ondulant sous l’eau",
    "Debout sur place"
   ],
   "explFaux": [
    "C’est le dos crawlé.",
    "C’est la coulée.",
    "C’est le rétropédalage."
   ],
   "orale": "Elle est économique et utile en sauvetage.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-086",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle nage sert souvent à remorquer une personne en sauvetage ?",
   "bonne": "La nage sur le dos avec jambes de brasse",
   "faux": [
    "Le papillon",
    "Le crawl rapide tête dans l’eau",
    "La coulée ventrale"
   ],
   "explFaux": [
    "Les deux bras sont occupés.",
    "Il ne permet pas de tenir la personne.",
    "La glisse ne permet pas de remorquer."
   ],
   "orale": "Elle laisse les bras libres pour tenir la personne.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-087",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Que sollicite beaucoup la brasse nagée tête toujours hors de l’eau ?",
   "bonne": "La nuque",
   "faux": [
    "Les chevilles seulement",
    "Les oreilles",
    "Les cheveux"
   ],
   "explFaux": [
    "Elles travaillent dans toute brasse.",
    "Elles ne sont pas des muscles sollicités.",
    "Ils ne travaillent pas."
   ],
   "orale": "Le cou reste en extension et se fatigue.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-088",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quel est le bon réflexe face à une crampe au mollet ?",
   "bonne": "Se mettre sur le dos et étirer doucement",
   "faux": [
    "Nager plus vite",
    "Retenir sa respiration au fond",
    "Sauter du plot"
   ],
   "explFaux": [
    "L’effort peut aggraver la douleur.",
    "Cela met en danger.",
    "Ce n’est pas un soin."
   ],
   "orale": "On appelle de l’aide si nécessaire.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-089",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Pourquoi souffler longuement sous l’eau ?",
   "bonne": "Pour inspirer rapidement ensuite",
   "faux": [
    "Pour couler",
    "Pour chauffer l’eau",
    "Pour parler au juge"
   ],
   "explFaux": [
    "Le but est de nager, pas de couler.",
    "L’air expiré ne chauffe pas le bassin.",
    "On ne communique pas ainsi."
   ],
   "orale": "Les poumons vidés se remplissent vite.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-090",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel défaut le « ciseau » de travers représente-t-il en brasse ?",
   "bonne": "Des jambes non symétriques",
   "faux": [
    "Une bonne coulée",
    "Une arrivée correcte",
    "Une culbute"
   ],
   "explFaux": [
    "La coulée est une glisse profilée.",
    "L’arrivée se juge aux mains.",
    "La brasse ne s’y prête pas."
   ],
   "orale": "Le règlement exige la symétrie.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-091",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle nage sollicite le plus les épaules et les reins à la fois ?",
   "bonne": "Le papillon",
   "faux": [
    "La brasse douce",
    "La nage sur le dos détendue",
    "La godille"
   ],
   "explFaux": [
    "Elle reste modérée.",
    "Elle est plutôt douce.",
    "C’est un petit travail de mains."
   ],
   "orale": "Le retour simultané des bras demande de la force.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-092",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Pour un mal de dos, quelle nage est souvent proposée, sur avis médical ?",
   "bonne": "Le dos crawlé",
   "faux": [
    "Le papillon",
    "La brasse tête relevée",
    "Le plongeon"
   ],
   "explFaux": [
    "Il cambre fortement le dos.",
    "Elle accentue la cambrure.",
    "Il n’est pas une nage."
   ],
   "orale": "La position allongée ménage souvent la colonne.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-093",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Que désigne l’aquabike ?",
   "bonne": "Du vélo immergé",
   "faux": [
    "Une nage avec un bateau",
    "Un plongeon à vélo",
    "Un relais cycliste"
   ],
   "explFaux": [
    "Il n’y a pas de bateau.",
    "Ce n’est pas une acrobatie.",
    "Ce n’est pas une course."
   ],
   "orale": "C’est une activité de forme en piscine.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-094",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Quelle activité est une gymnastique dans l’eau ?",
   "bonne": "L’aquagym",
   "faux": [
    "L’aviron",
    "Le surf",
    "La voile"
   ],
   "explFaux": [
    "Il se pratique dans un bateau.",
    "Il se pratique sur les vagues.",
    "Elle utilise le vent."
   ],
   "orale": "L’eau allège le corps.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-095",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle température est typique d’un bassin de compétition ?",
   "bonne": "Entre 25 et 28 °C",
   "faux": [
    "Entre 10 et 12 °C",
    "Entre 35 et 38 °C",
    "Exactement 45 °C"
   ],
   "explFaux": [
    "Ce serait de l’eau froide.",
    "Ce serait un bain chaud.",
    "Ce serait dangereux."
   ],
   "orale": "L’eau doit rester fraîche pour l’effort.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-096",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Que désigne un bassin « rapide » ?",
   "bonne": "Un bassin qui limite les remous",
   "faux": [
    "Un bassin avec courant favorable",
    "Un bassin plus court que déclaré",
    "Un bassin sans lignes"
   ],
   "explFaux": [
    "Un courant fausserait la course.",
    "La longueur est contrôlée.",
    "Les lignes sont obligatoires."
   ],
   "orale": "Profondeur et goulottes absorbent les vagues.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-097",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel accessoire relie le nageur à un point fixe ?",
   "bonne": "L’élastique de nage",
   "faux": [
    "Le pull-buoy",
    "La planche",
    "Le bonnet"
   ],
   "explFaux": [
    "Il fait flotter les jambes.",
    "Elle soutient les bras.",
    "Il couvre la tête."
   ],
   "orale": "Il permet de nager presque sur place.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-098",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "À quoi sert un parachute de natation ?",
   "bonne": "À ajouter de la résistance",
   "faux": [
    "À sauter du plongeoir",
    "À flotter en mer",
    "À se sécher"
   ],
   "explFaux": [
    "Il se traîne dans l’eau.",
    "Ce n’est pas un équipement de sécurité.",
    "Ce n’est pas une serviette."
   ],
   "orale": "Il renforce la puissance.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-099",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 1,
   "question": "Que signifie « nager en aisance » ?",
   "bonne": "Nager détendu sans chercher la vitesse",
   "faux": [
    "Nager au maximum",
    "Nager avec un gilet",
    "Nager hors des couloirs"
   ],
   "explFaux": [
    "Cela décrit un sprint.",
    "Ce n’est pas le sens.",
    "Le terme concerne l’allure."
   ],
   "orale": "On travaille le relâchement.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-100",
   "theme": "TH_NAT_NAG",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel signe indique souvent une bonne position en dos ?",
   "bonne": "Les hanches près de la surface",
   "faux": [
    "Le menton sur la poitrine",
    "Les genoux très sortis de l’eau",
    "Les fesses au fond"
   ],
   "explFaux": [
    "La tête trop relevée fait couler le bassin.",
    "Des genoux sortis montrent un pédalage.",
    "La résistance serait forte."
   ],
   "orale": "Le corps reste allongé et plat.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-101",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle nage apprenait-on souvent en premier autrefois ?",
   "bonne": "La brasse",
   "faux": [
    "Le papillon",
    "Le dos papillon",
    "La culbute"
   ],
   "explFaux": [
    "Il était trop difficile pour débuter.",
    "Cette nage n’est pas un enseignement courant.",
    "C’est un virage et non une nage."
   ],
   "orale": "La tête hors de l’eau rassurait les débutants.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-102",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Avec quoi soutenait-on parfois l’élève pour apprendre ?",
   "bonne": "Une perche et une ceinture",
   "faux": [
    "Un ventilateur",
    "Une échelle de pompiers",
    "Un parapluie"
   ],
   "explFaux": [
    "Il ne soutient personne.",
    "Elle ne sert pas à la leçon.",
    "Il ne porte pas dans l’eau."
   ],
   "orale": "Le maître-nageur tenait l’élève depuis le bord.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-103",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle nage les anciens appelaient souvent « la planche » ?",
   "bonne": "La flottaison sur le dos",
   "faux": [
    "Le plongeon",
    "Le sprint",
    "La brasse coulée"
   ],
   "explFaux": [
    "C’est une entrée dans l’eau.",
    "C’est un effort rapide.",
    "C’est une forme de brasse."
   ],
   "orale": "On reste allongé presque sans bouger.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-104",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Qu’appelait-on « faire la coulée » après un plongeon ?",
   "bonne": "Glisser sous l’eau sans bouger",
   "faux": [
    "Sortir de l’eau",
    "Se rincer",
    "Nager sur place"
   ],
   "explFaux": [
    "La course commence à peine.",
    "Cela n’a pas ce sens.",
    "Sur place, on ne glisse pas."
   ],
   "orale": "Le corps tendu profite de l’élan.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-105",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle nage se fait tête haute en faisant de petits mouvements de bras sous la poitrine ?",
   "bonne": "La nage du petit chien",
   "faux": [
    "Le papillon",
    "Le dos crawlé",
    "Le crawl de course"
   ],
   "explFaux": [
    "Les bras sortent largement de l’eau.",
    "On est alors sur le dos.",
    "La tête y reste dans l’eau."
   ],
   "orale": "C’est souvent le premier déplacement des enfants.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-106",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel maillot les messieurs portaient-ils souvent dans les années 1960 ?",
   "bonne": "Un slip de bain",
   "faux": [
    "Une combinaison intégrale en polyuréthane",
    "Un costume de plongée",
    "Une veste"
   ],
   "explFaux": [
    "Elles sont apparues bien plus tard.",
    "Il sert à la plongée.",
    "On ne nage pas en veste."
   ],
   "orale": "Il laissait les jambes libres.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-107",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel objet en liège aidait à flotter ?",
   "bonne": "La ceinture de liège",
   "faux": [
    "Le plomb",
    "La pierre ponce taillée",
    "La cloche"
   ],
   "explFaux": [
    "Le plomb fait couler.",
    "Ce n’était pas l’aide habituelle.",
    "Elle ne flotte pas."
   ],
   "orale": "Le liège est très léger.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-108",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment s’appelait souvent le professeur à la piscine ?",
   "bonne": "Le maître-nageur",
   "faux": [
    "Le garde champêtre",
    "Le chef de gare",
    "Le facteur"
   ],
   "explFaux": [
    "Il veillait sur la commune.",
    "Il gérait les trains.",
    "Il portait le courrier."
   ],
   "orale": "Il enseignait et surveillait.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-109",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que délivrait-on à un enfant qui avait réussi à nager une distance ?",
   "bonne": "Un brevet de natation",
   "faux": [
    "Un permis de conduire",
    "Un passeport",
    "Un certificat d’études"
   ],
   "explFaux": [
    "Il concerne la route.",
    "Il sert à voyager.",
    "Il concernait l’école."
   ],
   "orale": "Il faisait la fierté des familles.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-110",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Où se baignait-on souvent avant les piscines municipales ?",
   "bonne": "Dans les rivières et les lacs",
   "faux": [
    "Dans les fontaines publiques seulement",
    "Dans les caves",
    "Dans les puits"
   ],
   "explFaux": [
    "Elles n’étaient pas faites pour nager.",
    "On n’y nage pas.",
    "C’était dangereux et impossible."
   ],
   "orale": "Des baignades étaient aménagées au bord de l’eau.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-111",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quel bassin flottant parisien sur la Seine était célèbre : la piscine… ?",
   "bonne": "Deligny",
   "faux": [
    "Molitor flottante",
    "Pontoise",
    "Georges-Vallerey"
   ],
   "explFaux": [
    "Molitor est bâtie sur la terre ferme.",
    "C’est une piscine couverte en dur.",
    "C’est la piscine des Tourelles."
   ],
   "orale": "Elle a coulé en 1993.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-112",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 3,
   "question": "Quelle piscine Art déco parisienne a ouvert en 1929 ?",
   "bonne": "Molitor",
   "faux": [
    "Deligny",
    "L’aquarium du Trocadéro",
    "La Samaritaine"
   ],
   "explFaux": [
    "Elle est bien plus ancienne.",
    "Ce n’est pas une piscine.",
    "C’est un grand magasin."
   ],
   "orale": "Johnny Weissmuller l’inaugura.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-113",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle nage permet de discuter en nageant tranquillement ?",
   "bonne": "La brasse tête hors de l’eau",
   "faux": [
    "Le papillon",
    "Le crawl avec culbutes",
    "La coulée"
   ],
   "explFaux": [
    "Il demande trop d’effort.",
    "La tête est souvent sous l’eau.",
    "On est alors immergé."
   ],
   "orale": "La bouche reste à l’air.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-114",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle activité douce permet de travailler les articulations ?",
   "bonne": "La natation tranquille",
   "faux": [
    "Le saut à la perche",
    "La boxe",
    "Le sprint sur bitume"
   ],
   "explFaux": [
    "Les chocs y sont importants.",
    "Ce sport comporte des coups.",
    "Les impacts sont forts."
   ],
   "orale": "L’eau porte une partie du poids.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-115",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que faut-il faire si l’on se sent fatigué dans l’eau ?",
   "bonne": "Regagner le bord ou signaler",
   "faux": [
    "Continuer jusqu’à l’épuisement",
    "Plonger au fond",
    "Nager vers le large"
   ],
   "explFaux": [
    "C’est dangereux.",
    "Cela aggraverait le risque.",
    "On s’éloignerait des secours."
   ],
   "orale": "La sécurité passe avant la distance.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-116",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle précaution prendre par forte chaleur avant d’entrer dans l’eau froide ?",
   "bonne": "Entrer progressivement",
   "faux": [
    "Plonger d’un coup",
    "Courir puis sauter",
    "Manger un gros repas"
   ],
   "explFaux": [
    "Le choc thermique est un risque.",
    "L’effort ajoute au risque.",
    "Ce n’est pas une protection."
   ],
   "orale": "On se mouille la nuque et le corps.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-117",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Qui surveille la baignade dans une piscine ?",
   "bonne": "Le maître-nageur sauveteur",
   "faux": [
    "Le caissier",
    "Le jardinier",
    "Le livreur"
   ],
   "explFaux": [
    "Il vend les entrées.",
    "Il entretient les plantes.",
    "Il apporte des colis."
   ],
   "orale": "Il intervient en cas de danger.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-118",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quel nom portait le petit carnet ou insigne des progrès à la piscine ?",
   "bonne": "Un diplôme ou brevet",
   "faux": [
    "Une contravention",
    "Une facture",
    "Un bulletin météo"
   ],
   "explFaux": [
    "C’est une amende.",
    "C’est un paiement.",
    "Il donne le temps qu’il fait."
   ],
   "orale": "Il marquait les étapes réussies.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-119",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle partie du corps souffle les bulles ?",
   "bonne": "La bouche et le nez",
   "faux": [
    "Les oreilles",
    "Les pieds",
    "Les coudes"
   ],
   "explFaux": [
    "Elles ne servent pas à respirer.",
    "Ils battent l’eau.",
    "Ils aident à tirer l’eau."
   ],
   "orale": "L’air sort des poumons par ces voies.",
   "detail": ""
  },
  {
   "id": "NAT-NAG-120",
   "theme": "TH_NAT_NAG",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que mettait-on parfois obligatoirement sur la tête dans les piscines ?",
   "bonne": "Un bonnet",
   "faux": [
    "Un béret",
    "Un casque lourd",
    "Un foulard de soie"
   ],
   "explFaux": [
    "Il n’est pas fait pour l’eau.",
    "Il ferait couler.",
    "Il n’est pas prévu pour nager."
   ],
   "orale": "Il protégeait la filtration des cheveux.",
   "detail": ""
  }
 ]
};
