# Eldoria — ce qui est implémenté (V1 jouable)

Module `src/lib/jeux/eldoria/` · code technique `eldoria` · 2 à 5 joueurs, **chacun sur son écran** (la console est facultative : plateau public).
Joueurs IA acceptés (ils jouent aussi seuls, ou 100 % IA en spectateur).

## Complet
- **Contenu de la fiche** : 100 cartes de faction (decks de 50 : 3 C / 2 R / 1 L), 32 Lieux (20 ordinaires + 12 à cristal par paliers aux tours 1, 16, 31, 46), 12 cristaux (28 prestige), 20 objectifs secrets, 9 Fléaux, Dragon Sauvage.
- **Tour** : Étape 0 d'Âge (Fléau puis « Début d'Âge »), Convergence, Pioche, Action, Exploration, Engagement, **fenêtre de Réaction en pile** (dernière carte jouée résolue la première), Résolution, Objectifs, Fin de tour (main 7, réserve).
- **Combat** : Lieu ≥ Difficulté, province adverse > Défense (égalité = défenseur), garnisons, échec (la plus faible défaussée), conquête, Pillage, Pièges (A15, D14, S14, N14, K14), Pactes, Décret Royal.
- **Nihilrax** : Fléaux F01–F09, Hordes (Réactions du défenseur possibles), Cycle d'assaut (8 + 2 par cristal), contributions, cristaux divisés par deux si Nihilrax triomphe.
- **Prestige et fin** : provinces, reliques, cristaux, Dragons (2 max), objectif secret (6 / 3 / 0), Lieux corrompus, Défenseur du Monde ; départage : Cristal d'Origine, prestige des cristaux, provinces.
- **Les 100 cartes** ont toutes un effet branché (vérifié : chaque Événement, Intrigue et Réaction se résout en simulation, ainsi que tous les déclencheurs « engagé » et « début d'Âge »).

## Écarts à la fiche (à trancher en test)
1. **Réserve maximale : 3 par défaut (option, 2 pour la règle d'origine).** Les Réactions se paient avec la réserve ; or Rempart, Porte de Fer, Souffle de Dragon et Brume Trompeuse coûtent 3 : avec une réserve plafonnée à 2 elles seraient **injouables**. Découvert par simulation.
2. **Factions attribuées au hasard** (pas de choix de faction dans le salon pour l'instant).
3. **Fenêtres de Réaction** : seuls les joueurs qui ont une Réaction jouable et payable sont attendus (pas de clic « passer » inutile). Cela laisse deviner qu'on n'en a pas ; on pourra imposer un délai fixe.
4. **Intrigues et Événements** ouvrent une fenêtre uniquement quand un adversaire peut répondre (Contre-Rune, Contresort).
5. Simplifications : Esquive Sylvestre (S15) sans effet (une garnison n'est jamais défaussée par le combat) ; Vampire Mage (N07) réduit de 2 la Défense de la garnison attaquée ; Goule (N04) gagne 1 énergie quand un effet de son propriétaire défausse une Unité adverse ; Chasseur de Dragons (K03) : +3 contre un Repaire ou une garnison contenant un Dragon ; Archer Draconique (D03) vise toute Unité adverse non épuisée de Puissance ≤ 2.
6. Écrans : table de jeu, main en cartes (template dynamique), plateau public, journal, objectif, fenêtre de Réaction, fin de partie. **Pas encore** : bibliothèque de cartes, tutoriel, illustrations de cartes (emplacement prévu dans la carte), matchmaking, classement.

## Équilibrage : première mesure (IA contre IA, 16 parties)
Nihilrax est repoussé dans 14 parties sur 16 ; les IA conquièrent en moyenne ~9 cristaux sur 12 et ~9 provinces par partie : le jeu est probablement **trop généreux en exploration** avec ces valeurs de départ (courbe d'énergie, difficulté des Lieux). Les IA actuelles sont des adversaires modestes ; il faudra des parties humaines pour calibrer.
