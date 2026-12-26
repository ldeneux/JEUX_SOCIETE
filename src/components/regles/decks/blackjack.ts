import type { Diaporama } from '../types';

/** Règle du jeu : BLACKJACK (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/blackjack). Source du chapitre de tourdesas.ts. */
export const blackjack: Diaporama = {
  jeu: 'blackjack',
  titre: 'Blackjack',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#2f8f5b',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=blackjack' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'Blackjack', image: '/cartes/fond.webp', accroche: 'Approchez 21 sans le dépasser et battez le croupier.', puces: ['1 à 7 joueurs', 'Jetons virtuels', 'La console est le croupier'] },
        {
          id: 'principe', type: 'texte', titre: 'Le principe',
          points: [
            { icone: '🎰', titre: 'Chacun contre le croupier', texte: 'Tu joues seul contre le croupier (la console), pas contre les autres joueurs. Les jetons sont virtuels : jamais d’argent réel.' },
            { icone: '🃏', titre: 'Approcher 21', texte: 'Plus ton total est proche de 21 que celui du croupier, sans le dépasser, plus tu gagnes. Au-dessus de 21, tu perds ta mise.' },
            { icone: '🏁', titre: 'Le plus de jetons gagne', texte: 'La partie dure un nombre de mains choisi (10 par défaut). Celui qui a le plus de jetons à la fin l’emporte.' },
          ],
        },
      ],
    },
    {
      id: 'cartes', titre: 'Les cartes', icone: '🎴',
      diapos: [
        {
          id: 'valeurs', type: 'tableau', titre: 'Valeur des cartes', colonnes: ['Carte', 'Valeur'],
          lignes: [['2 à 10', 'leur valeur'], ['Valet, dame, roi', '10'], ['As', '11, ou 1 si 11 ferait dépasser 21']],
          legende: 'Le sabot contient 6 jeux de 52 cartes, mélangés à nouveau quand il en reste peu.',
        },
      ],
    },
    {
      id: 'main', titre: 'Une main', icone: '🔁',
      diapos: [
        {
          id: 'main', type: 'etapes', titre: 'Déroulement',
          etapes: [
            { titre: 'Miser', texte: 'Chacun place sa mise (multiple de 5, au moins la mise minimale, 10 par défaut). Sans réponse, la mise de la main précédente est reprise.' },
            { titre: 'Distribution', texte: 'Chaque joueur reçoit 2 cartes visibles. Le croupier en reçoit 2, dont une cachée.' },
            { titre: 'À ton tour', texte: 'Tirer une carte, rester, ou doubler : une seule carte de plus et ta mise est doublée (avec tes 2 premières cartes seulement). Atteindre 21 t’arrête tout seul.' },
            { titre: 'Le croupier', texte: 'Il retourne sa carte et tire jusqu’à 17 ; il reste sur tous les 17.' },
            { titre: 'Résultat', texte: 'Les mises sont réglées, puis la main suivante commence.' },
          ],
        },
        {
          id: 'paiements', type: 'tableau', titre: 'Paiements', colonnes: ['Situation', 'Résultat'],
          lignes: [['Tu bats le croupier (ou il dépasse 21)', 'tu gagnes ta mise'], ['Blackjack (as + 10, figure, en 2 cartes)', 'tu gagnes 3 contre 2'], ['Même total que le croupier', 'ta mise est rendue'], ['Tu dépasses 21', 'ta mise est perdue'], ['Le croupier a un Blackjack', 'la main s’arrête tout de suite : égalité si tu en as un, sinon mise perdue']],
          legende: 'Pas de split ni d’assurance dans cette version. Un joueur qui n’a plus de quoi payer la mise minimale quitte la partie.',
        },
      ],
    },
  ],
};
