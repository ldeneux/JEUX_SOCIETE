import type { JoueurId } from '../contract';
import type { CouleurUno } from '../cartes/paquets';
import type { Config } from './config';

export type ModeU = 'manche' | 'points';

export interface JoueurU {
  id: JoueurId;
  pseudo: string;
  place: number;
  ia: boolean;
  /** Codes des cartes en main (secret). */
  main: string[];
  /** A annoncé « UNO ! » pour sa carte restante. */
  unoDit: boolean;
  score: number;
  manchesGagnees: number;
}

export interface GageU { pour: JoueurId; texte: string; categorie: string; image?: string; /** Carte du jeu de couple (ex. PF02) quand le gage vient de jeux.couple_cartes. */ code?: string; manche: number }

export interface Resume { id: JoueurId; pseudo: string; score: number; manchesGagnees: number }

export interface EtatU {
  config: Config;
  mode: ModeU;
  joueurs: JoueurU[];
  pioche: string[];
  /** La dernière carte est le dessus de la défausse. */
  defausse: string[];
  couleur: CouleurUno;
  sens: 1 | -1;
  courant: number;
  /** Cartes à piocher en attente (cumul activé). */
  aPiocher: number;
  /** Carte jouable piochée ce tour : on peut la jouer ou passer. */
  aPioche: string | null;
  /** Joueur qui n'a pas annoncé UNO : il peut être attrapé jusqu'à ce que le suivant joue. */
  sansUno: JoueurId | null;
  manche: number;
  entreManches: boolean;
  gagnantManche: JoueurId | null;
  gage: GageU | null;
  gagesVus: number[];
  journal: { n: number; texte: string }[];
  compteur: number;
  narr: string | null;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; scores: Resume[] } | null;
  /** Rythme des IA : instant (ms) avant lequel elles ne rejouent pas. */
  iaPretA?: number;
}
