/** Cartes de « 6 qui prend ! » : 104 cartes numérotées de 1 à 104, chacune avec 1 à 7 têtes de bœuf (les points de pénalité). */

/** Têtes de bœuf : 55 = 7 ; multiples de 11 = 5 ; multiples de 10 = 3 ; multiples de 5 = 2 ; les autres = 1. */
export function tetes(n: number): number {
  if (n === 55) return 7;
  if (n % 11 === 0) return 5;
  if (n % 10 === 0) return 3;
  if (n % 5 === 0) return 2;
  return 1;
}

export const paquetSix = (): number[] => Array.from({ length: 104 }, (_, i) => i + 1);
export const penalite = (cartes: number[]): number => cartes.reduce((a, c) => a + tetes(c), 0);

/** Rangée où poser `carte` : celle dont la dernière carte est la plus grande parmi celles qui sont plus petites. -1 si la carte est plus petite que toutes (il faut alors ramasser une rangée). */
export function rangeeCible(rangees: number[][], carte: number): number {
  let meilleure = -1;
  let fin = 0;
  rangees.forEach((r, i) => {
    const derniere = r[r.length - 1];
    if (derniere < carte && derniere > fin) { fin = derniere; meilleure = i; }
  });
  return meilleure;
}

/** Rangée la moins coûteuse à ramasser (à égalité : la plus courte, puis la première). */
export function rangeeLaMoinsChere(rangees: number[][]): number {
  let best = 0;
  rangees.forEach((r, i) => {
    const p = penalite(r), q = penalite(rangees[best]);
    if (p < q || (p === q && r.length < rangees[best].length)) best = i;
  });
  return best;
}
