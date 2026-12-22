import type { Diaporama } from '../types';

/** Règle du jeu : UNO (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/uno). */
export const uno: Diaporama = {
  jeu: 'uno',
  titre: 'UNO',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#e85d4a',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=uno' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '🎯',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'UNO', image: '/cartes/fond.webp', accroche: 'Débarrassez-vous de toutes vos cartes… et n’oubliez pas d’annoncer UNO !', puces: ['2 à 8 joueurs', '≈ 20 minutes', 'Une manche ou parties à points', 'Joueurs IA acceptés'] },
        {
          id: 'miseenplace', type: 'texte', titre: 'Mise en place',
          points: [
            { icone: '🃏', titre: '7 cartes chacun', texte: 'Réglable de 5 à 10. Chacun voit sa main sur son téléphone ; la télé montre la table, jamais une main.' },
            { icone: '▶️', titre: 'Une carte de départ', texte: 'Une carte est retournée sur la défausse. Ce n’est jamais un joker +4.' },
            { icone: '🏁', titre: 'Gagner', texte: 'Le premier qui n’a plus de cartes remporte la manche.' },
          ],
        },
      ],
    },
    {
      id: 'cartes', titre: 'Les cartes', icone: '🎴',
      diapos: [
        {
          id: 'speciales', type: 'grille', titre: 'Les cartes spéciales', colonnes: 3,
          items: [
            { icone: '🔢', titre: 'Chiffres 0 à 9', texte: 'Quatre couleurs : rouge, jaune, vert, bleu.' },
            { icone: '⛔', titre: 'Passe', texte: 'Le joueur suivant passe son tour.' },
            { icone: '🔄', titre: 'Inversion', texte: 'Le sens du jeu s’inverse. À deux joueurs, tu rejoues.' },
            { icone: '➕', titre: '+2', texte: 'Le suivant pioche 2 cartes et passe son tour.' },
            { icone: '🌈', titre: 'Joker', texte: 'Tu choisis la couleur. Jouable à tout moment.' },
            { icone: '💥', titre: 'Joker +4', texte: 'Tu choisis la couleur ; le suivant pioche 4 cartes et passe. Jouable à tout moment, sans défi.' },
          ],
        },
      ],
    },
    {
      id: 'tour', titre: 'Un tour de jeu', icone: '🔁',
      diapos: [
        {
          id: 'tour', type: 'etapes', titre: 'À ton tour',
          etapes: [
            { titre: 'Jouer une carte', texte: 'Même couleur, même chiffre ou même symbole que la carte du dessus de la défausse. Les jokers vont partout.' },
            { titre: 'Sinon, piocher', texte: 'Tu pioches une carte. Si elle peut se jouer, tu peux la jouer tout de suite (elle seule) ; sinon ton tour passe.' },
            { titre: 'Le temps', texte: 'Tu as un temps limité (45 s par défaut). Passé ce délai, tu piocles une carte et ton tour passe.' },
          ],
        },
        {
          id: 'uno', type: 'texte', titre: 'Annonce UNO !',
          paragraphes: [
            'Quand tu joues ton avant-dernière carte, il faut annoncer « UNO ! » avec le bouton prévu.',
            'Si tu oublies et qu’un autre joueur t’attrape avant que le tour suivant ne soit joué, tu pioches 2 cartes. Cette règle se désactive dans les options.',
          ],
        },
      ],
    },
    {
      id: 'points', titre: 'Points et options', icone: '🏆',
      diapos: [
        {
          id: 'points', type: 'tableau', titre: 'Points d’une manche', colonnes: ['Carte restante en main', 'Points'],
          lignes: [['Chiffre 0 à 9', 'valeur du chiffre'], ['Passe, Inversion, +2', '20'], ['Joker, Joker +4', '50']],
          legende: 'Le gagnant marque les points de toutes les cartes restant dans les mains des autres. En parties à points, on s’arrête à l’objectif (500 par défaut).',
        },
        {
          id: 'options', type: 'grille', titre: 'Les options de la table', colonnes: 2,
          items: [
            { icone: '➕', titre: 'Cumul des +2 et +4', texte: 'Désactivé par défaut. Activé, un +2 se répond par un +2 ou un +4, un +4 par un +4 ; la pioche s’additionne.' },
            { icone: '📣', titre: 'UNO obligatoire', texte: 'Activé par défaut : oublier d’annoncer UNO coûte 2 cartes si on se fait attraper.' },
            { icone: '🃏', titre: 'Cartes distribuées', texte: 'De 5 à 10 cartes (7 par défaut).' },
            { icone: '⏱', titre: 'Temps pour jouer', texte: 'De 10 à 180 secondes.' },
          ],
        },
        { id: 'final', type: 'final', titre: 'À vous de jouer !', image: '/cartes/fond.webp', texte: 'Lance une partie depuis la console et rejoins la table avec ton téléphone.' },
      ],
    },
  ],
};
