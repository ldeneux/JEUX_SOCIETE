# CLUEDO : LES ARCHIVES DU TEMPS — règles de la version jouable

Un artefact a disparu des Archives du Temps. Une solution cachée est tirée au hasard : **un suspect, un artefact, un lieu, un mobile**.
Les 38 autres cartes sont distribuées. Le premier qui accuse juste gagne.

## Les cartes (54)
- **14 suspects** · **14 artefacts** · **12 lieux** · **14 mobiles**.
- **Suspects** : les 14 suspects sont **tous jouables** (14 enquêteurs, chacun avec un pouvoir). Un joueur peut donc, sans le savoir, incarner le coupable : il devra alors se dénoncer pour gagner.
- **Artefacts** ajoutés : Sablier d'Éclipse, Miroir d'Obsidienne, Codex Scellé, Anneau des Marées.
- **Mobiles** ajoutés : Faire diversion, Chantage ou négociation secrète, Collection privée d'art, Initié d'un ordre sacré.
- **Durée de la partie** : choisie à la création du salon, 60 j (courte), 80 j (standard), 100 j (longue) ou libre de 4 à 120 jours. Les paliers du sablier suivent la durée (75 / 50 / 25 / 12,5 % : 60 j → 45, 30, 15, 8 ; 80 j → 60, 40, 20, 10 ; 100 j → 75, 50, 25, 13).
- Illustrations : suspects `public/archives/persos/<code>.webp`, artefacts `public/archives/artefacts/<id>.webp`, mobiles `public/archives/motifs/<id>.webp`.

