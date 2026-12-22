import type { Diaporama } from '../types';

/** Règle du jeu : SKYJO (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/skyjo). */
export const skyjo: Diaporama = {
  jeu: 'skyjo',
  titre: 'Skyjo',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#4a90e2',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=skyjo' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'Skyjo', image: '/cartes/fond.webp', accroche: 'Retournez vos cartes, remplacez les grosses par des petites, alignez trois cartes identiques… et gardez le plus petit total.', puces: ['2 à 8 joueurs', '≈ 25 minutes', 'Le plus petit total gagne', 'Joueurs IA acceptés'] },
        {
          id: 'miseenplace', type: 'texte', titre: 'Mise en place',
          points: [
            { icone: '🎴', titre: '150 cartes de −2 à 12', texte: 'Chacun reçoit une grille de 12 cartes face cachée (3 lignes de 4 colonnes).' },
            { icone: '👀', titre: 'Deux cartes visibles', texte: 'Chacun retourne 2 cartes de sa grille. Celui dont la somme est la plus forte commence.' },
            { icone: '🏁', titre: 'Le score', texte: 'Le total de ta grille compte. Plus il est petit, mieux c’est.' },
          ],
        },
      ],
    },
    {
      id: 'tour', titre: 'Un tour de jeu', icone: '🔁',
      diapos: [
        {
          id: 'tour', type: 'etapes', titre: 'À ton tour, une seule option',
          etapes: [
            { titre: 'Prendre la défausse', texte: 'Tu prends la carte du dessus de la défausse et tu la poses à la place d’une carte de ta grille (retournée si elle était cachée). L’ancienne carte part à la défausse.' },
            { titre: 'Ou piocher', texte: 'Tu pioches une carte. Soit tu la poses sur ta grille comme ci-dessus, soit tu la défausses et tu retournes une carte cachée de ta grille.' },
            { titre: 'Le temps', texte: 'Un tour trop long joue le coup prudent à ta place.' },
          ],
        },
        {
          id: 'colonnes', type: 'texte', titre: 'Les colonnes',
          paragraphes: ['Quand les trois cartes visibles d’une colonne sont identiques, la colonne est retirée de ta grille (elle ne compte plus) : c’est le meilleur moyen de faire baisser son total.'],
        },
      ],
    },
    {
      id: 'fin', titre: 'Fin de manche et de partie', icone: '🏆',
      diapos: [
        {
          id: 'manche', type: 'texte', titre: 'Fin de manche',
          points: [
            { icone: '🔓', titre: 'Grille entièrement visible', texte: 'Quand un joueur a retourné toutes ses cartes, chacun des autres joue un dernier tour.' },
            { icone: '✖️', titre: 'Le déclencheur', texte: 'Son score est doublé s’il n’a pas strictement le plus petit total de la manche (jamais doublé s’il est négatif ou nul).' },
            { icone: '💯', titre: 'La partie', texte: 'On s’arrête quand un joueur atteint 100 points (réglable). Le plus petit total gagne. Un mode « une manche » existe aussi.' },
          ],
        },
        { id: 'final', type: 'final', titre: 'À vous de jouer !', image: '/cartes/fond.webp', texte: 'Lance une partie depuis la console et rejoins la table avec ton téléphone.' },
      ],
    },
  ],
};
