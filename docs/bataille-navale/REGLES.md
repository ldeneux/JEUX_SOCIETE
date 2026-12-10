# BATAILLE NAVALE : À la conquête des archipels — Règles du jeu

*La guerre pour les routes maritimes commence.*

> « Chaque île compte, chaque tir décide. Contrôlez les détroits et imposez votre suprématie sur les mers. »

(Titre et slogan envisagés, non définitifs.)

Version 0.2 — 9 décembre 2026. Implémentation : `src/lib/jeux/bataille/` (chiffres d’équilibrage dans `parametres.ts`). Voir § 15 pour ce qui est codé.

Convention de lecture :
- **[Décidé]** : choix fait par vous pendant la conception.
- **[Provisoire]** : valeur ou règle proposée, à régler avec des parties de bots.
- Les distances sont en **cases** de la grille de la carte. Les durées sont en **secondes**.

---

## 1. Principe

Chaque joueur commande une flotte depuis son téléphone. Les navires se déplacent sur une carte de mer réelle (îles et côtes comprises), se cherchent au radar et se coulent à la torpille. Le jeu est **semi-temps réel** : chaque ordre engage le navire pour un temps fixe, ce qui supprime les réflexes et garde la tension. **[Décidé]**

La télé (console) est un « méga radar » public. Les téléphones sont des pupitres privés.

## 2. Joueurs et modes

Un joueur = un téléphone. De 2 à 6 joueurs. Des IA complètent la partie si besoin.

| Mode | Équipes | Particularités |
|---|---|---|
| **Équipe classique** | 2 contre 2, 2-2-2 ou 3 contre 3. Le nombre de joueurs doit tomber juste : on ajoute des IA. | Les équipiers sont connus dès le départ et démarrent groupés. |
| **Individuel** | Chacun pour soi, 2 à 6. | Pas d’alliés. |
| **Découverte** | Comme l’équipe classique. | Les équipes sont tirées au hasard au démarrage et secrètes. On les découvre en jouant (§ 8). |

**[Décidé]** pour les trois modes.

## 3. Flotte

Tous les navires sont armés, mais pas de la même façon : les gros portent peu de torpilles très puissantes, les petits en portent plus, plus faibles. **[Décidé]**

Flotte standard : un Cuirassé, une Frégate, un Éclaireur et un Soutien par joueur. **[Provisoire]** Le Torpilleur de la maquette reste une option à trancher (§ 14).

| Classe | PV | Allure max (cases/s) | Torpilles | Dégâts par torpille | Points si coulé | Rôle |
|---|---|---|---|---|---|---|
| Éclaireur | 65 | 2,4 | 8 | 14 | 1 | Rapide et fragile : voit, harcèle, sert d’appât |
| Frégate | 120 | 1,7 | 5 | 30 | 2 | Polyvalente |
| Cuirassé | 185 | 1,2 | 3 | 45 | 3 | Lent et dévastateur |
| Soutien | 100 | 1,5 | 4 | 12 | 2 | Sonar, ravitaillement, cible prioritaire |

Toutes les valeurs de ce tableau sont **[Provisoire]**. Le prototype Méditerranée les utilise déjà, sauf le Soutien.

**Points de vie.** Ils sont affichés en barres de vie sur la télé et sur le téléphone. Une même torpille retire une part plus grosse de la barre d’un petit navire que d’un gros. Il n’y a **pas de second coefficient d’absorption** : l’écart vient uniquement des PV. **[Décidé]**

**Avarie.** Sous 50 % de PV, le navire est en avarie. L’effet exact est à reprendre de la maquette (proposition : allure maximale réduite de 25 %). **[Provisoire]**

## 4. Le temps : verrous et échéances

Le jeu avance par pas du serveur. Pendant un verrou, la trajectoire du navire est connue d’avance, donc personne ne peut zigzaguer pour esquiver. **[Décidé]**

| Action | Effet de verrou |
|---|---|
| Déplacer | Le navire est bloqué **10 s** (il suit son cap pendant ce temps). |
| Tirer | Le navire est bloqué **30 s**, sans aucune autre action possible. |
| Réparer | Le navire reste immobile tant que dure la réparation (§ 7). |
| Ravitailler / être ravitaillé | Les deux navires restent immobiles pendant l’opération (§ 7). |
| Sonar | Voir § 6. |

