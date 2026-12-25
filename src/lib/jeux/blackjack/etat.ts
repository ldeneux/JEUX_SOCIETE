import type { JoueurId } from '../contract';
import type { Config } from './config';

export type StatutBJ = 'attente' | 'jeu' | 'rester' | 'double' | 'bust' | 'blackjack';
export interface JoueurB {
  id: JoueurId; pseudo: string; place: number; ia: boolean;
  jetons: number;
  /** Mise de la main en cours (null = pas encore misé). Doublée en cas de « doubler ». */
  mise: number | null;
  /** Mise de départ de la main (avant doublement), pour proposer « même mise ». */
  derniereMise: number;
  cartes: number[];
  statut: StatutBJ;
  /** Résultat net de la main (jetons gagnés ou perdus), connu une fois la main résolue. */
  gain: number | null;
  /** Plus assez de jetons pour la mise minimale : il regarde la fin de la partie. */
  elimine: boolean;
}
export interface GageB { pour: JoueurId; texte: string; categorie: string; image?: string; code?: string; main: number }
export interface ResumeB { id: JoueurId; pseudo: string; mise: number; gain: number; jetons: number; cartes: number[]; total: number; statut: StatutBJ }
export type PhaseB = 'mise' | 'jeu' | 'entre';

export interface EtatB {
  config: Config;
  mode: 'partie' | 'rapide';
  joueurs: JoueurB[];
  /** Sabot de 6 jeux, mélangé à nouveau quand il en reste moins d'un jeu et demi. Jamais envoyé aux écrans. */
  sabot: number[];
  croupier: number[];
  /** Carte cachée du croupier retournée ? */
  revele: boolean;
  phase: PhaseB;
  courant: number;
  main: number;
  nbMains: number;
  recap: { croupier: number[]; totalCroupier: number; joueurs: ResumeB[] } | null;
  gage: GageB | null;
  gagesVus: number[];
  journal: { n: number; texte: string }[];
  compteur: number;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; scores: { id: JoueurId; pseudo: string; jetons: number }[] } | null;
  iaPretA?: number;
}
