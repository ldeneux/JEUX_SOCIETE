/** Banque de questions de l’édition Noël (générée par scripts/importer-trivial.ts depuis les classeurs Excel : ne pas modifier à la main). */
import type { Banque } from '../banque';

export const BANQUE_NOEL: Banque = {
 "edition": {
  "id": "ED_NOE",
  "nom": "Noël"
 },
 "themes": [
  {
   "id": "TH_NOE_TRA",
   "nom": "Traditions",
   "emoji": "🎄",
   "couleur": "#3b82f6"
  },
  {
   "id": "TH_NOE_MON",
   "nom": "Noël dans le monde",
   "emoji": "🌍",
   "couleur": "#ec4899"
  },
  {
   "id": "TH_NOE_REP",
   "nom": "Repas de fête",
   "emoji": "🍽️",
   "couleur": "#facc15"
  },
  {
   "id": "TH_NOE_CHA",
   "nom": "Chants de Noël",
   "emoji": "🎶",
   "couleur": "#a855f7"
  },
  {
   "id": "TH_NOE_FIL",
   "nom": "Films de Noël",
   "emoji": "🎬",
   "couleur": "#22c55e"
  },
  {
   "id": "TH_NOE_CON",
   "nom": "Contes & légendes",
   "emoji": "📖",
   "couleur": "#f97316"
  }
 ],
 "questions": [
  {
   "id": "NOE-TRA-001",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui apporte les cadeaux dans la nuit de Noël ?",
   "bonne": "Le Père Noël",
   "faux": [
    "Le facteur",
    "Le boulanger",
    "La petite souris"
   ],
   "explFaux": [
    "Il apporte le courrier.",
    "Il fait le pain.",
    "Elle passe pour les dents."
   ],
   "orale": "Le Père Noël fait sa tournée dans la nuit du 24 au 25 décembre.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-002",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel arbre décore-t-on à Noël ?",
   "bonne": "Le sapin",
   "faux": [
    "Le palmier",
    "Le pommier",
    "Le saule"
   ],
   "explFaux": [
    "Il pousse dans les pays chauds.",
    "Il n’est pas l’arbre de Noël habituel.",
    "Ses branches tombent jusqu’au sol."
   ],
   "orale": "Le sapin reste vert en hiver.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-003",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que met-on au sommet du sapin ?",
   "bonne": "Une étoile",
   "faux": [
    "Une chaussure",
    "Une cuillère",
    "Un ballon de football"
   ],
   "explFaux": [
    "On la pose plutôt au pied.",
    "Elle sert à manger.",
    "Il n’est pas un décor traditionnel."
   ],
   "orale": "Une étoile ou un ange couronne le sapin.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-004",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Où le Père Noël dépose-t-il souvent les cadeaux ?",
   "bonne": "Au pied du sapin",
   "faux": [
    "Dans le réfrigérateur",
    "Dans la baignoire",
    "Sur le toit de la voiture"
   ],
   "explFaux": [
    "On y garde les aliments.",
    "Elle sert à se laver.",
    "Ce n’est pas la tradition."
   ],
   "orale": "On découvre les cadeaux sous le sapin.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-005",
   "theme": "TH_NOE_TRA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le calendrier qui fait patienter jusqu’à Noël ?",
   "bonne": "Le calendrier de l’Avent",
   "faux": [
    "Le calendrier lunaire",
    "L’almanach des postes",
    "L’agenda scolaire"
   ],
   "explFaux": [
    "Il suit les phases de la Lune.",
    "Il couvre toute l’année.",
    "Il sert à l’école."
   ],
   "orale": "On ouvre une case par jour en décembre.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-006",
   "theme": "TH_NOE_TRA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel jour fête-t-on saint Nicolas ?",
   "bonne": "Le 6 décembre",
   "faux": [
    "Le 25 décembre",
    "Le 31 décembre",
    "Le 6 janvier"
   ],
   "explFaux": [
    "C’est Noël.",
    "C’est la Saint-Sylvestre.",
    "C’est l’Épiphanie."
   ],
   "orale": "Saint Nicolas est très fêté dans l’Est et le Nord.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-007",
   "theme": "TH_NOE_TRA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qu’est-ce qu’une crèche de Noël représente ?",
   "bonne": "La naissance de Jésus",
   "faux": [
    "Une course de rennes",
    "Un marché d’hiver",
    "L’atelier des lutins"
   ],
   "explFaux": [
    "Ce n’est pas son sujet.",
    "C’est une autre tradition.",
    "C’est un décor différent."
   ],
   "orale": "La crèche montre l’enfant Jésus, Marie et Joseph.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-008",
   "theme": "TH_NOE_TRA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les petits personnages des crèches provençales ?",
   "bonne": "Les santons",
   "faux": [
    "Les lutins",
    "Les guignols",
    "Les pantins"
   ],
   "explFaux": [
    "Ils aident le Père Noël.",
    "Ce sont des marionnettes.",
    "Ils sont articulés par des fils."
   ],
   "orale": "Santon vient du provençal « petit saint ».",
   "detail": ""
  },
  {
   "id": "NOE-TRA-009",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on les quatre semaines avant Noël dans la tradition chrétienne ?",
   "bonne": "L’Avent",
   "faux": [
    "Le Carême",
    "L’Épiphanie",
    "La Toussaint"
   ],
   "explFaux": [
    "Il précède Pâques.",
    "Elle vient après Noël.",
    "C’est en novembre."
   ],
   "orale": "L’Avent est un temps d’attente.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-010",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle couronne porte quatre bougies allumées une à une ?",
   "bonne": "La couronne de l’Avent",
   "faux": [
    "La couronne de laurier",
    "La couronne des Rois",
    "La couronne de mariée"
   ],
   "explFaux": [
    "Elle récompense les vainqueurs.",
    "Elle accompagne la galette.",
    "Elle n’est pas liée à l’Avent."
   ],
   "orale": "On allume une bougie chaque dimanche.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-011",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle fête du 6 janvier célèbre la visite des rois mages ?",
   "bonne": "L’Épiphanie",
   "faux": [
    "La Chandeleur",
    "La Saint-Sylvestre",
    "L’Ascension"
   ],
   "explFaux": [
    "Elle a lieu le 2 février.",
    "C’est le 31 décembre.",
    "C’est au printemps."
   ],
   "orale": "On y partage la galette des Rois.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-012",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Que plante-t-on à la Sainte-Barbe, en Provence, pour Noël ?",
   "bonne": "Du blé",
   "faux": [
    "Des tulipes",
    "Des carottes",
    "Du riz"
   ],
   "explFaux": [
    "Elles fleurissent au printemps.",
    "Ce n’est pas la coutume.",
    "Ce n’est pas la coutume."
   ],
   "orale": "Le blé germé décore la table à Noël.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-013",
   "theme": "TH_NOE_TRA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle région française est célèbre pour ses très anciens marchés de Noël ?",
   "bonne": "L’Alsace",
   "faux": [
    "La Bretagne",
    "La Corse",
    "L’Aquitaine"
   ],
   "explFaux": [
    "Ses marchés sont moins anciens en général.",
    "Ce n’est pas sa renommée.",
    "Ce n’est pas sa renommée."
   ],
   "orale": "Le marché de Strasbourg remonte au 16e siècle.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-014",
   "theme": "TH_NOE_TRA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "De quelle région d’Europe vient surtout la tradition du sapin décoré ?",
   "bonne": "L’aire germanique, Alsace comprise",
   "faux": [
    "La Grèce antique",
    "L’Andalousie",
    "La Sicile"
   ],
   "explFaux": [
    "La coutume actuelle n’en vient pas.",
    "La tradition y est plus récente.",
    "La tradition y est plus récente."
   ],
   "orale": "Des mentions anciennes du sapin viennent d’Alsace.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-015",
   "theme": "TH_NOE_TRA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle la messe célébrée la nuit de Noël ?",
   "bonne": "La messe de minuit",
   "faux": [
    "La messe des Rameaux",
    "Les vêpres de Pâques",
    "La messe des Cendres"
   ],
   "explFaux": [
    "Elle précède Pâques.",
    "Elles sont au printemps.",
    "Elle ouvre le Carême."
   ],
   "orale": "Elle est célébrée le soir du 24 décembre.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-016",
   "theme": "TH_NOE_TRA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 3,
   "question": "Quel nom donne-t-on à la grosse bûche brûlée autrefois à la veillée ?",
   "bonne": "La bûche de Noël",
   "faux": [
    "Le brandon de Pâques",
    "Le feu de la Saint-Jean",
    "Le bûcher du carnaval"
   ],
   "explFaux": [
    "Il n’est pas lié à la veillée de Noël.",
    "Il a lieu en juin.",
    "Il a lieu en fin d’hiver."
   ],
   "orale": "Le gâteau en forme de bûche en garde le souvenir.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-017",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Depuis quel siècle la fête de Noël le 25 décembre est-elle attestée à Rome ?",
   "bonne": "Le 4e siècle",
   "faux": [
    "Le 1er siècle",
    "Le 9e siècle",
    "Le 12e siècle"
   ],
   "explFaux": [
    "Aucun texte n’atteste alors cette date de fête.",
    "La fête existait bien avant.",
    "La fête existait bien avant."
   ],
   "orale": "Un calendrier romain de 354 la mentionne.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-018",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quelle fête romaine de décembre est souvent rapprochée des réjouissances de Noël ?",
   "bonne": "Les Saturnales",
   "faux": [
    "Les Lupercales",
    "Les Ides de mars",
    "Les Floralies"
   ],
   "explFaux": [
    "Elles avaient lieu en février.",
    "C’est une date de mars.",
    "Elles célébraient le printemps."
   ],
   "orale": "On y échangeait des cadeaux.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-019",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle plante aux feuilles rouges est appelée « étoile de Noël » ?",
   "bonne": "Le poinsettia",
   "faux": [
    "L’hortensia",
    "Le géranium",
    "L’azalée"
   ],
   "explFaux": [
    "Il fleurit en été.",
    "Il n’a pas ce surnom.",
    "Elle n’a pas ce surnom."
   ],
   "orale": "Le poinsettia est originaire du Mexique.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-020",
   "theme": "TH_NOE_TRA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Dans la tradition, quel animal accompagne le bœuf dans la crèche ?",
   "bonne": "L’âne",
   "faux": [
    "Le cheval",
    "Le chameau",
    "Le mouton seulement"
   ],
   "explFaux": [
    "Il ne figure pas habituellement près de l’enfant.",
    "Il accompagne les rois mages.",
    "Il accompagne les bergers."
   ],
   "orale": "L’âne et le bœuf réchauffent l’enfant.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-021",
   "theme": "TH_NOE_TRA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Que mettait-on autrefois près de la cheminée pour recevoir des cadeaux ?",
   "bonne": "Ses souliers",
   "faux": [
    "Ses lunettes",
    "Son parapluie",
    "Sa casquette"
   ],
   "explFaux": [
    "Ce n’est pas la coutume.",
    "Ce n’est pas la coutume.",
    "Ce n’est pas la coutume."
   ],
   "orale": "Les enfants déposaient leurs souliers.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-022",
   "theme": "TH_NOE_TRA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel fruit recevait-on souvent comme cadeau précieux à Noël autrefois ?",
   "bonne": "Une orange",
   "faux": [
    "Une fraise",
    "Une cerise",
    "Un abricot"
   ],
   "explFaux": [
    "Elle n’est pas de saison.",
    "Elle n’est pas de saison.",
    "C’est un fruit d’été."
   ],
   "orale": "L’orange était rare et appréciée.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-023",
   "theme": "TH_NOE_TRA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui accompagne saint Nicolas et menace les enfants pas sages ?",
   "bonne": "Le père Fouettard",
   "faux": [
    "Le marchand de sable",
    "La Befana",
    "Le bonhomme de neige"
   ],
   "explFaux": [
    "Il endort les enfants.",
    "Elle apporte des cadeaux en Italie.",
    "Il ne punit personne."
   ],
   "orale": "Le père Fouettard est son sombre compagnon.",
   "detail": ""
  },
  {
   "id": "NOE-TRA-024",
   "theme": "TH_NOE_TRA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le repas partagé la nuit ou le soir du 24 décembre ?",
   "bonne": "Le réveillon",
   "faux": [
    "Le brunch",
    "Le goûter",
    "La kermesse"
   ],
   "explFaux": [
    "C’est un repas de fin de matinée.",
    "C’est l’après-midi.",
    "C’est une fête de plein air."
   ],
   "orale": "Le réveillon réunit la famille.",
   "detail": ""
  },
  {
   "id": "NOE-MON-001",
   "theme": "TH_NOE_MON",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans quel pays chaud Noël tombe-t-il en plein été, avec des kangourous ?",
   "bonne": "L’Australie",
   "faux": [
    "La Norvège",
    "Le Canada",
    "La Russie"
   ],
   "explFaux": [
    "Il y fait froid en décembre.",
    "C’est l’hiver en décembre.",
    "C’est l’hiver en décembre."
   ],
   "orale": "Au sud, décembre est en été.",
   "detail": ""
  },
  {
   "id": "NOE-MON-002",
   "theme": "TH_NOE_MON",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Comment dit-on « Joyeux Noël » en anglais ?",
   "bonne": "Merry Christmas",
   "faux": [
    "Happy Birthday",
    "Good night",
    "Thank you"
   ],
   "explFaux": [
    "Cela veut dire joyeux anniversaire.",
    "Cela veut dire bonne nuit.",
    "Cela veut dire merci."
   ],
   "orale": "Les Anglais disent « Merry Christmas ».",
   "detail": ""
  },
  {
   "id": "NOE-MON-003",
   "theme": "TH_NOE_MON",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel animal tire le traîneau du Père Noël ?",
   "bonne": "Le renne",
   "faux": [
    "Le dromadaire",
    "Le zèbre",
    "Le dauphin"
   ],
   "explFaux": [
    "Il vit au désert.",
    "Il vit en Afrique.",
    "Il vit dans la mer."
   ],
   "orale": "Les rennes vivent dans le Grand Nord.",
   "detail": ""
  },
  {
   "id": "NOE-MON-004",
   "theme": "TH_NOE_MON",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Près de quel pôle imagine-t-on souvent la maison du Père Noël ?",
   "bonne": "Le pôle Nord",
   "faux": [
    "Le pôle Sud",
    "L’équateur",
    "Le Sahara"
   ],
   "explFaux": [
    "La légende le place au nord.",
    "Il y fait chaud.",
    "C’est un désert chaud."
   ],
   "orale": "La légende le loge au pôle Nord ou en Laponie.",
   "detail": ""
  },
  {
   "id": "NOE-MON-005",
   "theme": "TH_NOE_MON",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays se trouve le village du Père Noël de Rovaniemi ?",
   "bonne": "La Finlande",
   "faux": [
    "La Suisse",
    "L’Écosse",
    "Le Japon"
   ],
   "explFaux": [
    "Rovaniemi n’y est pas.",
    "Rovaniemi n’y est pas.",
    "Rovaniemi n’y est pas."
   ],
   "orale": "Rovaniemi est en Laponie finlandaise.",
   "detail": ""
  },
  {
   "id": "NOE-MON-006",
   "theme": "TH_NOE_MON",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui apporte des cadeaux aux enfants italiens à l’Épiphanie ?",
   "bonne": "La Befana",
   "faux": [
    "La Babouchka française",
    "La fée Carabosse",
    "La Dame blanche"
   ],
   "explFaux": [
    "Ce n’est pas le personnage italien.",
    "C’est un personnage de conte.",
    "C’est une légende de fantôme."
   ],
   "orale": "La Befana est une vieille femme sur un balai.",
   "detail": ""
  },
  {
   "id": "NOE-MON-007",
   "theme": "TH_NOE_MON",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays les rois mages apportent-ils traditionnellement les cadeaux le 6 janvier ?",
   "bonne": "L’Espagne",
   "faux": [
    "La Suède",
    "L’Allemagne",
    "La Pologne"
   ],
   "explFaux": [
    "La fête marquante y est la Sainte-Lucie et Noël.",
    "Les cadeaux arrivent surtout à Noël.",
    "Les cadeaux arrivent surtout le 24."
   ],
   "orale": "Des cavalcades des rois mages ont lieu la veille.",
   "detail": ""
  },
  {
   "id": "NOE-MON-008",
   "theme": "TH_NOE_MON",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on le Père Noël en anglais américain ?",
   "bonne": "Santa Claus",
   "faux": [
    "Jack Frost",
    "Uncle Sam",
    "Sandman"
   ],
   "explFaux": [
    "Il personnifie le gel.",
    "Il symbolise les États-Unis.",
    "C’est le marchand de sable."
   ],
   "orale": "Le nom vient de Sinterklaas, saint Nicolas.",
   "detail": ""
  },
  {
   "id": "NOE-MON-009",
   "theme": "TH_NOE_MON",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays la Sainte-Lucie est-elle célèbre avec des couronnes de bougies ?",
   "bonne": "La Suède",
   "faux": [
    "La Grèce",
    "Le Portugal",
    "Le Maroc"
   ],
   "explFaux": [
    "La fête n’y a pas cette forme.",
    "La fête n’y a pas cette forme.",
    "Elle n’y est pas fêtée ainsi."
   ],
   "orale": "Elle a lieu le 13 décembre.",
   "detail": ""
  },
  {
   "id": "NOE-MON-010",
   "theme": "TH_NOE_MON",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel pays offre chaque année un grand sapin à Londres, à Trafalgar Square ?",
   "bonne": "La Norvège",
   "faux": [
    "La France",
    "L’Allemagne",
    "Le Canada"
   ],
   "explFaux": [
    "Elle n’offre pas ce sapin.",
    "Elle n’offre pas ce sapin.",
    "Il n’offre pas ce sapin."
   ],
   "orale": "C’est un remerciement pour l’aide pendant la guerre.",
   "detail": ""
  },
  {
   "id": "NOE-MON-011",
   "theme": "TH_NOE_MON",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Aux Pays-Bas, qui arrive en bateau avant de distribuer des cadeaux ?",
   "bonne": "Sinterklaas",
   "faux": [
    "Santa Lucia",
    "Ded Moroz",
    "Le Tió"
   ],
   "explFaux": [
    "Elle est fêtée surtout en Suède.",
    "C’est le personnage russe.",
    "C’est la bûche catalane."
   ],
   "orale": "Il est fêté début décembre.",
   "detail": ""
  },
  {
   "id": "NOE-MON-012",
   "theme": "TH_NOE_MON",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel personnage russe apporte les cadeaux au Nouvel An ?",
   "bonne": "Ded Moroz",
   "faux": [
    "Krampus",
    "Julenisse",
    "Olentzero"
   ],
   "explFaux": [
    "Il vient des Alpes.",
    "Il est scandinave.",
    "Il est basque."
   ],
   "orale": "Son nom signifie grand-père Gel.",
   "detail": ""
  },
  {
   "id": "NOE-MON-013",
   "theme": "TH_NOE_MON",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel repas japonais de Noël est devenu célèbre dans une chaîne de restauration rapide ?",
   "bonne": "Le poulet frit",
   "faux": [
    "La dinde aux marrons",
    "La fondue",
    "Le saumon fumé"
   ],
   "explFaux": [
    "C’est plutôt une tradition française.",
    "Elle n’est pas la coutume japonaise connue.",
    "Ce n’est pas la coutume connue."
   ],
   "orale": "La mode date des années 1970.",
   "detail": ""
  },
  {
   "id": "NOE-MON-014",
   "theme": "TH_NOE_MON",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle bûche les enfants catalans frappent-ils pour obtenir des friandises ?",
   "bonne": "Le Tió de Nadal",
   "faux": [
    "La piñata de Pâques",
    "Le Krampus",
    "Le julbock"
   ],
   "explFaux": [
    "La piñata mexicaine est différente.",
    "C’est une créature.",
    "C’est le bouc suédois."
   ],
   "orale": "On chante en tapant la bûche.",
   "detail": ""
  },
  {
   "id": "NOE-MON-015",
   "theme": "TH_NOE_MON",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle créature cornue accompagne saint Nicolas en Autriche ?",
   "bonne": "Le Krampus",
   "faux": [
    "Le Yéti",
    "Le Kraken",
    "Le Minotaure"
   ],
   "explFaux": [
    "C’est une légende himalayenne.",
    "C’est un monstre marin.",
    "C’est un mythe grec."
   ],
   "orale": "Des défilés de Krampus ont lieu en décembre.",
   "detail": ""
  },
  {
   "id": "NOE-MON-016",
   "theme": "TH_NOE_MON",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Comment s’appellent les fêtes mexicaines de décembre rejouant la recherche d’un abri ?",
   "bonne": "Las Posadas",
   "faux": [
    "Le Día de Muertos",
    "La Feria",
    "Le Cinco de Mayo"
   ],
   "explFaux": [
    "Il a lieu début novembre.",
    "C’est une fête taurine ou foraine.",
    "C’est en mai."
   ],
   "orale": "Elles durent neuf soirs.",
   "detail": ""
  },
  {
   "id": "NOE-MON-017",
   "theme": "TH_NOE_MON",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel animal de paille géant est dressé chaque Noël à Gävle, en Suède ?",
   "bonne": "Un bouc",
   "faux": [
    "Un renne",
    "Un cheval",
    "Un élan"
   ],
   "explFaux": [
    "La tradition de Gävle concerne un autre animal.",
    "Le cheval de Dalécarlie est un jouet en bois.",
    "Ce n’est pas cette tradition."
   ],
   "orale": "Il est célèbre pour avoir souvent brûlé.",
   "detail": ""
  },
  {
   "id": "NOE-MON-018",
   "theme": "TH_NOE_MON",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel lutin scandinave veille sur la ferme et attend sa bouillie à Noël ?",
   "bonne": "Le tomte",
   "faux": [
    "Le leprechaun",
    "Le korrigan",
    "Le gnome de Zurich"
   ],
   "explFaux": [
    "Il est irlandais.",
    "Il est breton.",
    "C’est une expression sur les banquiers."
   ],
   "orale": "On lui laisse du riz au lait ou de la bouillie.",
   "detail": ""
  },
  {
   "id": "NOE-MON-019",
   "theme": "TH_NOE_MON",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel chat légendaire menace en Islande ceux qui n’ont pas de vêtement neuf ?",
   "bonne": "Le chat de Yule",
   "faux": [
    "Le chat du Cheshire",
    "Le chat botté",
    "Le chat de Schrödinger"
   ],
   "explFaux": [
    "Il est dans Alice.",
    "Il est d’un conte français.",
    "C’est une expérience de pensée."
   ],
   "orale": "On l’appelle Jólakötturinn.",
   "detail": ""
  },
  {
   "id": "NOE-MON-020",
   "theme": "TH_NOE_MON",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Combien de « garçons de Noël » descendent des montagnes en Islande ?",
   "bonne": "Treize",
   "faux": [
    "Sept",
    "Trois",
    "Vingt-quatre"
   ],
   "explFaux": [
    "Sept évoque les nains.",
    "Trois évoque les rois mages.",
    "C’est le nombre de cases de l’Avent."
   ],
   "orale": "Ils arrivent un par nuit avant Noël.",
   "detail": ""
  },
  {
   "id": "NOE-MON-021",
   "theme": "TH_NOE_MON",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Dans quelle ville se trouve la célèbre place Saint-Pierre, avec crèche et sapin ?",
   "bonne": "Au Vatican",
   "faux": [
    "À Venise",
    "À Milan",
    "À Naples"
   ],
   "explFaux": [
    "La place Saint-Marc y est célèbre.",
    "La place du Dôme y est célèbre.",
    "La ville est connue pour ses santons."
   ],
   "orale": "Le pape y donne sa bénédiction le 25 décembre.",
   "detail": ""
  },
  {
   "id": "NOE-MON-022",
   "theme": "TH_NOE_MON",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle la bénédiction du pape le jour de Noël ?",
   "bonne": "Urbi et orbi",
   "faux": [
    "Ave Maria",
    "Angelus Domini de Pâques",
    "Te Deum"
   ],
   "explFaux": [
    "C’est une prière à Marie.",
    "Ce n’est pas son nom.",
    "C’est un chant d’action de grâce."
   ],
   "orale": "Elle s’adresse à la ville et au monde.",
   "detail": ""
  },
  {
   "id": "NOE-MON-023",
   "theme": "TH_NOE_MON",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville italienne les artisans de crèches sont-ils très réputés ?",
   "bonne": "Naples",
   "faux": [
    "Turin",
    "Gênes",
    "Trieste"
   ],
   "explFaux": [
    "Ce n’est pas sa spécialité.",
    "Ce n’est pas sa spécialité.",
    "Ce n’est pas sa spécialité."
   ],
   "orale": "La via San Gregorio Armeno est célèbre.",
   "detail": ""
  },
  {
   "id": "NOE-MON-024",
   "theme": "TH_NOE_MON",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quelle ville, selon les évangiles, Jésus est-il né ?",
   "bonne": "Bethléem",
   "faux": [
    "Nazareth",
    "Jérusalem",
    "Rome"
   ],
   "explFaux": [
    "Il y a grandi.",
    "Il n’y est pas né.",
    "Il n’y est pas né."
   ],
   "orale": "La basilique de la Nativité s’y trouve.",
   "detail": ""
  },
  {
   "id": "NOE-REP-001",
   "theme": "TH_NOE_REP",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel gâteau de Noël ressemble à un morceau de bois ?",
   "bonne": "La bûche",
   "faux": [
    "La galette",
    "La crêpe",
    "La tarte aux fraises"
   ],
   "explFaux": [
    "Elle est ronde et plate.",
    "Elle est fine.",
    "C’est plutôt un dessert d’été."
   ],
   "orale": "La bûche imite un tronc.",
   "detail": ""
  },
  {
   "id": "NOE-REP-002",
   "theme": "TH_NOE_REP",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle volaille farcie mange-t-on souvent à Noël ?",
   "bonne": "La dinde",
   "faux": [
    "La mouette",
    "Le perroquet",
    "La chouette"
   ],
   "explFaux": [
    "On ne la mange pas à Noël.",
    "C’est un animal de compagnie.",
    "C’est un oiseau protégé."
   ],
   "orale": "La dinde aux marrons est un classique.",
   "detail": ""
  },
  {
   "id": "NOE-REP-003",
   "theme": "TH_NOE_REP",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "De quoi sont faites les papillotes que l’on offre à Noël ?",
   "bonne": "De chocolats ou friandises emballés",
   "faux": [
    "De légumes crus",
    "De fromage",
    "De poisson"
   ],
   "explFaux": [
    "Ce ne sont pas des papillotes de Noël.",
    "Ce n’est pas cela.",
    "La papillote de poisson est un autre plat."
   ],
   "orale": "Elles sont une spécialité lyonnaise.",
   "detail": ""
  },
  {
   "id": "NOE-REP-004",
   "theme": "TH_NOE_REP",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel petit bonhomme sucré peut-on croquer à Noël ?",
   "bonne": "Le bonhomme en pain d’épices",
   "faux": [
    "Le bonhomme de neige",
    "Le bonhomme en bois",
    "Le bonhomme en laine"
   ],
   "explFaux": [
    "Il fond et ne se mange pas.",
    "Il ne se mange pas.",
    "C’est un jouet."
   ],
   "orale": "Le pain d’épices parfume les fêtes.",
   "detail": ""
  },
  {
   "id": "NOE-REP-005",
   "theme": "TH_NOE_REP",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de desserts compte la tradition provençale de Noël ?",
   "bonne": "Treize",
   "faux": [
    "Trois",
    "Sept",
    "Vingt"
   ],
   "explFaux": [
    "Il y en a bien plus.",
    "Ce n’est pas ce nombre.",
    "C’est trop."
   ],
   "orale": "Ils évoquent le Christ et les douze apôtres.",
   "detail": ""
  },
  {
   "id": "NOE-REP-006",
   "theme": "TH_NOE_REP",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel fruit à coque farcit souvent la dinde ?",
   "bonne": "Le marron",
   "faux": [
    "La noix de coco",
    "La cacahuète",
    "La pistache seule"
   ],
   "explFaux": [
    "Elle n’est pas traditionnelle.",
    "Ce n’est pas la farce classique.",
    "Elle n’est pas la farce classique."
   ],
   "orale": "On parle de dinde aux marrons.",
   "detail": ""
  },
  {
   "id": "NOE-REP-007",
   "theme": "TH_NOE_REP",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle brioche italienne haute contient des fruits confits ?",
   "bonne": "Le panettone",
   "faux": [
    "La focaccia",
    "Le tiramisu",
    "La panna cotta"
   ],
   "explFaux": [
    "C’est un pain plat salé.",
    "C’est un dessert au café.",
    "C’est une crème."
   ],
   "orale": "Le panettone vient de Milan.",
   "detail": ""
  },
  {
   "id": "NOE-REP-008",
   "theme": "TH_NOE_REP",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel gâteau allemand aux fruits secs est couvert de sucre glace ?",
   "bonne": "Le stollen",
   "faux": [
    "Le bretzel",
    "Le strudel",
    "Le kougelhopf sec"
   ],
   "explFaux": [
    "C’est un pain noué salé.",
    "C’est un feuilleté aux pommes.",
    "C’est une brioche en couronne."
   ],
   "orale": "Le stollen de Dresde est célèbre.",
   "detail": ""
  },
  {
   "id": "NOE-REP-009",
   "theme": "TH_NOE_REP",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quels biscuits alsaciens de Noël sont aussi appelés petits gâteaux de l’Avent ?",
   "bonne": "Les bredele",
   "faux": [
    "Les macarons de Paris",
    "Les madeleines",
    "Les canelés"
   ],
   "explFaux": [
    "Ils ne sont pas alsaciens.",
    "Elles viennent de Lorraine.",
    "Ils viennent de Bordeaux."
   ],
   "orale": "On en prépare de nombreuses variétés.",
   "detail": ""
  },
  {
   "id": "NOE-REP-010",
   "theme": "TH_NOE_REP",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle gelée ou sauce rouge accompagne souvent la dinde anglaise ?",
   "bonne": "La sauce aux canneberges",
   "faux": [
    "La sauce tomate",
    "La sauce soja",
    "Le pesto rouge"
   ],
   "explFaux": [
    "Ce n’est pas l’accompagnement classique.",
    "Elle est asiatique.",
    "Il est italien."
   ],
   "orale": "La canneberge est acidulée.",
   "detail": ""
  },
  {
   "id": "NOE-REP-011",
   "theme": "TH_NOE_REP",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quelle friandise blanche fait partie des treize desserts ?",
   "bonne": "Le nougat",
   "faux": [
    "La guimauve",
    "Le chewing-gum",
    "La barbe à papa"
   ],
   "explFaux": [
    "Elle n’en est pas un élément classique.",
    "Il n’en fait pas partie.",
    "Elle est foraine."
   ],
   "orale": "On sert nougat blanc et noir.",
   "detail": ""
  },
  {
   "id": "NOE-REP-012",
   "theme": "TH_NOE_REP",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quels quatre fruits secs des treize desserts sont appelés les « mendiants » ?",
   "bonne": "Figues, raisins, amandes et noisettes",
   "faux": [
    "Pommes, poires, bananes et kiwis",
    "Dattes, ananas, mangue et coco",
    "Cerises, fraises, pêches et abricots"
   ],
   "explFaux": [
    "Ce sont des fruits frais.",
    "Ce n’est pas la liste.",
    "Ce sont des fruits d’été."
   ],
   "orale": "Leurs couleurs évoquent des ordres mendiants.",
   "detail": ""
  },
  {
   "id": "NOE-REP-013",
   "theme": "TH_NOE_REP",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle boisson chaude épicée trouve-t-on sur les marchés de Noël ?",
   "bonne": "Le vin chaud",
   "faux": [
    "La limonade glacée",
    "Le mojito",
    "Le pastis"
   ],
   "explFaux": [
    "Elle se boit froide.",
    "C’est un cocktail frais.",
    "Il se boit frais."
   ],
   "orale": "Il se parfume à la cannelle et à l’orange.",
   "detail": ""
  },
  {
   "id": "NOE-REP-014",
   "theme": "TH_NOE_REP",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle boisson anglo-saxonne de Noël mêle lait, œufs et épices ?",
   "bonne": "L’eggnog",
   "faux": [
    "Le lassi",
    "Le kéfir",
    "La sangria"
   ],
   "explFaux": [
    "C’est une boisson au yaourt.",
    "C’est une boisson fermentée.",
    "Elle est au vin et aux fruits."
   ],
   "orale": "On l’appelle aussi lait de poule.",
   "detail": ""
  },
  {
   "id": "NOE-REP-015",
   "theme": "TH_NOE_REP",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel dessert britannique est arrosé d’alcool et flambé ?",
   "bonne": "Le Christmas pudding",
   "faux": [
    "Le crumble",
    "Le scone",
    "Le trifle"
   ],
   "explFaux": [
    "Il n’est pas le dessert flambé de Noël.",
    "Il se mange au thé.",
    "C’est un dessert en couches non flambé."
   ],
   "orale": "Il se prépare des semaines à l’avance.",
   "detail": ""
  },
  {
   "id": "NOE-REP-016",
   "theme": "TH_NOE_REP",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle épice tirée d’une écorce parfume souvent les desserts de Noël ?",
   "bonne": "La cannelle",
   "faux": [
    "Le poivre",
    "Le safran",
    "La vanille"
   ],
   "explFaux": [
    "C’est une baie.",
    "Il vient d’une fleur.",
    "C’est une gousse."
   ],
   "orale": "La cannelle est une écorce séchée.",
   "detail": ""
  },
  {
   "id": "NOE-REP-017",
   "theme": "TH_NOE_REP",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel vin doux est souvent servi avec les treize desserts en Provence ?",
   "bonne": "Le vin cuit",
   "faux": [
    "Le vin jaune",
    "Le cidre brut",
    "La bière de Noël"
   ],
   "explFaux": [
    "Il vient du Jura.",
    "Il n’est pas la tradition.",
    "C’est une autre coutume."
   ],
   "orale": "Le vin cuit accompagne les desserts.",
   "detail": ""
  },
  {
   "id": "NOE-REP-018",
   "theme": "TH_NOE_REP",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quelle huître est la plus élevée en France ?",
   "bonne": "L’huître creuse",
   "faux": [
    "L’huître plate",
    "La palourde",
    "La moule"
   ],
   "explFaux": [
    "Elle est devenue bien plus rare.",
    "Ce n’est pas une huître.",
    "Ce n’est pas une huître."
   ],
   "orale": "La creuse domine les tables de fête.",
   "detail": ""
  },
  {
   "id": "NOE-REP-019",
   "theme": "TH_NOE_REP",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel champignon noir très cher parfume des plats de fête ?",
   "bonne": "La truffe",
   "faux": [
    "La girolle",
    "Le champignon de Paris",
    "La pleurote"
   ],
   "explFaux": [
    "Elle est jaune.",
    "Il est courant.",
    "Elle est claire et courante."
   ],
   "orale": "La truffe noire se récolte en hiver.",
   "detail": ""
  },
  {
   "id": "NOE-REP-020",
   "theme": "TH_NOE_REP",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Comment s’appelle la pompe à huile provençale ?",
   "bonne": "Une fougasse sucrée à l’huile d’olive",
   "faux": [
    "Un appareil à essence",
    "Une soupe froide",
    "Un fromage à l’huile"
   ],
   "explFaux": [
    "C’est un jeu de mots.",
    "Ce n’est pas un potage.",
    "Ce n’est pas un fromage."
   ],
   "orale": "Elle fait partie des treize desserts.",
   "detail": ""
  },
  {
   "id": "NOE-REP-021",
   "theme": "TH_NOE_REP",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Quelle crème d’une bûche traditionnelle est souvent au café ou au chocolat ?",
   "bonne": "La crème au beurre",
   "faux": [
    "La crème solaire",
    "La crème anglaise gelée seule",
    "La crème fraîche salée"
   ],
   "explFaux": [
    "Elle ne se mange pas.",
    "Elle n’est pas la garniture classique.",
    "Elle ne garnit pas la bûche."
   ],
   "orale": "La bûche pâtissière est roulée.",
   "detail": ""
  },
  {
   "id": "NOE-REP-022",
   "theme": "TH_NOE_REP",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel boudin sert-on traditionnellement au réveillon dans de nombreuses familles ?",
   "bonne": "Le boudin blanc",
   "faux": [
    "Le boudin antillais au chocolat",
    "La saucisse de Strasbourg",
    "L’andouillette"
   ],
   "explFaux": [
    "Ce n’est pas cela.",
    "Ce n’est pas un boudin.",
    "Ce n’est pas un boudin."
   ],
   "orale": "Le boudin blanc est un mets de fête.",
   "detail": ""
  },
  {
   "id": "NOE-REP-023",
   "theme": "TH_NOE_REP",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Comment appelle-t-on la pâte de fruits confits et d’amandes d’Aix servie à Noël ?",
   "bonne": "Le calisson",
   "faux": [
    "La praline",
    "La dragée",
    "Le marron glacé"
   ],
   "explFaux": [
    "C’est une amande enrobée de sucre.",
    "Elle est offerte aux baptêmes.",
    "C’est une châtaigne confite."
   ],
   "orale": "Le calisson a une forme de navette.",
   "detail": ""
  },
  {
   "id": "NOE-REP-024",
   "theme": "TH_NOE_REP",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle châtaigne confite et brillante offre-t-on à Noël ?",
   "bonne": "Le marron glacé",
   "faux": [
    "La datte fourrée",
    "La noix caramélisée",
    "La pâte de coing"
   ],
   "explFaux": [
    "Ce n’est pas une châtaigne.",
    "C’est une noix.",
    "C’est un fruit différent."
   ],
   "orale": "L’Ardèche en est réputée.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-001",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle chanson de Noël parle d’un arbre toujours vert ?",
   "bonne": "Mon beau sapin",
   "faux": [
    "Au clair de la lune",
    "Frère Jacques",
    "Une souris verte"
   ],
   "explFaux": [
    "Elle parle de la nuit.",
    "Elle parle d’un dormeur.",
    "Elle parle d’une souris."
   ],
   "orale": "« Mon beau sapin » célèbre ses aiguilles vertes.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-002",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "À qui s’adresse la chanson « Petit Papa Noël » ?",
   "bonne": "Au Père Noël",
   "faux": [
    "Au père Fouettard",
    "Au facteur",
    "Au marchand de sable"
   ],
   "explFaux": [
    "La chanson ne s’adresse pas à lui.",
    "Il n’est pas le sujet.",
    "Il n’est pas le sujet."
   ],
   "orale": "L’enfant parle au Père Noël.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-003",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle chanson évoque le souffle froid de l’hiver ?",
   "bonne": "Vive le vent",
   "faux": [
    "Sur le pont d’Avignon",
    "Alouette",
    "La mère Michel"
   ],
   "explFaux": [
    "Elle parle d’une danse.",
    "Elle parle d’un oiseau.",
    "Elle parle d’un chat."
   ],
   "orale": "« Vive le vent » se chante en hiver.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-004",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qu’entend-on tinter dans beaucoup de chansons de Noël ?",
   "bonne": "Des grelots",
   "faux": [
    "Des klaxons",
    "Des sirènes",
    "Des marteaux"
   ],
   "explFaux": [
    "Ils évoquent la circulation.",
    "Elles évoquent l’alerte.",
    "Ils évoquent le chantier."
   ],
   "orale": "Les grelots évoquent le traîneau.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-005",
   "theme": "TH_NOE_CHA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "De quelle chanson anglaise « Vive le vent » reprend-elle l’air ?",
   "bonne": "Jingle Bells",
   "faux": [
    "Happy Birthday",
    "Yesterday",
    "Let It Be"
   ],
   "explFaux": [
    "C’est le chant d’anniversaire.",
    "C’est une chanson des Beatles.",
    "C’est une chanson des Beatles."
   ],
   "orale": "« Jingle Bells » date du 19e siècle.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-006",
   "theme": "TH_NOE_CHA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a popularisé « Petit Papa Noël » en 1946 ?",
   "bonne": "Tino Rossi",
   "faux": [
    "Charles Aznavour",
    "Claude François",
    "Henri Salvador"
   ],
   "explFaux": [
    "Il n’a pas lancé ce succès.",
    "Il était enfant.",
    "Il n’a pas lancé ce titre."
   ],
   "orale": "La chanson reste un immense succès.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-007",
   "theme": "TH_NOE_CHA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel chant célèbre la nuit calme de la Nativité ?",
   "bonne": "Douce nuit",
   "faux": [
    "La Marseillaise",
    "Le Temps des cerises",
    "La Vie en rose"
   ],
   "explFaux": [
    "C’est l’hymne national.",
    "C’est un chant du 19e siècle sur le printemps.",
    "C’est une chanson d’amour."
   ],
   "orale": "« Douce nuit » est la version française.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-008",
   "theme": "TH_NOE_CHA",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quelle chanteuse chante le tube « All I Want for Christmas Is You » ?",
   "bonne": "Mariah Carey",
   "faux": [
    "Céline Dion",
    "Madonna",
    "Adele"
   ],
   "explFaux": [
    "Elle a ses propres chants de Noël.",
    "Ce n’est pas son titre.",
    "Ce n’est pas son titre."
   ],
   "orale": "Le titre date de 1994.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-009",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans quel pays « Douce nuit » a-t-il été créé en 1818 ?",
   "bonne": "L’Autriche",
   "faux": [
    "La France",
    "L’Angleterre",
    "L’Italie"
   ],
   "explFaux": [
    "La version française est une adaptation.",
    "La version anglaise est une adaptation.",
    "Il n’y est pas né."
   ],
   "orale": "Il fut chanté près de Salzbourg.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-010",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel duo a chanté « Last Christmas » en 1984 ?",
   "bonne": "Wham!",
   "faux": [
    "Eurythmics",
    "Pet Shop Boys",
    "Erasure"
   ],
   "explFaux": [
    "Ce n’est pas leur titre.",
    "Ce n’est pas leur titre.",
    "Ce n’est pas leur titre."
   ],
   "orale": "George Michael en est l’auteur.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-011",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel chanteur américain est célèbre pour « White Christmas » ?",
   "bonne": "Bing Crosby",
   "faux": [
    "Frank Zappa",
    "Bob Dylan",
    "Elvis Costello"
   ],
   "explFaux": [
    "Ce n’est pas son succès.",
    "Il a repris des chants sans lancer celui-ci.",
    "Ce n’est pas lui."
   ],
   "orale": "Son disque compte parmi les plus vendus.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-012",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Comment se nomme en français le chant latin « Adeste fideles » ?",
   "bonne": "Peuple fidèle",
   "faux": [
    "Il est né le divin enfant",
    "Les anges dans nos campagnes",
    "Minuit, chrétiens"
   ],
   "explFaux": [
    "C’est un autre chant.",
    "C’est un autre chant.",
    "C’est un autre cantique."
   ],
   "orale": "C’est un chant de la Nativité très répandu.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-013",
   "theme": "TH_NOE_CHA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Qui a composé la musique de « Minuit, chrétiens » ?",
   "bonne": "Adolphe Adam",
   "faux": [
    "Georges Bizet",
    "Charles Gounod",
    "Camille Saint-Saëns"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Adam a aussi composé « Giselle ».",
   "detail": ""
  },
  {
   "id": "NOE-CHA-014",
   "theme": "TH_NOE_CHA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel compositeur a écrit « Le Messie », souvent joué à Noël ?",
   "bonne": "Haendel",
   "faux": [
    "Vivaldi",
    "Mozart",
    "Beethoven"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il a réorchestré l’œuvre sans l’écrire.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "L’« Alléluia » en est célèbre.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-015",
   "theme": "TH_NOE_CHA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel ballet de Tchaïkovski se passe la veille de Noël ?",
   "bonne": "Casse-Noisette",
   "faux": [
    "Le Lac des cygnes",
    "La Belle au bois dormant",
    "Roméo et Juliette"
   ],
   "explFaux": [
    "Il n’est pas un ballet de Noël.",
    "Il n’est pas situé à Noël.",
    "C’est une ouverture et un ballet de Prokofiev."
   ],
   "orale": "La fée Dragée y danse.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-016",
   "theme": "TH_NOE_CHA",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel groupe britannique a chanté « Do They Know It’s Christmas? » en 1984 ?",
   "bonne": "Band Aid",
   "faux": [
    "USA for Africa",
    "Les Enfoirés",
    "Queen seul"
   ],
   "explFaux": [
    "Ils ont chanté « We Are the World ».",
    "C’est un collectif français.",
    "Ce n’est pas leur titre."
   ],
   "orale": "La chanson récoltait des fonds pour l’Éthiopie.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-017",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a écrit les paroles originales de « Douce nuit » ?",
   "bonne": "Joseph Mohr",
   "faux": [
    "Franz Gruber",
    "Goethe",
    "Schiller"
   ],
   "explFaux": [
    "Il a composé la musique.",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Mohr était un prêtre.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-018",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a composé « White Christmas » ?",
   "bonne": "Irving Berlin",
   "faux": [
    "Cole Porter",
    "George Gershwin",
    "Leonard Bernstein"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il était mort.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "La chanson figure dans un film de 1942.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-019",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel chant de Noël a pour refrain « Gloria in excelsis Deo » ?",
   "bonne": "Les anges dans nos campagnes",
   "faux": [
    "Mon beau sapin",
    "Vive le vent",
    "Petit Papa Noël"
   ],
   "explFaux": [
    "Il n’a pas ce refrain.",
    "Il n’a pas ce refrain.",
    "Il n’a pas ce refrain."
   ],
   "orale": "Le refrain est très reconnaissable.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-020",
   "theme": "TH_NOE_CHA",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel compositeur a écrit l’« Oratorio de Noël » en 1734 ?",
   "bonne": "Bach",
   "faux": [
    "Haendel",
    "Telemann",
    "Haydn"
   ],
   "explFaux": [
    "Il a écrit « Le Messie ».",
    "L’œuvre célèbre n’est pas de lui.",
    "Il a écrit « La Création »."
   ],
   "orale": "Il réunit six cantates.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-021",
   "theme": "TH_NOE_CHA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "De quelle île venait Tino Rossi, l’interprète de « Petit Papa Noël » ?",
   "bonne": "La Corse",
   "faux": [
    "La Sardaigne",
    "La Réunion",
    "La Martinique"
   ],
   "explFaux": [
    "Il n’y est pas né.",
    "Il n’y est pas né.",
    "Il n’y est pas né."
   ],
   "orale": "Tino Rossi est né à Ajaccio.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-022",
   "theme": "TH_NOE_CHA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chant ancien annonce « Il est né » ?",
   "bonne": "Il est né le divin enfant",
   "faux": [
    "La Paimpolaise",
    "Le Temps du muguet",
    "J’attendrai"
   ],
   "explFaux": [
    "C’est une chanson bretonne sur la mer.",
    "C’est une chanson de printemps.",
    "C’est une chanson d’amour."
   ],
   "orale": "Ce cantique est très connu.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-023",
   "theme": "TH_NOE_CHA",
   "ages": [
    "SEN"
   ],
   "difficulte": 1,
   "question": "Comment appelle-t-on les groupes qui chantent ensemble des chants de Noël ?",
   "bonne": "Des chorales",
   "faux": [
    "Des fanfares de cirque",
    "Des équipes",
    "Des troupes de mime"
   ],
   "explFaux": [
    "Elles jouent au cirque.",
    "C’est du sport.",
    "Ils ne chantent pas."
   ],
   "orale": "Les chorales animent églises et marchés.",
   "detail": ""
  },
  {
   "id": "NOE-CHA-024",
   "theme": "TH_NOE_CHA",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel chanteur est célèbre pour « The Christmas Song » à la voix de velours ?",
   "bonne": "Nat King Cole",
   "faux": [
    "Louis Armstrong",
    "Ray Charles",
    "Chuck Berry"
   ],
   "explFaux": [
    "Il a chanté d’autres titres de Noël.",
    "Ce n’est pas son titre emblématique.",
    "Ce n’est pas son titre."
   ],
   "orale": "Sa version de 1946 est un classique.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-001",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel personnage vert veut voler Noël ?",
   "bonne": "Le Grinch",
   "faux": [
    "Shrek",
    "Hulk",
    "Kermit"
   ],
   "explFaux": [
    "Il est vert mais ne vole pas Noël.",
    "C’est un super-héros.",
    "C’est une grenouille."
   ],
   "orale": "Le Grinch n’aime pas la fête.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-002",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans « La Reine des neiges », comment s’appelle le bonhomme de neige ?",
   "bonne": "Olaf",
   "faux": [
    "Sven",
    "Kristoff",
    "Hans"
   ],
   "explFaux": [
    "C’est le renne.",
    "C’est un jeune homme.",
    "C’est un prince."
   ],
   "orale": "Olaf rêve de l’été.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-003",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Dans « La Reine des neiges », quel animal est Sven ?",
   "bonne": "Un renne",
   "faux": [
    "Un cheval",
    "Un chien",
    "Un ours"
   ],
   "explFaux": [
    "Sven a des bois.",
    "Il n’est pas un chien.",
    "Il n’est pas un ours."
   ],
   "orale": "Sven accompagne Kristoff.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-004",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quel petit renne a le nez rouge ?",
   "bonne": "Rudolph",
   "faux": [
    "Bambi",
    "Dumbo",
    "Simba"
   ],
   "explFaux": [
    "C’est un faon.",
    "C’est un éléphant.",
    "C’est un lion."
   ],
   "orale": "Son nez éclaire le chemin.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-005",
   "theme": "TH_NOE_FIL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel enfant reste seul à la maison dans un film de Noël de 1990 ?",
   "bonne": "Kevin",
   "faux": [
    "Harry",
    "Charlie",
    "Matilda"
   ],
   "explFaux": [
    "Harry est l’un des cambrioleurs.",
    "Il est dans la chocolaterie.",
    "C’est une autre héroïne."
   ],
   "orale": "Kevin affronte deux cambrioleurs.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-006",
   "theme": "TH_NOE_FIL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Dans « L’Étrange Noël de monsieur Jack », de quelle ville vient Jack ?",
   "bonne": "La ville d’Halloween",
   "faux": [
    "Gotham City",
    "Zootopie",
    "La ville d’Émeraude"
   ],
   "explFaux": [
    "C’est la ville de Batman.",
    "C’est une autre animation.",
    "Elle est au pays d’Oz."
   ],
   "orale": "Jack découvre la fête de Noël.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-007",
   "theme": "TH_NOE_FIL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Quel film d’animation emmène un garçon en train vers le pôle Nord ?",
   "bonne": "Le Pôle Express",
   "faux": [
    "Le Roi lion",
    "Ratatouille",
    "Cars"
   ],
   "explFaux": [
    "Il se passe en Afrique.",
    "Il se passe à Paris.",
    "Il suit des voitures."
   ],
   "orale": "Tom Hanks y prête sa voix en version originale.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-008",
   "theme": "TH_NOE_FIL",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui interprète Kevin dans « Maman, j’ai raté l’avion ! » ?",
   "bonne": "Macaulay Culkin",
   "faux": [
    "Daniel Radcliffe",
    "Freddie Highmore",
    "Haley Joel Osment"
   ],
   "explFaux": [
    "Il joue Harry Potter.",
    "Il joue dans « Charlie ».",
    "Il joue dans « Sixième Sens »."
   ],
   "orale": "Le film fut un énorme succès.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-009",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Dans « Le Grinch » de 2000, quel acteur joue le Grinch ?",
   "bonne": "Jim Carrey",
   "faux": [
    "Robin Williams",
    "Mike Myers",
    "Eddie Murphy"
   ],
   "explFaux": [
    "Il n’en est pas l’interprète.",
    "Il prête sa voix à Shrek.",
    "Il n’en est pas l’interprète."
   ],
   "orale": "Ron Howard a réalisé le film.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-010",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel film choral britannique de 2003 entrelace des histoires d’amour avant Noël ?",
   "bonne": "Love Actually",
   "faux": [
    "Coup de foudre à Notting Hill",
    "Quatre mariages et un enterrement",
    "Le Journal de Bridget Jones"
   ],
   "explFaux": [
    "Il n’est pas un film de Noël.",
    "Il n’est pas situé à Noël.",
    "Ce n’est pas un film choral."
   ],
   "orale": "Richard Curtis l’a réalisé.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-011",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui joue « Elf », un humain élevé par les lutins ?",
   "bonne": "Will Ferrell",
   "faux": [
    "Adam Sandler",
    "Ben Stiller",
    "Jack Black"
   ],
   "explFaux": [
    "Il n’en est pas l’interprète.",
    "Il n’en est pas l’interprète.",
    "Il n’en est pas l’interprète."
   ],
   "orale": "Le film date de 2003.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-012",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Qui a imaginé l’histoire de « L’Étrange Noël de monsieur Jack » ?",
   "bonne": "Tim Burton",
   "faux": [
    "Walt Disney",
    "Steven Spielberg",
    "Hayao Miyazaki"
   ],
   "explFaux": [
    "Il était mort.",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Henry Selick l’a réalisé.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-013",
   "theme": "TH_NOE_FIL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel film français adapté du Splendid se passe le soir de Noël dans une permanence d’écoute ?",
   "bonne": "Le Père Noël est une ordure",
   "faux": [
    "Les Bronzés font du ski",
    "Papy fait de la résistance",
    "Le Dîner de cons"
   ],
   "explFaux": [
    "Il se passe en station.",
    "Il se passe sous l’Occupation.",
    "Ce n’est pas un film de Noël."
   ],
   "orale": "La permanence s’appelle SOS détresse amitié.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-014",
   "theme": "TH_NOE_FIL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans « Le Père Noël est une ordure », quel gâteau immangeable offre M. Preskovic ?",
   "bonne": "Des doubitchous",
   "faux": [
    "Des bredele",
    "Des macarons",
    "Des cannelés"
   ],
   "explFaux": [
    "Ce n’est pas cela.",
    "Ce n’est pas cela.",
    "Ce n’est pas cela."
   ],
   "orale": "La scène est devenue culte.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-015",
   "theme": "TH_NOE_FIL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Dans quel film d’action John McClane affronte-t-il des preneurs d’otages la veille de Noël ?",
   "bonne": "Piège de cristal",
   "faux": [
    "L’Arme fatale",
    "Speed",
    "Rambo"
   ],
   "explFaux": [
    "Son héros n’est pas McClane.",
    "Il se passe dans un bus.",
    "Son héros est différent."
   ],
   "orale": "Bruce Willis y joue McClane.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-016",
   "theme": "TH_NOE_FIL",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quelle comédie romantique de 2006 montre deux femmes qui échangent leurs maisons à Noël ?",
   "bonne": "The Holiday",
   "faux": [
    "Nuits blanches à Seattle",
    "Serendipity",
    "Pretty Woman"
   ],
   "explFaux": [
    "Il n’y a pas d’échange de maisons.",
    "Il n’y a pas d’échange de maisons.",
    "Ce n’est pas un film de Noël."
   ],
   "orale": "Cameron Diaz et Kate Winslet y jouent.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-017",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « La vie est belle » de 1946, classique de Noël américain ?",
   "bonne": "Frank Capra",
   "faux": [
    "Billy Wilder",
    "John Ford",
    "Alfred Hitchcock"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "James Stewart y tient le premier rôle.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-018",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel acteur joue George Bailey dans « La vie est belle » de Capra ?",
   "bonne": "James Stewart",
   "faux": [
    "Cary Grant",
    "Gary Cooper",
    "Henry Fonda"
   ],
   "explFaux": [
    "Il n’en est pas l’interprète.",
    "Il n’en est pas l’interprète.",
    "Il n’en est pas l’interprète."
   ],
   "orale": "Un ange vient à son aide.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-019",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel réalisateur a signé « Gremlins », situé à Noël ?",
   "bonne": "Joe Dante",
   "faux": [
    "Tim Burton",
    "Chris Columbus",
    "Robert Zemeckis"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il en a écrit le scénario.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Le film date de 1984.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-020",
   "theme": "TH_NOE_FIL",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel film de 1994 voit Tim Allen devenir malgré lui le Père Noël ?",
   "bonne": "Super Noël",
   "faux": [
    "Elf",
    "La Course au jouet",
    "Fred Claus"
   ],
   "explFaux": [
    "Il date de 2003.",
    "Le héros ne devient pas le Père Noël.",
    "Il suit le frère du Père Noël."
   ],
   "orale": "Son titre original est « The Santa Clause ».",
   "detail": ""
  },
  {
   "id": "NOE-FIL-021",
   "theme": "TH_NOE_FIL",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel film de 1947 met en scène un vieil homme qui dit être le Père Noël à New York ?",
   "bonne": "Miracle sur la 34e rue",
   "faux": [
    "Chantons sous la pluie",
    "La Mélodie du bonheur",
    "Vacances romaines"
   ],
   "explFaux": [
    "Ce n’est pas un film de Noël.",
    "Il se passe en Autriche.",
    "Il se passe à Rome."
   ],
   "orale": "Un tribunal doit trancher.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-022",
   "theme": "TH_NOE_FIL",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Dans quel film de 1954 chante-t-on « White Christmas » avec Bing Crosby et Danny Kaye ?",
   "bonne": "Noël blanc",
   "faux": [
    "Holiday Inn",
    "High Society",
    "Un Américain à Paris"
   ],
   "explFaux": [
    "Il date de 1942 avec Fred Astaire.",
    "Ce n’est pas un film de Noël.",
    "Danny Kaye n’y est pas."
   ],
   "orale": "Michael Curtiz l’a réalisé.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-023",
   "theme": "TH_NOE_FIL",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel film français de 1941 avec Harry Baur s’appelle « L’Assassinat du… » ?",
   "bonne": "Père Noël",
   "faux": [
    "Duc de Guise",
    "Courrier de Lyon",
    "Président"
   ],
   "explFaux": [
    "C’est un film muet ancien.",
    "C’est une autre affaire.",
    "Ce n’est pas ce titre."
   ],
   "orale": "Christian-Jaque l’a réalisé.",
   "detail": ""
  },
  {
   "id": "NOE-FIL-024",
   "theme": "TH_NOE_FIL",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Qui a réalisé « La Bûche », comédie française de 1999 ?",
   "bonne": "Danièle Thompson",
   "faux": [
    "Claude Lelouch",
    "Cédric Klapisch",
    "Coline Serreau"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur.",
    "Elle n’en est pas l’autrice."
   ],
   "orale": "Trois sœurs préparent Noël.",
   "detail": ""
  },
  {
   "id": "NOE-CON-001",
   "theme": "TH_NOE_CON",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Quelle petite fille vend des allumettes un soir d’hiver dans un conte d’Andersen ?",
   "bonne": "La petite fille aux allumettes",
   "faux": [
    "Cendrillon",
    "Boucle d’or",
    "Le Petit Chaperon rouge"
   ],
   "explFaux": [
    "Elle va au bal.",
    "Elle va chez les ours.",
    "Elle va chez sa grand-mère."
   ],
   "orale": "Elle voit de belles images en craquant ses allumettes.",
   "detail": ""
  },
  {
   "id": "NOE-CON-002",
   "theme": "TH_NOE_CON",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Que construit-on avec la neige, avec une carotte pour nez ?",
   "bonne": "Un bonhomme de neige",
   "faux": [
    "Un château de sable",
    "Une cabane en bois",
    "Un igloo de sel"
   ],
   "explFaux": [
    "Il est en sable.",
    "Elle est en bois.",
    "Ce n’est pas cela."
   ],
   "orale": "La carotte fait le nez.",
   "detail": ""
  },
  {
   "id": "NOE-CON-003",
   "theme": "TH_NOE_CON",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Qui fabrique les jouets dans l’atelier du Père Noël ?",
   "bonne": "Les lutins",
   "faux": [
    "Les pompiers",
    "Les pirates",
    "Les dragons"
   ],
   "explFaux": [
    "Ils éteignent les feux.",
    "Ils naviguent.",
    "Ils sont dans d’autres histoires."
   ],
   "orale": "Les lutins travaillent toute l’année.",
   "detail": ""
  },
  {
   "id": "NOE-CON-004",
   "theme": "TH_NOE_CON",
   "ages": [
    "ENF"
   ],
   "difficulte": 1,
   "question": "Par où le Père Noël descend-il souvent dans les histoires ?",
   "bonne": "Par la cheminée",
   "faux": [
    "Par le robinet",
    "Par la prise électrique",
    "Par la boîte aux lettres"
   ],
   "explFaux": [
    "Il est trop petit.",
    "C’est impossible et dangereux.",
    "Il est trop grand."
   ],
   "orale": "La cheminée est son passage favori.",
   "detail": ""
  },
  {
   "id": "NOE-CON-005",
   "theme": "TH_NOE_CON",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Un chant de Noël » avec le vieil avare Scrooge ?",
   "bonne": "Charles Dickens",
   "faux": [
    "Andersen",
    "Jules Verne",
    "Mark Twain"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Le livre date de 1843.",
   "detail": ""
  },
  {
   "id": "NOE-CON-006",
   "theme": "TH_NOE_CON",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Combien de fantômes de Noël visitent Scrooge après Marley ?",
   "bonne": "Trois",
   "faux": [
    "Un",
    "Sept",
    "Douze"
   ],
   "explFaux": [
    "Ils sont plusieurs.",
    "C’est trop.",
    "C’est trop."
   ],
   "orale": "Les Noëls passés, présent et futurs.",
   "detail": ""
  },
  {
   "id": "NOE-CON-007",
   "theme": "TH_NOE_CON",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit « Casse-Noisette et le Roi des souris » ?",
   "bonne": "E. T. A. Hoffmann",
   "faux": [
    "Les frères Grimm",
    "Perrault",
    "Lewis Carroll"
   ],
   "explFaux": [
    "Ils n’en sont pas les auteurs.",
    "Il vivait bien avant.",
    "Il a écrit Alice."
   ],
   "orale": "Le ballet s’en inspire.",
   "detail": ""
  },
  {
   "id": "NOE-CON-008",
   "theme": "TH_NOE_CON",
   "ages": [
    "PREADO"
   ],
   "difficulte": 2,
   "question": "Qui a écrit le conte « La Reine des neiges » ?",
   "bonne": "Andersen",
   "faux": [
    "Perrault",
    "Grimm",
    "Dickens"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Ils n’en sont pas les auteurs.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Gerda cherche son ami Kay.",
   "detail": ""
  },
  {
   "id": "NOE-CON-009",
   "theme": "TH_NOE_CON",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel est le prénom de Scrooge ?",
   "bonne": "Ebenezer",
   "faux": [
    "Jacob",
    "Bob",
    "Tim"
   ],
   "explFaux": [
    "C’est son ancien associé Marley.",
    "C’est son employé Cratchit.",
    "C’est le fils de Cratchit."
   ],
   "orale": "Ebenezer Scrooge change de vie.",
   "detail": ""
  },
  {
   "id": "NOE-CON-010",
   "theme": "TH_NOE_CON",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quel auteur français a écrit le conte « Les Trois Messes basses » ?",
   "bonne": "Alphonse Daudet",
   "faux": [
    "Maupassant",
    "Pagnol",
    "Zola"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Un prêtre gourmand pense au réveillon.",
   "detail": ""
  },
  {
   "id": "NOE-CON-011",
   "theme": "TH_NOE_CON",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Selon l’évangile de Matthieu, qu’offrent les mages ?",
   "bonne": "L’or, l’encens et la myrrhe",
   "faux": [
    "L’or, l’argent et le bronze",
    "Du pain, du vin et du sel",
    "Des jouets, des fruits et du miel"
   ],
   "explFaux": [
    "Ce sont des métaux de médailles.",
    "Ce n’est pas le récit.",
    "Ce n’est pas le récit."
   ],
   "orale": "Les trois présents sont célèbres.",
   "detail": ""
  },
  {
   "id": "NOE-CON-012",
   "theme": "TH_NOE_CON",
   "ages": [
    "ADO"
   ],
   "difficulte": 2,
   "question": "Quels noms la tradition donne-t-elle aux rois mages ?",
   "bonne": "Gaspard, Melchior et Balthazar",
   "faux": [
    "Pierre, Paul et Jacques",
    "Marc, Luc et Jean",
    "Abraham, Isaac et Jacob"
   ],
   "explFaux": [
    "Ce sont des apôtres.",
    "Ce sont des évangélistes.",
    "Ce sont des patriarches."
   ],
   "orale": "Leurs noms viennent de la tradition.",
   "detail": ""
  },
  {
   "id": "NOE-CON-013",
   "theme": "TH_NOE_CON",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel écrivain a popularisé les « Lettres du Père Noël » écrites à ses enfants ?",
   "bonne": "J. R. R. Tolkien",
   "faux": [
    "C. S. Lewis",
    "Roald Dahl",
    "A. A. Milne"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Elles furent publiées après sa mort.",
   "detail": ""
  },
  {
   "id": "NOE-CON-014",
   "theme": "TH_NOE_CON",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel auteur a imaginé le Grinch ?",
   "bonne": "Dr. Seuss",
   "faux": [
    "Maurice Sendak",
    "Roald Dahl",
    "Shel Silverstein"
   ],
   "explFaux": [
    "Il a créé « Max et les Maximonstres ».",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Le livre date de 1957.",
   "detail": ""
  },
  {
   "id": "NOE-CON-015",
   "theme": "TH_NOE_CON",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel auteur anglais a dessiné « Le Bonhomme de neige » sans paroles ?",
   "bonne": "Raymond Briggs",
   "faux": [
    "Quentin Blake",
    "Beatrix Potter",
    "John Burningham"
   ],
   "explFaux": [
    "Il a illustré Roald Dahl.",
    "Elle a créé Pierre Lapin.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "L’album date de 1978.",
   "detail": ""
  },
  {
   "id": "NOE-CON-016",
   "theme": "TH_NOE_CON",
   "ages": [
    "JEUNAD"
   ],
   "difficulte": 2,
   "question": "Quel dessinateur est associé à l’image moderne du Père Noël pour Coca-Cola ?",
   "bonne": "Haddon Sundblom",
   "faux": [
    "Norman Rockwell",
    "Andy Warhol",
    "Charles Schulz"
   ],
   "explFaux": [
    "Il n’a pas créé ces publicités célèbres.",
    "Il est lié au pop art.",
    "Il a créé Snoopy."
   ],
   "orale": "Il la diffusa à partir des années 1930.",
   "detail": ""
  },
  {
   "id": "NOE-CON-017",
   "theme": "TH_NOE_CON",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel poème américain de 1823 a fixé l’image du traîneau et des huit rennes ?",
   "bonne": "La visite de saint Nicolas",
   "faux": [
    "Le Corbeau",
    "Feuilles d’herbe",
    "Hiawatha"
   ],
   "explFaux": [
    "C’est un poème d’Edgar Poe.",
    "C’est un recueil de Whitman.",
    "C’est un poème de Longfellow."
   ],
   "orale": "Il commence la veille de Noël.",
   "detail": ""
  },
  {
   "id": "NOE-CON-018",
   "theme": "TH_NOE_CON",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Quel caricaturiste américain a dessiné le Père Noël au 19e siècle dans la presse ?",
   "bonne": "Thomas Nast",
   "faux": [
    "Gustave Doré",
    "Honoré Daumier",
    "John Tenniel"
   ],
   "explFaux": [
    "Il était français et connu pour d’autres illustrations.",
    "Il était français.",
    "Il a illustré Alice."
   ],
   "orale": "Ses dessins parurent dans Harper’s Weekly.",
   "detail": ""
  },
  {
   "id": "NOE-CON-019",
   "theme": "TH_NOE_CON",
   "ages": [
    "ADU"
   ],
   "difficulte": 3,
   "question": "Dans quelle ville française une effigie du Père Noël fut-elle brûlée en 1951 ?",
   "bonne": "Dijon",
   "faux": [
    "Lyon",
    "Reims",
    "Nancy"
   ],
   "explFaux": [
    "L’épisode n’y eut pas lieu.",
    "L’épisode n’y eut pas lieu.",
    "L’épisode n’y eut pas lieu."
   ],
   "orale": "Lévi-Strauss commenta l’affaire.",
   "detail": ""
  },
  {
   "id": "NOE-CON-020",
   "theme": "TH_NOE_CON",
   "ages": [
    "ADU"
   ],
   "difficulte": 2,
   "question": "Quel écrivain russe a écrit « La Nuit de Noël » avec un forgeron et un diable ?",
   "bonne": "Gogol",
   "faux": [
    "Tolstoï",
    "Dostoïevski",
    "Tchekhov"
   ],
   "explFaux": [
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur.",
    "Il n’en est pas l’auteur."
   ],
   "orale": "Le conte se passe en Ukraine.",
   "detail": ""
  },
  {
   "id": "NOE-CON-021",
   "theme": "TH_NOE_CON",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Selon la légende, quel animal parle à minuit la nuit de Noël dans les campagnes ?",
   "bonne": "Les animaux de l’étable",
   "faux": [
    "Les poissons de l’étang",
    "Les loups de la forêt",
    "Les insectes du jardin"
   ],
   "explFaux": [
    "La légende concerne l’étable.",
    "La légende courante concerne l’étable.",
    "Ils sont absents en hiver."
   ],
   "orale": "On disait que bœufs et ânes parlaient.",
   "detail": ""
  },
  {
   "id": "NOE-CON-022",
   "theme": "TH_NOE_CON",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "En Provence, comment appelle-t-on le grand repas maigre du 24 au soir ?",
   "bonne": "Le gros souper",
   "faux": [
    "Le petit déjeuner",
    "La bouillabaisse royale",
    "Le banquet des Rois"
   ],
   "explFaux": [
    "C’est le matin.",
    "Ce n’est pas le nom du repas.",
    "L’Épiphanie est en janvier."
   ],
   "orale": "Il précède la messe de minuit.",
   "detail": ""
  },
  {
   "id": "NOE-CON-023",
   "theme": "TH_NOE_CON",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quelle plante sacrée les druides coupaient-ils selon Pline ?",
   "bonne": "Le gui",
   "faux": [
    "Le houx",
    "Le lierre",
    "Le sapin"
   ],
   "explFaux": [
    "Le récit célèbre concerne le gui.",
    "Ce n’est pas cette plante.",
    "Ce n’est pas cette plante."
   ],
   "orale": "Le gui reste un porte-bonheur.",
   "detail": ""
  },
  {
   "id": "NOE-CON-024",
   "theme": "TH_NOE_CON",
   "ages": [
    "SEN"
   ],
   "difficulte": 2,
   "question": "Quel poète provençal a décrit la veillée de Noël de son enfance dans ses Mémoires ?",
   "bonne": "Frédéric Mistral",
   "faux": [
    "Victor Hugo",
    "George Sand",
    "Balzac"
   ],
   "explFaux": [
    "Il n’est pas provençal.",
    "Elle évoque surtout le Berry.",
    "Il n’est pas provençal."
   ],
   "orale": "Mistral a raconté les traditions de Noël.",
   "detail": ""
  }
 ]
};
