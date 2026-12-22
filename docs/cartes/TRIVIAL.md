# Trivial Poursuit : questions, thèmes, images

## Où sont les questions
`src/lib/jeux/trivial/data/classique.ts` : **fichier généré**, ne pas le modifier à la main. Il vient des classeurs Excel de lots (une feuille « Questions », une feuille « Themes »).

## Ajouter un lot de questions ou un thème
1. Remplir un classeur au même format que `trivial_classique_lotN_*.xlsx` (colonnes décrites en tête de `scripts/importer-trivial.ts`).
   - `question_id` = `CLA-<CODE THÈME>-<NNN>` (ex. `CLA-ANI-001`). Le code thème (2 à 4 lettres) doit exister dans la feuille « Themes » (nom, emoji, couleur).
   - `ages_cibles` : première tranche = principale, les suivantes = passerelles (`ENF`, `PREADO`, `ADO`, `JEUNAD`, `ADU`, `SEN`).
   - `statut` : `brouillon` tant que les faits ne sont pas relus ; `valide` ensuite.
2. Régénérer la banque (plusieurs lots possibles à la suite) :
   `npm run import:trivial -- lot1.xlsx lot2.xlsx > src/lib/jeux/trivial/data/classique.ts`
   Ajouter `--valides` pour n'importer que les questions relues. Le script refuse une banque incohérente (doublons, choix identiques, thème inconnu…).
3. `npx vitest run src/lib/jeux/trivial` puis `npm run sim:trivial`.

Dès qu'une banque contient plusieurs thèmes, le jeu propose automatiquement l'étape « choix du thème » (6 thèmes tirés au hasard parmi ceux que le joueur n'a pas encore validés). Un seul thème : l'étape est sautée.

## Images
Colonne `image_url` : lien ou chemin (ex. `/trivial/olaf.webp` dans `public/trivial/`). L'image n'est envoyée et affichée **qu'à la révélation**, jamais avec la question (elle donnerait souvent la réponse). Préférer des fichiers copiés dans `public/` plutôt que des liens vers des sites tiers, et renseigner la licence dans le classeur (`image_credit`, `image_licence`).

## Voix
La console lit `narration` (question + choix, puis la réponse et l'explication orale) : activer la voix dans la console. Écrire les questions pour l'oreille : courtes, sans « regardez l'image ».

## Aller plus loin (non fait dans ce lot)
Mode voiture hors ligne sur un seul appareil, choix des éditions Familiale / Gastronomie / Régions, mode « cadeau » (offrir un thème), tables Supabase des questions.
