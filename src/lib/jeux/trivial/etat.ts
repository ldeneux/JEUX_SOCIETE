import type { JoueurId } from '../contract';
import type { Config, Tranche } from './config';

export type PhaseTr = 'age' | 'theme' | 'question' | 'revelation';

export interface JoueurTr {
  id: JoueurId; pseudo: string; place: number; ia: boolean;
  /** Tranche d'âge choisie sur le téléphone (mode « adapté ») ; null tant qu'elle n'est pas choisie. */
  tranche: Tranche | null;
  /** Tranches de questions demandées avec les badges (absent = seulement son âge). */
  tranches?: Tranche[];
  /** Édition choisie par le joueur (absente = celle de la console). */
  edition?: string;
  partsRequises?: number;
  bonnes: number; posees: number;
  /** Bonnes réponses par thème, et thèmes validés. */
  parTheme: Record<string, number>;
  valides: string[];
}

/** Question en cours, avec l'ordre de choix déjà mélangé. `bonne` et `expl` sont secrets tant que la phase est « question ». */
export interface QCourante {
  id: string; theme: string; texte: string;
  choix: string[]; bonne: number; expl: string[];
  orale: string; detail: string; image?: string; difficulte: number;
  /** Niveau de la question, affiché en badge (« 6ème », « Ado »…). */
  niveau?: string;
  /** Écart (en tranches) entre la question et le joueur : 0 = pile pour son âge. */
  ecart: number;
  /** Index du choix du joueur (null = pas de réponse dans le temps). Renseigné à la révélation. */
  reponse: number | null; correct: boolean | null;
}

export interface FinTr {
  titre: string; resume: string; vainqueurs: JoueurId[];
  scores: { id: JoueurId; pseudo: string; bonnes: number; posees: number; valides: number }[];
}

export interface EtatTr {
  config: Config;
  mode: 'adapte' | 'commun';
  joueurs: JoueurTr[];
  courant: number;
  /** Numéro du tour de table (chacun joue une question par tour ; la victoire se vérifie à la fin du tour). */
  tour: number;
  phase: PhaseTr;
  propositions: string[];
  courante: QCourante | null;
  /** Questions déjà posées dans la partie (pas de répétition tant qu'il reste des questions dans le thème). */
  vus: string[];
  /** Nombre de thèmes à valider pour gagner. */
  partsRequises: number;
  nbThemes: number;
  journal: { n: number; texte: string }[];
  compteur: number;
  fin: FinTr | null;
  iaPretA?: number;
}
