/**
 * VUES — seule sortie du serveur. `vueJoueur` ne contient que ce que CE joueur a le droit de savoir ;
 * `vueConsole` ne contient que l'information publique (le « méga radar » : navires démasqués, tirs, scores, journal).
 */
import type { VueConsole, VueJoueur } from '../contract';
import type { EtatBN } from './etat';
import { CLASSES, flotteDe, PARAMS, type Classe } from './parametres';
import { allieConnu, joueurDe, pvMax, visiblesPour } from './regles';

const r2 = (v: number) => Math.round(v * 100) / 100;

export interface NavireVue {
  id: string;
  joueurId: string;
  classe: Classe;
  x: number;
  y: number;
  cap: number;
  /** Santé en % (0–100). */
  pv: number;
  /** Mouvement en cours : vitesse (cases/s) et secondes restantes. Le téléphone anime le navire entre deux diffusions. */
  mouv?: { vx: number; vy: number; reste: number };
  /** Secondes restantes pendant lesquelles le navire est démasqué (0 = furtif). */
  expose: number;
  /** Champs réservés à ses propres navires. */
  pvAbs?: number;
  torp?: number;
  verrou?: number;
  act?: 'reparer' | 'ravitailler' | 'recoit' | null;
  sonarRecharge?: number;
  sonarActif?: number;
  ravRecus?: number;
}

export interface TorpilleVue { id: string; x: number; y: number; dx: number; dy: number; restant: number }

export interface JoueurVue {
  id: string;
  pseudo: string;
  couleur: number;
  score: number;
  vivant: boolean;
  navires: number;
  /** Numéro d'équipe : seulement s'il est légitimement connu de celui qui regarde. */
  equipe: number | null;
  /** Allié connu de celui qui regarde. */
  allie: boolean;
  ia?: boolean;
}

export interface FinVue { titre: string; histoire: string; gagnant: boolean; scores: { nom: string; points: number; navires: number; pv: number }[] }

export interface DonneesJoueurBN {
  /** Composition de départ de CHAQUE flotte (pour afficher « coulé » à la place d'un navire perdu). */
  flotte: Classe[];
  carte: string;
  mode: string;
  t: number;
  fin: number;
  pas: number;
  moi: { id: string; couleur: number; score: number; bougerAvant: number; elimine: boolean; equipe: number | null };
  joueurs: JoueurVue[];
  navires: NavireVue[];
  torpilles: TorpilleVue[];
  journal: { t: number; texte: string }[];
  resultat: FinVue | null;
}

export interface DonneesConsoleBN {
  carte: string;
  mode: string;
  t: number;
  fin: number;
  pas: number;
  joueurs: JoueurVue[];
  navires: NavireVue[];
  torpilles: TorpilleVue[];
  journal: { t: number; texte: string }[];
  resultat: Omit<FinVue, 'gagnant'> | null;
}

function navireVue(d: EtatBN, n: EtatBN['navires'][number], proprietaire: boolean): NavireVue {
  const v: NavireVue = {
    id: n.id, joueurId: n.joueurId, classe: n.classe, x: r2(n.x), y: r2(n.y), cap: r2(n.cap),
    pv: Math.max(0, Math.round((n.pv / pvMax(n)) * 100)),
    expose: Math.max(0, r2(n.expose - d.t)),
  };
  if (n.mouv) v.mouv = { vx: n.mouv.vx, vy: n.mouv.vy, reste: Math.max(0, r2(n.mouv.fin - d.t)) };
  if (proprietaire) {
    v.pvAbs = Math.round(n.pv);
    v.torp = n.torp;
    v.verrou = Math.max(0, r2(n.verrou - d.t));
    v.act = n.act ? n.act.type : null;
    v.sonarRecharge = Math.max(0, r2(n.sonarPret - d.t));
    v.sonarActif = Math.max(0, r2(n.sonarJusqu - d.t));
    v.ravRecus = n.ravRecus;
  }
  return v;
}

const torpillesVue = (d: EtatBN): TorpilleVue[] =>
  d.torpilles.map((q) => ({ id: q.id, x: r2(q.x), y: r2(q.y), dx: q.dx, dy: q.dy, restant: r2(q.restant) }));

const journalVue = (d: EtatBN) => d.journal.slice(-8).map((l) => ({ t: Math.round(l.t), texte: l.texte }));

