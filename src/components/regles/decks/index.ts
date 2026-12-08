import type { Diaporama } from '../types';

/**
 * Registre des règles illustrées. Chargement paresseux : le contenu d'un jeu n'est téléchargé qu'à la première ouverture.
 * Ajouter un jeu : créer decks/<jeu>.ts (export d'un Diaporama) puis ajouter une ligne ici.
 */
export type CodeJeu = 'cluedo';

export const DECKS: Record<CodeJeu, () => Promise<Diaporama>> = {
  cluedo: () => import('./cluedo').then((m) => m.cluedo),
};

export const jeuxAvecRegles = Object.keys(DECKS) as CodeJeu[];
