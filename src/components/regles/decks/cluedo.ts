import type { Diaporama } from '../types';
import { ARTEFACTS, LIAISONS, LIEUX_PRINCIPAUX, MOBILES, OBJETS, PERSOS, POINTS, SITES_SECONDAIRES, TEMOINS } from './cluedo-donnees';

const COURT: Record<string, string> = {
  'Bibliothèque d’Alexandrie': 'Alexandrie', 'Moaï de l’île de Pâques': 'Moaï', 'Statue de la Liberté': 'Liberté', 'Pyramides de Gizeh': 'Gizeh',
  'Colisée de Rome': 'Colisée', 'Opéra de Sydney': 'Opéra', 'Torii de Miyajima': 'Miyajima', 'Grande Muraille': 'Muraille',
};
const POINTS_COURTS = POINTS.map((p) => ({ ...p, nom: COURT[p.nom] ?? p.nom }));
const par = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, (i + 1) * n));

/**
 * Règle du jeu : CLUEDO : LES ARCHIVES DU TEMPS.
 * Source : docs/archives-du-temps/REGLES.md (version jouable) vérifiée contre le code du moteur (archives/regles.ts).
 */
export const cluedo: Diaporama = {
  jeu: 'cluedo',
  titre: 'Cluedo : Les Archives du Temps',
  sousTitre: 'Règle du jeu',
  accent: '#e2b44f',
  fond: '/archives/fond.webp',
  cta: { label: 'Mener l’enquête', href: '/console' },
  chapitres: [
    {
      id: 'histoire', titre: 'L’histoire', icone: '📜',
      diapos: [
        {
          id: 'couverture', type: 'couverture', titre: 'Cluedo : Les Archives du Temps',
          image: '/archives/fond.webp',
          accroche: 'Un artefact a disparu des Archives du Temps. Qui l’a pris, où, et pourquoi ?',
          puces: ['2 à 6 joueurs', 'Une enquête différente à chaque partie', '3 modes de jeu', 'Joueurs IA acceptés'],
        },
        {
          id: 'histoire', type: 'texte', titre: 'Une anomalie dans le temps',
          paragraphes: [
            'Depuis des siècles, les Archives du Temps protègent des artefacts capables de modifier l’Histoire.',
            'Une anomalie temporelle vient d’être détectée : quelqu’un utilise un artefact majeur pour altérer le cours des événements, et l’un d’eux a disparu.',
            'Vous êtes des enquêteurs lancés sur la carte du monde, de la Tour Eiffel à l’Atlantide. Le Sablier des Archives s’écoule : quand son dernier grain tombera, il sera trop tard.',
          ],
          citation: 'Chaque partie raconte une nouvelle enquête.',
          image: '/archives/sablier.webp', imageCote: 'droite', imageAlt: 'Le Sablier des Archives',
        },
        {
          id: 'affaire', type: 'grille', titre: 'Quatre inconnues à résoudre', colonnes: 4,
          chapeau: 'À chaque partie, une solution cachée est tirée au hasard.',
          items: [
            { icone: '🕵️', titre: 'Un suspect', texte: 'Qui a pris l’artefact ? 14 suspects possibles.' },
            { icone: '🏺', titre: 'Un artefact', texte: 'Lequel a disparu ? 14 artefacts possibles.' },
            { icone: '🏛️', titre: 'Un lieu', texte: 'Où se cache-t-il ? 12 lieux principaux.' },
            { icone: '🎭', titre: 'Un mobile', texte: 'Pourquoi ce vol ? 14 mobiles possibles.' },
          ],
        },
      ],
    },
    {
      id: 'but', titre: 'But du jeu', icone: '🎯',
      diapos: [
        {
          id: 'cartes', type: 'chiffres', titre: '54 cartes, 4 secrets',
          chiffres: [
            { valeur: '14', label: 'suspects' }, { valeur: '14', label: 'artefacts' },
            { valeur: '12', label: 'lieux' }, { valeur: '14', label: 'mobiles' },
          ],
          paragraphes: [
            'Quatre cartes, une de chaque famille, sont tirées au hasard et mises de côté : c’est la solution.',
            'Les 50 autres cartes sont distribuées aux joueurs. Chaque carte que vous détenez est une carte innocente : elle ne peut pas faire partie de la solution.',
          ],
        },
        {
          id: 'victoire', type: 'grille', titre: 'Gagner, ou être écarté', colonnes: 3,
          items: [
            { icone: '🏆', titre: 'Victoire', texte: 'Le premier qui accuse juste (suspect, artefact, lieu et mobile) gagne la partie.' },
            { icone: '❌', titre: 'Accusation fausse', texte: 'Une seule chance : tu es écarté. Tu continues pourtant à réfuter les hypothèses avec tes cartes.' },
            { icone: '⌛', titre: 'Sablier vide', texte: 'À 0 jour, la dernière tentative est obligatoire : quitte ou double.' },
          ],
          chapeau: 'Attention : les 14 suspects sont tous jouables. Tu peux incarner le coupable sans le savoir, et devras alors te dénoncer pour gagner.',
        },
      ],
    },
    {
      id: 'plateau', titre: 'Le plateau', icone: '🗺️',
      diapos: [
        {
          id: 'carte', type: 'carte', titre: 'La carte du monde',
          chapeau: '17 monuments reliés par des routes dont la durée se compte en jours.',
          image: '/archives/fond.webp', largeur: 1672, hauteur: 941, points: POINTS_COURTS, liens: LIAISONS,
          legende: 'Entre deux monuments non reliés, le trajet suit le chemin le plus court (somme des jours). Les sites fermés sont exclus.',
        },
        {
          id: 'principaux-1', type: 'galerie', titre: 'Les 12 lieux principaux (1/2)', colonnes: 3,
          chapeau: 'Sur un lieu principal, on peut formuler des hypothèses.',
          items: LIEUX_PRINCIPAUX.slice(0, 6),
        },
        {
          id: 'principaux-2', type: 'galerie', titre: 'Les 12 lieux principaux (2/2)', colonnes: 3,
          items: LIEUX_PRINCIPAUX.slice(6, 12).map((l) => l.nom === 'Atlantide'
            ? { ...l, texte: 'Verrouillée au départ : elle s’ouvre dès que tu découvres une relique.' } : l),
        },
        {
          id: 'secondaires', type: 'galerie', titre: 'Les 5 sites secondaires', colonnes: 5,
          chapeau: 'Ici, on ne consulte que le témoin du lieu. Chaque enquêteur démarre sur l’un d’eux, qui devient son camp de base.',
          items: SITES_SECONDAIRES,
        },
      ],
    },
    {
      id: 'enqueteurs', titre: 'Les enquêteurs', icone: '🕵️',
      diapos: [
        {
          id: 'presentation', type: 'texte', titre: '14 enquêteurs, 14 pouvoirs',
          paragraphes: [
            'Chaque joueur incarne un enquêteur dont le pouvoir change sa façon de jouer : déplacements, témoignages, indices de départ…',
            'Les 14 suspects sont tous jouables. Les pouvoirs ponctuels ne servent qu’une seule fois par partie : choisis le bon moment.',
          ],
          points: [
            { icone: '🧭', texte: 'Explorer, cartographier, remonter le temps.' },
            { icone: '🗣️', texte: 'Faire parler les témoins plus vite ou plus fort.' },
            { icone: '🎁', texte: 'Partir avec une longueur d’avance : une carte innocente ou un objet.' },
          ],
        },
        ...par(PERSOS, 7).map((items, i) => ({
          id: `persos-${i + 1}`, type: 'galerie' as const, titre: `Les enquêteurs (${i + 1}/2)`, colonnes: 4 as const, items,
        })),
      ],
    },
    {
      id: 'cartes', titre: 'Les cartes', icone: '🃏',
      diapos: [
        {
          id: 'familles', type: 'grille', titre: 'Les quatre familles de cartes', colonnes: 4,
          items: [
            { icone: '🕵️', titre: 'Suspects', texte: 'Les 14 enquêteurs. L’un d’eux est le coupable.' },
            { icone: '🏺', titre: 'Artefacts', texte: '14 trésors du passé, dont le Sablier d’Éclipse et le Codex Scellé.' },
            { icone: '🏛️', titre: 'Lieux', texte: '12 monuments où se cache l’artefact.' },
            { icone: '🎭', titre: 'Mobiles', texte: '14 raisons d’agir, de l’appât du gain à la quête d’immortalité.' },
          ],
        },
        ...par(ARTEFACTS, 7).map((items, i) => ({
          id: `artefacts-${i + 1}`, type: 'galerie' as const, titre: `Les 14 artefacts (${i + 1}/2)`, colonnes: 4 as const, items,
        })),
        ...par(MOBILES, 7).map((items, i) => ({
          id: `mobiles-${i + 1}`, type: 'galerie' as const, titre: `Les 14 mobiles (${i + 1}/2)`, colonnes: 4 as const, items,
        })),
      ],
    },
    {
      id: 'tour', titre: 'Un tour de jeu', icone: '⏳',
      diapos: [
        {
          id: 'budget', type: 'chiffres', titre: '6 jours par tour',
          chiffres: [{ valeur: '6', label: 'jours à dépenser par tour' }, { valeur: '0–4', label: 'jours de trajet (5 pour l’Explorateur)' }, { valeur: '1', label: 'hypothèse par tour' }],
          paragraphes: [
            'Chaque tour, tu disposes d’un budget de 6 jours à répartir entre ton trajet et tes actions. Tu ne peux jamais le dépasser.',
            'Les jours dépensés sortent aussi de ton sablier personnel. Les jours non dépensés sont perdus, et un tour sans aucune dépense coûte quand même 1 jour.',
          ],
        },
        {
          id: 'deroule', type: 'etapes', titre: 'Le déroulé',
          etapes: [
            { titre: 'Pouvoir spécial', texte: 'Si ton enquêteur en a un de disponible, tu peux l’utiliser.' },
            { titre: 'Déplacement', texte: 'Va sur un site à 0 à 4 jours de trajet (5 pour l’Explorateur). Rester sur place est gratuit. Les sites fermés sont exclus.' },
            { titre: 'Actions', texte: 'Fouille, entretien avec un témoin, analyse au camp ou hypothèse, dans la limite du solde de jours.' },
            { titre: 'Fin de tour', texte: 'Termine ton tour, ou accuse. Quand « terminer » est la seule action possible, le tour se ferme tout seul.' },
          ],
        },
        {
          id: 'couts', type: 'tableau', titre: 'Ce que coûte chaque action',
          colonnes: ['Action', 'Coût', 'À savoir'],
          lignes: [
            ['Trajet', '0 à 4 jours', '5 jours pour l’Explorateur'],
            ['Fouille légère', '1 jour', 'Discrète : une piste brute à recouper au camp'],
            ['Fouille lourde', '2 jours', 'Visible de tous : un indice confirmé ou un objet'],
            ['Interroger un témoin', '1 à 3 jours', 'Selon le témoin ; une seule fois par témoin'],
            ['Hypothèse', '3 jours', 'Une par tour, deux au plus par lieu'],
            ['Analyse au camp', '1 jour', 'Transforme chaque piste brute en indice confirmé'],
            ['Accusation', '15 jours du sablier', 'Hors budget de tour, possible de n’importe quel lieu'],
          ],
          legende: 'Une accusation ne se fait jamais dans le même tour qu’une hypothèse.',
        },
      ],
    },
    {
      id: 'enqueter', titre: 'Mener l’enquête', icone: '🔎',
      diapos: [
        {
          id: 'temoins', type: 'texte', titre: 'Les témoins (PNJ)',
          paragraphes: [
            '17 témoins se répartissent sur les sites, mais chaque joueur n’en rencontre que 8 par partie : le Gardien d’Atlantide, toujours présent, et 7 tirés au hasard.',
            'Un témoin se présente avec sa fiabilité de 1 à 5 et son coût en jours. Tu choisis alors l’une de ses questions, ou tu poursuis sans l’interroger.',
          ],
          points: [
            { icone: '⭐', titre: 'Fiabilité n/5', texte: 'n chances sur 5 que l’indice soit vrai. Un indice faux écarte à tort la vraie carte.' },
            { icone: '✂️', titre: 'Un indice écarte 2 cartes', texte: '3 pour la Linguiste. Un indice n’est jamais la solution : il écarte des possibilités.' },
            { icone: '1️⃣', titre: 'Un entretien par témoin', texte: 'Un seul par enquêteur, et 8 témoins au maximum par partie.' },
          ],
        },
        ...par(TEMOINS, 6).map((items, i) => ({
          id: `temoins-${i + 1}`, type: 'galerie' as const, titre: `Les 17 témoins (${i + 1}/3)`, colonnes: 3 as const, items,
          ...(i === 0 ? { chapeau: 'Badge : coût de l’entretien en jours. Étoiles : fiabilité.' } : {}),
        })),
        {
          id: 'fouilles', type: 'grille', titre: 'Fouilles et objets cachés', colonnes: 2,
          chapeau: 'Chaque site peut être fouillé une fois par enquêteur. Huit objets sont cachés au hasard, un par site hors Atlantide.',
          items: [
            { icone: '🔎', titre: 'Fouille légère (1 jour)', texte: 'Action discrète : rien n’est dit à la table. Tu obtiens une piste brute, à recouper au camp de base.' },
            { icone: '🔦', titre: 'Fouille lourde (2 jours)', texte: 'Action bruyante, visible de tous. Elle livre un indice confirmé ou l’objet caché. La table ne voit qu’un signal générique.' },
            { icone: '🗝️', titre: '3 reliques d’accès', texte: 'Elles ouvrent l’Atlantide. On les découvre mais elles restent sur place : chacun peut les trouver, personne ne les prend.' },
            { icone: '🎒', titre: '5 objets d’échange', texte: 'Usage unique, pris par le premier qui les trouve. Ils servent à troquer avec un témoin.' },
          ],
        },
        { id: 'objets', type: 'galerie', titre: 'Les 8 objets', colonnes: 4, items: OBJETS },
        {
          id: 'troc', type: 'texte', titre: 'Le troc',
          paragraphes: [
            'Remets un objet d’échange à un témoin qui accepte le troc en posant ta question : l’objet est perdu définitivement, mais l’indice est sûr à 100 %.',
          ],
          points: [
            { icone: '🤝', texte: 'Seuls certains témoins acceptent : le Grand Archiviste, le Conservateur, le Gardien de temple, le Gardien du secret et le Moine refusent.' },
            { icone: '🚫', texte: 'Un témoin ne reprend jamais un objet qu’il a déjà reçu. Les reliques ne se troquent pas.' },
          ],
        },
        {
          id: 'camp', type: 'grille', titre: 'Le camp de base', colonnes: 3,
          chapeau: 'Chaque enquêteur démarre sur un site secondaire tiré au hasard : c’est son camp (⛺ sur la carte).',
          items: [
            { icone: '🧪', titre: 'Analyse et recoupement (1 jour)', texte: 'Chaque piste brute devient un indice confirmé. La Cryptographe en tire 2.' },
            { icone: '💤', titre: 'Ressourcement', texte: 'Avec moins de 30 jours restants : +5 jours, en échange de ton tour. Répétable jusqu’à 30 jours restants.' },
            { icone: '📍', titre: 'Rester au camp est gratuit', texte: 'Au premier tour, interroge le témoin du camp, ou pars en voyage.' },
          ],
        },
        {
          id: 'atlantide', type: 'texte', titre: 'L’Atlantide, la cité engloutie',
          paragraphes: [
            'Verrouillée au départ, l’Atlantide s’ouvre dès que tu as découvert une seule relique. Son témoin, le Gardien du secret, propose jusqu’à 4 questions.',
            'Chaque relique donne 1 indice à 100 % au choix : une catégorie à éliminer avec certitude. Avec les 3 reliques, tu obtiens 4 indices en tout.',
          ],
          points: [{ icone: '♻️', texte: 'Non cumulable : on ne recompte jamais les indices déjà obtenus. Revenir avec une 2e relique donne 1 indice de plus.' }],
          image: '/archives/lieux/08_Atlantide.webp', imageCote: 'droite', imageAlt: 'L’Atlantide',
        },
        {
          id: 'hypothese', type: 'etapes', titre: 'L’hypothèse et la réfutation',
          chapeau: 'Seulement sur un lieu principal. Le lieu de l’hypothèse est celui où tu te trouves.',
          etapes: [
            { titre: 'Propose', texte: 'Annonce un suspect, un artefact et un mobile.', badge: '3 j' },
            { titre: 'Les autres réfutent', texte: 'Chaque joueur qui détient au moins une de ces 4 cartes t’en montre une, en secret, à toi seul, dans l’ordre de la table.' },
            { titre: 'Tu déduis', texte: 'Les cartes montrées sont innocentes. Si personne ne peut réfuter, tout le monde le sait.' },
            { titre: 'Quota', texte: 'Au plus 2 hypothèses par lieu : ensuite il est bloqué, jusqu’à la visite de 2 autres lieux.' },
          ],
        },
        {
          id: 'carnet', type: 'grille', titre: 'Le carnet d’enquête', colonnes: 3,
          chapeau: 'Ton carnet affiche, pour chaque carte, la certitude qu’elle est innocente.',
          items: [
            { icone: '🛡️', titre: '100 % : grisée', texte: 'Ta main, les cartes montrées, les indices certains et le troc. La carte est barrée automatiquement.' },
            { icone: '❓', titre: 'Moins de 100 % : à toi de juger', texte: 'Un témoignage (par exemple 60 %) ne grise jamais la carte : tu décides.' },
            { icone: '🧩', titre: 'Brouiller la piste', texte: 'Propose à la place une carte déjà innocentée, pour ne pas trahir ce que tu sais.' },
          ],
        },
      ],
    },
    {
      id: 'sablier', titre: 'Sablier et modes', icone: '🕰️',
      diapos: [
        {
          id: 'sablier', type: 'tableau', titre: 'Le Sablier des Archives',
          chapeau: 'Chaque enquêteur a son propre sablier : 80 jours par défaut (60, 100 ou libre de 4 à 120).',
          colonnes: ['Palier', 'Jours restants (80 j)', 'Alerte'],
          lignes: [
            ['75 %', '60 jours', 'Anomalie mineure : premières failles dans la chronologie'],
            ['50 %', '40 jours', 'Instabilité temporelle'],
            ['25 %', '20 jours', 'Alerte'],
            ['12,5 %', '10 jours', 'Effondrement imminent'],
            ['0', '0 jour', 'Accusation obligatoire : quitte ou double'],
          ],
          legende: 'Le temps du monde avance avec le joueur le plus en retard.',
        },
        {
          id: 'accusation', type: 'texte', titre: 'L’accusation',
          paragraphes: [
            'Tu peux accuser de n’importe quel lieu, mais jamais dans le même tour qu’une hypothèse. Elle coûte 15 jours du sablier et tu n’as qu’une chance.',
            'Avec moins de 15 jours restants, ou le sablier vide, l’accusation reste possible : c’est un quitte ou double. Juste, tu gagnes ; faux, tu es écarté.',
          ],
          citation: 'La partie se termine quand un accusé a raison, ou quand tous les joueurs sont éliminés.',
        },
        {
          id: 'modes', type: 'grille', titre: 'Trois modes de jeu', colonnes: 3,
          items: [
            { icone: '🔍', titre: 'Enquête classique', texte: 'Le premier à trouver la solution gagne.' },
            { icone: '🏃', titre: 'Course contre le temps', texte: '40 jours maximum : sinon, les Archives se referment et personne ne gagne.' },
            { icone: '🌀', titre: 'Archives vivantes', texte: 'À chaque manche, un événement possible : un site se ferme (faille temporelle) ou un témoin innocente publiquement une carte.' },
          ],
        },
      ],
    },
    {
      id: 'strategies', titre: 'Stratégies', icone: '♟️',
      diapos: [
        {
          id: 'conseils-enquete', type: 'grille', titre: 'Conduire son enquête', colonnes: 3,
          chapeau: 'Conseils tirés des règles : ce ne sont pas des obligations.',
          items: [
            { icone: '⏱️', titre: 'Remplis tes 6 jours', texte: 'Un trajet court plus une fouille ou un témoin vaut mieux qu’un tour presque vide, qui coûte déjà 1 jour.' },
            { icone: '⭐', titre: 'Pèse la fiabilité', texte: 'Un témoin à 5/5 est toujours vrai ; à 2/5, il peut écarter la vraie carte. Le troc rend l’indice sûr.' },
            { icone: '🔎', titre: 'Fouille discrète', texte: 'La fouille légère ne se voit pas : idéale pour ne rien révéler, à condition de passer au camp l’analyser.' },
            { icone: '🔱', titre: 'Vise l’Atlantide', texte: 'Une seule relique suffit à l’ouvrir et à gagner un indice à 100 %.' },
            { icone: '💤', titre: 'Ressource-toi à temps', texte: 'Sous 30 jours, un ressourcement rend 5 jours (8 pour le Médecin Naturaliste).' },
            { icone: '🎯', titre: 'N’accuse pas trop tôt', texte: 'L’accusation coûte 15 jours et n’offre qu’une chance : vérifie les quatre catégories.' },
          ],
        },
        {
          id: 'conseils-table', type: 'grille', titre: 'Lire la table', colonnes: 3,
          items: [
            { icone: '👁️', titre: 'Observe les réfutations', texte: 'L’historique est public : qui a proposé quoi, et qui a pu réfuter. Chaque réponse en dit long sur les mains.' },
            { icone: '💡', titre: 'Hypothèse sans réponse', texte: 'Si personne ne peut réfuter, la solution se dévoile à tous. Attention : tes adversaires l’apprennent en même temps que toi.' },
            { icone: '🧩', titre: 'Brouille les pistes', texte: 'Quand tu es sûr d’une catégorie, propose une carte déjà innocentée pour ne pas trahir ta cible.' },
            { icone: '🧙', titre: 'Choisis ton style', texte: 'Explorateur et Cartographe voyagent, Historienne et Linguiste interrogent, Conservateur et Collectionneur partent avec une longueur d’avance.' },
            { icone: '🕵️', titre: 'Et si c’était toi ?', texte: 'Ton enquêteur peut être le coupable : ne néglige pas ta propre carte.' },
            { icone: '🔚', titre: 'Prépare la fin', texte: 'À sablier vide, l’accusation est obligatoire : garde assez d’indices pour tenter ta chance.' },
          ],
        },
      ],
    },
    {
      id: 'jouer', titre: 'Jouer en ligne', icone: '📱',
      diapos: [
        {
          id: 'installation', type: 'etapes', titre: 'Une console, un téléphone par joueur',
          etapes: [
            { titre: 'Ouvre la console', texte: 'Sur la télé ou l’ordinateur, crée une partie, choisis le mode et la durée du sablier.' },
            { titre: 'Scannez le QR code', texte: 'Chacun rejoint avec son téléphone et choisit un pseudo. Rien à installer.' },
            { titre: 'Complétez avec des IA', texte: 'Jusqu’à 6 joueurs au total. Les IA raisonnent comme un joueur, sans jamais tricher.' },
            { titre: 'Enquêtez', texte: 'Ton téléphone est ton carnet secret ; la console affiche la carte, l’historique et les dernières nouvelles du camp de base.' },
          ],
        },
        {
          id: 'final', type: 'final', titre: 'À vous d’enquêter',
          image: '/archives/fond.webp',
          texte: 'Le temps presse : les Archives ne sont pas éternelles.',
        },
      ],
    },
  ],
};