Un navire verrouillé ne peut recevoir aucun nouvel ordre, sauf le Tir qui n’est possible que s’il est prêt. Les ordres des autres navires du même joueur restent libres.

## 5. Ordres

Maximum quatre actions par navire à l’écran (menu contextuel quand on touche un navire).

### 5.1 Déplacer

Le joueur choisit un **point sur la mer**. Cela définit un cap et une allure :
- La distance est plafonnée à `allure max × 10 s`.
- L’allure est la distance demandée divisée par 10 s. Elle peut être plus faible que le maximum.
- Le navire suit une ligne droite. Il s’arrête s’il touche une côte (il reste verrouillé jusqu’à la fin des 10 s).
- Deux navires qui se croisent dévient vers tribord (règle de la maquette, à confirmer). **[Provisoire]**

### 5.2 Tirer

- Il faut au moins une torpille en stock et que le navire ne soit pas verrouillé.
- Le joueur désigne un point. La torpille part en **ligne droite** à 7 cases/s, sur **32 cases** maximum. **[Provisoire]**
- Précision : l’erreur de direction est aléatoire (graine du serveur) et grandit avec la distance. Valeur de départ : ± 0,0035 radian par case de distance. **[Provisoire]**
- La torpille explose sur une côte, sur un navire ennemi ou en fin de portée.
- Un navire **n’est jamais touché par ses propres torpilles ni par celles d’un navire du même joueur**. En équipe, les tirs alliés sont possibles (§ 11).
- Le tireur est **démasqué 10 s** (§ 6) et verrouillé 30 s.

### 5.3 Sonar (Soutien seulement)

- Révèle pour le joueur tous les navires dans un rayon de 20 cases, même furtifs. **[Provisoire]**
- Le Soutien est visible de tous pendant 10 s. Le sonar « se paie par sa propre position ».
- Rechargement : 30 s. **[Provisoire]**

### 5.4 Réparer

Voir § 7.

### 5.5 Ravitailler (Soutien seulement)

Voir § 7.

## 6. Détection et furtivité

Le radar est conservé et il n’y a **pas de zones de brume**. **[Décidé]**

- **Démasqué** : un navire qui se déplace, tire, répare ou ravitaille est visible de **tous** pendant 10 s, où qu’il soit. **[Décidé]** Le verrou de 10 s d’un déplacement correspond donc à la durée de l’exposition.
- **Furtif** : un navire à l’arrêt est invisible des autres joueurs.
- **Vue de proximité** : un navire détecte les navires furtifs à moins de 6 cases. **[Provisoire]**
- **Sonar** : voir § 5.3.
- Un navire touché est visible 3 s. **[Provisoire]**
- Les îles et les côtes coupent la ligne de vue de proximité mais **pas** la visibilité des navires démasqués (information publique). **[Provisoire]**
- **Alliés** : en équipe, les alliés se voient toujours entre eux, sauf en mode découverte avant reconnaissance (§ 8).

### Ce que montre chaque écran

| Écran | Contenu |
|---|---|
| **Téléphone** | Carte 2D vue de dessus. Ses propres navires, leurs PV, stock de torpilles et verrous. Les navires démasqués. Les furtifs détectés par vue de proximité ou sonar. Ses alliés connus. Boutons d’ordre. |
| **Console / télé** | Carte 3D. Tous les navires **démasqués** (jamais les furtifs). Barres de vie, tirs, explosions, navires coulés, scores, temps restant. En mode découverte : pas de regroupement par équipe avant la révélation. |

## 7. Réparation et ravitaillement

### Réparation **[Décidé]**
- Le navire gagne **1 % de ses PV par seconde** (valeur d’exemple **[Provisoire]**, soit 100 s pour tout réparer).
- Il est **visible de tous** pendant toute la réparation.
- Il ne bouge pas et ne tire pas pendant ce temps.
- La réparation s’arrête immédiatement si le navire reçoit un coup.

### Ravitaillement **[Décidé]** (détails **[Provisoire]**)
- Seul le Soutien ravitaille. Il peut ravitailler un navire de son équipe (ou lui-même, jamais).
- Les deux navires doivent être arrêtés à **4 cases ou moins** l’un de l’autre pendant **5 s**.
- Les deux sont visibles de tous pendant l’opération. Le Soutien devient une cible prioritaire.
- Le navire ravitaillé récupère la moitié de son stock maximal, arrondie au supérieur, sans dépasser le stock maximal.
- **Chaque navire ne peut être ravitaillé que 2 fois par partie.**
- Si le Soutien est coulé, il n’y a plus de ravitaillement.
- En mode découverte, ravitailler un allié inconnu le révèle.

