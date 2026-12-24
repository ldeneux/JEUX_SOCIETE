import type { JoueurId } from '../contract';
import type { Config } from './config';

export type EtatJoueurF7 = 'actif' | 'reste' | 'brule';
export interface JoueurF7 {
  id: JoueurId; pseudo: string; place: number; ia: boolean;
  /** Total des manches précédentes. */
  total: number;
  /** Cartes posées devant soi (nombres, modificateurs, Seconde chance). */
  devant: string[];
  etat: EtatJoueurF7;
  /** Arrêté par une carte Gel (il marque ses points, comme s'il s'était arrêté). */
  gele: boolean;
}
/** Une carte action à résoudre : `de` (qui la détient) choisit la cible. */
export interface Effet { type: 'gel' | 'trois' | 'chance'; de: JoueurId; carte: string }
export interface GageF7 { pour: JoueurId; texte: string; categorie: string; image?: string; /** Carte du jeu de couple (ex. PF02) quand le gage vient de jeux.couple_cartes. */ code?: string; manche: number }
export interface BilanF7 { joueur: JoueurId; pseudo: string; manche: number; total: number; brule: boolean; flip7: boolean }
export type PhaseF7 = 'donne' | 'tour' | 'cible' | 'entre';

export interface EtatF7 {
  config: Config;
  mode: 'partie' | 'manche';
  joueurs: JoueurF7[];
  pioche: string[];
  defausse: string[];
  donneur: number;
  /** Index du joueur dont c'est le tour. */
  courant: number;
  phase: PhaseF7;
  /** Distribution initiale : prochain joueur à servir et nombre de joueurs restant à servir. */
  donneIdx: number;
  donneRestant: number;
  effets: Effet[];
  /** Joueur qui a réuni 7 nombres différents : la manche s'arrête aussitôt. */
  flip7: JoueurId | null;
  manche: number;
  bilan: BilanF7[] | null;
  gage: GageF7 | null;
  gagesVus: number[];
  journal: { n: number; texte: string }[];
  compteur: number;
  narr: string | null;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; scores: { joueur: JoueurId; pseudo: string; total: number }[] } | null;
  iaPretA?: number;
}
