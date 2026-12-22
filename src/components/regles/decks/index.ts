import type { Diaporama } from '../types';

/**
 * Registre des règles illustrées. Chargement paresseux : le contenu d'un jeu n'est téléchargé qu'à la première ouverture.
 * Ajouter un jeu : créer decks/<jeu>.ts (export d'un Diaporama) puis ajouter une ligne ici.
 */
export type CodeJeu = 'cluedo' | 'loupgarou' | 'bataille' | 'uno' | 'poker' | 'skyjo' | 'tarot' | 'scopa';

export const DECKS: Record<CodeJeu, () => Promise<Diaporama>> = {
  cluedo: () => import('./cluedo').then((m) => m.cluedo),
  loupgarou: () => import('./loupgarou').then((m) => m.loupgarou),
  bataille: () => import('./bataille').then((m) => m.bataille),
  uno: () => import('./uno').then((m) => m.uno),
  poker: () => import('./poker').then((m) => m.poker),
  skyjo: () => import('./skyjo').then((m) => m.skyjo),
  tarot: () => import('./tarot').then((m) => m.tarot),
  scopa: () => import('./scopa').then((m) => m.scopa),
};

export const jeuxAvecRegles = Object.keys(DECKS) as CodeJeu[];
