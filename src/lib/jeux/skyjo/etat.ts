import type { JoueurId } from '../contract';
import type { Config } from './config';

/** Une case de la grille : valeur de la carte et face visible ou non. `null` = colonne retirée. */
export interface CaseS { v: number; revele: boolean }

export interface JoueurS {
  id: JoueurId;
  pseudo: string;
  place: number;
  ia: boolean;
  /** 12 cases, colonne par colonne : colonne c = cases c*3 à c*3+2. */
  grille: (CaseS | null)[];
  /** Total des manches terminées. */
  total: number;
  /** Score de la manche qui vient de finir (null en cours de manche). */
  scoreManche: number | null;
}

export interface GageS { pour: JoueurId; texte: string; categorie: string; image?: string; /** Carte du jeu de couple (ex. PF02) quand le gage vient de jeux.couple_cartes. */ code?: string; manche: number }
export interface ResumeS { id: JoueurId; pseudo: string; total: number; scoreManche: number | null; doubleDe?: boolean }

export type PhaseS = 'depart' | 'tour' | 'entre';

export interface EtatS {
  config: Config;
  mode: 'partie' | 'manche';
  joueurs: JoueurS[];
  pioche: number[];
  /** La dernière valeur est le dessus de la défausse. */
  defausse: number[];
  phase: PhaseS;
  courant: number;
  /** Carte tenue en main pendant le tour (visible de tous). */
  tenue: { valeur: number; source: 'pioche' | 'defausse' } | null;
  /** On vient de défausser la carte piochée : il faut retourner une carte cachée. */
  aReveler: boolean;
  /** Joueur qui a fini de retourner sa grille et déclenché le dernier tour. */
  declencheur: JoueurId | null;
  /** Joueurs qui doivent encore jouer leur dernier tour. */
  restants: JoueurId[];
  manche: number;
  /** Récapitulatif de la manche qui vient de s'achever (pendant la pause). */
  recap: ResumeS[] | null;
  gage: GageS | null;
  gagesVus: number[];
  journal: { n: number; texte: string }[];
  compteur: number;
  narr: string | null;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; scores: ResumeS[] } | null;
  iaPretA?: number;
}
