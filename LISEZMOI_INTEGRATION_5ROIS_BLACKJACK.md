# Lot « Les 5 Rois » + « Blackjack » pour La Tour des As

Deux jeux de cartes de la famille **La Tour des As**, construits sur la **même base que le Skyjo** (même contrat de module, mêmes pauses récapitulatives entre les manches, même **option « adulte » cachée** avec gages pour le perdant de chaque manche).

## Contenu
- **Les 5 Rois** (code `cinqrois`, 2 à 7 joueurs) : rami à 5 couleurs, 116 cartes, 11 manches de 3 à 13 cartes (ou 6 en partie courte), valeur de la manche et jokers sauvages, rangement des cartes calculé automatiquement, le plus petit total gagne.
- **Blackjack** (code `blackjack`, 1 à 7 joueurs) : chacun contre le croupier (la console), jetons virtuels, sabot de 6 jeux, Blackjack payé 3 contre 2, le croupier reste sur tous les 17, doublement possible (pas de split ni d'assurance).
- IA pour les deux jeux, cartes dessinées en SVG, écrans console et téléphone, tests, simulateurs, migration SQL, documentation (`docs/cartes/CINQROIS_BLACKJACK.md`).

## Intégration (4 étapes)
1. Copier les dossiers `src/`, `supabase/`, `scripts/` et `docs/` de ce lot à la racine du dépôt (nouveaux fichiers uniquement).
2. Appliquer **un seul** des deux patchs (5 fichiers existants touchés : `src/lib/jeux/cartes/registre.ts`, `src/components/cartes/CartesConsole.tsx`, `CartesJoueur.tsx`, `package.json`, `docs/cartes/README.md`) :
   - le Quiz des As est déjà intégré : `patch -p1 < lot-5rois-blackjack-apres-quiz.patch`
   - le Quiz n'est pas intégré : `patch -p1 < lot-5rois-blackjack-sans-quiz.patch`
   (avec git : `git apply <fichier>`). Les deux patchs ont été appliqués sur des copies propres de ton dépôt et testés.
3. Exécuter une fois dans Supabase `supabase/migrations/20260116000000_cinqrois_blackjack.sql` (ajoute les deux jeux au catalogue ; sans elle la création d'un salon échoue).
4. Vérifier : `npx vitest run src/lib/jeux/cinqrois src/lib/jeux/blackjack src/components/cartes`, `npx tsc --noEmit`, `npm run sim:cinqrois`, `npm run sim:blackjack`. Puis ouvrir `/console?jeu=cinqrois` ou `/console?jeu=blackjack` (ou le menu La Tour des As).

Si un patch ne s'applique pas (fichier modifié depuis), faire les ajouts à la main :
- `registre.ts` : importer `blackjack` (`'../blackjack'`) et `cinqrois` (`'../cinqrois'`), puis ajouter `cinqrois,` et `blackjack,` dans `JEUX_DE_CARTES`.
- `CartesConsole.tsx` : importer `CinqRoisConsole` et `BlackjackConsole`, ajouter `case 'cinqrois'` et `case 'blackjack'` (même forme que `case 'skyjo'`).
- `CartesJoueur.tsx` : idem avec `CinqRoisJoueur` et `BlackjackJoueur` (props `code`, `vue`, `version`).
- `package.json` : scripts `sim:cinqrois` et `sim:blackjack`.

## Mode adulte (option cachée)
Comme au Skyjo : l'option n'apparaît pas dans le menu ; elle active un gage pour le perdant de chaque manche (5 Rois : le plus de points) ou de chaque main (Blackjack : la plus grosse perte). Le joueur concerné valide ou change son gage depuis son téléphone. Les deux jeux déclarent les champs `adulte`, `gagesIntensiteMax` et `gagesCouple` : le moteur de la plateforme charge les gages du jeu de couple au démarrage, comme pour le Skyjo.

## Contrôles déjà faits
Tests des deux moteurs (43), tests de rendu des écrans (7), contrôle de types TypeScript, parties 100 % IA sans blocage (2 à 7 joueurs, 5 Rois en partie complète et courte, Blackjack 1 à 7 joueurs), patchs appliqués sur copies propres (avec et sans le Quiz), tests des autres jeux de cartes (UNO, Poker, Skyjo, Tarot, Scopa) toujours verts.
Non testé : un vrai salon avec Supabase et des téléphones, et le chargement réel des gages du jeu de couple (pas d'accès à ta base ici). Premier essai conseillé avec 2 téléphones.

## À vérifier avec toi
- Les règles des 5 Rois sont écrites d'après les règles officielles telles que je les connais : à comparer avec le livret si tu en as un (surtout le dernier tour après qu'un joueur s'est couché).
- Blackjack : pas de split ni d'assurance dans cette version ; croupier qui reste sur 17 souple.
- « Les 5 Rois » est le nom d'un jeu du commerce : sans souci en famille ; à renommer si l'application devient publique.

## Pour demander l'intégration à quelqu'un (ou à Claude Code)
« Intègre le lot 5 Rois + Blackjack dans mon dépôt en suivant LISEZMOI_INTEGRATION_5ROIS_BLACKJACK.md : copie les nouveaux fichiers, applique le bon patch, lance les tests et dis-moi ce qui échoue. N'exécute pas la migration SQL, je la lance moi-même dans Supabase. »
