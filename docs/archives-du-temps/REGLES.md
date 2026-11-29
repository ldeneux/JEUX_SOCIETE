# CLUEDO : LES ARCHIVES DU TEMPS — règles de la version jouable

Un artefact a disparu des Archives du Temps. Une solution cachée est tirée au hasard : **un suspect, un artefact, un lieu, un mobile**.
Les 38 autres cartes sont distribuées. Le premier qui accuse juste gagne.

## Les cartes (42)
- **10 suspects** (= les 10 personnages jouables) · **10 artefacts** · **12 lieux** · **10 mobiles**.
- La partie dure en moyenne ~15 manches ; avec des IA seules, 100 % des enquêtes simulées sont résolues.

## Le plateau : ta carte du monde
- 17 monuments reliés par des routes dont la **durée est exprimée en jours (1 à 5)**, d'après la maquette « grille des distances ». Un trajet entre deux monuments non reliés suit le **chemin le plus court** (somme des jours). **12 lieux principaux** (Tour Eiffel, Colisée, Pyramides, Chichén Itzá, Grande Muraille, Taj Mahal, Petra, Machu Picchu, Atlantide, Angkor Wat, Stonehenge, Bibliothèque d'Alexandrie) où l'on peut formuler des hypothèses, et **5 sites secondaires** (Big Ben, Statue de la Liberté, Moaï, Torii de Miyajima, Opéra de Sydney) où l'on ne consulte que le témoin.
- **15 PNJ** : un par site secondaire, les 10 autres sur les lieux principaux (sauf la Tour Eiffel et la Bibliothèque d'Alexandrie).
- Tout le monde part de la Tour Eiffel (le hub lumineux de la carte).

## Un tour
1. **Pouvoir spécial** (si disponible).
2. **Déplacement** : uniquement vers un site à **1 à 4 jours de trajet** (**5 jours pour l'Explorateur**), sites fermés exclus. On n'accède donc pas à toute la carte depuis n'importe où. Sur la carte, les sites sont colorés par durée (1 j vert, 2 j bleu, 3 j or, 4 j orange, 5 j rouille) ; des **filtres** (1, 2 et 3 jours cochés par défaut ; 4 jours, et 5 pour l'Explorateur, à cocher) choisissent ce qui s'affiche, et le bouton **« Tous les trajets les plus courts »** ouvre la grille complète des durées. Voie de secours : si aucun site n'est à portée (ex. depuis Atlantide), les sites les plus proches sont proposés pour ne jamais rester bloqué.
3. **PNJ** (entretien interactif : le PNJ se présente avec une réplique et un **niveau de confiance de 1 à 5 étoiles**, puis tu choisis : **l'écouter** = 1 indice sûr ; **le presser** = n/5 de chances d'obtenir le double d'indices, sinon il se ferme pour de bon ; **poursuivre** = tu ne le « consommes » pas) : arriver sur un site secondaire donne un **témoignage** ; sur un lieu principal, tu peux au choix **interroger le PNJ local à la place d'une hypothèse**. Chaque témoignage est donné une fois par enquêteur et par PNJ : « cette carte n'a rien à voir » ou « le coupable est A ou B ». Les témoignages sont toujours vrais.
4. **Hypothèse** (sur un lieu d'enquête) : tu proposes suspect + artefact + mobile ; le lieu est celui où tu te trouves. Dans l'ordre de la table, le premier joueur qui détient au moins une de ces 4 cartes doit en **montrer une, en secret, à toi seul**. Si personne ne peut réfuter, tout le monde le sait.
5. **Fin de tour** : terminer, ou **accuser** (une seule chance : une accusation fausse écarte le joueur, qui continue de réfuter avec ses cartes).

## Les personnages
| Personnage | Pouvoir |
|---|---|
| L'Explorateur | trajets de 5 jours au lieu de 4 |
| L'Historienne | chaque témoignage de PNJ donne 2 indices |
| Le Cartographe | une fois : raccourci temporel (1 jour) vers n'importe quel site, sauf les sites fermés et Atlantide tant qu'elle est bloquée |
| L'Agent Temporel | une fois : détecte une carte innocente dans la catégorie de son choix |
| L'Archéologue | ses 3 premières visites de lieux révèlent un artefact innocenté |
| Le Conservateur | commence avec un artefact innocenté |
| L'Alchimiste | chaque carte montrée en réfutation lui livre un indice de plus dans la même catégorie |
| La Linguiste | ses témoignages de PNJ sont toujours de la forme « A ou B » |
| Le Collectionneur | commence avec un mobile innocenté |
| L'Horloger | une fois : après son hypothèse, remonte le temps et se déplace à nouveau |

## Les modes
- **Enquête classique** : premier à trouver la solution.
- **Course contre le temps** : 12 manches maximum, sinon les Archives se referment et personne ne gagne.
- **Archives vivantes** : à chaque manche, un événement possible — un site se ferme (faille temporelle) ou un témoin innocente publiquement une carte.

## Joueurs IA
Jusqu'à 6 joueurs au total. Les IA raisonnent comme un joueur : leurs cartes, ce qu'on leur montre, leurs indices, et l'historique public (qui a fait quelle hypothèse, qui a pu réfuter). Une hypothèse que personne ne peut réfuter leur livre la solution.

## Pas encore dans cette version (GDD)
Modes Coopération et Traître caché, 50+ artefacts, ailes par civilisation (la carte du monde les remplace), quêtes secondaires des PNJ, chat intégré.


## Rythme des IA
Les tours des IA sont espacés d'environ 8 secondes et diffusés un par un ; l'écran « Camp de base » affiche les dernières nouvelles et l'historique des hypothèses (qui a proposé quoi, qui a réfuté).

## Alignement GDD V3 (voir GDD_V3_FINAL.md)
- **Sablier des Archives :** 80 jours par défaut (1 manche = 1 jour), paliers à 60 / 40 / 20 / 10 jours (Anomalie mineure, Instabilité temporelle, Alerte, Effondrement imminent). À 0 jour : **dernier jour, accusation obligatoire** pour tous, puis fin.
- **Camp de base aléatoire :** chaque enquêteur démarre sur un site secondaire au hasard ; au premier tour il interroge le PNJ présent ou quitte le lieu.
- **PNJ :** niveau de confiance de 1 à 5 étoiles ; pour les humains les témoignages sont vrais à ~70 % en moyenne (90 / 75 / 60 / 45 / 30 % selon les étoiles, Archiviste infaillible) et ne sont jamais cochés automatiquement dans le carnet. Les IA reçoivent toujours des indices vrais.
- **Hypothèses locales :** quota de 2 par lieu ; lieu bloqué ensuite, rouvert après la visite de 2 autres lieux.
- **Atlantide :** fermée au départ ; ouverte par le Marin ou le Cartographe (PNJ), le Fragment atlantéen en main, ou l'enquêteur Cartographe. **Consultation suprême** : 1 fois par partie, élimine une carte de la catégorie choisie, avec certitude.
- **Non repris (jeu à plusieurs au tour par tour) :** artefacts mineurs et économie d'échange, fouilles, étude de reliques, action « Archives ». Les 10 enquêteurs, 10 mobiles, 12 lieux principaux et 5 secondaires restent ceux choisis pour cette version.

## Temps, réfutations et PNJ (révision)
- **Sablier personnel :** chaque enquêteur a ses propres 80 jours. Un **voyage coûte 1 à 4 jours** (5 pour l'Explorateur), la durée du trajet le plus court, rester sur place enquêter coûte 1 jour, interroger un PNJ et formuler une hypothèse sont gratuits. Joue toujours le joueur qui a consommé le moins de jours ; à 0 jour, accusation obligatoire (sans retour possible).
- **Hypothèses :** les cartes de ta main et celles que tu sais déjà hors solution ne sont plus proposées (celles que tu barres dans ton carnet sont aussi masquées sur ton téléphone).
- **Réfutation :** l'auteur voit en grand la carte montrée et qui la montre (ou « personne ne peut réfuter »), bouton « Compris » et fermeture automatique après 5 secondes.
- **PNJ :** un témoignage **écarte 2 cartes** (3 pour la Linguiste) avec le niveau de confiance en étoiles ; il peut être faux selon sa fiabilité. « Le presser » double le nombre de cartes mais risque de le fermer.
