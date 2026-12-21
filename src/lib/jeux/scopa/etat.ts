import type { JoueurId } from '../contract';
import type { Config } from './config';

export interface JoueurSc { id: JoueurId; pseudo: string; place: number; ia: boolean; /** Index de l'unité (joueur seul ou équipe). */ unite: number; main: number[] }
/** Unité de score : un joueur seul, ou une équipe de deux à 4 joueurs. */
export interface UniteSc { membres: JoueurId[]; prises: number[]; scope: number; /** Total des manches terminées. */ points: number }
export interface GageSc { pour: JoueurId; texte: string; categorie: string; image?: string; /** Carte du jeu de couple (ex. PF02) quand le gage vient de jeux.couple_cartes. */ code?: string; manche: number }

/** Décompte d'une unité à la fin d'une manche. */
export interface BilanSc {
  unite: number; noms: string; cartes: number; denari: number; settebello: boolean; primiera: number | null; scope: number;
  /** Points marqués pendant la manche, détail et total de la partie. */
  gagnes: number; details: string[]; total: number;
}
export interface DernierCoup { joueur: JoueurId; carte: number; prise: number[]; scopa: boolean }
export type PhaseSc = 'jeu' | 'entre';

export interface EtatSc {
  config: Config;
  mode: 'partie' | 'manche';
  joueurs: JoueurSc[];
  unites: UniteSc[];
  table: number[];
  pioche: number[];
  courant: number;
  donneur: number;
  /** Numéro de la donne dans la manche (3 cartes chacun à chaque donne). */
  donne: number;
  manche: number;
  phase: PhaseSc;
  /** Unité qui a pris en dernier : elle ramasse les cartes restant sur la table à la fin de la manche. */
  derniere: number | null;
  dernier: DernierCoup | null;
  bilan: BilanSc[] | null;
  gage: GageSc | null;
  gagesVus: number[];
  journal: { n: number; texte: string }[];
  compteur: number;
  narr: string | null;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; scores: { unite: number; noms: string; total: number }[] } | null;
  iaPretA?: number;
}
