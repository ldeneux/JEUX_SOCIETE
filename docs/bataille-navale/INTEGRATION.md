# Bataille navale — Guide d’intégration

Ce lot ajoute le jeu `bataille` à la plateforme **sans modifier le moteur générique** ni les autres jeux. Tout le nouveau code est dans des dossiers dédiés ; trois fichiers existants reçoivent des changements de quelques lignes (diffs fournis dans `patches/`).

## 1. Contenu du lot

| Chemin | Rôle |
|---|---|
| `src/lib/jeux/bataille/` | Le jeu : `index.ts` (module conforme au contrat `JeuModule`), `regles.ts` (moteur pur), `vues.ts` (vue joueur et vue console), `ia.ts`, `parametres.ts` (**tous les chiffres d’équilibrage**), `config.ts`, `carte.ts` + `cartes/` (données des lieux), `simulation.ts`, `bataille.test.ts`, `ecrans.test.ts` |
| `src/components/bataille/` | Interface : `BatailleJoueur.tsx` (téléphone), `PlateauBataille.tsx` (console), `Carte2D.tsx`, `silhouettes.tsx`, `horloge.ts`, `bataille.module.css` (CSS module : aucune collision avec `globals.css`) |
| `supabase/migrations/20260107000000_bataille_navale.sql` | Ajoute le jeu au catalogue. **Renumérotez ce fichier** selon votre dernière migration. |
| `public/bataille/fond.webp` | Visuel du jeu (bannière d’accueil, catalogue, règle illustrée) |
| `scripts/simuler-bataille.ts` | Simulation de parties IA : `npm run sim:bataille -- 40` |
| `outils/build_carte.py` | Fabrique une nouvelle carte à partir de Natural Earth (Pillow, numpy) |
| `docs/bataille-navale/` | Règles (`REGLES.md`) et ce guide |

## 2. Intégration en 5 étapes

1. **Copier** les dossiers et fichiers ci-dessus à la racine du dépôt (ils ne remplacent rien d’existant).
2. **Registre** (`src/lib/jeux/registre.ts`) : importer `bataille` et l’ajouter à la table des jeux. Voir `patches/registre.diff`.
3. **Pages** : une branche `bataille` dans `src/app/jouer/[code]/page.tsx` (téléphone) et dans `src/app/console/[code]/page.tsx` (console). Voir `patches/jouer-page.diff` et `patches/console-page.diff`. Si votre version a évolué, le principe est : *si `salon.jeu_code === 'bataille'`, afficher `<BatailleJoueur …/>` (mêmes props que `ArchivesJoueur`) ou `<PlateauBataille vue secondes/>`.*
4. **Base** : appliquer la migration (catalogue).
5. **Script** : ajouter `"sim:bataille": "tsx scripts/simuler-bataille.ts"` dans `package.json` (voir `patches/package.diff`).

Vérification : `npm run typecheck`, `npx vitest run src/lib/jeux/bataille`, `npm run build`. Aucune nouvelle dépendance npm.

La bannière d’accueil (avec le bouton « Règle du jeu ») est dans `patches/accueil-page.diff` ; le module « Règle du jeu » doit être présent (`src/components/regles/`).

## 3. Comment le jeu s’appuie sur le contrat de la plateforme

- **Temps de jeu dans l’état.** `avancer(etat, rng)` ne reçoit pas l’heure : l’état porte son propre temps de jeu `t`, et chaque appel simule `pasSecondes` secondes (par sous-pas de 0,1 s, pour qu’une torpille ne traverse pas un navire). Aucune horloge murale, aucun `Math.random()` : les tirages passent par le `rng` du moteur.
- **`attente`.** Tous les joueurs encore en lice sont « attendus » avec `dureeSecondes = pasSecondes` : le moteur pose donc une échéance à chaque transition, la console déclenche le tick, et les IA sont rappelées à chaque pas. Les ordres des joueurs arrivent à tout moment (`valider` / `appliquer`).
- **Verrous.** Un ordre de déplacement bloque le navire 10 s de temps de jeu, un tir 30 s. Pendant un verrou, la trajectoire est rectiligne : les écrans animent le mouvement entre deux diffusions à partir de `mouv` (vitesse, durée restante).
- **Visibilité côté serveur.** `vueJoueur` et `vueConsole` filtrent tout. Le téléphone ne reçoit ni le stock ni le verrou des navires adverses ; la console ne reçoit que les navires démasqués. En mode découverte, aucune équipe n’est exposée avant la fin (testé).
- **IA.** `ia(etat, joueurId, rng)` n’utilise que ce que son joueur voit, et attend 1,5 à 4 s de temps de jeu entre deux ordres (`iaPret`, stocké dans l’état).
- **Cartes = données.** Une carte est une grille terre/mer (bits en base64) : le serveur ne lit jamais d’image. Pour en ajouter une, voir § 5.

## 4. Point de vigilance n° 1 : la charge

Chaque transition écrit l’état et diffuse **1 vue console + 1 vue par joueur**. Avec 6 joueurs et un pas de 3 s, cela fait environ 20 ticks par minute × 8 écritures = **160 écritures/minute/partie**, **plus** un cycle complet à chaque ordre d’un joueur (6 joueurs qui jouent un ordre toutes les 10 s ajoutent ~36 cycles/min, soit ~290 écritures). Ces chiffres sont des **calculs**, pas des mesures.

À faire avant le lancement : une partie de test à 6 téléphones sur votre Supabase, en surveillant les écritures, la latence de diffusion et le coût. Leviers si besoin : augmenter `pasSecondes` (option de la partie, jusqu’à 10), diminuer la taille des vues, ou ne diffuser que les vues qui ont changé.

Autre effet à connaître : comme dans le moteur générique, chaque action recale l’échéance du prochain tick ; si les joueurs enchaînent des ordres, le temps de jeu avance un peu moins vite que le temps réel (la partie dure plus longtemps, jamais moins).

## 5. Ajouter une carte

```bash
python3 outils/build_carte.py --id egee --nom "Mer Égée" --lon0 22 --lon1 30 --lat0 34 --lat1 41 --cell 0.1 \
  --out /tmp/egee.json --ascii
```

Puis créer `src/lib/jeux/bataille/cartes/egee.ts` sur le modèle de `mediterranee.ts` (id, nom, tailles, `departs`, `landBits`), l’ajouter à `CARTES` dans `carte.ts`, et ajuster les vitesses si la carte est plus petite (un ordre doit représenter 10 à 15 % de la largeur). Il faut au moins autant de points de départ que de joueurs (6).

## 6. Ce qui n’est pas encore fait

- La **console et la page joueur affichent une carte 3D** (Three.js, modèles GLB) avec la carte 2D en secours : voir `src/components/bataille/CarteBataille.tsx`, `carte3d/` et la section 6 de `README_INTEGRATION_FLOTTE.md`.
- Les écrans ont été **compilés (`next build`) et rendus côté serveur dans les tests**, mais **pas essayés dans un navigateur** avec de vrais téléphones : le tactile (zoom à deux doigts, appui sur la carte), la lisibilité et les temps de réponse sont à valider.
- Règles non codées : dérive à tribord, effet de l’avarie, points d’assistance, ordre « Zigzag », objectifs de conquête (voir `REGLES.md` § 14 et § 15).
- Pas d’effets visuels d’explosion ni de sons.