## 8. Mode découverte : reconnaître ses alliés

- Les équipes sont tirées au hasard au démarrage. Elles ne sortent que par la vue de chaque joueur.
- Deux navires alliés restés à moins de **8 cases** l’un de l’autre pendant **5 s** se reconnaissent automatiquement. **[Provisoire]**
- Les tirs entre alliés restent possibles, y compris sans le savoir.
- Les positions de départ sont dispersées pour qu’on ne devine pas les équipes.

## 9. Obligation de bouger

Au moins **un navire de chaque joueur doit recevoir un ordre de déplacement toutes les 60 s**. **[Décidé]** Sinon, le joueur perd **1 point** et le compteur repart de zéro. **[Provisoire]** (la pénalité remplace une obligation forcée, pour ne pas dépouiller le joueur de ses décisions).

Cela rend les parties de « campeurs » coûteuses : on choisit lequel de ses navires on expose.

## 10. Score et fin de partie

| Événement | Points |
|---|---|
| Couler un navire ennemi | Valeur de sa classe (1, 2, 2 ou 3) |
| Navire allié coulé (même équipe) | 0 pour le tireur ; voir pénalité au § 11 |
| Ne pas bouger pendant 60 s | −1 |
| Assistance : un navire que vous avez repéré est coulé dans les 15 s | +1 |

La ligne **Assistance** est **[Provisoire]** et facultative : à trancher (§ 14).

**Fin de partie** : après **15 minutes** ou quand il ne reste plus qu’un joueur (ou une équipe). **[Provisoire]** Le plus de points gagne. En cas d’égalité : le plus de navires survivants, puis le plus de PV restants.

En équipe, les points sont additionnés par équipe.

Un joueur dont tous les navires sont coulés est éliminé : il continue de voir la télé, il ne peut plus agir.

## 11. Tirs alliés

En modes équipe et découverte, une torpille peut toucher un navire allié (c’est voulu : bons moments de tension). Le tireur perd la valeur de la classe du navire coulé (pénalité, **[Provisoire]**) et ne marque rien.

## 12. Cartes (lieux de bataille)

Chaque lieu est une **donnée**, pas une image : le serveur ne lit jamais d’image. **[Décidé : on veut choisir le lieu]**

Une carte contient :
- Une taille en cases (rectangulaire si besoin).
- Une **grille terre/mer** : sert aux collisions des navires et des torpilles, et à la ligne de vue de proximité.
- Des **positions de départ** selon le nombre de joueurs et d’équipes (dispersées).
- Un habillage d’affichage : relief et teinte de profondeur pour la 3D.

**Échelle.** Un ordre de déplacement doit représenter environ 10 à 15 % de la largeur de la carte. Sur la Méditerranée (165 cases) : de 12 à 24 cases par ordre, soit 7 à 15 %. Pour une carte plus petite, réduire les allures ou agrandir la grille.

Il faut quelques îles : une mer vraiment ouverte favorise la chasse et le camping.

| Lieu | Intérêt | Joueurs conseillés |
|---|---|---|
| Méditerranée | Détroits, nombreuses îles | 4 à 6 |
| Mer Égée | Très serrée | 2 ou 3 |
| Caraïbes | Îles partout, beaucoup de couverts | 3 à 6 |
| Indonésie / Malacca | Couloirs et goulets | 3 à 5 |
| Pacifique avec archipels | Mer ouverte | Mode individuel |

L’image des Caraïbes fournie sert de **référence de style uniquement** (elle porte un filigrane d’outil de génération : ne pas l’embarquer dans le jeu sans licence).

## 13. Équilibrage et validation

Toutes les valeurs **[Provisoire]** sont à régler avec des **parties de bots**, comme pour les autres jeux. Indicateurs à mesurer :
- Durée moyenne d’une partie et part des parties qui vont à 15 minutes.
- Répartition des victoires par classe de navire, par position de départ et par carte.
- Nombre de tirs par partie et taux de touche (cible : 25 à 40 %).
- Part des navires qui restent immobiles plus de 60 s (cible : très faible).
- Taux d’utilisation de la réparation et du ravitaillement.
- Fréquence des pénalités d’inactivité.

