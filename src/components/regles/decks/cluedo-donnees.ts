/* eslint-disable */
/**
 * Données du diaporama « Cluedo : Les Archives du Temps », extraites de src/lib/jeux/archives/donnees.ts.
 * Fichier généré : il rend le module « Règle du jeu » autonome (aucun import du jeu). À régénérer si les cartes changent.
 */
import type { ItemGalerie, PointCarte } from '../types';

export const PERSOS: ItemGalerie[] = [
  { "nom": "L’Archéologue", "sous": "Fouilles", "texte": "Ses 3 premières visites de lieux révèlent un artefact innocenté.", "image": "/archives/persos/archeologue.webp" },
  { "nom": "L’Historienne", "sous": "Érudition", "texte": "Chaque témoignage de PNJ lui livre 2 indices au lieu d’un.", "image": "/archives/persos/historienne.webp" },
  { "nom": "L’Explorateur", "sous": "Grandes enjambées", "texte": "Trajets de 5 jours au lieu de 4.", "image": "/archives/persos/explorateur.webp" },
  { "nom": "Le Cartographe", "sous": "Raccourci temporel", "texte": "Une fois : raccourci temporel (1 jour) vers n’importe quel site ouvert.", "image": "/archives/persos/cartographe.webp" },
  { "nom": "Le Conservateur", "sous": "Inventaire", "texte": "Commence avec un artefact déjà innocenté.", "image": "/archives/persos/conservateur.webp" },
  { "nom": "L’Agent Temporel", "sous": "Détection d’anomalie", "texte": "Une fois : découvre une carte innocente dans la catégorie de son choix.", "image": "/archives/persos/agent_temporel.webp" },
  { "nom": "L’Alchimiste", "sous": "Distillation", "texte": "Chaque carte qu’on lui montre en réfutation lui livre un indice de plus dans la même catégorie.", "image": "/archives/persos/alchimiste.webp" },
  { "nom": "La Linguiste", "sous": "Glyphes", "texte": "Chaque témoignage écarte 3 cartes au lieu de 2.", "image": "/archives/persos/linguiste.webp" },
  { "nom": "Le Collectionneur", "sous": "Cabinet de curiosités", "texte": "Commence avec un mobile déjà innocenté.", "image": "/archives/persos/collectionneur.webp" },
  { "nom": "L’Horloger", "sous": "Remontage", "texte": "Une fois : après son hypothèse, remonte le temps et se déplace à nouveau.", "image": "/archives/persos/horloger.webp" },
  { "nom": "L’Envoyé Diplomatique", "sous": "Passe-droit", "texte": "Passe-droit : chaque entretien avec un témoin coûte 1 jour de moins (minimum 1).", "image": "/archives/persos/envoye_diplomatique.webp" },
  { "nom": "La Cryptographe", "sous": "Décryptage", "texte": "À l’analyse au camp, chaque piste brute livre 2 indices confirmés.", "image": "/archives/persos/cryptographe.webp" },
  { "nom": "Le Médecin Naturaliste", "sous": "Cure de repos", "texte": "Se ressourcer au camp lui rend 8 jours au lieu de 5.", "image": "/archives/persos/medecin_naturaliste.webp" },
  { "nom": "Le Directeur de Banque", "sous": "Mécénat", "texte": "Commence avec un objet d’échange déjà en poche.", "image": "/archives/persos/financier.webp" }
];

