# Les 5 Rois et Blackjack : règles implémentées, options, extensions

Deux jeux de cartes de la famille **La Tour des As**, construits sur la même base que le Skyjo (`src/lib/jeux/skyjo`) : moteur pur (`regles.ts`), état sérialisable (`etat.ts`), vues séparées pour la console et le téléphone (`vues.ts`), IA (`ia.ts`), simulateur sans base (`simulation.ts`), tests. Les écrans sont dans `src/components/cartes/` (`CinqRois*`, `Blackjack*`, cartes SVG dans `CarteJeuSvg.tsx`, gages dans `GageBloc.tsx`).

## Les 5 Rois (`cinqrois`)

- **Cartes** : 116 = 2 exemplaires de 5 couleurs (étoile, pique, trèfle, cœur, carreau) × valeurs 3 à 10, valet, dame, roi, plus 6 jokers.
- **Manches** : la manche *m* distribue *m* + 2 cartes (de 3 à 13). La valeur *m* + 2 (3, 4, … valet, dame, roi) est sauvage, avec les jokers. 11 manches (partie complète) ou 6 (partie courte).
- **Tour** : on prend la pioche ou la carte du dessus de la défausse, puis on défausse une carte. On ne peut pas rejeter la carte qu'on vient de prendre dans la défausse.
- **Se coucher** : possible quand les cartes restantes (après la défausse) forment **toutes** des brelans (3 cartes ou plus de même valeur) et des suites (3 cartes ou plus qui se suivent dans la même couleur, sans retour du roi au 3). Les autres jouent un dernier tour.
- **Points** des cartes non rangées : 3 à 10 = leur valeur, valet 11, dame 12, roi 13, valeur sauvage 20, joker 50. Le rangement est choisi automatiquement pour minimiser les points (calcul exact dans `cartes.ts`, mémorisé).
- **Fin** : plus petit total après la dernière manche ; égalité = ex æquo.
- **Minuteur** (`tempsTour`) : pioche puis défausse de la carte la moins utile, en se couchant si c'est possible.
- **IA** : prend la défausse si elle améliore nettement le rangement ou si c'est un joker, défausse la carte qui laisse le moins de points, se couche dès que possible.

## Blackjack (`blackjack`)

- **Table** : la console est le croupier ; chaque joueur (1 à 7) joue seul contre lui avec des **jetons virtuels** (jamais d'argent réel). Sabot de 6 jeux, remélangé quand il en reste moins de 78 cartes.
- **Main** : mise (multiple de 5, au moins `miseMin`), 2 cartes face visible pour les joueurs, 2 pour le croupier dont une cachée. Tirer, rester ou **doubler** (avec les 2 premières cartes, une seule carte de plus, mise doublée). Pas de split ni d'assurance.
- **Croupier** : retourne sa carte et tire jusqu'à 17 (reste sur tous les 17). Il ne tire pas si tous les joueurs ont dépassé ou ont un Blackjack.
- **Paiements** : victoire 1 contre 1 ; **Blackjack 3 contre 2** ; égalité = mise rendue ; dépassement = mise perdue. Blackjack du croupier : main réglée tout de suite (égalité pour qui en a un).
- **Fin** : après `mains` mains (10 par défaut, 5 en partie rapide) ou quand il ne reste qu'un joueur avec assez de jetons ; le plus de jetons gagne. En solo, on gagne si on finit avec au moins ses jetons de départ.
- **Minuteurs** : `tempsMise` (même mise que la main précédente) et `tempsTour` (le joueur reste).
- **IA** : stratégie de base simplifiée (tirer / rester / doubler selon la carte visible du croupier), mises prudentes.

## Mode adulte (option cachée, comme au Skyjo)

Les deux jeux déclarent `adulte`, `gagesIntensiteMax` et `gagesCouple` dans leur configuration ; le moteur de la plateforme remplit `gagesCouple` au démarrage quand l'option est active (même mécanisme que pour le Skyjo, rien à brancher). Le perdant de chaque manche (5 Rois : le plus de points) ou de chaque main (Blackjack : la plus grosse perte de jetons) reçoit un gage ; le joueur concerné peut le valider ou le changer depuis son téléphone.

## Ajouter une variante

- **5 Rois** : nombre de manches dans `creerEtatC` (`nbManches`), valeurs de points dans `cartes.ts` (`points`).
- **Blackjack** : split, assurance, mise maximale, nombre de jeux du sabot (`NB_PAQUETS` dans `cartes.ts`) ; le paiement est dans `resoudre` (`regles.ts`).
- Ajouter une option : une entrée dans `manifeste.options` (`index.ts`) et le champ dans `configSchema` (`config.ts`).

## Droits

Les règles du rami et du blackjack sont libres. « Les 5 Rois » (Five Crowns) est un nom de jeu commercial : pour un usage familial, aucun souci ; si l'application devient publique, renommer le jeu (changer `nom` dans `index.ts` et la migration SQL).
