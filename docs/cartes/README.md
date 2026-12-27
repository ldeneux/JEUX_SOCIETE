# La Tour des As : jeux de cartes (UNO, Poker, Skyjo, Tarot, Scopa, 6 qui prend !, Flip 7, Les 5 Rois, Blackjack) et Trivial Poursuit

Principe : **chaque joueur voit la table et sa main sur son téléphone ; la console voit la table, jamais une main.** Les cartes sont dessinées en SVG (créations originales, aucune image officielle). Usage familial.

## UNO (code `uno`)

- **Modes** : une manche, ou parties à points (objectif réglable, 500 par défaut).
- **Règles officielles par défaut.** Options : **cumul des +2 / +4** (désactivé par défaut ; avec lui, un +2 se répond par un +2 ou un +4, un +4 par un +4 et la pioche s'additionne), **annonce de UNO obligatoire** (sinon n'importe qui peut vous faire piocher 2 cartes), cartes distribuées, temps pour jouer, objectif.
- **Choix de règles** à connaître : le joker +4 se joue à tout moment (pas de défi), l'inversion à 2 joueurs fait rejouer, la première carte jamais un +4.
- **IA** : prudente, elle annonce UNO, attrape les oublis et garde ses jokers. `npm run sim:uno` mesure l'équité des places (aucune partie bloquée, victoires bien réparties).
- **Temps de jeu** : un tour dure `tempsTour` secondes ; passé ce délai, le joueur pioche et passe. Aucun tick permanent : le moteur n'écrit que lorsqu'il se passe quelque chose.

## SKYJO (code `skyjo`)

- **2 à 8 joueurs.** Règles officielles : 150 cartes de −2 à 12, grille de 12 cartes face cachée (3 lignes × 4 colonnes), chacun retourne 2 cartes, la plus grosse somme commence. À son tour : prendre la défausse (et la poser sur sa grille) ou piocher (poser sur sa grille, ou défausser et retourner une carte cachée).
- **Colonnes** : trois cartes visibles identiques dans une colonne la retirent. **Fin de manche** : quand une grille est entièrement visible, les autres jouent un dernier tour ; le déclencheur voit son score **doublé** s'il n'a pas strictement le plus petit (jamais doublé si négatif ou nul). La partie s'arrête au total de **100** (réglable) ; le plus petit total gagne. Mode « une manche » disponible.
- Les cartes face cachée ne montrent jamais leur valeur, même à leur propriétaire, dans aucune vue (testé). Un tour dépassé joue le coup prudent. `npm run sim:skyjo` mesure les parties IA (≈ 3,5 manches, aucune partie bloquée).

## TAROT FRANÇAIS (code `tarot`)

- **3, 4 ou 5 joueurs.** 78 cartes ; donnes de 24+6, 18+6 ou 15+3 (chien). **Enchères** : prise, garde, garde sans le chien, garde contre le chien (une parole chacun, il faut surenchérir ; si tout le monde passe la donne est redistribuée). **Prise et garde** : le chien est montré à tous et le preneur écarte autant de cartes (ni roi, ni bout, atouts seulement faute de couleurs, et alors montrés). **Garde sans / contre** : le chien reste caché et compte pour le preneur / la défense.
- **À 5 joueurs** : le preneur appelle un roi *avant* de voir le chien ; le porteur est son **partenaire secret**, révélé quand le roi est joué ; si le roi est chez le preneur ou dans le chien, il joue seul.
- **Jeu** : obligation de fournir, sinon de couper, et de monter à l'atout ; l'Excuse se joue à tout moment, ne gagne jamais et reste à son camp contre une carte d'un demi-point. **Poignées** (simple, double, triple, annoncées avant sa première carte, tous les atouts montrés), **petit au bout**, **chelem non annoncé** (+200).
- **Décompte** : bouts du preneur 0/1/2/3 → 56/51/41/36 points ; (25 + écart + petit au bout) × 1/2/4/6, plus poignées et chelem ; preneur ×3 (4 joueurs), ×2 (3 joueurs), ×2 avec partenaire ×1 (5 joueurs) ou ×4 seul, chaque défenseur ×1. Jeu à somme nulle.
- **Non géré** : le chelem annoncé. L'IA enchérit d'après la force de sa main, appelle le roi, écarte pour faire des coupes, annonce ses poignées et joue prudemment (aucune partie bloquée, preneur qui réussit ≈ 55 à 65 %). `npm run sim:tarot`.

