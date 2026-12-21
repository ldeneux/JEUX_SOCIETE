/**
 * Cartes et prises de la SCOPA (jeu italien de 40 cartes). Carte = entier 0 à 39 : couleur*10 + (valeur - 1).
 * Couleurs : 0 Deniers (Denari), 1 Coupes (Coppe), 2 Épées (Spade), 3 Bâtons (Bastoni). Valeurs 1 à 7, puis 8 Valet (Fante), 9 Cavalier (Cavallo), 10 Roi (Re).
 */
export const NOMS_COULEURS = ['Deniers', 'Coupes', 'Épées', 'Bâtons'] as const;
export const NOMS_FIGURES: Record<number, string> = { 1: 'As', 8: 'Valet', 9: 'Cavalier', 10: 'Roi' };
/** Le 7 de Deniers : le « settebello », qui vaut un point à lui seul. */
export const SETTEBELLO = 6;

export const valeur = (id: number): number => (id % 10) + 1;
export const couleur = (id: number): number => Math.floor(id / 10);
export const nomCarte = (id: number): string => `${NOMS_FIGURES[valeur(id)] ?? valeur(id)} de ${NOMS_COULEURS[couleur(id)]}`;
export const paquetScopa = (): number[] => Array.from({ length: 40 }, (_, i) => i);

/** Valeur d'une carte à la primiera : 7 = 21, 6 = 18, As = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figures = 10. */
const PRIMIERA: Record<number, number> = { 7: 21, 6: 18, 1: 16, 5: 15, 4: 14, 3: 13, 2: 12, 8: 10, 9: 10, 10: 10 };

/** Primiera d'une pile : la meilleure carte de CHAQUE couleur (il faut les quatre couleurs, sinon null). */
export function primiera(cartes: number[]): number | null {
  const meilleur = [0, 0, 0, 0];
  for (const c of cartes) meilleur[couleur(c)] = Math.max(meilleur[couleur(c)], PRIMIERA[valeur(c)]);
  return meilleur.every((x) => x > 0) ? meilleur.reduce((a, b) => a + b, 0) : null;
}

/**
 * Prises possibles en jouant `carte` :
 *  - si une ou plusieurs cartes de MÊME VALEUR sont sur la table, il faut en prendre une seule (jamais une somme) ;
 *  - sinon, toute combinaison de cartes de la table dont la somme égale la valeur jouée ;
 *  - aucune prise possible : liste vide (la carte est posée sur la table).
 */
export function optionsCapture(table: number[], carte: number): number[][] {
  const v = valeur(carte);
  const egales = table.filter((t) => valeur(t) === v);
  if (egales.length) return egales.map((t) => [t]);
  const tri = [...table].sort((a, b) => valeur(a) - valeur(b) || a - b);
  const res: number[][] = [];
  const choix: number[] = [];
  const dfs = (debut: number, somme: number) => {
    if (somme === v) { res.push([...choix]); return; }
    for (let k = debut; k < tri.length; k++) {
      const x = valeur(tri[k]);
      if (somme + x > v) break; // trié par valeur croissante
      choix.push(tri[k]); dfs(k + 1, somme + x); choix.pop();
    }
  };
  dfs(0, 0);
  return res;
}

/** Une prise proposée est-elle l'une des prises autorisées ? (ordre indifférent) */
export function priseValide(table: number[], carte: number, prise: number[]): boolean {
  if (new Set(prise).size !== prise.length || prise.some((p) => !table.includes(p))) return false;
  const options = optionsCapture(table, carte);
  if (!options.length) return prise.length === 0;
  const cle = [...prise].sort((a, b) => a - b).join(',');
  return options.some((o) => [...o].sort((a, b) => a - b).join(',') === cle);
}
