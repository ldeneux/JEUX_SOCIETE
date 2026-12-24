import type { JoueurId } from '../contract';
import type { Config } from './config';

export interface JoueurSix {
  id: JoueurId; pseudo: string; place: number; ia: boolean;
  /** Les cartes en main, triées (secret). */
  main: number[];
  /** Carte choisie ce tour, face cachée jusqu'à ce que tous aient choisi (secret). */
  choix: number | null;
  /** Cartes ramassées pendant la manche. */
  ramasses: number[];
  /** Têtes de bœuf des manches précédentes. */
  points: number;
}
export interface GageSix { pour: JoueurId; texte: string; categorie: string; image?: string; /** Carte du jeu de couple (ex. PF02) quand le gage vient de jeux.couple_cartes. */ code?: string; manche: number }
/** Ce qui s'est passé pour une carte : où elle est posée, et les cartes ramassées le cas échéant. */
export interface PoseSix { joueur: JoueurId; carte: number; rangee: number; ramasse: number[]; raison: 'pose' | 'sixieme' | 'trop_petite' }
export interface BilanSix { joueur: JoueurId; pseudo: string; manche: number; total: number }
export type PhaseSix = 'choix' | 'rangee' | 'entre';

export interface EtatSix {
  config: Config;
  mode: 'partie' | 'manche';
  joueurs: JoueurSix[];
  rangees: number[][];
  phase: PhaseSix;
  manche: number;
  tour: number;
  /** Cartes révélées d'un tour, à poser par ordre croissant. */
  file: { joueur: JoueurId; carte: number }[];
  /** Joueur qui doit choisir une rangée à ramasser (sa carte est plus petite que toutes les rangées). */
  attendRangee: JoueurId | null;
  poses: PoseSix[];
  dernierTour: PoseSix[];
  bilan: BilanSix[] | null;
  gage: GageSix | null;
  gagesVus: number[];
  journal: { n: number; texte: string }[];
  compteur: number;
  narr: string | null;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; scores: { joueur: JoueurId; pseudo: string; total: number }[] } | null;
  iaPretA?: number;
}
