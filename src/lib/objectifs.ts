/**
 * Objectif de questions PAR THÈME d'une édition, en compte rond.
 * Par défaut 100, puis paliers de 50 (150, 200…) dès que le thème le plus rempli dépasse le palier.
 * Pour imposer un objectif à une édition, l'ajouter dans FIXES (ex. noel: 150).
 */
const FIXES: Record<string, number> = {};
/** La Gold Edition réunit les autres : pas d'objectif propre. */
export const SANS_OBJECTIF = ['gold'];

export const objectifTheme = (edition: string, totaux: number[]): number =>
  FIXES[edition] ?? Math.max(100, Math.ceil(Math.max(0, ...totaux) / 50) * 50);
/** Pourcentage atteint, plafonné à 100 (arrondi vers le bas : 100 % = objectif vraiment atteint). */
export const avancement = (n: number, objectif: number): number => Math.min(100, Math.floor((n * 100) / objectif));
