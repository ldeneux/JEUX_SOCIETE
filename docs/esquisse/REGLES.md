# Esquisse — Règles du jeu & calcul des points

Ce document rassemble les règles officielles de **Esquisse**, l'architecture à 4 écrans (**Console**, **Contrôles**, **Dessinateur**, **Devineur**), les barèmes d'attribution des points et la procédure de validation collective.

## 1. Architecture & séparation des écrans

* **Console (TV / maître du jeu)** : choix du mode en amont (**Classique**, **Relais**, **Équipe**), durée de session, seuil de révélation de l'indice générique, activation du maintien `0,6 s`, affectation des joueurs aux équipes **Bleue** / **Verte** et aperçu des mots actifs.
* **Contrôles (arbitrage & revue de fin)** : capture du snapshot du canvas, consultation des propositions (`AUTO_OK` / `PENDING_DRAWER`), vote collectif **OK / Non** sur le dessin figé + mot cible + mot proposé, et recalcul des scores.
* **Dessinateur (mobile / tablette)** : tirage de 3 mots (`50 / 100 / 150` pts), thème et définition d'aide privés, ruban Paint compact (outils, épaisseur, 12 couleurs), canvas avec maintien intelligent `0,6 s`, validation manuelle des mots proches et bouton **Passer**.
* **Devineur (mobile / tablette)** : **aucun sélecteur de mode** (géré en amont sur la Console), saisie des propositions, affichage de l'indice générique TV lorsqu'il est révélé, statut en direct et classement.

## 2. Règles communes & garde-fous

1. **Plafond de base** : sur une manche donnée, la valeur de référence est $\text{base} \in \{50, 100, 150\}$.
2. **Indice générique TV** : masqué au départ, puis révélé automatiquement au seuil configuré (ex. `25 s` restantes) ou manuellement.
3. **Maintien intelligent (`0,6 s`)** : maintenir le pointeur `600 ms` sur un tracé libre déclenche la reconnaissance géométrique (ligne, cercle, ellipse, rectangle, triangle).
4. **Bouton « Passer » (anti-bypass)** :
   * Grisé pendant **5 secondes** après chaque tirage (affiche le décompte).
   * Verrouillé s'il reste $\le 5\text{ s}$ au chronomètre (empêche les rerolls « suicide » en fin de manche).

## 3. Modes de jeu & calcul des points

### A. Mode Classique (1 dessinateur vs devineurs)

* **Principe** : un joueur dessine le mot verrouillé ; les autres proposent des réponses.
* **Devineurs** : fourchette resserrée selon la rapidité (`55 %` à `85 %` de $\text{base}$, bornée à $\text{base}$).
* **Dessinateur** :
  * Si $k = 0$ trouvaille : `0 pt`.
  * Part de base :
    $$S_{\text{dessin}} = \min\!\Big(\text{base},\; \operatorname{round}\!\big(\text{base} \times (0{,}50 + 0{,}50 \times \frac{k}{N})\big)\Big)$$
    où $k$ est le nombre de devineurs ayant trouvé et $N$ le nombre total de devineurs.
  * **Garantie majorité ($\ge 50\%$)** : si $\frac{k}{N} \ge 0{,}5$, alors $S_{\text{dessin}} \leftarrow \min\!\big(\text{base},\; \max(S_{\text{dessin}}, \max \text{scores devineurs})\big)$.

### B. Mode Relais (coopératif, pot dégressif)

* **Principe** : dessin à tour de rôle sur le même canvas ; pot commun décroissant à chaque relais.
* **Pot dégressif** : sur $N$ joueurs ($N - 1$ paliers), le pot au relais $r \in \{1, \dots, N\}$ vaut :
  $$P(r) = \max\!\Big(0,\; \text{base} - (r - 1) \times \frac{\text{base}}{N - 1}\Big)$$
* **Bonus de clôture** : si le mot est conclu au dernier relais ($r = N$), un bonus de clôture $B_{\text{clôture}} = 0{,}20 \times \text{base}$ s'ajoute au pot pour éviter le score nul sur l'effort final.
* **Partage** : réparti entre les dessinateurs actifs au prorata de leur contribution (traits / temps). Les joueurs exclusivement « fantômes » (`0 %` de contribution) reçoivent `0 pt` sur le pot.
* **Exemple chiffré ($\text{base} = 50$, $N = 5$, palier $= 12{,}5$)** :
  * Relais 2 (`P = 37,5`), Lionel `60 %` / Chloé `40 %` : Lionel `23`, Chloé `15`, devineurs `50` chacun.
  * Relais 5 (`P = 0`, bonus `10`), partage égal `20 %` : `2` pts de bonus chacun + `50` pts au découvreur.

### C. Mode Équipe — Bleue vs Verte (session 5 min, 2 mots différents)

* **Principe** : deux équipes s'affrontent pendant **5 minutes** (`300 s`) avec **2 mots différents**.
* **Attribution** : le premier joueur qui fait deviner marque la valeur de base (`50 / 100 / 150`) pour son équipe.
* **Compromis difficulté / rythme** : tirage de 3 mots (`50 / 100 / 150`), choix libre de la difficulté, bouton **Passer** grisé `5 s` (et bloqué sous `5 s` restantes).

## 4. Validation & revue collective (anti-accord douteux)

1. **Correspondance exacte normalisée** (casse, accents, espaces) : statut initial `AUTO_OK`.
2. **Proposition proche / synonyme** : statut `PENDING_DRAWER` ; le dessinateur peut **Accepter** ou **Refuser** pendant la manche.
3. **Snapshot figé** : chaque validation capture l'image du canvas, le mot cible, le mot proposé, l'auteur, l'équipe et l'avis du dessinateur.
4. **Vote collectif de fin** : l'ensemble des joueurs vote **OK / Non** sur les cartes de revue.
   * Règle de décision : $\text{votes}_{\text{OK}} > \text{votes}_{\text{Non}}$ ; en cas d'égalité, l'approbation du dessinateur tranche.
   * **Recalcul** : toute proposition rejetée lors de la revue collective est exclue du calcul final des scores.

## 5. Checklist d'alignement avec `esquisse`

* [ ] Remplacer l'approximation de `btnRecalculateScores` par les formules exactes **Classique** (majorité & plafond), **Relais** (dégressif + clôture + prorata) et **Équipe** (1er découvreur + bonus/malus).
* [ ] Enregistrer le numéro de relais $r$ et la contribution par dessinateur sur chaque manche **Relais**.
* [ ] Empêcher un joueur de voter sur sa propre proposition lors du vote collectif de fin.
* [ ] Afficher un bandeau *« Recalcul après revue »* dès qu'une proposition `AUTO_OK` ou `PENDING_DRAWER` est annulée.