export const ARTEFACTS: ItemGalerie[] = [
  { "nom": "Sceptre des Pharaons", "image": "/archives/artefacts/sceptre_pharaons.webp" },
  { "nom": "Cristal Maya", "image": "/archives/artefacts/cristal_maya.webp" },
  { "nom": "Couronne Impériale", "image": "/archives/artefacts/couronne_imperiale.webp" },
  { "nom": "Boussole Temporelle", "image": "/archives/artefacts/boussole_temporelle.webp" },
  { "nom": "Clé de Babylone", "image": "/archives/artefacts/cle_babylone.webp" },
  { "nom": "Fragment Atlantéen", "image": "/archives/artefacts/fragment_atlantide.webp" },
  { "nom": "Calice de Camelot", "image": "/archives/artefacts/calice_camelot.webp" },
  { "nom": "Perle des Abysses", "image": "/archives/artefacts/perle_abysses.webp" },
  { "nom": "Sceau du Dragon", "image": "/archives/artefacts/sceau_dragon.webp" },
  { "nom": "Disque Solaire", "image": "/archives/artefacts/disque_solaire.webp" },
  { "nom": "Sablier d’Éclipse", "image": "/archives/artefacts/sablier_eclipse.webp" },
  { "nom": "Miroir d’Obsidienne", "image": "/archives/artefacts/miroir_obsidienne.webp" },
  { "nom": "Codex Scellé", "image": "/archives/artefacts/codex_scelle.webp" },
  { "nom": "Anneau des Marées", "image": "/archives/artefacts/anneau_marees.webp" }
];

export const MOBILES: ItemGalerie[] = [
  { "nom": "Appât du gain", "image": "/archives/motifs/09_Appat_du_Gain.webp" },
  { "nom": "Recherche du pouvoir", "image": "/archives/motifs/10_Recherche_du_Pouvoir.webp" },
  { "nom": "Vengeance", "image": "/archives/motifs/11_Vengeance.webp" },
  { "nom": "Protection de l’Histoire", "image": "/archives/motifs/12_Protection_de_l_Histoire.webp" },
  { "nom": "Empêcher une catastrophe temporelle", "image": "/archives/motifs/13_Empecher_une_Catastrophe_Temporelle.webp" },
  { "nom": "Falsification du passé", "image": "/archives/motifs/14_Falsification_du_Passe.webp" },
  { "nom": "Quête d’immortalité", "image": "/archives/motifs/quete_immortalite.webp" },
  { "nom": "Sauver un proche", "image": "/archives/motifs/sauver_proche.webp" },
  { "nom": "Modifier le passé", "image": "/archives/motifs/modifier_passe.webp" },
  { "nom": "Sabotage des archives", "image": "/archives/motifs/sabotage_archives.webp" },
  { "nom": "Faire diversion", "image": "/archives/motifs/diversion.webp" },
  { "nom": "Chantage ou négociation secrète", "image": "/archives/motifs/chantage.webp" },
  { "nom": "Collection privée d’art", "image": "/archives/motifs/collection_privee.webp" },
  { "nom": "Initié d’un ordre sacré", "image": "/archives/motifs/initie_ordre_sacre.webp" }
];

export const OBJETS: ItemGalerie[] = [
  { "nom": "Sablier d’Orichalque", "sous": "Relique d’accès à l’Atlantide", "image": "/archives/objets/relique_sablier.webp" },
  { "nom": "Cloche des Abysses", "sous": "Relique d’accès à l’Atlantide", "image": "/archives/objets/relique_cloche.webp" },
  { "nom": "Astrolabe Marin", "sous": "Relique d’accès à l’Atlantide", "image": "/archives/objets/relique_astrolabe.webp" },
  { "nom": "Carte Marine Ancienne", "sous": "Objet d’échange (usage unique)", "image": "/archives/objets/carte_marine.webp" },
  { "nom": "Pièce à l’Ancre", "sous": "Objet d’échange (usage unique)", "image": "/archives/objets/piece_ancre.webp" },
  { "nom": "Longue-Vue de Laiton", "sous": "Objet d’échange (usage unique)", "image": "/archives/objets/longue_vue.webp" },
  { "nom": "Lettre Scellée au Ruban", "sous": "Objet d’échange (usage unique)", "image": "/archives/objets/lettre_scellee.webp" },
  { "nom": "Cavalier d’Ivoire & Or", "sous": "Objet d’échange (usage unique)", "image": "/archives/objets/cavalier_ivoire.webp" }
];

