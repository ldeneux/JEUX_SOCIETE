# Jeux de cartes (UNO, puis Skyjo et Scopa)

Principe : **chaque joueur voit la table et sa main sur son téléphone ; la console voit la table, jamais une main.** Les cartes sont dessinées en SVG (créations originales, aucune image officielle). Usage familial.

## UNO (code `uno`)

- **Modes** : une manche, ou parties à points (objectif réglable, 500 par défaut).
- **Règles officielles par défaut.** Options : **cumul des +2 / +4** (désactivé par défaut ; avec lui, un +2 se répond par un +2 ou un +4, un +4 par un +4 et la pioche s'additionne), **annonce de UNO obligatoire** (sinon n'importe qui peut vous faire piocher 2 cartes), cartes distribuées, temps pour jouer, objectif.
- **Choix de règles** à connaître : le joker +4 se joue à tout moment (pas de défi), l'inversion à 2 joueurs fait rejouer, la première carte jamais un +4.
- **IA** : prudente, elle annonce UNO, attrape les oublis et garde ses jokers. `npm run sim:uno` mesure l'équité des places (aucune partie bloquée, victoires bien réparties).
- **Temps de jeu** : un tour dure `tempsTour` secondes ; passé ce délai, le joueur pioche et passe. Aucun tick permanent : le moteur n'écrit que lorsqu'il se passe quelque chose.

## Mode « Adulte » (couples, gages) — caché

- L'option `adulte` est déclarée dans le manifeste du jeu mais **le menu de création de partie la cache**. Elle n'apparaît qu'après **Ctrl + Maj + H** (même combinaison pour la masquer) et **se masque de nouveau** dès qu'on change de jeu ou qu'on revient au menu. Elle repasse à « désactivée » à chaque masquage.
- Cochée, le **perdant de chaque manche reçoit un gage**, affiché sur son téléphone (avec un bouton « C'est fait ») et sur la console. Les gages ne se répètent pas avant d'avoir tous été vus.
- Les gages livrés (`src/lib/jeux/cartes/adulte.ts`) sont **tendres ou joueurs, rien d'explicite** : remplacez-les ou complétez-les par les vôtres. Un gage peut avoir une `image` : déposez vos fichiers dans `public/adulte/` et indiquez le chemin ; ils ne sont chargés **que** si le mode adulte est actif.
- **Ce n'est pas une vérification d'âge** : la combinaison de touches masque l'option, elle ne l'interdit pas. Si vous voulez un vrai verrou (code à saisir), il suffit de le demander dans `useAdulteSecret`.
- Pour qu'un autre jeu en profite : ajouter `OPTION_ADULTE` à ses options et lire `config.adulte`. Les jeux qui ne le font pas ignorent simplement l'option (le menu ne la propose que pour les jeux qui la déclarent).

## Ajouter un jeu de cartes (Skyjo, Scopa…)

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
| `package.json` | script `sim:uno` |
| `src/app/page.tsx` | bannière d'accueil (facultative) |
