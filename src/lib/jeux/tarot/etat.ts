import type { JoueurId } from '../contract';
import type { Config } from './config';
import type { Couleur } from './cartes';

export type PhaseT = 'encheres' | 'appel' | 'ecart' | 'jeu' | 'entre';
export const NOM_CONTRAT = ['Passe', 'Prise', 'Garde', 'Garde sans le chien', 'Garde contre le chien'] as const;
export const MULT_CONTRAT = [0, 1, 2, 4, 6] as const;

export interface JoueurT { id: JoueurId; pseudo: string; place: number; ia: boolean; main: string[]; total: number; scoreDonne: number | null }
export interface PoigneeT { joueur: JoueurId; atouts: string[]; niveau: 'simple' | 'double' | 'triple' }
export interface GageT { pour: JoueurId; texte: string; categorie: string; image?: string; /** Carte du jeu de couple (ex. PF02) quand le gage vient de jeux.couple_cartes. */ code?: string; donne: number }
export interface LigneScore { id: JoueurId; pseudo: string; scoreDonne: number; total: number }
export interface BilanDonne {
  contrat: number; preneur: JoueurId; partenaire: JoueurId | null; reussi: boolean; points: number; requis: number; bouts: number; ecartPoints: number;
  lignes: LigneScore[]; petitAuBout: 'preneur' | 'defense' | null; chelem: boolean; poignees: PoigneeT[]; detail: string;
}

export interface EtatT {
  config: Config;
  joueurs: JoueurT[];
  phase: PhaseT;
  donne: number;
  donneur: number;
  /** Premier à parler aux enchères et premier à jouer. */
  premier: number;
  courant: number;
  chien: string[];
  chienVisible: boolean;
  /** Une enchère par joueur, dans l'ordre de parole (0 = passe). */
  encheres: { joueur: JoueurId; contrat: number }[];
  contrat: number;
  preneur: JoueurId | null;
  roiAppele: Couleur | null;
  /** Secret : le partenaire du preneur à 5 joueurs (null = seul ou pas de partenaire). */
  partenaire: JoueurId | null;
  partenaireConnu: boolean;
  /** Atouts écartés (visibles de tous), et nombre de cartes écartées. */
  ecartAtouts: string[];
  ecart: string[];
  /** À qui comptent les cartes écartées ou le chien non pris : au preneur (prise, garde, garde sans) ou à la défense (garde contre). */
  ecartPour: 'preneur' | 'defense';
  /** Nombre de plis gagnés par chaque joueur. */
  victoires: Record<JoueurId, number>;
  /** Plis gagnés par chaque joueur (cartes empilées). */
  piles: Record<JoueurId, string[]>;
  /** Plis en cours : cartes jouées dans l'ordre et couleur du pli (t = atout, null = seule l'Excuse a été jouée). */
  pli: { cartes: { joueur: JoueurId; carte: string }[]; couleur: Couleur | 't' | null };
  dernierPli: { cartes: { joueur: JoueurId; carte: string }[]; gagnant: JoueurId } | null;
  numeroPli: number;
  nbPlis: number;
  /** Excuses jouées : propriétaire et camp gagnant du pli, pour la compensation d'un demi-point. */
  excuses: { joueur: JoueurId; gagnantPli: JoueurId }[];
  petit: { joueur: JoueurId; gagnantPli: JoueurId } | null;
  poignees: PoigneeT[];
  aJoue: JoueurId[];
  bilan: BilanDonne | null;
  gage: GageT | null;
  gagesVus: number[];
  journal: { n: number; texte: string }[];
  compteur: number;
  narr: string | null;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; scores: LigneScore[] } | null;
  iaPretA?: number;
}