## Le plateau : ta carte du monde
- 17 monuments reliés par des routes dont la **durée est exprimée en jours (1 à 5)**, d'après la maquette « grille des distances ». Un trajet entre deux monuments non reliés suit le **chemin le plus court** (somme des jours). **12 lieux principaux** (Tour Eiffel, Colisée, Pyramides, Chichén Itzá, Grande Muraille, Taj Mahal, Petra, Machu Picchu, Atlantide, Angkor Wat, Stonehenge, Bibliothèque d'Alexandrie) où l'on peut formuler des hypothèses, et **5 sites secondaires** (Big Ben, Statue de la Liberté, Moaï, Torii de Miyajima, Opéra de Sydney) où l'on ne consulte que le témoin.
- **17 PNJ** : un par site secondaire, les 12 autres sur les lieux principaux (sauf la Tour Eiffel et la Bibliothèque d'Alexandrie).
- Tout le monde part de la Tour Eiffel (le hub lumineux de la carte).

## Un tour
1. **Pouvoir spécial** (si disponible).
2. **Déplacement** : uniquement vers un site à **0 à 4 jours de trajet** (**5 jours pour l'Explorateur**), sites fermés exclus ; rester sur place est gratuit. Le trajet est pris sur le **budget de 6 jours du tour** : il reste le solde (`6 − trajet`) pour agir.
3. **PNJ** (entretien interactif : le témoin se présente avec sa **fiabilité de 1 à 5** et son **coût en jours**, puis tu choisis **l'une de ses questions** — 1 à 3 choix selon le témoin, 4 pour le seul Gardien du secret, jamais de choix inutile — ou tu **poursuis** sans le « consommer »). Arriver sur un site secondaire permet de l'interroger ; sur un lieu principal, tu peux **interroger le PNJ local à la place d'une hypothèse**. Un seul entretien par témoin et par enquêteur, 8 témoins au maximum par partie. Un indice **n'est jamais la solution** : il **écarte** des possibilités (suspects, artefacts, mobiles, lieux, **fouilles** = sites où rien n'est caché, **chronologie** = lieux écartés par leur époque).
4. **Hypothèse** (sur un lieu d'enquête) : tu proposes suspect + artefact + mobile ; le lieu est celui où tu te trouves. **Chacun des autres joueurs** (dans l'ordre de la table) qui détient au moins une de ces 4 cartes doit en **montrer une, en secret, à toi seul**. Si personne ne peut réfuter, tout le monde le sait.
5. **Fin de tour** : terminer (les jours non dépensés sont perdus ; un tour sans aucune dépense coûte tout de même 1 jour), ou **accuser** (une seule chance : une accusation fausse écarte le joueur, qui continue de réfuter avec ses cartes). **Quand « terminer mon tour » est la seule action possible (budget épuisé, plus rien d'abordable, pas d'accusation ce tour-ci), le tour se ferme tout seul.**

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
| L'Envoyé Diplomatique | Passe-droit : chaque entretien avec un témoin coûte 1 jour de moins (minimum 1) |
| La Cryptographe | Décryptage : à l'analyse au camp, chaque piste brute livre 2 indices confirmés au lieu d'un |
| Le Médecin Naturaliste | Cure de repos : se ressourcer rend 8 jours au lieu de 5 |
| Le Directeur de Banque | Mécénat : commence avec un objet d'échange déjà en poche |

## Les modes
- **Enquête classique** : premier à trouver la solution.
- **Course contre le temps** : 40 jours maximum, sinon les Archives se referment et personne ne gagne.
- **Archives vivantes** : à chaque manche, un événement possible — un site se ferme (faille temporelle) ou un témoin innocente publiquement une carte.

## Joueurs IA
Jusqu'à 6 joueurs au total. Les IA raisonnent comme un joueur : leurs cartes, ce qu'on leur montre, leurs indices, et l'historique public (qui a fait quelle hypothèse, qui a pu réfuter). Une hypothèse que personne ne peut réfuter leur livre la solution.

## Pas encore dans cette version (GDD)
Modes Coopération et Traître caché, 50+ artefacts, ailes par civilisation (la carte du monde les remplace), quêtes secondaires des PNJ, chat intégré.


## Rythme des IA
Les tours des IA sont espacés d'environ 8 secondes et diffusés un par un ; l'écran « Camp de base » affiche les dernières nouvelles et l'historique des hypothèses (qui a proposé quoi, qui a réfuté).

## Alignement GDD V3 (voir GDD_V3_FINAL.md)
- **Sablier des Archives :** 80 jours par défaut (1 manche = 1 jour), paliers à 60 / 40 / 20 / 10 jours (Anomalie mineure, Instabilité temporelle, Alerte, Effondrement imminent). À 0 jour : dernière tentative désespérée, accusation obligatoire (quitte ou double) ; la partie finit quand tous sont éliminés ou qu'un accusé a raison.
- **Camp de base :** chaque enquêteur démarre sur un site secondaire au hasard, qui devient son camp (⛺ sur la carte) ; au premier tour il interroge le PNJ présent ou quitte le lieu. Le camp est un levier stratégique pendant les 80 jours (voir « Camp de base, fouilles, objets et troc »).
- **PNJ :** 8 PNJ seulement sur les 17 par joueur et par partie : le Gardien d'Atlantide (toujours là) + 7 tirés au hasard pour chaque joueur (sur la carte, seuls les sites de TES témoins en ont un). **Fiabilité n/5 = n chances sur 5 que l'indice soit vrai** (1/5 = 20 %, 5/5 = 100 %) ; pour les humains un indice n'est jamais coché automatiquement dans le carnet. Les IA reçoivent toujours des indices vrais. Tableau complet (choix, fiabilité, coût, troc) : `matrice_des_pnj_17_t_moins.html`, repris dans `donnees.ts`.
- **Hypothèses :** **une seule par tour** (même s'il reste des jours) et au plus 2 par lieu ; lieu bloqué ensuite, rouvert après la visite de 2 autres lieux.
- **Atlantide :** verrouillée au départ ; elle s'ouvre dès que le joueur a découvert **une seule relique (clé)**. Chaque clé donne **1 indice à 100 % au choix** (une catégorie à éliminer avec certitude) ; avec les 3 clés, **4 indices** (1 en bonus). Non cumulable : on ne recompte jamais les indices déjà obtenus (1 clé → 1 indice ; revenir avec une 2e clé → 1 de plus ; arriver avec 2 clés → 2 d'un coup ; revenir avec la 3e → 2 de plus). Les reliques restent trouvables par tous.
- **Non repris (jeu à plusieurs au tour par tour) :** action « Archives ». Les 14 enquêteurs, 14 mobiles, 12 lieux principaux et 5 secondaires restent ceux choisis pour cette version.

## Camp de base, fouilles, objets et troc
- **Camp de base** (le site de départ de chaque enquêteur) :
  - **Analyse et recoupement (1 jour)** : chaque piste brute (fouille légère) devient un indice confirmé.
  - **Ressourcement** : quand il te reste **moins de 30 jours**, tu peux te ressourcer au camp : **+5 jours**, en échange de ton tour (ni fouille, ni indice, ni analyse). Répétable (20 → 25 → 30) ; l'option disparaît dès que tu atteins 30 jours restants.
  - Rester au camp est gratuit ; seule l'analyse coûte 1 jour.
- **Fouilles** (tous les sites, lieux d'enquête et sites secondaires, une fois chacune par site et par enquêteur) : état persistant *non fouillé / fouille rapide / fouillé à fond*, visible sur la carte.
  - **Fouille légère (1 jour)** : action discrète — rien n'est publié à la table. Une piste brute à recouper au camp.
  - **Fouille lourde (2 jours)** : action bruyante, visible de tous. Un indice confirmé, ou l'objet caché dans ce lieu. La console ne publie qu'un signal générique : « …a permis de découvrir un artefact », « …un indice qui innocente » ou « …réalisée sans succès » — jamais l'objet ni l'élément innocenté.
- **Objets** (8, cachés au hasard sur 8 des 16 sites hors Atlantide, un par site) :
  - **3 reliques d'accès à l'Atlantide** : Sablier d'Orichalque, Cloche des Abysses, Astrolabe Marin. On les **découvre mais elles restent sur place** : chaque enquêteur peut les trouver à son tour, sans jamais les céder ni les prendre aux autres.
  - **5 objets d'échange** (usage unique, pris par le premier qui les trouve) : Carte Marine Ancienne, Pièce à l'Ancre, Longue-Vue de Laiton, Lettre Scellée au Ruban, Cavalier d'Ivoire & Or.
- **Troc chez un témoin** : seuls certains témoins l'acceptent (ex. le Grand Archiviste, le Conservateur, le Gardien de temple et le Moine refusent). Remettre un objet d'échange (perdu définitivement) en posant sa question livre un indice **sûr à 100 %**. Un témoin ne reprend jamais un objet qu'il a déjà reçu ; les reliques ne se troquent pas.
- **Accusation** : elle se fait de **n'importe quel lieu** (mais **jamais dans le même tour qu'une hypothèse**) et coûte **15 jours** du sablier (la seule action hors budget de tour). **Avec moins de 15 jours restants (ou le sablier vide), l'accusation reste possible : c'est un quitte ou double** (juste = victoire, faux = éliminé) ; à sablier vide, cette dernière tentative est obligatoire. Une **hypothèse** (3 jours) se fait toujours dans le lieu où l'on se trouve.
- **Réfutation** : TOUS les joueurs qui détiennent une carte de l'hypothèse en montrent une à l'auteur, l'un après l'autre dans l'ordre de la table, sans pouvoir refuser. De préférence une carte déjà montrée à l'auteur (elle ne lui apprend rien de plus) : si le réfutant en a une, elle part d'office ; s'il n'a qu'une carte possible, elle part d'office aussi ; sinon il choisit (carte tirée au hasard si le temps expire). L'auteur reçoit toutes les cartes d'un coup, affichées 12 secondes.
- **Carnet** : chaque vignette affiche la **certitude d'innocence**. 100 % (ta main, cartes montrées, indices certains, troc) : grisée automatiquement. Moins (témoignage, ex. 60 %) : jamais grisée, le joueur décide.
- **Interface** : l'onglet **Collection** montre les 3 reliques et les 5 objets d'échange (en poche, troqués, pas encore trouvés). L'écran « Où vas-tu ? » ne liste plus les sites : on reste sur place ou on choisit sur la carte. La main (« Mes cartes ») se consulte au Camp de base, plus dans les Indices.

## Temps, réfutations et PNJ (révision)
- **Sablier personnel :** chaque enquêteur a ses propres 80 jours (40 en « Course contre le temps »). **Budget de 6 jours par tour**, à répartir entre trajet (0 à 4 jours, 5 pour l'Explorateur) et actions ; on ne peut jamais dépasser 6 jours dans un même tour ni lancer une action dont le coût dépasse le solde : **fouille légère 1 j, fouille lourde 2 j, interroger un témoin 1 à 3 j, hypothèse 3 j, analyse au camp 1 j**. Joue toujours le joueur qui a consommé le moins de jours.
- **Hypothèses :** les cartes de ta main et celles que tu sais déjà hors solution ne sont plus proposées (celles que tu barres dans ton carnet sont aussi masquées sur ton téléphone).
- **Réfutation :** l'auteur voit en grand les cartes montrées et qui les montre (ou « personne ne peut réfuter »), bouton « Compris » et fermeture automatique après 5 secondes.
- **PNJ :** un indice **écarte 2 cartes** (3 pour la Linguiste) du type choisi, avec la fiabilité en étoiles ; il est faux dans (5 − n)/5 des cas : il écarte alors à tort la vraie carte.

## Collection (objets cachés)
- 8 objets (3 reliques, 5 objets d'échange) sont cachés au hasard à chaque partie, un par site.
- Icône **grisée** : pas encore trouvé. **En couleur avec ✓** : trouvé par toi (ou troqué : il reste en couleur). **En couleur avec ✗** : un autre enquêteur l'a déjà pris, il n'est plus disponible (valable pour les objets d'échange ; les 3 reliques restent trouvables par tous).


## Confort de jeu
- **Retour immédiat d'une fouille** (légère ou lourde) : une fenêtre privée s'ouvre sur le téléphone du joueur qui fouille, comme pour une hypothèse : carte de l'objet trouvé, indice (carte écartée), piste brute à recouper au camp, ou le message « Les fouilles n'ont rien donné ». La table ne voit que le signal générique d'une fouille lourde.
- **Fin de partie (console)** : 4 choix — nouvelle enquête avec les mêmes joueurs et les mêmes personnages, mêmes joueurs et nouveaux personnages (même salon, les téléphones restent connectés ; solution, cartes et camps changent), nouveaux joueurs (nouveau salon), ou quitter le jeu.
- **Trajets (téléphone)** : tous les trajets possibles (1 à 5 jours selon la portée) sont affichés par défaut ; les filtres de durée permettent d'en masquer. Couleurs : 1 jour vert, 2 bleu, 3 doré, **4 orange, 5 rouge**.

- **Réfutation (téléphone)** : quand plusieurs cartes réfutent, le joueur choisit ; les cartes déjà montrées à l'auteur sont signalées (👁) et proposées en premier. Les IA remontrent d'office une carte déjà vue.
- **Vignettes** : les choix d'hypothèse, d'accusation et de réfutation affichent l'image de la carte dans le bouton.
- **% d'innocence sur les choix** : dans les listes d'hypothèse (suspect, artefact, mobile) et d'accusation, chaque carte sur laquelle un témoignage non vérifié donne un indice affiche « 🛡 N % innocent », comme dans le carnet.
- **Brouiller la piste** : quand il ne reste qu'UNE possibilité dans une catégorie, la proposer seule la trahirait. L'option « 🌫️ Brouiller la piste » ouvre une fenêtre pour choisir à la place une carte déjà innocentée (100 % sûre). Elle est aussi proposée sur le téléphone quand une seule carte non barrée reste dans le carnet.
- **Fenêtres de résultat** (réfutation, fouille, témoin) : une seule à la fois, chacune une seule fois par enquête (mémorisée dans le navigateur) ; elles ne reviennent ni quand les IA jouent, ni après l'ouverture d'un dialogue.

- **Début de partie** : plus de témoin imposé au premier tour. Chacun commence normalement par le choix du déplacement (rester au camp est gratuit, et on peut alors interroger le témoin du camp).
- **Rester où je suis** : si rien n'a encore été dépensé, une option « Revenir au choix du déplacement » permet d'annuler.
- **Brouiller la piste** : proposée dès qu'on connaît au moins une carte innocente de la catégorie (cartes de sa main comprises), pas seulement quand il ne reste qu'une possibilité.
