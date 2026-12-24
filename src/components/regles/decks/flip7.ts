import type { Diaporama } from '../types';

/** Règle du jeu : FLIP 7 (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/flip7). Source du chapitre de tourdesas.ts. */
export const flip7: Diaporama = {
  jeu: 'flip7',
  titre: 'Flip 7',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#8452c9',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=flip7' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'Flip 7', image: '/cartes/fond.webp', accroche: 'Piochez… ou arrêtez-vous : un doublon et tout est perdu, sept nombres différents et c’est le jackpot !', puces: ['2 à 8 joueurs', '≈ 25 minutes', 'Pioche ou arrête-toi', 'Joueurs IA acceptés'] },
        {
          id: 'principe', type: 'texte', titre: 'Le principe',
          points: [
            { icone: '🃏', titre: 'Des nombres devant soi', texte: 'À ton tour, tu pioches une carte de plus (elle se pose devant toi, face visible) ou tu t’arrêtes pour marquer tes points.' },
            { icone: '💥', titre: 'Attention au doublon', texte: 'Si tu pioches un nombre que tu as déjà, tu brûles : tu perds toute la manche (0 point).' },
            { icone: '🏁', titre: 'Le premier à 200', texte: 'La partie s’arrête à la fin de la manche où un joueur atteint 200 points (réglable). Le plus haut total gagne.' },
          ],
        },
      ],
    },
    {
      id: 'cartes', titre: 'Les cartes', icone: '🎴',
      diapos: [
        {
          id: 'cartes', type: 'grille', titre: '94 cartes', colonnes: 2,
          items: [
            { icone: '🔢', titre: 'Nombres 0 à 12', texte: 'Il y en a autant d’exemplaires que la valeur (douze 12, onze 11…, un seul 0).' },
            { icone: '✨', titre: 'Modificateurs', texte: '+2, +4, +6, +8, +10 s’ajoutent à tes points ; ×2 double la somme de tes nombres (pas les bonus).' },
            { icone: '❄️', titre: 'Gel', texte: 'Tu choisis un joueur (toi compris) : il s’arrête aussitôt et marque ses points.' },
            { icone: '3️⃣', titre: 'Flip Three', texte: 'Tu choisis un joueur (toi compris) : il pioche 3 cartes d’affilée, et s’arrête dès qu’il brûle.' },
            { icone: '♥️', titre: 'Seconde chance', texte: 'Elle se garde devant soi : au prochain doublon, elle part avec la carte en trop et tu restes en jeu. Une seule à la fois : une deuxième est donnée à un autre joueur.' },
            { icone: '🃏', titre: 'Cartes action en Flip Three', texte: 'Un Gel ou un Flip Three piochés pendant un Flip Three sont résolus après les trois cartes.' },
          ],
        },
      ],
    },
    {
      id: 'manche', titre: 'Une manche', icone: '🔁',
      diapos: [
        {
          id: 'manche', type: 'etapes', titre: 'Déroulement',
          etapes: [
            { titre: 'Distribution', texte: 'Chacun reçoit une carte (les cartes action sont résolues tout de suite).' },
            { titre: 'À ton tour', texte: 'Pioche une carte, ou arrête-toi pour mettre tes points à l’abri. Tu as 30 secondes par défaut (sinon : tu t’arrêtes si tu as déjà des points, sinon tu pioches).' },
            { titre: 'Flip 7 !', texte: 'Réunir 7 nombres différents rapporte 15 points de bonus et arrête immédiatement la manche pour tout le monde.' },
            { titre: 'Fin de manche', texte: 'La manche s’arrête quand tous les joueurs se sont arrêtés ou ont brûlé (ou sur un Flip 7). Les cartes sont défaussées, la pioche est mélangée quand elle est vide.' },
          ],
        },
        {
          id: 'score', type: 'tableau', titre: 'Calcul des points', colonnes: ['Élément', 'Points'],
          lignes: [['Nombres devant toi', 'leur somme'], ['Modificateur ×2', 'double la somme des nombres'], ['Modificateurs +2 à +10', 'ajoutés ensuite'], ['7 nombres différents (Flip 7)', '+15'], ['Joueur brûlé', '0 pour la manche']],
          legende: 'En partie à points, si deux joueurs sont à égalité en tête au-delà de l’objectif, on rejoue une manche. Sur ton téléphone, une jauge te donne le risque de brûler à la prochaine carte.',
        },
      ],
    },
  ],
};
