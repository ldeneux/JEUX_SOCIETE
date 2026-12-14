import type { Diaporama } from '../types';
import { CHIFFRES as C, NAVIRES } from './bataille-donnees';

/**
 * Règle du jeu : BATAILLE NAVALE : À LA CONQUÊTE DES ARCHIPELS.
 * Source : docs/bataille-navale/REGLES.md, vérifiée contre le moteur (src/lib/jeux/bataille/regles.ts et parametres.ts).
 */
export const bataille: Diaporama = {
  jeu: 'bataille',
  titre: 'Bataille navale : À la conquête des archipels',
  sousTitre: 'Règle du jeu',
  accent: '#5fc4e8',
  fond: '/bataille/fond.webp',
  cta: { label: 'Jouer', href: '/console' },
  chapitres: [
    {
      id: 'histoire', titre: 'L’histoire', icone: '🌊',
      diapos: [
        {
          id: 'couverture', type: 'couverture', titre: 'Bataille navale : À la conquête des archipels',
          image: '/bataille/fond.webp',
          accroche: 'La guerre pour les routes maritimes commence. Chaque île compte, chaque tir décide.',
          puces: ['2 à 6 joueurs', `≈ ${C.dureePartieMinutes} minutes`, '3 modes de jeu', 'Semi-temps réel', 'Joueurs IA acceptés'],
        },
        {
          id: 'histoire', type: 'texte', titre: 'Des mers bien réelles',
          paragraphes: [
            'Chaque bataille se joue sur une vraie mer, découpée d’après les côtes réelles : la Méditerranée pour commencer. Les îles et les détroits ne sont pas du décor : ils bloquent le passage et coupent la vue.',
            'Chacun commande sa flotte depuis son téléphone. La télé affiche le « méga radar » : tous les navires démasqués, les tirs et les scores, jamais ceux qui se cachent.',
          ],
          citation: 'Chaque île compte, chaque tir décide.',
          image: '/bataille/fond.webp', imageCote: 'droite', imageAlt: 'Un archipel tropical et une flotte en mer',
        },
      ],
    },
    {
      id: 'flotte', titre: 'Ta flotte', icone: '⚓',
      diapos: [
        {
          id: 'navires', type: 'tableau', titre: 'Les navires (4 par joueur en flotte standard)',
          colonnes: ['Navire', 'PV', 'Allure (cases/s)', 'Torpilles', 'Dégâts', 'Points si coulé', 'Rôle'],
          lignes: NAVIRES.map((n) => [n.nom, String(n.pv), String(n.allure).replace('.', ','), String(n.torpilles), String(n.degats), String(n.points), n.role]),
          legende: 'Valeurs de départ : elles sont réglées au fil des parties.',
        },
        {
          id: 'gros-petits', type: 'grille', titre: 'Les gros et les petits', colonnes: 2,
          items: [
            { icone: '🛡️', titre: 'Les gros', texte: 'Peu de torpilles, très puissantes. Lents, mais ils encaissent.' },
            { icone: '⚡', titre: 'Les petits', texte: 'Plus de torpilles, plus faibles. Rapides, mais une seule torpille ôte une grosse part de leur barre de vie.' },
            { icone: '❤️', titre: 'Barres de vie', texte: 'Chaque navire porte sa jauge, qui change de couleur au fil des dégâts. Une même torpille pèse plus lourd sur un petit navire.' },
            { icone: '📡', titre: 'Le Soutien', texte: 'Le seul à avoir un sonar et à pouvoir ravitailler : une cible prioritaire pour l’adversaire.' },
          ],
        },
      ],
    },
    {
      id: 'ordres', titre: 'Donner des ordres', icone: '🎯',
      diapos: [
        {
          id: 'ordres', type: 'etapes', titre: 'Un ordre, un engagement',
          chapeau: 'Après un ordre, le navire est occupé : impossible de changer d’avis pour esquiver.',
          etapes: [
            { titre: 'Déplacer', badge: `${C.verrouDeplacement} s`, texte: `Touchez la mer : le point choisi fixe le cap et l’allure. Le navire parcourt cette distance en ${C.verrouDeplacement} s et reste bloqué jusque-là. Il s’arrête net sur une côte.` },
            { titre: 'Tirer', badge: `${C.verrouTir} s`, texte: `Une torpille file en ligne droite sur ${C.porteeTorpille} cases. Plus la cible est loin, moins le tir est précis. Le tireur est bloqué ${C.verrouTir} s et démasqué ${C.exposition} s.` },
            { titre: 'Réparer', badge: `${C.reparationPctParSeconde} %/s`, texte: 'Le navire regagne 1 % de ses points de vie par seconde, mais ne bouge plus, ne tire plus, et reste visible de tous. Un coup interrompt la réparation.' },
            { titre: 'Sonar (Soutien)', badge: `${C.sonarRayon} cases`, texte: 'Révèle les navires cachés dans un rayon de 20 cases pendant quelques secondes, mais signale le Soutien à tout le monde.' },
            { titre: 'Ravitailler (Soutien)', badge: `${C.ravitaillementDuree} s`, texte: `À moins de ${C.ravitaillementDistance} cases d’un allié à l’arrêt, ${C.ravitaillementDuree} s sans bouger : il récupère la moitié de son stock. ${C.ravitaillementMax} ravitaillements par navire au maximum.` },
          ],
        },
      ],
    },
    {
      id: 'radar', titre: 'Voir sans être vu', icone: '📡',
      diapos: [
        {
          id: 'detection', type: 'texte', titre: 'Démasqué ou furtif',
          points: [
            { icone: '🔦', titre: `Démasqué ${C.exposition} s`, texte: `Un navire qui bouge, tire, répare ou ravitaille est visible de tous pendant ${C.exposition} s, où qu’il soit.` },
            { icone: '🌫️', titre: 'Furtif à l’arrêt', texte: 'Un navire immobile disparaît des écrans adverses.' },
            { icone: '👁️', titre: 'Vue de proximité', texte: `Chaque navire repère les furtifs à moins de ${C.vueProximite} cases, tant qu’aucune côte ne coupe la vue.` },
            { icone: '📡', titre: 'Sonar', texte: `Le sonar du Soutien révèle les furtifs jusqu’à ${C.sonarRayon} cases.` },
          ],
        },
        {
          id: 'bouger', type: 'chiffres', titre: 'Il faut bouger',
          chiffres: [{ valeur: `${C.obligationBouger} s`, label: 'sans ordre de déplacement = −1 point' }],
          paragraphes: ['Au moins un de vos navires doit recevoir un ordre de déplacement toutes les 60 s. Vous choisissez lequel vous exposez : les parties de « campeurs » coûtent des points.'],
        },
      ],
    },
    {
      id: 'modes', titre: 'Les modes de jeu', icone: '🤝',
      diapos: [
        {
          id: 'modes', type: 'grille', titre: 'Trois façons de jouer', colonnes: 3,
          items: [
            { icone: '🏴', titre: 'Équipe classique', texte: 'Équipes de 2 ou 3, tirées au hasard, connues dès le départ. Les équipiers démarrent groupés ; la console complète avec des IA.' },
            { icone: '⚔️', titre: 'Individuel', texte: 'Chacun pour soi, de 2 à 6 : tous les navires des autres sont des cibles.' },
            { icone: '🕵️', titre: 'Découverte', texte: `Des équipes secrètes. Deux alliés qui restent à moins de ${C.reconnaissanceDistance} cases pendant ${C.reconnaissanceDuree} s se reconnaissent. Gare aux tirs alliés.` },
          ],
        },
      ],
    },
    {
      id: 'victoire', titre: 'Gagner la partie', icone: '🏆',
      diapos: [
        {
          id: 'points', type: 'tableau', titre: 'Les points',
          colonnes: ['Événement', 'Points'],
          lignes: [
            ['Couler un Éclaireur', '+1'],
            ['Couler une Frégate ou un Soutien', '+2'],
            ['Couler un Cuirassé', '+3'],
            ['Couler un allié (tir allié)', 'perd la valeur du navire'],
            [`Ne bouger aucun navire pendant ${C.obligationBouger} s`, '−1'],
          ],
        },
        {
          id: 'fin', type: 'texte', titre: 'Fin de la bataille',
          paragraphes: [
            `La partie dure ${C.dureePartieMinutes} minutes par défaut, ou s’arrête quand il ne reste plus qu’un joueur (ou une équipe) à flot.`,
            'Le plus de points l’emporte. En cas d’égalité : le plus de navires encore à flot, puis le plus de points de vie. En équipe, les points s’additionnent.',
          ],
        },
        { id: 'final', type: 'final', titre: 'À vos postes', image: '/bataille/fond.webp', texte: 'Chaque île compte, chaque tir décide.' },
      ],
    },
  ],
};