export const LIEUX_PRINCIPAUX: ItemGalerie[] = [
  { "nom": "Tour Eiffel", "sous": "Révolution industrielle · Paris · France", "texte": "Nœud central européen : point de départ de l’enquête.", "image": "/archives/lieux/01_Tour_Eiffel.webp" },
  { "nom": "Colisée de Rome", "sous": "Empire romain · Rome · Italie", "texte": "Carrefour méditerranéen entre Europe, Orient et Asie.", "image": "/archives/lieux/02_Colisee_de_Rome.webp" },
  { "nom": "Pyramides de Gizeh", "sous": "Égypte antique · Gizeh · Égypte", "texte": "Cœur de l’Afrique du Nord : relie Atlantide, Orient et Amérique.", "image": "/archives/lieux/03_Pyramides_de_Gizeh.webp" },
  { "nom": "Chichén Itzá", "sous": "Civilisation maya · Yucatán · Mexique", "texte": "Porte des Amériques.", "image": "/archives/lieux/01_Chichen_Itza.webp" },
  { "nom": "Grande Muraille", "sous": "Chine impériale · Nord · Chine", "texte": "Bastion septentrional : trajet long, forte valeur d’enquête.", "image": "/archives/lieux/04_Grande_Muraille.webp" },
  { "nom": "Taj Mahal", "sous": "Empire moghol · Agra · Inde", "texte": "Pont vers l’Asie du Sud-Est.", "image": "/archives/lieux/05_Taj_Mahal.webp" },
  { "nom": "Petra", "sous": "Royaume nabatéen · Ma’an · Jordanie", "texte": "Cité taillée dans la roche, relais vers l’Asie.", "image": "/archives/lieux/06_Petra.webp" },
  { "nom": "Machu Picchu", "sous": "Empire inca · Andes · Pérou", "texte": "Citadelle d’altitude, accès à l’Atlantide et au Pacifique.", "image": "/archives/lieux/07_Machu_Picchu.webp" },
  { "nom": "Atlantide", "sous": "Temps oubliés · Abîmes · Atlantique", "texte": "Cité engloutie, au centre de l’océan.", "image": "/archives/lieux/08_Atlantide.webp" },
  { "nom": "Angkor Wat", "sous": "Empire khmer · Siem Reap · Cambodge", "texte": "Temple khmer englouti par la jungle.", "image": "/archives/lieux/angkor_wat.webp" },
  { "nom": "Stonehenge", "sous": "Préhistoire · Wessex · Royaume-Uni", "texte": "Cercle mégalithique, accès au Nord.", "image": "/archives/lieux/stonehenge.webp" },
  { "nom": "Bibliothèque d’Alexandrie", "sous": "Antiquité hellénistique · Delta · Égypte", "texte": "Sanctuaire du savoir, riche en recoupements.", "image": "/archives/lieux/bibliotheque_alexandrie.webp" }
];

export const SITES_SECONDAIRES: ItemGalerie[] = [
  { "nom": "Big Ben", "sous": "Ère victorienne · Londres · Royaume-Uni", "texte": "Témoin : La Bibliothécaire.", "image": "/archives/lieux/02_Big_Ben.webp" },
  { "nom": "Statue de la Liberté", "sous": "Nouveau Monde · Côte Est · Amérique", "texte": "Témoin : Le Marin.", "image": "/archives/lieux/03_Statue_de_la_Liberte.webp" },
  { "nom": "Moaï de l’île de Pâques", "sous": "Océanie ancienne · Île de Pâques · Pacifique", "texte": "Témoin : Le Cartographe.", "image": "/archives/lieux/06_Moai.webp" },
  { "nom": "Torii de Miyajima", "sous": "Japon féodal · Mer Intérieure · Japon", "texte": "Témoin : Le Moine érudit.", "image": "/archives/lieux/05_Torii_de_Miyajima.webp" },
  { "nom": "Opéra de Sydney", "sous": "Monde moderne · Port Jackson · Australie", "texte": "Témoin : La Journaliste.", "image": "/archives/lieux/04_Opera_de_Sydney.webp" }
];