## La Tour des As (menu) et POKER

- Les jeux de cartes sont regroupés sous **une seule entrée** du menu console (`famille` dans le manifeste : `src/lib/jeux/cartes/famille.ts`). Sur cette entrée, un **sous-menu cyclique** (UNO → Poker → Skyjo → Tarot) précède les options ; les options adultes déjà choisies sont conservées d'un jeu à l'autre.
- **POKER Texas Hold'em** (code `poker`, 2 à 8 joueurs) : blinds croissantes, relances, tapis, pots annexes, abattage ; en mode adulte, variante **gage** (une carte gage pour regagner des jetons) ou **strip** (vendre ses vêtements contre des jetons), et le gagnant choisit un gage final pour le joueur de son choix.

## SCOPA (code `scopa`)

- **2 à 4 joueurs** (à 4 : deux équipes de deux, au choix), 40 cartes italiennes dessinées en SVG (Deniers, Coupes, Épées, Bâtons ; 1 à 7, Valet, Cavalier, Roi). 4 cartes sur la table (jamais trois rois), 3 cartes chacun à chaque donne.
- **Prises** : une carte de même valeur sur la table est à prendre en priorité (jamais une somme à la place) ; sinon, une combinaison dont la somme égale la carte jouée ; sinon on pose. **Table vidée = scopa** (1 point), sauf à la toute dernière prise ; les cartes restantes vont à celui qui a pris en dernier.
- **Points** : Cartes (le plus), Deniers (le plus), Settebello (7 de deniers), Primiera (meilleure carte de chaque couleur : 7 = 21, 6 = 18, as = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figures = 10 ; il faut les quatre couleurs), plus 1 par scopa ; égalité = personne. Partie à l'objectif (11 par défaut) ou une manche.
- **Téléphone** : on touche une carte de sa main, puis la ou les cartes de la table à prendre (seules les prises autorisées sont proposées) ; à défaut, on pose. Un tour trop long joue le coup prudent. **IA** : vise settebello, deniers, scopa et primiera, et évite de laisser une scopa facile.
- **Gages** : comme pour UNO, Skyjo et Tarot (voir plus bas) : le camp qui marque le moins à la manche désigne un joueur qui reçoit une carte du jeu de couple.

## 6 QUI PREND ! (code `sixquiprend`)

- **2 à 10 joueurs**, 104 cartes de 1 à 104 portant de 1 à 7 têtes de bœuf (55 = 7 ; multiples de 11 = 5 ; de 10 = 3 ; de 5 = 2 ; autres = 1). 10 cartes chacun, 4 rangées d'une carte.
- **Choix simultanés et secrets** : chacun choisit sa carte sur son téléphone ; quand tous ont choisi (ou au bout du temps : une carte prudente est jouée), les cartes sont posées par ordre croissant à la suite de la rangée dont la dernière carte est la plus proche en dessous. La 6e carte d'une rangée fait ramasser les 5 premières ; une carte plus petite que toutes les rangées oblige à en ramasser une au choix.
- **Fin** : 10 tours par manche ; partie à l'objectif (66 têtes par défaut, 20 à 200) ou une manche ; le moins de têtes gagne. La carte choisie par les autres n'est jamais envoyée avant la révélation (testé). Pause des IA à 0 : elles choisissent toutes d'un coup, sans que cela se voie.
- **Gages** : comme les autres jeux de cartes ; en mode adulte, celui qui ramasse le plus à la manche reçoit un gage.

## FLIP 7 (code `flip7`)