Un navire qui file droit 10 s est prévisible : le taux de touche à longue distance est le premier réglage à surveiller. Deux remèdes possibles : un ordre « Zigzag » (10 s évasif mais plus lent) et une précision qui baisse davantage avec la distance.

## 14. À trancher avant le développement

1. Flotte standard : 4 navires (Cuirassé, Frégate, Éclaireur, Soutien) ou 5 avec le Torpilleur ?
2. Points d’assistance : oui ou non ?
3. Effet exact de l’avarie sous 50 % de PV.
4. Les îles coupent-elles la ligne de vue de proximité, comme proposé ?
5. Ordre « Zigzag » : à ajouter dès la première version ou plus tard ?
6. Durée de partie : 15 minutes confirmées ?
7. Combien de cartes pour la première version (une seule, la Méditerranée, suffit pour démarrer) ?
8. Le titre et le slogan promettent la conquête des archipels et le contrôle des détroits, mais les règles actuelles n’ont aucun objectif territorial : îles et détroits ne font que bloquer le passage et la vue. Ajouter des objectifs (îles à tenir, détroits à contrôler, points par durée de contrôle) ou adapter le slogan ?

## 15. État de l’implémentation (code v0.2)

| Règle | État |
|---|---|
| Modes classique, individuel, découverte ; équipes de 2 ou 3 tirées au hasard (équipe plus petite si le nombre est impair) | Codé |
| Flotte de 4 navires (Cuirassé, Frégate, Éclaireur, Soutien) | Codé (le Torpilleur est exclu) |
| Déplacement (cap + allure, verrou 10 s, arrêt sur côte), tir (verrou 30 s, imprécision selon la distance), points de vie, points | Codé |
| Démasquage 10 s, vue de proximité (6 cases, coupée par les côtes), sonar du Soutien | Codé |
| Réparation (1 %/s, visible, interrompue par un coup), ravitaillement (2 par navire) | Codé |
| Obligation de bouger toutes les 60 s (−1 point) | Codé |
| Découverte : équipes secrètes, reconnaissance à moins de 8 cases pendant 5 s | Codé |
| Tirs alliés : pénalité = valeur du navire coulé | Codé |
| Fin à la durée choisie ou à l’élimination ; égalité départagée par navires puis PV | Codé |
| IA (ne triche pas : même visibilité qu’un joueur) | Codé |
| Une seule carte : Méditerranée | Codé ; les autres via `outils/build_carte.py` |
| Dérive à tribord quand deux navires se croisent | **Non codé** (les navires ne se gênent pas) |
| Effet de l’avarie sous 50 % de PV | **Non codé** (à trancher) |
| Points d’assistance | **Non codé** (à trancher) |
| Ordre « Zigzag » | **Non codé** (à trancher) |
| Objectifs de conquête (îles, détroits) promis par le titre | **Non codé** (à trancher, § 14 point 8) |
| Console 3D | **Non codé** : la console est un radar 2D ; la 3D du prototype reste à porter |

## 16. Résultats des parties de bots (30 parties par cas, pas de 3 s, 15 min)

| Cas | Durée moy. | Fin par élimination | Tirs | Navires coulés | Ordres de déplacement |
|---|---|---|---|---|---|
| 2 joueurs, individuel | 825 s | 17 % | 32 | 3,7 sur 8 | 187 |
| 4 joueurs, individuel | 896 s | 3 % | 68 | 9,0 sur 16 | 337 |
| 6 joueurs, individuel | 900 s | 0 % | 97 | 11,9 sur 24 | 632 |
| 4 joueurs, classique | 880 s | 13 % | 67 | 8,8 sur 16 | 373 |
| 6 joueurs, classique | 878 s | 10 % | 105 | 14,5 sur 24 | 501 |
| 6 joueurs, découverte | 894 s | 7 % | 103 | 12,6 sur 24 | 579 |

Lecture : les parties vont presque toujours au bout des 15 minutes et environ la moitié des navires sont coulés. Les chiffres sont une base de départ, avec des IA simples ; ils se relancent avec `npm run sim:bataille -- 40`.
