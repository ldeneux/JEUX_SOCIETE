import type { JoueurId } from '../contract';
import type { Config } from './config';

export type PhaseP = 'preflop' | 'flop' | 'turn' | 'river' | 'abattage' | 'rachat' | 'fin';
export type VarianteP = 'classique' | 'gage' | 'strip';

/** Gage : `jetons` = carte tirée pour regagner des jetons ; `recompense` = gage choisi par le gagnant. */
export interface GageP { pour: JoueurId; texte: string; categorie: string; code?: string; image?: string; genre: 'jetons' | 'recompense' }
export interface Proposition { code?: string; texte: string; categorie: string; image?: string }

export interface JoueurP {
  id: JoueurId; pseudo: string; place: number; ia: boolean;
  jetons: number;
  /** Cartes privées (secret). */
  main: string[];
  /** Mise du tour d'enchères en cours, et total engagé dans la main. */
  mise: number; total: number;
  couche: boolean; tapis: boolean; parle: boolean; elimine: boolean;
  /** Strip : vêtements restants (à vendre). */
  vetements: string[];
  /** À sec : doit vendre un vêtement (strip) ou accomplir un gage (gage) pour continuer. */
  rachat: boolean;
  gage: GageP | null;
}

export interface PotAbattage { montant: number; gagnants: JoueurId[]; main: string }
export interface Abattage { pots: PotAbattage[]; reveles: Record<JoueurId, string[]> }

export interface EtatP {
  config: Config;
  mode: string;
  joueurs: JoueurP[];
  pioche: string[];
  tableau: string[];
  phase: PhaseP;
  numeroMain: number;
  /** Index (dans `joueurs`) du donneur, de la petite et de la grosse blind. */
  donneur: number; sb: number; bb: number;
  pb: number; gb: number;
  /** Index du joueur dont c'est le tour (-1 si personne). */
  courant: number;
  miseMax: number;
  relanceMin: number;
  abattage: Abattage | null;
  /** Ids des joueurs éliminés, dans l'ordre. */
  elimines: JoueurId[];
  gagesVus: number[];
  /** Récompense du gagnant (adulte) : il choisit un gage parmi des propositions, et pour qui. */
  recompense: { gagnant: JoueurId; propositions: Proposition[]; choisie: boolean; cible: JoueurId | null } | null;
  journal: { n: number; texte: string }[];
  compteur: number;
  narr: string | null;
  fin: { vainqueurs: JoueurId[]; titre: string; resume: string; classement: { id: JoueurId; pseudo: string; jetons: number }[] } | null;
  iaPretA?: number;
}
