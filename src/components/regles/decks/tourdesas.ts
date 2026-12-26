import type { Diaporama, Diapo } from '../types';
import { blackjack } from './blackjack';
import { cinqrois } from './cinqrois';
import { poker } from './poker';
import { flip7 } from './flip7';
import { scopa } from './scopa';
import { sixquiprend } from './sixquiprend';
import { skyjo } from './skyjo';
import { tarot } from './tarot';
import { trivial } from './trivial';
import { uno } from './uno';

/**
 * UNE SEULE règle du jeu pour toute La Tour des As : une introduction, puis UN CHAPITRE PAR JEU, puis la fin.
 * Chaque chapitre est construit à partir du diaporama du jeu (uno.ts, poker.ts…) : ces fichiers sont les sources, non enregistrés dans decks/index.ts.
 * Ajouter un jeu : créer decks/<jeu>.ts, l'ajouter à `JEUX` ci-dessous (et son icône), puis l'ouvrir par `diapoInitiale="<jeu>-couverture"`.
 */
const JEUX: { deck: Diaporama; icone: string }[] = [
  { deck: uno, icone: '🟥' },
  { deck: poker, icone: '♠️' },
  { deck: skyjo, icone: '🔢' },
  { deck: tarot, icone: '🃏' },
  { deck: scopa, icone: '🪙' },
  { deck: sixquiprend, icone: '🐂' },
  { deck: flip7, icone: '🔄' },
  { deck: trivial, icone: '❓' },
  { deck: cinqrois, icone: '👑' },
  { deck: blackjack, icone: '♣️' },
];

const chapitreDe = ({ deck, icone }: { deck: Diaporama; icone: string }) => ({
  id: deck.jeu,
  titre: deck.titre,
  icone,
  // toutes les diapositives du jeu, sans sa diapo finale (il n'y en a qu'une, à la fin de la règle) ; ids préfixés pour rester uniques
  diapos: deck.chapitres.flatMap((c) => c.diapos).filter((d) => d.type !== 'final').map((d): Diapo => ({ ...d, id: `${deck.jeu}-${d.id}` })),
});

export const tourdesas: Diaporama = {
  jeu: 'tourdesas',
  titre: 'La Tour des As',
  sousTitre: 'Règle du jeu',
  accent: '#d9b256',
  fond: '/cartes/fond.webp',
  cta: { label: 'Jouer', href: '/console?jeu=uno' },
  chapitres: [
    {
      id: 'intro', titre: 'La Tour des As', icone: '🎰',
      diapos: [
        {
          id: 'couverture', type: 'couverture', titre: 'La Tour des As', image: '/cartes/fond.webp',
          accroche: 'Tous les classiques réunis pour toute la famille : la table de casino à la maison.',
          puces: ['UNO', 'Poker Texas Hold’em', 'Skyjo', 'Tarot', 'Scopa', '6 qui prend !', 'Flip 7', 'Trivial Poursuit', 'Les 5 Rois', 'Blackjack'],
        },
        {
          id: 'table', type: 'etapes', titre: 'Comment on joue',
          etapes: [
            { titre: 'Une console au centre', texte: 'Sur la télé ou l’ordinateur, crée la table : choisis le jeu, le mode et le nombre de joueurs IA.' },
            { titre: 'Un téléphone par joueur', texte: 'Chacun rejoint la table avec le code ou le QR code et voit sa main (ou ses réponses) sur son téléphone.' },
            { titre: 'Jamais une main à la télé', texte: 'La console montre la table, les piles et les scores : les cartes de chacun restent secrètes.' },
            { titre: 'Les IA complètent la table', texte: 'Pas assez de monde ? Ajoute des joueurs IA, ils jouent à leur tour.' },
          ],
        },
        {
          id: 'jeux', type: 'grille', titre: 'Les jeux de la table', colonnes: 3,
          items: [
            { icone: '🟥', titre: 'UNO', texte: 'Défaussez toutes vos cartes et annoncez UNO.' },
            { icone: '♠️', titre: 'Poker', texte: 'Texas Hold’em : blinds, relances, tapis.' },
            { icone: '🔢', titre: 'Skyjo', texte: 'Gardez le plus petit total de points.' },
            { icone: '🃏', titre: 'Tarot', texte: 'Enchères, chien, preneur contre défense.' },
            { icone: '🪙', titre: 'Scopa', texte: 'Prenez les cartes de la table, faites une scopa.' },
            { icone: '🐂', titre: '6 qui prend !', texte: 'Choix secrets, évitez la sixième carte.' },
            { icone: '🔄', titre: 'Flip 7', texte: 'Piochez ou arrêtez-vous : gare au doublon.' },
            { icone: '❓', titre: 'Trivial Poursuit', texte: 'Quiz familial lu à voix haute.' },
            { icone: '👑', titre: 'Les 5 Rois', texte: 'Rami à cinq couleurs : rangez toute votre main.' },
            { icone: '♣️', titre: 'Blackjack', texte: 'Approchez 21 et battez le croupier.' },
          ],
        },
      ],
    },
    ...JEUX.map(chapitreDe),
    {
      id: 'fin', titre: 'À vous de jouer', icone: '🎲',
      diapos: [{ id: 'final', type: 'final', titre: 'À vous de jouer !', image: '/cartes/fond.webp', texte: 'Lance une partie depuis la console, choisis ton jeu dans le menu La Tour des As et rejoins la table avec ton téléphone.' }],
    },
  ],
};
