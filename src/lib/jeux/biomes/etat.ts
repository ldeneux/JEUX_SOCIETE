import type { JoueurId, Evenement, Rng } from '../contract';
import type { Ressource } from '../eldoria/monde';
import type { Config } from './config';

export type Phase = 'recolte' | 'marche' | 'expansion' | 'fin';
export const PHASES_B: Phase[] = ['recolte', 'marche', 'expansion', 'fin'];
export type Amenagement = 'none' | 'renewable' | 'extractive';

export interface JoueurB {
  id: JoueurId;
  pseudo: string;
  place: number;
  ia: boolean;
  /** Code du peuple (inuits, samis…). */
  peuple: string;
  ressources: Record<Ressource, number>;
  pioche: string[];
  main: string[];
  defausse: string[];
  /** Points de vie du peuple (vitalité). Règle provisoire : voir `parametres` de regles.ts. */
  pv: number;
  /** Dernière action publique, pour le radar des adversaires. */
  derniere: string | null;
  /** A fini de jouer cette phase (permet d'abréger le temps). */
  pret: boolean;
  /** IA : temps de jeu avant lequel elle ne rejoue pas. */
  iaPret: number;
}

export interface TerritoireB {
  id: string;
  proprietaire: JoueurId | null;
  /** Tour de la prise de possession. */
  depuis: number;
  amenagement: Amenagement;
  /** Nom de la carte d'aménagement posée (affiché sur la console). */
  amenagementNom: string | null;
  /** Réserve naturelle : interdit l'extractif et rapporte de l'Équilibre chaque tour. */
  reserve: number;
  especes: number;
}

/** Une Communauté ou un Guide posé sur un territoire : sa Pression attaque, sa Résilience défend. */
export interface PoseB {
  n: number;
  tour: number;
  joueurId: JoueurId;
  carte: string;
  nom: string;
  territoire: string;
  pression: number;
  resilience: number;
}

export interface OffreB {
  id: number;
  de: JoueurId;
  donne: Ressource;
  /** Contre-offres cachées jusqu'à la révélation : joueur → ressource proposée en échange. */
  contres: Record<JoueurId, Ressource>;
  conclue: boolean;
}

/** Carte récemment jouée sur la table (flux de la console). */
export interface CarteJouee { n: number; code: string; nom: string; type: string; peuple: string; joueur: string; texte: string; tour: number; phase: Phase }

/** Dernier événement tiré par le maître du jeu : il reste affiché jusqu'au suivant. */
export interface EvenementB { titre: string; texte: string; biome: string; impact: number; pv: string[]; tour: number }

export interface EntreeJournal { n: number; tour: number; icone: string; texte: string }

export interface Annonce { icone: string; titre: string; texte: string; t: number }

export type Fin =
  | { type: 'victoire'; gagnants: JoueurId[]; raison: string }
  | { type: 'catastrophe'; gagnants: JoueurId[] }
  | { type: 'annee'; gagnants: JoueurId[] };

export interface EtatB {
  config: Config;
  /** Temps de jeu (s) : n'avance que par `avancer`. Aucune horloge murale. */
  t: number;
  phase: Phase;
  phaseDebut: number;
  phaseFin: number;
  tour: number;
  saisonIdx: number;
  tourSaison: number;
  annee: number;
  equilibre: number;
  joueurs: JoueurB[];
  territoires: TerritoireB[];
  poses: PoseB[];
  marche: { offres: OffreB[]; revele: boolean };
  journal: EntreeJournal[];
  annonce: Annonce | null;
  recentes: CarteJouee[];
  evenement: EvenementB | null;
  /** Texte lu par la narration de la console pendant le dernier avancement. */
  narr: string | null;
  compteur: number;
  fin: Fin | null;
}

export interface Ctx { d: EtatB; ev: Evenement[]; rng: Rng }
