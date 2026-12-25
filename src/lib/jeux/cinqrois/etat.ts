import type { JoueurId } from '../contract';
import type { Config } from './config';

export interface JoueurC {
  id: JoueurId; pseudo: string; place: number; ia: boolean;
  main: number[];
  /** Total des manches terminées. */
  total: number;
  /** Score de la manche qui vient de finir (null en cours de manche). */
  scoreManche: number | null;
}
export interface GageC { pour: JoueurId; texte: string; categorie: string; image?: string; /** Carte du jeu de couple (ex. PF02) quand le gage vient de jeux.couple_cartes. */ code?: string; manche: number }
export interface ResumeC { id: JoueurId; pseudo: string; total: number; scoreManche: number | null; sorti?: boolean; main: number[]; groupes: number[][]; restantes: number[] }

export type PhaseC = 'piocher' | 'defausser' | 'entre';

export interface EtatC {
  config: Config;
  mode: 'partie' | 'courte';
  joueurs: JoueurC[];
  pioche: number[];
  /** La dernière carte est le dessus de la défausse. */
  defausse: number[];
  phase: PhaseC;
  courant: number;
  donneur: number;
  /** Numéro de la manche (1 à nbManches) ; elle distribue manche + 2 cartes et la valeur manche + 2 est sauvage. */
  manche: number;
  nbManches: number;
  /** Carte qu'on vient de prendre pendant ce tour (et d'où elle vient). On ne peut pas la rejeter si elle vient de la défausse. */
  derniere: { carte: number; source: 'pioche' | 'defausse' } | null;
  /** Joueur qui s'est couché (a rangé toute sa main) : les autres jouent un dernier tour. */
  sorti: JoueurId | null;
  restants: JoueurId[];
  recap: ResumeC[] | null;
  gage: GageC | null;
  gagesVus: number[];
  journal: { n: number; texte: string }[];
  compteur: number;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; scores: ResumeC[] } | null;
  iaPretA?: number;
}
