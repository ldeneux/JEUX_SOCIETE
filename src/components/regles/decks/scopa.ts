import type { Diaporama } from '../types';

/** Règle du jeu : SCOPA (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/scopa). */
export const scopa: Diaporama = {
  jeu: 'scopa',
  titre: 'Scopa',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#d9a521',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=scopa' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'Scopa', image: '/cartes/fond.webp', accroche: 'Prenez les cartes de la table, balayez-la pour faire une scopa et raflez le settebello.', puces: ['2 à 4 joueurs', '≈ 20 minutes', 'Équipes à 4 joueurs', 'Joueurs IA acceptés'] },
        {
          id: 'cartes', type: 'texte', titre: 'Les cartes',
          points: [
            { icone: '🎴', titre: '40 cartes italiennes', texte: 'Quatre couleurs : Deniers, Coupes, Épées, Bâtons. Valeurs de 1 à 7, puis Valet (8), Cavalier (9) et Roi (10).' },
            { icone: '🪙', titre: 'Mise en place', texte: '4 cartes sont posées face visible sur la table (redistribuées s’il y a 3 rois ou plus). Chacun reçoit 3 cartes, à chaque donne.' },
            { icone: '👥', titre: 'À quatre', texte: 'Deux équipes de deux (1er et 3e contre 2e et 4e), ou chacun pour soi si tu le préfères.' },
          ],
        },
      ],
    },
    {
      id: 'tour', titre: 'Un tour de jeu', icone: '🔁',
      diapos: [
        {
          id: 'prises', type: 'etapes', titre: 'Jouer une carte',
          etapes: [
            { titre: 'Même valeur : on prend', texte: 'Si une carte de même valeur est sur la table, tu la prends (obligatoire). Tu ne peux pas prendre une somme à la place.' },
            { titre: 'Sinon, une somme', texte: 'Tu prends une combinaison de cartes de la table dont la somme égale ta carte (ex. avec un 7 : 5 + 2, ou 4 + 2 + 1).' },
            { titre: 'Sinon, on pose', texte: 'Si tu ne peux rien prendre, ta carte reste sur la table. Sur téléphone, touche ta carte puis les cartes à prendre.' },
          ],
        },
        {
          id: 'scopa', type: 'texte', titre: 'La scopa',
          paragraphes: [
            'Vider la table d’un coup, c’est faire une scopa : 1 point. Pas de scopa sur la toute dernière prise de la manche.',
            'Quand toutes les cartes ont été jouées, les cartes qui restent sur la table reviennent à celui qui a pris en dernier.',
          ],
        },
      ],
    },
    {
      id: 'points', titre: 'Les points', icone: '🏆',
      diapos: [
        {
          id: 'decompte', type: 'tableau', titre: 'Chaque manche rapporte jusqu’à 4 points + les scopas', colonnes: ['Point', 'Qui le gagne'],
          lignes: [['Cartes', 'Qui a pris le plus de cartes'], ['Deniers', 'Qui a pris le plus de deniers'], ['Settebello', 'Qui a pris le 7 de deniers'], ['Primiera', 'Meilleur total de la meilleure carte de chaque couleur'], ['Scopa', '1 point chacune']],
          legende: 'Primiera : 7 = 21, 6 = 18, as = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figures = 10 ; il faut avoir pris au moins une carte de chaque couleur. En cas d’égalité sur un point, personne ne le marque.',
        },
        {
          id: 'fin', type: 'texte', titre: 'Fin de partie',
          paragraphes: ['En partie complète, les manches s’enchaînent jusqu’à ce qu’un camp atteigne l’objectif (11 points par défaut) en étant seul en tête. Le mode « une manche » désigne le meilleur score d’une seule manche.', 'Un tour trop long joue le coup prudent à ta place.'],
        },
        { id: 'final', type: 'final', titre: 'À vous de jouer !', image: '/cartes/fond.webp', texte: 'Lance une partie depuis la console et rejoins la table avec ton téléphone.' },
      ],
    },
  ],
};
