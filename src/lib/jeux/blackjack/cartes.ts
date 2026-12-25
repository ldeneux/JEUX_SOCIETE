/** Cartes du Blackjack : entier 0..51, rang = c % 13 (0 = as, 1 = 2 … 9 = 10, 10 = valet, 11 = dame, 12 = roi), couleur = c / 13 (0 pique, 1 cœur, 2 carreau, 3 trèfle). */
export const COULEURS_BJ = ['♠', '♥', '♦', '♣'] as const;
export const NB_PAQUETS = 6;
export const rang = (c: number): number => c % 13;
export const couleur = (c: number): number => Math.floor(c / 13);
export const libelleRang = (c: number): string => ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'D', 'R'][rang(c)];
/** Valeur d'une carte (l'as vaut 11 ici ; `total` le ramène à 1 si besoin). */
export const valeurCarte = (c: number): number => (rang(c) === 0 ? 11 : Math.min(rang(c) + 1, 10));

export interface TotalBJ { total: number; souple: boolean; blackjack: boolean; bust: boolean }
export function total(cartes: number[]): TotalBJ {
  let t = 0, as = 0;
  for (const c of cartes) { t += valeurCarte(c); if (rang(c) === 0) as++; }
  while (t > 21 && as > 0) { t -= 10; as--; }
  return { total: t, souple: as > 0 && t <= 21, blackjack: cartes.length === 2 && t === 21, bust: t > 21 };
}
export const nouveauSabot = (melanger: (a: number[]) => number[]): number[] =>
  melanger(Array.from({ length: 52 * NB_PAQUETS }, (_, i) => i % 52));
