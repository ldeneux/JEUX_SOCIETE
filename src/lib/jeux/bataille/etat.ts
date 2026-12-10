import type { JoueurId, Evenement, Rng } from '../contract';
import type { Config } from './config';
import type { Classe } from './parametres';

export type ModeBN = 'classique' | 'individuel' | 'decouverte';

export type ActionNavire =
  | { type: 'reparer' }
  | { type: 'ravitailler'; cible: string; debut: number }
  | { type: 'recoit'; source: string; debut: number };

export interface NavireBN {
  id: string;
  joueurId: JoueurId;
  classe: Classe;
  x: number;
  y: number;
  /** Cap en radians (0 = vers l'est, y vers le bas). */
  cap: number;
  pv: number;
  torp: number;
  /** Temps de jeu avant lequel le navire ne peut recevoir aucun ordre. */
  verrou: number;
  /** Visible de tous jusqu'à cet instant. */
  expose: number;
  mouv: { vx: number; vy: number; fin: number } | null;
  act: ActionNavire | null;
  sonarPret: number;
  sonarJusqu: number;
  ravRecus: number;
  coule: boolean;
}

export interface JoueurBN {
  id: JoueurId;
  pseudo: string;
  place: number;
  ia: boolean;
  /** null en mode individuel. */
  equipe: number | null;
  couleur: number;
  score: number;
  dernierMouv: number;
  elimine: boolean;
  /** IA : temps de jeu avant lequel elle ne rejoue pas (rythme humain). */
  iaPret: number;
}

export interface TorpilleBN {
  id: string;
  navire: string;
  joueurId: JoueurId;
  x: number;
  y: number;
  dx: number;
  dy: number;
  restant: number;
  degats: number;
}

export interface LigneJournal {
  t: number;
  texte: string;
  /** Lu par la narration vocale de la console. */
  narr?: boolean;
}

export interface VainqueurBN {
  /** Clés gagnantes : id d'équipe (équipes) ou id de joueur (individuel). */
  cles: string[];
  vainqueurs: JoueurId[];
  titre: string;
  histoire: string;
  scores: { cle: string; nom: string; points: number; navires: number; pv: number }[];
}

export interface EtatBN {
  mode: ModeBN;
  config: Config;
  /** Temps de jeu (s) : avance uniquement par `avancer`. Aucune horloge murale dans l'état. */
  t: number;
  joueurs: JoueurBN[];
  navires: NavireBN[];
  torpilles: TorpilleBN[];
  journal: LigneJournal[];
  /** Narration vocale produite pendant le dernier avancement. */
  narr: string | null;
  /** Paires de joueurs alliés qui se connaissent (mode découverte) : « idA|idB », triées. */
  reconnus: string[];
  /** Secondes passées à proximité, par paire de navires alliés (mode découverte). */
  proxim: Record<string, number>;
  compteur: number;
  vainqueur: VainqueurBN | null;
}

export interface Ctx {
  d: EtatBN;
  ev: Evenement[];
  rng: Rng;
}