export const POINTS: PointCarte[] = [
  { "id": "eiffel", "nom": "Tour Eiffel", "x": 869, "y": 290, "type": "principal" },
  { "id": "colisee", "nom": "Colisée de Rome", "x": 1050, "y": 200, "type": "principal" },
  { "id": "pyramides", "nom": "Pyramides de Gizeh", "x": 781, "y": 455, "type": "principal" },
  { "id": "chichen", "nom": "Chichén Itzá", "x": 184, "y": 345, "type": "principal" },
  { "id": "muraille", "nom": "Grande Muraille", "x": 1366, "y": 215, "type": "principal" },
  { "id": "taj", "nom": "Taj Mahal", "x": 1343, "y": 395, "type": "principal" },
  { "id": "petra", "nom": "Petra", "x": 1091, "y": 420, "type": "principal" },
  { "id": "machu", "nom": "Machu Picchu", "x": 367, "y": 555, "type": "principal" },
  { "id": "atlantide", "nom": "Atlantide", "x": 706, "y": 755, "type": "special" },
  { "id": "angkor", "nom": "Angkor Wat", "x": 1251, "y": 545, "type": "principal" },
  { "id": "stonehenge", "nom": "Stonehenge", "x": 689, "y": 275, "type": "principal" },
  { "id": "alexandrie", "nom": "Bibliothèque d’Alexandrie", "x": 947, "y": 415, "type": "principal" },
  { "id": "bigben", "nom": "Big Ben", "x": 698, "y": 150, "type": "secondaire" },
  { "id": "liberte", "nom": "Statue de la Liberté", "x": 293, "y": 225, "type": "secondaire" },
  { "id": "moai", "nom": "Moaï de l’île de Pâques", "x": 109, "y": 690, "type": "secondaire" },
  { "id": "torii", "nom": "Torii de Miyajima", "x": 1590, "y": 270, "type": "secondaire" },
  { "id": "opera", "nom": "Opéra de Sydney", "x": 1515, "y": 690, "type": "secondaire" }
];

export const LIAISONS: [string, string, number][] = [
  [
  "liberte", "bigben", 4 ], [
  "liberte", "chichen", 2 ], [
  "liberte", "stonehenge", 4 ], [
  "bigben", "stonehenge", 1 ], [
  "bigben", "eiffel", 2 ], [
  "bigben", "colisee", 4 ], [
  "stonehenge", "eiffel", 1 ], [
  "stonehenge", "chichen", 4 ], [
  "stonehenge", "pyramides", 3 ], [
  "eiffel", "colisee", 2 ], [
  "eiffel", "alexandrie", 2 ], [
  "colisee", "alexandrie", 2 ], [
  "colisee", "muraille", 4 ], [
  "chichen", "machu", 3 ], [
  "chichen", "pyramides", 4 ], [
  "machu", "moai", 3 ], [
  "machu", "atlantide", 4 ], [
  "moai", "atlantide", 4 ], [
  "atlantide", "pyramides", 4 ], [
  "atlantide", "angkor", 5 ], [
  "atlantide", "opera", 5 ], [
  "pyramides", "alexandrie", 1 ], [
  "alexandrie", "petra", 1 ], [
  "petra", "taj", 3 ], [
  "petra", "angkor", 3 ], [
  "taj", "muraille", 3 ], [
  "taj", "torii", 3 ], [
  "taj", "angkor", 2 ], [
  "muraille", "torii", 2 ], [
  "angkor", "torii", 4 ], [
  "angkor", "opera", 3 ]
];

