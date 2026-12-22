import type { Diaporama } from '../types';

/** Règle du jeu : POKER Texas Hold'em (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/poker). */
export const poker: Diaporama = {
  jeu: 'poker',
  titre: 'Poker Texas Hold’em',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#38d39f',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=poker' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'Poker Texas Hold’em', image: '/cartes/fond.webp', accroche: 'Blinds, relances, tapis et abattage : le dernier joueur avec des jetons remporte la partie.', puces: ['2 à 8 joueurs', '≈ 45 minutes', 'Tournoi sans limite', 'Joueurs IA acceptés'] },
        {
          id: 'principe', type: 'texte', titre: 'Le principe',
          points: [
            { icone: '🃏', titre: 'Deux cartes privées', texte: 'Chacun voit les siennes sur son téléphone. Personne d’autre ne les voit avant l’abattage.' },
            { icone: '🂠', titre: 'Cinq cartes communes', texte: 'Le tableau se dévoile en trois temps : le flop (3 cartes), le turn (1) puis la river (1).' },
            { icone: '🏆', titre: 'La meilleure main de 5', texte: 'Tu composes ta meilleure main avec tes 2 cartes et les 5 du tableau (tu peux n’en utiliser aucune, une ou deux).' },
            { icone: '🪙', titre: 'Tournoi', texte: 'Chacun démarre avec 1000 jetons. Qui n’a plus de jetons est éliminé ; le dernier en jeu gagne.' },
          ],
        },
      ],
    },
    {
      id: 'tours', titre: 'Le déroulement', icone: '🔁',
      diapos: [
        {
          id: 'etapes', type: 'etapes', titre: 'Une main',
          etapes: [
            { titre: 'Les blinds', texte: 'Le joueur après le donneur pose la petite blind, le suivant la grosse blind (le double). Les blinds doublent toutes les 8 mains par défaut.' },
            { titre: 'Avant-flop', texte: 'On reçoit ses 2 cartes, puis tour d’enchères en commençant à gauche de la grosse blind.' },
            { titre: 'Flop, turn, river', texte: 'Après chaque nouvelle carte du tableau, un tour d’enchères. À deux joueurs, le donneur est la petite blind.' },
            { titre: 'Abattage', texte: 'S’il reste plusieurs joueurs après la river, on dévoile les mains : la meilleure remporte le pot (égalité : il est partagé).' },
          ],
        },
        {
          id: 'actions', type: 'grille', titre: 'Tes actions', colonnes: 2,
          items: [
            { icone: '🚪', titre: 'Se coucher', texte: 'Tu abandonnes la main et tes mises.' },
            { icone: '✋', titre: 'Parole / Suivre', texte: 'Parole si personne n’a misé, sinon tu égalises la mise en cours.' },
            { icone: '⬆️', titre: 'Miser / Relancer', texte: 'Tu augmentes la mise. La relance doit être au moins égale à la précédente.' },
            { icone: '🔥', titre: 'Tapis', texte: 'Tu mises tous tes jetons. Si tu es plus court que la mise, tu suis simplement à tapis.' },
          ],
        },
        {
          id: 'temps', type: 'texte', titre: 'Le temps et les pots',
          paragraphes: [
            'Tu as 30 secondes par défaut pour agir. Passé ce délai, on fait parole si c’est possible, sinon on se couche.',
            'Quand un joueur est à tapis pour moins que les autres, un pot annexe est créé : il ne peut gagner que la part du pot à laquelle il a contribué.',
          ],
        },
      ],
    },
    {
      id: 'mains', titre: 'Les combinaisons', icone: '📋',
      diapos: [
        {
          id: 'classement', type: 'tableau', titre: 'Du plus fort au plus faible', colonnes: ['Combinaison', 'Exemple'],
          lignes: [
            ['Quinte flush royale', '10 V D R As de la même couleur'], ['Quinte flush', '5 cartes qui se suivent, même couleur'], ['Carré', '4 cartes identiques'],
            ['Full', 'Un brelan et une paire'], ['Couleur', '5 cartes de la même couleur'], ['Quinte', '5 cartes qui se suivent (l’as compte 1 ou 14)'],
            ['Brelan', '3 cartes identiques'], ['Double paire', 'Deux paires'], ['Paire', '2 cartes identiques'], ['Carte haute', 'Aucune combinaison'],
          ],
          legende: 'À combinaison égale, la plus haute carte décide. L’option « Aide » (activée par défaut) affiche sur ton téléphone tes chances de victoire et la liste des combinaisons encore possibles.',
        },
        { id: 'final', type: 'final', titre: 'À vous de jouer !', image: '/cartes/fond.webp', texte: 'Lance une partie depuis la console et rejoins la table avec ton téléphone.' },
      ],
    },
  ],
};
