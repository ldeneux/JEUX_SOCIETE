import type { Diaporama } from '../types';

/** Règle du jeu : TRIVIAL POURSUIT (La Tour des As). Vérifiée contre le moteur (src/lib/jeux/trivial). Source du chapitre de tourdesas.ts. */
export const trivial: Diaporama = {
  jeu: 'trivial',
  titre: 'Trivial Poursuit',
  sousTitre: 'Règle du jeu · La Tour des As',
  accent: '#f0a58f',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=trivial' },
  chapitres: [
    {
      id: 'but', titre: 'Le but', icone: '❓',
      diapos: [
        { id: 'couverture', type: 'couverture', titre: 'Trivial Poursuit', image: '/cartes/fond.webp', accroche: 'Le quiz de la route : une question lue à voix haute, quatre choix, des thèmes pour tous les âges. Zéro malus, que du plaisir de savoir.', puces: ['2 à 8 joueurs', '≈ 25 minutes', 'Questions pour tous les âges', 'Joueurs IA acceptés'] },
        {
          id: 'principe', type: 'texte', titre: 'Le principe',
          points: [
            { icone: '📺', titre: 'La console lit la question', texte: 'Elle affiche et lit à voix haute la question et les quatre choix (active la voix dans la console).' },
            { icone: '📱', titre: 'Tu réponds sur ton téléphone', texte: 'Chacun répond à son tour, en touchant l’un des quatre grands boutons.' },
            { icone: '🕊️', titre: 'Zéro bonus, zéro malus', texte: 'Une mauvaise réponse ne retire rien. On marque seulement quand on a juste.' },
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
            { titre: 'Le thème', texte: 'Quand plusieurs thèmes existent, tu choisis le thème de ta question.' },
            { titre: 'Répondre', texte: 'Tu as 30 secondes par défaut pour toucher ta réponse.' },
            { titre: 'La révélation', texte: 'La console montre la bonne réponse, une courte explication (lue aussi) et une ligne par mauvaise réponse, avec un temps de lecture avant la suite.' },
          ],
        },
        {
          id: 'ages', type: 'grille', titre: 'Des questions à ta portée', colonnes: 3,
          items: [
            { icone: '🧒', titre: 'Enfant', texte: 'Jusqu’à 9 ans.' }, { icone: '🧑‍🎓', titre: 'Préado', texte: '10 à 13 ans.' }, { icone: '🎧', titre: 'Ado', texte: '14 à 17 ans.' },
            { icone: '🎓', titre: 'Jeune adulte', texte: '18 à 24 ans.' }, { icone: '💼', titre: 'Adulte', texte: '25 à 59 ans.' }, { icone: '🌳', titre: 'Senior', texte: '60 ans et plus.' },
          ],
        },
        {
          id: 'modes', type: 'texte', titre: 'Les deux modes',
          points: [
            { icone: '🎯', titre: 'Adapté à chaque joueur', texte: 'Par défaut : chacun choisit sa tranche d’âge sur son téléphone et reçoit des questions à sa portée.' },
            { icone: '👨‍👩‍👧', titre: 'Table commune', texte: 'Mêmes tranches d’âge pour tout le monde, réglables dans les options.' },
            { icone: '🔁', titre: 'Pas de répétition', texte: 'Une question ne revient pas dans la partie tant qu’il en reste dans le thème ; si ta tranche est épuisée, on prend celles des tranches voisines.' },
          ],
        },
      ],
    },
    {
      id: 'victoire', titre: 'Gagner', icone: '🏆',
      diapos: [
        {
          id: 'victoire', type: 'chiffres', titre: 'Valider des thèmes',
          chiffres: [{ valeur: '5', label: 'bonnes réponses pour valider un thème' }, { valeur: '6', label: 'thèmes à valider pour gagner (au plus le nombre de thèmes disponibles)' }],
          paragraphes: ['Ces deux nombres se règlent dans les options. La victoire est vérifiée à la fin du tour de table : le premier à avoir validé tous les thèmes remporte la partie.'],
        },
      ],
    },
  ],
};
