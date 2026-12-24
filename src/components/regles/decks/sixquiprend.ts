import type { Diaporama } from '../types';

/** Règle du jeu : 6 QUI PREND ! (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/sixquiprend). Source du chapitre de tourdesas.ts. */
export const sixquiprend: Diaporama = {
  jeu: 'sixquiprend',
  titre: '6 qui prend !',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#e0553d',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=sixquiprend' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: '6 qui prend !', image: '/cartes/fond.webp', accroche: 'Choisissez votre carte en secret, posez-la sur les rangées… et évitez de ramasser la sixième : chaque tête de bœuf compte.', puces: ['2 à 10 joueurs', '≈ 20 minutes', 'Choix simultanés et secrets', 'Joueurs IA acceptés'] },
        {
          id: 'principe', type: 'texte', titre: 'Le principe',
          points: [
            { icone: '🃏', titre: '104 cartes de 1 à 104', texte: 'Chaque carte porte de 1 à 7 têtes de bœuf : ce sont des points de pénalité.' },
            { icone: '🖐️', titre: '10 cartes chacun', texte: 'Quatre rangées d’une carte sont posées sur la table. Chacun voit sa main sur son téléphone.' },
            { icone: '🏁', titre: 'Le moins de têtes gagne', texte: 'Le but est de ramasser le moins de têtes de bœuf possible.' },
          ],
        },
      ],
    },
    {
      id: 'tour', titre: 'Un tour de jeu', icone: '🔁',
      diapos: [
        {
          id: 'tour', type: 'etapes', titre: 'À chaque tour',
          etapes: [
            { titre: 'Choisir en secret', texte: 'Tous les joueurs choisissent une carte en même temps. Tu as 30 secondes par défaut ; les retardataires jouent une carte prudente.' },
            { titre: 'Révélation', texte: 'Quand tout le monde a choisi, les cartes sont révélées et posées par ordre croissant.' },
            { titre: 'Poser', texte: 'Une carte se pose à la suite de la rangée dont la dernière carte est la plus proche en dessous de la sienne.' },
            { titre: 'La sixième carte', texte: 'Celui qui pose la 6e carte d’une rangée ramasse les 5 premières (leurs têtes de bœuf comptent) ; sa carte devient la première de la rangée.' },
            { titre: 'Carte trop petite', texte: 'Si ta carte est plus petite que la dernière de toutes les rangées, tu ramasses la rangée de ton choix et ta carte la remplace.' },
          ],
        },
        {
          id: 'tetes', type: 'tableau', titre: 'Les têtes de bœuf', colonnes: ['Carte', 'Têtes de bœuf'],
          lignes: [['55', '7'], ['Multiples de 11 (11, 22, 33…)', '5'], ['Multiples de 10', '3'], ['Multiples de 5 (sauf 10 et 55)', '2'], ['Toutes les autres', '1']],
          legende: 'À la console, chaque rangée affiche son total de têtes de bœuf : mieux vaut savoir ce que l’on risque de ramasser.',
        },
      ],
    },
    {
      id: 'fin', titre: 'Fin de manche et de partie', icone: '🏆',
      diapos: [
        {
          id: 'manche', type: 'texte', titre: 'Les manches',
          points: [
            { icone: '🔟', titre: 'Dix tours', texte: 'Quand les 10 cartes ont été jouées, la manche est finie : chacun compte les têtes de bœuf ramassées.' },
            { icone: '➕', titre: 'On additionne', texte: 'Les totaux s’additionnent de manche en manche. La partie s’arrête à la fin de la manche où un joueur atteint 66 têtes (réglable de 20 à 200).' },
            { icone: '🥇', titre: 'Le gagnant', texte: 'Le plus petit total gagne. Un mode « une manche » désigne le moins de têtes sur dix tours.' },
          ],
        },
      ],
    },
  ],
};
