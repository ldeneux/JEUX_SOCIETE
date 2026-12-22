import type { Diaporama } from '../types';

/** Règle du jeu : TAROT français (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/tarot). */
export const tarot: Diaporama = {
  jeu: 'tarot',
  titre: 'Tarot français',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#c9a227',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=tarot' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'Tarot français', image: '/cartes/fond.webp', accroche: 'Enchérissez, prenez le chien et réalisez votre contrat contre la défense.', puces: ['3, 4 ou 5 joueurs', '78 cartes', 'Enchères, chien, poignées', 'Joueurs IA acceptés'] },
        {
          id: 'principe', type: 'texte', titre: 'Le principe',
          points: [
            { icone: '🃏', titre: '78 cartes', texte: '56 cartes de couleur, 21 atouts et l’Excuse. Chacun voit sa main sur son téléphone.' },
            { icone: '🗡️', titre: 'Preneur contre défense', texte: 'Un joueur « prend » et joue seul contre les autres (à 5, avec un partenaire secret).' },
            { icone: '📦', titre: 'Le chien', texte: 'Quelques cartes sont mises de côté : 6 à 3 ou 4 joueurs, 3 à 5 joueurs (donnes de 24+6, 18+6 ou 15+3).' },
          ],
        },
      ],
    },
    {
      id: 'encheres', titre: 'Les enchères', icone: '📣',
      diapos: [
        {
          id: 'encheres', type: 'tableau', titre: 'Les contrats', colonnes: ['Contrat', 'Le chien', 'Multiplicateur'],
          lignes: [['Prise', 'Montré à tous ; le preneur écarte autant de cartes', '× 1'], ['Garde', 'Montré à tous ; le preneur écarte', '× 2'], ['Garde sans le chien', 'Reste caché, compte pour le preneur', '× 4'], ['Garde contre le chien', 'Reste caché, compte pour la défense', '× 6']],
          legende: 'Une parole chacun : on passe ou on surenchérit. Si tout le monde passe, la donne est redistribuée. L’écart ne contient ni roi ni bout ; des atouts seulement faute de couleurs, et alors ils sont montrés.',
        },
        {
          id: 'cinq', type: 'texte', titre: 'À cinq joueurs',
          paragraphes: ['Le preneur appelle un roi avant de voir le chien. Le porteur de ce roi est son partenaire secret, révélé quand le roi est joué. Si le roi est chez le preneur ou dans le chien, il joue seul.'],
        },
      ],
    },
    {
      id: 'jeu', titre: 'Le jeu de la carte', icone: '🔁',
      diapos: [
        {
          id: 'regles', type: 'grille', titre: 'À chaque pli', colonnes: 2,
          items: [
            { icone: '🎴', titre: 'Fournir', texte: 'Il faut jouer la couleur demandée.' },
            { icone: '✂️', titre: 'Couper', texte: 'Sans la couleur, il faut couper avec un atout.' },
            { icone: '⬆️', titre: 'Monter', texte: 'Il faut surmonter le meilleur atout déjà joué si on le peut.' },
            { icone: '🃏', titre: 'L’Excuse', texte: 'Se joue à tout moment, ne gagne jamais le pli et reste à son camp contre une carte d’un demi-point.' },
          ],
        },
        {
          id: 'bonus', type: 'texte', titre: 'Poignées et bonus',
          points: [
            { icone: '🤲', titre: 'Poignées', texte: 'Simple, double ou triple, annoncées avant sa première carte ; tous les atouts sont montrés.' },
            { icone: '1️⃣', titre: 'Petit au bout', texte: 'Le petit (atout 1) gagnant le dernier pli rapporte un bonus.' },
            { icone: '👑', titre: 'Chelem', texte: 'Un chelem non annoncé (tous les plis) vaut +200. Le chelem annoncé n’est pas géré.' },
          ],
        },
      ],
    },
    {
      id: 'decompte', titre: 'Le décompte', icone: '🧮',
      diapos: [
        {
          id: 'bouts', type: 'tableau', titre: 'Points à atteindre', colonnes: ['Bouts du preneur', 'Contrat'], lignes: [['0 bout', '56 points'], ['1 bout', '51 points'], ['2 bouts', '41 points'], ['3 bouts', '36 points']],
          legende: 'Les bouts sont le petit, le 21 et l’Excuse. Score de la donne : (25 + écart + petit au bout) × le multiplicateur du contrat, plus poignées et chelem. Le preneur compte ×3 à 4 joueurs, ×2 à 3 joueurs ; à 5, ×2 avec son partenaire ×1, ou ×4 seul ; chaque défenseur ×1. Le jeu est à somme nulle.',
        },
        { id: 'final', type: 'final', titre: 'À vous de jouer !', image: '/cartes/fond.webp', texte: 'Lance une partie depuis la console et rejoins la table avec ton téléphone.' },
      ],
    },
  ],
};