export const TEMOINS: ItemGalerie[] = [
  { "nom": "L’Ingénieur", "sous": "★★★★☆ · Tour Eiffel", "texte": "Artefacts · Fouilles. Accepte le troc.", "image": "/archives/pnj/ingenieur.webp", "badge": "2 j" },
  { "nom": "Le Gardien du secret", "sous": "★★★★★ · Atlantide", "texte": "Artefacts · Mobiles · Fouilles · Lieux. Refuse le troc.", "image": "/archives/pnj/roi_atlante.webp", "badge": "2 j" },
  { "nom": "L’Historien", "sous": "★★★★☆ · Pyramides de Gizeh", "texte": "Chronologie · Fouilles. Accepte le troc.", "image": "/archives/pnj/historien.webp", "badge": "1 j" },
  { "nom": "La Bibliothécaire", "sous": "★★★★☆ · Big Ben", "texte": "Suspects · Chronologie. Accepte le troc.", "image": "/archives/pnj/bibliothecaire.webp", "badge": "1 j" },
  { "nom": "Le Conservateur de musée", "sous": "★★★☆☆ · Colisée de Rome", "texte": "Artefacts · Fouilles. Refuse le troc.", "image": "/archives/pnj/conservateur_loupe.webp", "badge": "2 j" },
  { "nom": "Le Cartographe", "sous": "★★★★☆ · Moaï de l’île de Pâques", "texte": "Lieux · Fouilles. Accepte le troc.", "image": "/archives/pnj/cartographe_globe.webp", "badge": "3 j" },
  { "nom": "Le Guide local", "sous": "★★☆☆☆ · Chichén Itzá", "texte": "Mobiles. Accepte le troc.", "image": "/archives/pnj/guide.webp", "badge": "3 j" },
  { "nom": "La Journaliste", "sous": "★★★☆☆ · Opéra de Sydney", "texte": "Suspects · Chronologie. Accepte le troc.", "image": "/archives/pnj/journaliste.webp", "badge": "1 j" },
  { "nom": "Le Marchand de reliques", "sous": "★★☆☆☆ · Petra", "texte": "Artefacts · Mobiles. Accepte le troc.", "image": "/archives/pnj/marchand.webp", "badge": "2 j" },
  { "nom": "Le Marin", "sous": "★★★☆☆ · Statue de la Liberté", "texte": "Lieux · Suspects. Accepte le troc.", "image": "/archives/pnj/marin.webp", "badge": "1 j" },
  { "nom": "Le Gardien de temple", "sous": "★★★★☆ · Grande Muraille", "texte": "Mobiles · Fouilles. Refuse le troc.", "image": "/archives/pnj/gardien.webp", "badge": "2 j" },
  { "nom": "Le Moine érudit", "sous": "★★★★★ · Torii de Miyajima", "texte": "Mobiles · Chronologie. Refuse le troc.", "image": "/archives/pnj/moine.webp", "badge": "1 j" },
  { "nom": "L’Antiquaire", "sous": "★★★☆☆ · Taj Mahal", "texte": "Artefacts · Suspects. Accepte le troc.", "image": "/archives/pnj/antiquaire.webp", "badge": "2 j" },
  { "nom": "Le Pilleur de tombes", "sous": "★★☆☆☆ · Angkor Wat", "texte": "Fouilles · Artefacts · Lieux. Accepte le troc.", "image": "/archives/pnj/pilleur_de_tombes.webp", "badge": "2 j" },
  { "nom": "Le Grand Archiviste", "sous": "★★★★★ · Bibliothèque d’Alexandrie", "texte": "Chronologie · Suspects · Fouilles. Refuse le troc.", "image": "/archives/pnj/archiviste.webp", "badge": "3 j" },
  { "nom": "Le Pèlerin", "sous": "★★★☆☆ · Stonehenge", "texte": "Lieux. Accepte le troc.", "image": "/archives/pnj/pelerin.webp", "badge": "1 j" },
  { "nom": "Le Conteur", "sous": "★★★☆☆ · Machu Picchu", "texte": "Lieux · Mobiles. Accepte le troc.", "image": "/archives/pnj/conteur.webp", "badge": "2 j" }
];

