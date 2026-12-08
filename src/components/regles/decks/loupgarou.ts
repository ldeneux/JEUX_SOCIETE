import type { Diapo, Diaporama, ItemGalerie } from '../types';
import { ROLES } from './loupgarou-donnees';

const carte = (...codes: string[]): ItemGalerie[] =>
  codes.map((c) => {
    const r = ROLES.find((x) => x.code === c);
    if (!r) throw new Error(`Rôle inconnu : ${c}`);
    return { nom: r.nom, sous: `${r.camp} · dès ${r.min} joueurs`, texte: r.resume, image: r.image };
  });
const galerieRoles = (id: string, titre: string, chapeau: string | undefined, ...codes: string[]): Diapo => ({
  id, type: 'galerie', titre, chapeau, forme: 'carte', colonnes: Math.min(5, Math.max(3, codes.length)) as 3 | 4 | 5, items: carte(...codes),
});

/**
 * Règle du jeu : LOUPS-GAROUS : ÉDITION RAVENSBURG.
 * Source : docs/REGLES.md et le moteur (src/lib/jeux/loupgarou : roles.ts, roles-info.ts, composition.ts, config.ts, etat.ts, deroule.ts, etapes*.ts).
 */
export const loupgarou: Diaporama = {
  jeu: 'loupgarou',
  titre: 'Loups-Garous : Édition Ravensburg',
  sousTitre: 'Règle du jeu',
  accent: '#d8a64a',
  fond: '/ravensburg/fond.webp',
  cta: { label: 'Jouer', href: '/console' },
  chapitres: [
    {
      id: 'histoire', titre: 'L’histoire', icone: '🌕',
      diapos: [
        {
          id: 'couverture', type: 'couverture', titre: 'Loups-Garous : Édition Ravensburg',
          image: '/ravensburg/place-village.webp',
          accroche: 'Le village dort, les loups rôdent, et une fenêtre s’illumine au sommet du château.',
          puces: ['6 à 30 joueurs', '≈ 45 minutes', '29 rôles', '5 modes de jeu', 'Joueurs IA acceptés'],
        },
        {
          id: 'histoire', type: 'texte', titre: 'Une nuit sans fin à Ravensburg',
          paragraphes: [
            'À Ravensburg, chaque nuit, une fenêtre s’illumine au sommet du château Corvin. Au village, tout le monde ferme ses volets : parmi les habitants se cachent des loups-garous.',
            'Le jour, les habitants débattent et votent pour éliminer un suspect. La nuit, les loups dévorent, et d’autres pouvoirs agissent dans l’ombre : voyance, potions, protections, amours… et même un comte vampire.',
          ],
          citation: 'Personne ne sait qui est qui, et la cause d’une mort n’est jamais annoncée.',
          image: '/ravensburg/vote.webp', imageCote: 'droite', imageAlt: 'Le village rassemblé pour le vote',
        },
        {
          id: 'camps', type: 'grille', titre: 'Trois camps', colonnes: 3,
          chapeau: 'Chaque joueur reçoit en secret un rôle, et donc un camp.',
          items: [
            { icone: '🏘️', titre: 'Le Village', texte: 'Démasquer et éliminer tous les loups et tous les solitaires hostiles, par le vote du jour.' },
            { icone: '🐺', titre: 'Les Loups-garous', texte: 'Dévorer un habitant chaque nuit, jusqu’à ce qu’il ne reste plus que des loups.' },
            { icone: '🎭', titre: 'Les Solitaires', texte: 'Joueur de flûte, Pyromane, Ange, Dracula et Loup blanc jouent leur propre partie, avec leur propre victoire.' },
          ],
        },
      ],
    },
    {
      id: 'victoire', titre: 'Gagner la partie', icone: '🏆',
      diapos: [
        {
          id: 'victoires', type: 'tableau', titre: 'Qui gagne, et quand ?',
          colonnes: ['Camp ou rôle', 'Il gagne quand…'],
          lignes: [
            ['Le Village', 'tous les loups et les solitaires hostiles sont éliminés'],
            ['Les Loups-garous', 'il ne reste plus que des loups en vie'],
            ['Le Loup blanc', 'il est le seul survivant'],
            ['Le Joueur de flûte', 'tous les autres joueurs vivants sont enchantés'],
            ['Le Pyromane', 'il est le dernier survivant'],
            ['L’Ange', 'le village l’élimine dès le tout premier vote'],
            ['Dracula', 'son camp compte la moitié des vivants (avec au moins 2 serviteurs), ou il est le dernier pouvoir occulte'],
            ['Les Amoureux', 'ils restent les deux derniers en vie, alors qu’ils sont de camps différents'],
          ],
          legende: 'Si plus personne ne survit : match nul. La victoire est testée après chaque lot de morts.',
        },
      ],
    },
    {
      id: 'miseenplace', titre: 'Mise en place', icone: '🎲',
      diapos: [
        {
          id: 'table', type: 'chiffres', titre: 'Composer la table',
          chiffres: [
            { valeur: '6–30', label: 'joueurs' }, { valeur: '1 / 5', label: 'environ un loup pour 5 joueurs (1 pour 4 sous 8 joueurs)' }, { valeur: '29', label: 'rôles différents' },
          ],
          paragraphes: [
            'Les rôles sont tirés au hasard et distribués en secret sur les téléphones. Un rôle n’apparaît jamais deux fois, sauf le Villageois et le Loup-garou simple. Chaque rôle a un nombre minimum de joueurs.',
            'Si le Voleur est en jeu, deux cartes de plus sont posées au centre pour lui.',
          ],
        },
        {
          id: 'modes', type: 'grille', titre: 'Cinq modes de jeu', colonnes: 3,
          items: [
            { icone: '📘', titre: 'Classique', texte: 'Rôles de base, aucun solitaire.' },
            { icone: '⚖️', titre: 'Équilibré', texte: 'Tirage pondéré avec un budget d’équilibre entre les camps.' },
            { icone: '✨', titre: 'Nouveautés', texte: 'Favorise les rôles que vous avez le moins vus.' },
            { icone: '🌪️', titre: 'Chaos', texte: 'Tout est permis : plus de solitaires et de rôles rares.' },
            { icone: '🛠️', titre: 'Personnalisé', texte: 'L’hôte choisit lui-même les rôles de la partie.' },
          ],
        },
        {
          id: 'options', type: 'tableau', titre: 'Les options de l’hôte',
          colonnes: ['Option', 'Par défaut', 'Effet'],
          lignes: [
            ['Discussion', '180 s (30 à 900)', 'Durée du débat de jour'],
            ['Rythme de la nuit', '6 s (0 à 30)', 'Durée d’un réveil, même sans joueur : le rythme ne trahit aucun rôle'],
            ['Élection d’un maire', 'Oui', 'Un maire est élu au premier jour'],
            ['Vote public', 'Oui', 'On voit qui vote pour qui'],
            ['Narration vocale', 'Oui', 'Le narrateur annonce les réveils'],
            ['Rôle des morts', 'Révélé', 'Le rôle d’un mort est dévoilé'],
            ['Marques de Dracula', '2 (1 à 4)', 'Marques avant la corruption'],
            ['Dernier pouvoir occulte', 'Oui', 'Dracula gagne s’il ne reste ni loup ni solitaire hostile'],
          ],
        },
      ],
    },
    {
      id: 'roles', titre: 'Les 29 rôles', icone: '🃏',
      diapos: [
        {
          id: 'roles-intro', type: 'texte', titre: 'Le Villageois, socle du village',
          paragraphes: [
            'Sans pouvoir, le Villageois n’a que sa voix. C’est le rôle le plus courant : sa seule arme est l’observation et le vote.',
            'Les pages suivantes présentent les autres rôles par famille. Sur chaque légende figure le camp et le nombre minimum de joueurs.',
          ],
          image: '/ravensburg/mini/villageois.webp', imageCote: 'droite', imageAlt: 'Carte du Villageois',
        },
        galerieRoles('roles-savoir', 'Le village : voir et savoir', 'Les rôles qui rassemblent des informations.', 'voyante', 'medium', 'petite_fille', 'renard', 'montreur_ours'),
        galerieRoles('roles-vote', 'Le village : peser sur le vote', undefined, 'corbeau', 'juge', 'idiot', 'bouc_emissaire'),
        galerieRoles('roles-proteger', 'Le village : protéger et survivre', undefined, 'salvateur', 'ancien', 'aubergiste', 'servante'),
        galerieRoles('roles-actifs', 'Le village : pouvoirs actifs', undefined, 'sorciere', 'chasseur', 'cupidon', 'comedien'),
        galerieRoles('roles-bascule', 'Les rôles qui peuvent basculer', 'Ils choisissent un rôle, un camp ou un modèle en début de partie.', 'voleur', 'enfant_sauvage', 'chien_loup'),
        galerieRoles('roles-loups', 'La meute', undefined, 'loup_garou', 'loup_blanc', 'infect', 'grand_mechant_loup'),
        galerieRoles('roles-solos', 'Les solitaires', undefined, 'joueur_flute', 'pyromane', 'ange', 'dracula'),
      ],
    },
    {
      id: 'nuit', titre: 'La nuit', icone: '🌙',
      diapos: [
        {
          id: 'manche', type: 'etapes', titre: 'Le déroulé d’une manche',
          etapes: [
            { titre: 'La nuit', texte: 'Les rôles se réveillent un par un, dans un ordre fixe, pour agir en secret.' },
            { titre: 'Le matin', texte: 'Les morts de la nuit sont annoncées, sans jamais en révéler la cause.' },
            { titre: 'Les décisions', texte: 'Le Chasseur tire, le Maire désigne un successeur, la Servante échange son rôle.' },
            { titre: 'Le premier jour : l’élection du maire', texte: 'Le maire a une voix double (si l’option est active).' },
            { titre: 'Le débat, puis le vote', texte: 'Le débat s’arrête quand tout le monde est « prêt à voter », ou à la fin du minuteur. Le village élimine un joueur, puis la nuit revient.' },
          ],
        },
        {
          id: 'reveils-1', type: 'tableau', titre: 'L’ordre des réveils (1/2)',
          colonnes: ['Rôle', 'Quand', 'Ce qu’il fait'],
          lignes: [
            ['Le Voleur', 'Nuit 1', 'Échange son rôle contre l’une des deux cartes du centre'],
            ['Cupidon', 'Nuit 1', 'Lie deux amoureux'],
            ['L’Enfant sauvage', 'Nuit 1', 'Choisit un modèle : s’il meurt, il devient loup'],
            ['Le Chien-loup', 'Nuit 1', 'Choisit son camp : village ou loups'],
            ['L’Aubergiste', 'Chaque nuit', 'Héberge un joueur, intouchable mais sans action'],
            ['Le Salvateur', 'Chaque nuit', 'Protège un joueur, jamais le même deux nuits de suite'],
            ['La Voyante', 'Chaque nuit', 'Découvre le rôle d’un joueur'],
            ['Le Renard', 'Chaque nuit', 'Flaire un joueur et ses deux voisins vivants'],
            ['Le Comédien', 'Chaque nuit', 'Utilise l’un de ses trois pouvoirs, une fois chacun'],
            ['Les Loups-garous', 'Chaque nuit', 'Désignent ensemble leur proie'],
          ],
        },
        {
          id: 'reveils-2', type: 'tableau', titre: 'L’ordre des réveils (2/2)',
          colonnes: ['Rôle', 'Quand', 'Ce qu’il fait'],
          lignes: [
            ['Le Grand Méchant Loup', 'Chaque nuit', 'Seconde victime, tant qu’aucun loup n’est mort'],
            ['L’Infect Père des Loups', 'Une fois', 'Infecte la victime des loups au lieu de la tuer'],
            ['Le Loup blanc', 'Nuits paires', 'Peut dévorer l’un des loups'],
            ['La Sorcière', 'Chaque nuit', 'Une potion de vie, une potion de mort'],
            ['Dracula', 'Chaque nuit', 'Pose une Marque vampirique secrète'],
            ['Le Pyromane', 'Chaque nuit', 'Asperge des joueurs, puis embrase tout'],
            ['Le Joueur de flûte', 'Chaque nuit', 'Enchante deux joueurs'],
            ['Le Médium', 'Une fois', 'Interroge un défunt et apprend son rôle'],
            ['Le Corbeau', 'Chaque nuit', 'Désigne un joueur : +2 voix contre lui au prochain vote'],
          ],
          legende: 'Un rôle mort ou absent déclenche quand même un réveil factice : le rythme ne trahit personne.',
        },
        {
          id: 'resolution', type: 'etapes', titre: 'Comment la nuit se résout',
          chapeau: 'Toujours dans le même ordre, sans aucun hasard.',
          etapes: [
            { titre: 'L’Aubergiste', texte: 'L’hôte est intouchable (loups, poison, feu), mais ne peut pas agir.' },
            { titre: 'Le Salvateur', texte: 'Il protège des loups, du Grand Méchant Loup et du Loup blanc, mais pas du poison ni du feu.' },
            { titre: 'La Sorcière', texte: 'Elle ne voit que les morts réels, après protections. La vie annule une mort due aux loups ; la mort ignore la protection.' },
            { titre: 'L’Ancien et l’Infect', texte: 'L’Ancien absorbe la première attaque des loups. Une victime protégée n’est pas infectée.' },
            { titre: 'Les morts en chaîne', texte: 'Amoureux, puis Enfant sauvage (qui devient loup), Chasseur (qui tire), Maire (qui désigne un successeur) et Servante.' },
          ],
        },
      ],
    },
    {
      id: 'jour', titre: 'Le jour', icone: '☀️',
      diapos: [
        {
          id: 'vote', type: 'grille', titre: 'Débattre et voter', colonnes: 2,
          items: [
            { icone: '🗣️', titre: 'Le débat', texte: 'Il dure 180 secondes par défaut. Il s’arrête plus tôt quand tous les joueurs vivants sont « prêts à voter ».' },
            { icone: '🏛️', titre: 'Le Maire', texte: 'Élu le premier jour, il a une voix double. S’il meurt, il désigne son successeur.' },
            { icone: '🗳️', titre: 'Le vote', texte: 'Chacun désigne un suspect. Le vote est public par défaut. Le joueur le plus voté est éliminé.' },
            { icone: '⚖️', titre: 'Les égalités', texte: 'Le Bouc émissaire meurt ; sinon le Maire tranche ; sinon le sort décide.' },
          ],
        },
        {
          id: 'modifient', type: 'grille', titre: 'Ceux qui changent le vote', colonnes: 2,
          items: [
            { icone: '🐦‍⬛', titre: 'Le Corbeau', texte: 'Le joueur qu’il désigne reçoit 2 voix de plus au prochain vote.' },
            { icone: '🤪', titre: 'L’Idiot du village', texte: 'La première fois que le village le vote, il est gracié, mais perd son droit de vote.' },
            { icone: '⚖️', titre: 'Le Juge', texte: 'Une seule fois dans la partie, il impose un second vote le jour même.' },
            { icone: '😇', titre: 'L’Ange', texte: 'Il gagne seul s’il est éliminé au tout premier vote.' },
          ],
        },
      ],
    },
    {
      id: 'precisions', titre: 'Précisions de règles', icone: '📖',
      diapos: [
        {
          id: 'dracula', type: 'texte', titre: 'Dracula, Comte de Ravensburg',
          chapeau: 'Solitaire et corrupteur. Il demande au moins 10 joueurs.',
          points: [
            { icone: '🩸', titre: 'La Marque', texte: 'Chaque nuit, il pose en secret une Marque vampirique. Après 2 marques (réglable de 1 à 4), la victime est corrompue.' },
            { icone: '🎭', titre: 'Le serviteur', texte: 'Il garde son identité, son rôle et ses pouvoirs, mais gagne désormais avec Dracula. Un loup corrompu quitte la meute.' },
            { icone: '👁️', titre: 'Les secrets', texte: 'Le serviteur apprend l’identité du Comte ; Dracula voit ses marques et ses serviteurs.' },
            { icone: '🍺', titre: 'L’Aubergiste', texte: 'Hébergé, Dracula ne peut pas agir ; un joueur hébergé ne reçoit pas de marque.' },
          ],
          image: '/ravensburg/mini/dracula.webp', imageCote: 'droite', imageAlt: 'Carte de Dracula',
        },
        {
          id: 'precisions-1', type: 'grille', titre: 'Les subtilités (1/2)', colonnes: 3,
          items: [
            { icone: '🦊', titre: 'Le Renard', texte: 'Il flaire un joueur et ses 2 voisins vivants ; s’il n’y a aucun loup, il perd son flair.' },
            { icone: '🧹', titre: 'La Servante', texte: 'Elle prend le rôle d’un mort, après son annonce. Le rôle du mort est révélé avant l’échange.' },
            { icone: '🐻', titre: 'Le Montreur d’ours', texte: 'Le téléphone vibre chaque matin si un voisin vivant est loup (infectés compris, corrompus non).' },
            { icone: '🛡️', titre: 'Le Salvateur', texte: 'Protège des loups, du Grand Méchant Loup et du Loup blanc, mais pas du poison ni du feu.' },
            { icone: '🧪', titre: 'La Sorcière', texte: 'Une potion de vie, une potion de mort. Elle ne voit que les morts réels de la nuit.' },
            { icone: '🎭', titre: 'Le Comédien', texte: 'Il reçoit 3 pouvoirs tirés parmi Voyante, Salvateur, Corbeau, Renard et Médium, un par nuit.' },
          ],
        },
        {
          id: 'precisions-2', type: 'grille', titre: 'Les subtilités (2/2)', colonnes: 3,
          items: [
            { icone: '☣️', titre: 'L’Infect Père des Loups', texte: 'Une fois, infecte la victime des loups : elle rejoint la meute au lieu de mourir.' },
            { icone: '🐺', titre: 'Le Grand Méchant Loup', texte: 'Tant qu’aucun loup n’est mort, la meute fait une seconde victime.' },
            { icone: '🐺', titre: 'Le Loup blanc', texte: 'Loup solitaire : une nuit sur deux, il peut dévorer l’un des siens. Il gagne seul contre tous.' },
            { icone: '🪈', titre: 'Le Joueur de flûte', texte: 'Il enchante 2 joueurs par nuit et gagne quand tous les autres vivants sont enchantés.' },
            { icone: '🔥', titre: 'Le Pyromane', texte: 'Il asperge des joueurs, puis embrase tout d’un coup. Le Salvateur ne protège pas du feu.' },
            { icone: '💘', titre: 'Les Amoureux', texte: 'Si l’un meurt, l’autre le suit. Deux amoureux de camps différents peuvent gagner ensemble.' },
          ],
        },
      ],
    },
    {
      id: 'strategies', titre: 'Stratégies', icone: '♟️',
      diapos: [
        {
          id: 'conseils-village', type: 'grille', titre: 'Conseils pour le village', colonnes: 3,
          chapeau: 'Conseils tirés des règles : ce ne sont pas des obligations.',
          items: [
            { icone: '👀', titre: 'Lis les votes', texte: 'Le vote est public par défaut : qui défend qui ? Les alliances se voient.' },
            { icone: '🔮', titre: 'Prudence avec ta vision', texte: 'Révéler tôt un rôle d’information t’expose à la meute.' },
            { icone: '🏛️', titre: 'Choisis bien ton Maire', texte: 'Sa voix compte double, et il tranche les égalités.' },
            { icone: '🐐', titre: 'Méfie-toi des égalités', texte: 'S’il y a un Bouc émissaire, une égalité le fait mourir à coup sûr.' },
            { icone: '🤪', titre: 'Idiot ou Ange ?', texte: 'Un joueur qui se fait voter dès le premier jour peut être l’Idiot gracié, ou l’Ange qui veut gagner.' },
            { icone: '🧪', titre: 'Potions rares', texte: 'La Sorcière n’a qu’une vie et qu’une mort : mieux vaut attendre le bon moment.' },
          ],
        },
        {
          id: 'conseils-loups', type: 'grille', titre: 'Conseils pour la meute et les solitaires', colonnes: 3,
          items: [
            { icone: '🤫', titre: 'Camouflez-vous', texte: 'On ne sait jamais la cause d’une mort : loup, poison ou feu. Jouez cette ambiguïté.' },
            { icone: '💬', titre: 'Un chat très court', texte: 'Le chat de la meute est limité à 80 caractères et partiellement brouillé pour la Petite Fille.' },
            { icone: '☣️', titre: 'Varier les loups', texte: 'L’Infect transforme une victime, le Grand Méchant Loup en tue deux tant qu’aucun loup n’est mort.' },
            { icone: '🧛', titre: 'Dracula, patience', texte: 'Un serviteur garde son identité : il reste invisible jusqu’à ce que le camp de Dracula pèse la moitié des vivants.' },
            { icone: '🪈', titre: 'Flûte et feu', texte: 'Enchanter ou asperger en silence, puis frapper quand le piège est refermé.' },
            { icone: '🐺', titre: 'Loup blanc', texte: 'Il frappe les siens une nuit sur deux : mieux vaut éliminer les loups quand la victoire est proche.' },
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
            { titre: 'Ouvre la console', texte: 'Sur la télé ou l’ordinateur, crée une partie, choisis le mode de jeu et les options.' },
            { titre: 'Chacun rejoint avec son téléphone', texte: 'Un pseudo suffit. Le rôle de chacun apparaît en secret sur son écran.' },
            { titre: 'Complétez avec des IA', texte: 'Elles jouent comme un joueur, sans pouvoir particulier : leur rôle, leurs alliés et leurs infos uniquement. Elles confirment « prêt à voter » et votent sans débattre.' },
            { titre: 'Jouez la nuit comme le jour', texte: 'La narration guide les réveils ; un joueur éliminé observe en silence.' },
          ],
        },
        {
          id: 'final', type: 'final', titre: 'La nuit tombe sur Ravensburg',
          image: '/ravensburg/place-village.webp',
          texte: 'Fermez les volets : il est temps de démasquer les loups.',
        },
      ],
    },
  ],
};