- **2 à 8 joueurs**, 94 cartes : nombres 0 à 12 (autant d'exemplaires que la valeur, un seul 0), modificateurs +2 +4 +6 +8 +10 et ×2, et cartes action Gel, Flip Three et Seconde chance (3 de chaque).
- **Tour** : piocher une carte de plus (posée face visible devant soi) ou s'arrêter pour marquer. Un nombre déjà posé fait **brûler** (0 pour la manche), sauf Seconde chance. **7 nombres différents = Flip 7** : +15 et la manche s'arrête aussitôt. Gel : la cible s'arrête et marque ; Flip Three : la cible pioche 3 cartes (les cartes action piochées pendant ce temps sont résolues après) ; une Seconde chance en double est donnée à un autre joueur.
- **Score** : somme des nombres (×2 les double), plus les +n, plus 15 pour un Flip 7. Partie à l'objectif (200, réglable ; égalité en tête = manche supplémentaire) ou manche unique.
- **Téléphone** : jauge « risque de brûler à la prochaine carte », calculée avec les seules cartes visibles. Invariant testé : 94 cartes en permanence (pioche, défausse, devant les joueurs, cartes action en attente de cible).
- **Gages** : le plus petit score de la manche reçoit un gage (mode adulte).

## LES 5 ROIS (code `cinqrois`) et BLACKJACK (code `blackjack`)

Construits sur la même base que le **Skyjo** : manches (ou mains), pause récapitulative entre les manches, **option « adulte » cachée** (le perdant de chaque manche reçoit un gage, texte ou carte du jeu de couple) et minuteurs avec coup automatique. Détails : `docs/cartes/CINQROIS_BLACKJACK.md`.

- **Les 5 Rois** (2 à 7 joueurs) : rami à 5 couleurs, 116 cartes, 11 manches de 3 à 13 cartes (mode « Partie courte » : 6 manches). La valeur de la manche et les jokers sont sauvages. Rangement des cartes **automatique** (meilleur rangement possible) : on pioche, on défausse, et on se couche quand toute la main est rangée ; les autres jouent un dernier tour. Le plus petit total gagne. Perdant d'une manche = le plus de points.
- **Blackjack** (1 à 7 joueurs) : chacun contre le croupier (la console), jetons virtuels, sabot de 6 jeux, Blackjack payé 3 contre 2, le croupier reste sur tous les 17, doublement possible (pas de split ni d'assurance). Perdant d'une main = celui qui perd le plus de jetons.
- **IA** pour les deux jeux ; `npm run sim:cinqrois` et `npm run sim:blackjack` vérifient qu'aucune partie ne reste bloquée.
- **Sécurité** : main des autres joueurs, pioche et sabot jamais envoyés aux écrans ; la carte cachée du croupier n'apparaît qu'à la révélation (testé).

## TRIVIAL POURSUIT (code `trivial`)

- **2 à 8 joueurs.** Quiz de culture générale en famille : la console **lit la question et les quatre choix à voix haute**, chacun répond à son tour sur son téléphone, puis la console révèle la bonne réponse avec une courte explication (lue aussi) et une ligne par mauvaise réponse.
- **Zéro bonus, zéro malus.** `objectif` bonnes réponses valident un thème ; il faut valider `parts` thèmes (au plus le nombre de thèmes disponibles) pour gagner, vérifié en fin de tour de table.
- **Modes** : *Adapté à chaque joueur* (défaut : chacun choisit sa tranche d'âge sur son téléphone) ; *Table commune* (tranches d'âge réglables dans les options). Pas de répétition de question tant qu'il en reste dans le thème.
- **Questions** : voir `docs/cartes/TRIVIAL.md` (classeurs Excel → `npm run import:trivial`). `npm run sim:trivial` vérifie qu'aucune partie ne reste bloquée. La bonne réponse n'est envoyée aux écrans qu'à la révélation.

## Fin de partie : REJOUER / NOUVEAU JEU / QUITTER (jeux de cartes)

Sur la **console**, 10 secondes après la fin d'une partie de cartes (écran `fin`), une fenêtre propose :
- **REJOUER** : même jeu, mêmes joueurs (IA comprises), même salon. Utilise la route existante `POST /api/salons/[code]/rejouer`.
- **NOUVEAU JEU** : un autre jeu de cartes de La Tour des As avec les mêmes joueurs. On choisit le jeu (grisé s'il ne se joue pas à ce nombre de joueurs), puis le mode s'il y en a plusieurs. Utilise `POST /api/salons/[code]/nouveau-jeu` (`{ jeu, mode? }`) : hôte uniquement, partie terminée uniquement, même salon, les téléphones restent connectés. Le nombre d'IA et le mode adulte (`adulte`, `gagesIntensiteMax`) sont conservés, les autres réglages reviennent aux valeurs par défaut du nouveau jeu. Si le démarrage échoue, la partie terminée et son jeu d'origine sont restaurés.
- **QUITTER** : retour à la console générale (`/console`).

Fichiers : `src/components/cartes/FinPartieCartes.tsx` (fenêtre), `src/lib/jeux/cartes/suite.ts` (validation pure, testée), `src/app/api/salons/[code]/nouveau-jeu/route.ts`, branchement dans `src/app/console/[code]/page.tsx`. Pour qu'un nouveau jeu de cartes soit proposé, il suffit qu'il soit dans `cartes/registre.ts` : la liste vient du catalogue.

## Règle du jeu (diaporama)

Une **seule règle pour toute La Tour des As** : `src/components/regles/decks/tourdesas.ts` assemble une introduction puis un chapitre par jeu (à partir de `uno.ts`, `poker.ts`, `skyjo.ts`, `tarot.ts`, `scopa.ts`, `trivial.ts`, `sixquiprend.ts`, `flip7.ts`, `cinqrois.ts`, `blackjack.ts`, qui sont les sources). Un nouveau jeu : créer son `decks/<jeu>.ts`, l'ajouter à `JEUX` dans `tourdesas.ts`. Dans la console, le bouton ouvre la règle au chapitre du jeu choisi.

## Mode « Adulte » (couples, gages) — caché

> **Gages du jeu de couple (Supabase).** Pour UNO, Poker, Skyjo et Tarot, les gages sont des **cartes du jeu de couple** (`jeux.couple_cartes`) : au démarrage d'une partie en mode adulte, le serveur charge les codes des cartes actives d'intensité ≤ « Gages : intensité maximale » (3 par défaut) et le gage est affiché en carte. Le joueur concerné peut **valider** ou **changer** son gage, y compris après la fin de la partie. Si la table est vide ou absente, les gages intégrés ci-dessous servent de secours.

- L'option `adulte` est déclarée dans le manifeste du jeu mais **le menu de création de partie la cache**. Elle n'apparaît qu'après **Ctrl + Maj + H** (même combinaison pour la masquer) et **se masque de nouveau** dès qu'on change de jeu ou qu'on revient au menu. Elle repasse à « désactivée » à chaque masquage.
- Cochée, le **perdant de chaque manche reçoit un gage**, affiché sur son téléphone (avec un bouton « C'est fait ») et sur la console. Les gages ne se répètent pas avant d'avoir tous été vus.
- Les gages livrés (`src/lib/jeux/cartes/adulte.ts`) sont **tendres ou joueurs, rien d'explicite** : remplacez-les ou complétez-les par les vôtres. Un gage peut avoir une `image` : déposez vos fichiers dans `public/adulte/` et indiquez le chemin ; ils ne sont chargés **que** si le mode adulte est actif.
- **Ce n'est pas une vérification d'âge** : la combinaison de touches masque l'option, elle ne l'interdit pas. Si vous voulez un vrai verrou (code à saisir), il suffit de le demander dans `useAdulteSecret`.
- Pour qu'un autre jeu en profite : ajouter `OPTION_ADULTE` à ses options et lire `config.adulte`. Les jeux qui ne le font pas ignorent simplement l'option (le menu ne la propose que pour les jeux qui la déclarent).

## Ajouter un jeu de cartes (Scopa…)

1. Créer `src/lib/jeux/<jeu>/` sur le modèle de `uno/` (config, état, règles, vues, IA, tests, simulation).
2. L'ajouter dans `src/lib/jeux/cartes/registre.ts`.
3. Ajouter un `case` dans `src/components/cartes/CartesJoueur.tsx` et `CartesConsole.tsx`.
4. Une ligne dans le catalogue (migration).

Les pages joueur et console, le registre général et le menu n'ont plus à être modifiés.

## Fusion avec une autre version du dépôt (impact minimal)

Tout le code nouveau est dans des dossiers à part : `src/lib/jeux/cartes/`, `src/lib/jeux/uno/`, `src/components/cartes/`, `public/cartes/`, `docs/cartes/`, `scripts/simuler-uno.ts`, une migration. Les fichiers existants ne reçoivent que quelques lignes (les diffs sont dans le lot) :

| Fichier | Ajout |
|---|---|
| `src/lib/jeux/registre.ts` | 1 import + `...JEUX_DE_CARTES` |
| `src/app/jouer/[code]/page.tsx` | 1 branche : `estJeuDeCartes(...)` → `<CartesJoueur …/>` |
| `src/app/console/[code]/page.tsx` | 1 branche dans la chaîne : `estJeuDeCartes(...)` → `<CartesConsole …/>` |
| `src/app/console/page.tsx` | le hook `useAdulteSecret` et un filtre sur la liste des options |
| `src/lib/client/adulte.ts` | nouveau fichier (le hook) |
| `package.json` | scripts `sim:uno`, `sim:skyjo`, `sim:tarot` |
| `src/app/page.tsx` | bannière d'accueil (facultative) |
