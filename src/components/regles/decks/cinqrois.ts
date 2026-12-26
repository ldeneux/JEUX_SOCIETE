import type { Diaporama } from '../types';

/** Règle du jeu : LES 5 ROIS (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/cinqrois). Source du chapitre de tourdesas.ts. */
const VALEUR = ['3', '4', '5', '6', '7', '8', '9', '10', 'valets', 'dames', 'rois'];
export const cinqrois: Diaporama = {
  jeu: 'cinqrois',
  titre: 'Les 5 Rois',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#c9a227',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=cinqrois' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'Les 5 Rois', image: '/cartes/fond.webp', accroche: 'Un rami à cinq couleurs : rangez toute votre main en brelans et en suites, et gardez le plus petit total.', puces: ['2 à 7 joueurs', '11 manches', 'Des jokers qui changent à chaque manche'] },
        {
          id: 'principe', type: 'texte', titre: 'Le principe',
          points: [
            { icone: '🃏', titre: 'Ranger sa main', texte: 'À ton tour, tu prends une carte puis tu en défausses une, pour former des brelans (3 cartes ou plus de même valeur) et des suites (3 cartes ou plus qui se suivent dans la même couleur).' },
            { icone: '👑', titre: 'Se coucher', texte: 'Quand toutes tes cartes sont rangées, tu te couches : les autres jouent un dernier tour, puis chacun compte les points des cartes qu’il n’a pas pu ranger.' },
            { icone: '🏁', titre: 'Le plus petit total gagne', texte: 'Après la dernière manche, le joueur qui a le moins de points l’emporte.' },
          ],
        },
      ],
    },
    {
      id: 'cartes', titre: 'Les cartes', icone: '🎴',
      diapos: [
        {
          id: 'cartes', type: 'grille', titre: '116 cartes', colonnes: 2,
          items: [
            { icone: '⭐', titre: 'Cinq couleurs', texte: 'Étoile, pique, trèfle, cœur et carreau, du 3 au roi (valet, dame, roi), en deux exemplaires.' },
            { icone: '🃏', titre: 'Six jokers', texte: 'Un joker remplace n’importe quelle carte.' },
            { icone: '✨', titre: 'Une valeur sauvage par manche', texte: 'À la manche 1, les 3 sont des jokers ; à la manche 2, les 4… jusqu’aux rois à la manche 11. Cartes entourées de bleu sur ton écran.' },
            { icone: '🔗', titre: 'Brelans et suites', texte: 'Une suite ne revient pas du roi au 3. Une même carte ne sert qu’à une seule combinaison.' },
          ],
        },
        {
          id: 'points', type: 'tableau', titre: 'Points des cartes restantes', colonnes: ['Carte', 'Points'],
          lignes: [['3 à 10', 'leur valeur'], ['Valet', '11'], ['Dame', '12'], ['Roi', '13'], ['Valeur sauvage de la manche', '20'], ['Joker', '50']],
          legende: 'Les cartes rangées en brelans et en suites ne comptent pas.',
        },
      ],
    },
    {
      id: 'tour', titre: 'Un tour', icone: '🔁',
      diapos: [
        {
          id: 'tour', type: 'etapes', titre: 'Déroulement',
          etapes: [
            { titre: 'Prendre une carte', texte: 'La pioche (carte cachée) ou la carte du dessus de la défausse.' },
            { titre: 'Défausser', texte: 'Tu rejettes une carte. Tu ne peux pas rejeter celle que tu viens de prendre dans la défausse.' },
            { titre: 'Se coucher', texte: 'Si, après ta défausse, toutes tes cartes sont rangées, tu peux te coucher : bouton « Me coucher ».' },
            { titre: 'Dernier tour', texte: 'Quand quelqu’un se couche, chacun des autres joue encore un tour, puis la manche s’arrête.' },
            { titre: 'Temps limité', texte: 'Tu as 60 secondes par défaut ; sinon la pioche est tirée et la carte la moins utile est défaussée.' },
          ],
        },
        {
          id: 'rangement', type: 'texte', titre: 'Ton écran',
          points: [
            { icone: '🟩', titre: 'Le jeu range pour toi', texte: 'Tes cartes sont regroupées par combinaisons (cadre vert) ; les cartes isolées sont à part. C’est toujours le meilleur rangement possible.' },
            { icone: '🔢', titre: 'Points si la manche s’arrêtait', texte: 'Un compteur te montre ce que tu marquerais maintenant, en défaussant ta meilleure carte.' },
            { icone: '👑', titre: 'Me coucher', texte: 'Le bouton s’active quand la carte choisie te permet de tout ranger.' },
          ],
        },
      ],
    },
    {
      id: 'manches', titre: 'Les manches', icone: '🔢',
      diapos: [
        {
          id: 'manches', type: 'tableau', titre: '11 manches', colonnes: ['Manche', 'Cartes en main', 'Jokers de la manche'],
          lignes: VALEUR.map((v, i) => [String(i + 1), String(i + 3), `les ${v}`]),
          legende: 'Partie courte : les 6 premières manches. Les jokers du paquet sont toujours sauvages.',
        },
      ],
    },
  ],
};
