# ELDORIA : L'ÉVEIL DES BIOMES — jeu de plateforme (code `eldoria`)

Version jouable sur téléphones + console centrale, avec un **maître du jeu automatique**. Module : `src/lib/jeux/biomes/` ; écrans : `src/components/biomes/`.

## Le principe

- **Les joueurs agissent depuis leur téléphone.** L'écran joueur ne montre que ce qui sert à jouer : sa main de cartes, ses ressources, ses objectifs, les menaces sur ses territoires, la carte, le marché. Il n'y a **ni liste des autres joueurs ni leurs mains**.
- **La console est un écran central à regarder, pas à piloter** : même design que la console de table (`ConsoleEldoria`), mais sans bouton « Suivant », « Dérèglement » ou « Saison ». Elle montre la carte, l'Équilibre, la progression de chaque peuple, les annonces du maître du jeu et la chronique.
- **Le maître du jeu enchaîne tout seul** les phases, les tours, les saisons et les dérèglements climatiques (`attente` + `avancer` : un tick fait avancer le temps de jeu de quelques secondes, sans horloge murale).
- **Tous les territoires sont libres au départ** : ils se conquièrent en posant des communautés.

## Un tour (durées « normal » ; rythmes rapide ×0,6 et posé ×1,6)

| Phase | Durée | Qui agit | Ce qui se passe |
|---|---|---|---|
| 1. Récolte & Équilibre | 6 s | Maître du jeu | Chaque territoire rapporte sa ressource (formule de la console de table, bonus du biome natal, conditions de saison). L'extractif coûte 2 % d'Équilibre, les réserves en rendent. Chaque joueur pioche 2 cartes. |
| 2. Marché Route de la Soie | 45 s | Joueurs | Offre 1 contre 1, contre-offres **secrètes**, révélées à mi-phase, l'auteur accepte l'une d'elles. |
| 3. Expansion & Aménagements | 90 s | Joueurs | On joue ses cartes : fonder, renforcer, attaquer, aménager. Quand tous sont « prêts », la phase se termine plus tôt. À la fin, un territoire dont la Pression adverse dépasse la Résilience **change de mains**. |
| 4. Fin de tour | 9 s | Maître du jeu | Dérèglement climatique tiré au hasard (probabilité 30 % + 1 % par point d'Équilibre sous 60, bornée entre 20 et 85 %), changement de saison tous les 3 tours, vérification de la victoire. |

## Victoire (règles de la console de table)

- **Prospérité** : 5 territoires. **Harmonie** : Équilibre ≥ 75 % et 2 aménagements renouvelables. Les deux ensemble = victoire immédiate.
- **Catastrophe** : Équilibre à 0 % : le peuple qui a le moins de sites extractifs l'emporte (aucun en cas d'égalité).
- **Fin d'année** (12 tours par défaut) : score = 3 × territoires + 2 × renouvelables + territoires de son biome natal − extractifs ; le plus haut l'emporte.

## Hypothèses à valider (non précisées par vos documents)

1. **Coût des cartes** : payé avec n'importe quelles ressources, en prenant d'abord celles dont on a le plus.
2. **Conquête** : la pose d'une Communauté ou d'un Guide sur un territoire libre le prend ; sur un territoire adverse, elle ajoute de la Pression. Il n'y a pas de notion de voisinage entre territoires.
3. **Résolution** : à la fin de la phase 3, Pression totale adverse > Résilience du propriétaire ⇒ le plus gros assaillant prend le territoire (ses cartes restent, celles des autres retournent à la défausse, l'aménagement est détruit). Égalité entre assaillants : statu quo.
4. **Main** : 6 cartes au départ (dont au moins 2 Communautés), +2 par tour, 8 maximum ; la défausse est remélangée quand la pioche est vide.
5. **Mission du peuple** : narrative, elle n'influence pas la victoire.
6. **Cartes non encore automatisées** : seules les cartes dont l'effet se déduit de leurs chiffres sont distribuées (Communauté, Guide, Aménagement renouvelable/extractif, Ressource « Fournit N… », Réserve, Espèce), soit environ 58 cartes par peuple sur 80. Stratégie, Dérèglement (cartes), Spécialité et les cartes communes (Événement, Mission, Innovation, Défi, Sommet, Traité) restent à modéliser : `jouable()` dans `catalogue.ts` indique ce qui est géré.

## Données : un piège corrigé

Dans `public/eldoria/cartes.json`, les impacts négatifs sont écrits avec le vrai signe moins (`"−1"`), donc comme du **texte**. Le module les convertit (`catalogue.ts`). **La console de table existante (`ConsoleEldoria.tsx`, ligne de `poserCarte`) passe cette valeur telle quelle** : jouer une carte à impact négatif avec « Appliquer l'impact » peut y produire un Équilibre invalide (NaN). Correction : convertir `c[8]` en nombre avant l'action.

## Équilibrage mesuré (parties 100 % IA, 20 parties par cas, rythme normal)

| Peuples | Victoire | Fin d'année | Catastrophe | Équilibre final moyen | Territoires pris |
|---|---|---|---|---|---|
| 2 | 0 % | 95 % | 5 % | 37 % | 23,9 / 24 |
| 3 | 0 % | 100 % | 0 % | 55 % | 24 / 24 |
| 4 | 5 % | 95 % | 0 % | 52 % | 24 / 24 |
| 5 | 30 % | 70 % | 0 % | 64 % | 24 / 24 |

Lecture : avec des IA prudentes, la carte est entièrement conquise en quelques tours et l'Harmonie (Équilibre ≥ 75 %) est difficile à atteindre ; avec des IA qui exploitent sans retenue, la planète s'effondre dans plus de la moitié des parties. Les seuils sont donc à régler avec de vraies parties. Relancer : `npm run sim:biomes -- 30`.

## Intégration

- **Le nouveau jeu prend le code `eldoria`** (celui que le catalogue appelait déjà « L'Éveil des Biomes » depuis la migration 006, mais qui lançait l'ancien scénario de guerre). Dans `registre.ts`, `eldoria` pointe maintenant sur `src/lib/jeux/biomes/`. L'ancien scénario (`src/lib/jeux/eldoria/`, ses composants et ses tests) reste dans le dépôt mais **n'est plus enregistré** : il ne peut plus être lancé ni apparaître dans `/api/jeux`.
- Pages : `jouer/[code]` affiche `BiomesJoueur`, `console/[code]` affiche `PlateauBiomes` quand le jeu est `eldoria`.
- Base : `supabase/migrations/20260108000000_eldoria_biomes_jouable.sql` met à jour la ligne `eldoria` du catalogue (2 à 5 joueurs, 40 min, jouable).
- La console de table `ConsoleEldoria` (page `/eldoria`) n'est pas modifiée ; elle n'est plus utilisée par la page console des parties.
- `npm run sim:biomes -- 30` mesure l'équilibrage.

Même point de vigilance que pour la bataille navale : un tick toutes les 3 s écrit l'état et diffuse 1 vue console + 1 vue par joueur ; à mesurer sur 5 téléphones réels (option `pasSecondes`, jusqu'à 10 s).