/** Numéro d'équipe visible par `qui` : jamais celui d'un inconnu en mode découverte. */
function equipeVisible(d: EtatBN, qui: string | null, id: string): { equipe: number | null; allie: boolean } {
  const j = joueurDe(d, id)!;
  if (d.mode === 'individuel') return { equipe: null, allie: false };
  const allie = qui !== null && qui !== id && allieConnu(d, qui, id);
  const visible = d.mode === 'classique' || !!d.vainqueur || allie || qui === id;
  return { equipe: visible ? j.equipe : null, allie };
}

function joueursVue(d: EtatBN, qui: string | null): JoueurVue[] {
  return d.joueurs.map((j) => ({
    id: j.id, pseudo: j.pseudo, couleur: j.couleur, score: j.score, vivant: !j.elimine,
    navires: d.navires.filter((n) => n.joueurId === j.id && !n.coule).length,
    ...equipeVisible(d, qui, j.id),
    ...(d.vainqueur ? { ia: j.ia } : {}),
  }));
}

export function vueJoueurBN(d: EtatBN, joueurId: string): VueJoueur {
  const moi = joueurDe(d, joueurId)!;
  const vus = visiblesPour(d, joueurId);
  const navires = d.navires.filter((n) => vus.has(n.id)).map((n) => navireVue(d, n, n.joueurId === joueurId));
  const joueurs = joueursVue(d, joueurId);
  const allies = joueurs.filter((j) => j.allie);
  const gagnant = !!d.vainqueur?.vainqueurs.includes(joueurId);

  const donnees: DonneesJoueurBN = {
    flotte: flotteDe(d.config),
    carte: d.config.carte, mode: d.mode, t: r2(d.t), fin: d.config.dureeMinutes * 60, pas: d.config.pasSecondes,
    moi: {
      id: joueurId, couleur: moi.couleur, score: moi.score, elimine: moi.elimine,
      bougerAvant: Math.max(0, Math.ceil(PARAMS.obligationBouger - (d.t - moi.dernierMouv))),
      equipe: d.mode === 'individuel' ? null : moi.equipe,
    },
    joueurs, navires, torpilles: torpillesVue(d), journal: journalVue(d),
    resultat: d.vainqueur
      ? { titre: d.vainqueur.titre, histoire: d.vainqueur.histoire, gagnant, scores: d.vainqueur.scores.map(({ nom, points, navires: nn, pv }) => ({ nom, points, navires: nn, pv })) }
      : null,
  };

  const secrets: VueJoueur['secrets'] = [];
  if (d.mode === 'classique' && allies.length) secrets.push({ libelle: 'Ton équipe', valeur: allies.map((a) => a.pseudo).join(', ') });
  if (d.mode === 'decouverte' && allies.length) secrets.push({ libelle: 'Alliés reconnus', valeur: allies.map((a) => a.pseudo).join(', ') });

  return {
    ecran: d.vainqueur ? 'fin' : moi.elimine ? 'elimine' : 'jeu',
    titre: d.vainqueur ? d.vainqueur.titre : moi.elimine ? 'Ta flotte est coulée' : 'Bataille navale',
    message: d.vainqueur ? (gagnant ? 'Victoire !' : 'Défaite') : undefined,
    secrets,
    actions: [],
    donnees: { bn: donnees } as unknown as Record<string, unknown>,
  };
}

export function vueConsoleBN(d: EtatBN): VueConsole {
  // « Méga radar » : seulement les navires démasqués, jamais les furtifs.
  const navires = d.navires.filter((n) => !n.coule && (d.vainqueur || d.t < n.expose)).map((n) => navireVue(d, n, false));
  const donnees: DonneesConsoleBN = {
    carte: d.config.carte, mode: d.mode, t: r2(d.t), fin: d.config.dureeMinutes * 60, pas: d.config.pasSecondes,
    joueurs: joueursVue(d, null), navires, torpilles: torpillesVue(d), journal: journalVue(d),
    resultat: d.vainqueur
      ? { titre: d.vainqueur.titre, histoire: d.vainqueur.histoire, scores: d.vainqueur.scores.map(({ nom, points, navires: nn, pv }) => ({ nom, points, navires: nn, pv })) }
      : null,
  };
  return {
    ecran: d.vainqueur ? 'fin' : 'jeu',
    titre: d.vainqueur ? d.vainqueur.titre : 'Bataille navale : à la conquête des archipels',
    narration: d.config.narrationVocale && d.narr ? d.narr : undefined,
    joueurs: d.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: !j.elimine, badges: [`${j.score} pt`] })),
    donnees: { bn: donnees } as unknown as Record<string, unknown>,
  };
}

export { CLASSES };
