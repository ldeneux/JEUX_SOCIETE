/**
 * CARTES ET COMBINAISONS DES 5 ROIS (jeu de rami à 5 couleurs, 2 jeux de 58 cartes = 116 cartes).
 * Une carte est un entier 0..115 : 0..109 = 2 exemplaires de 5 couleurs × 11 valeurs (3 à 13 = 3…10, valet, dame, roi), 110..115 = jokers.
 * Les jokers et les cartes de la valeur de la manche sont des jokers (« sauvages »). Une combinaison = brelan (3 cartes ou plus de même valeur)
 * ou suite (3 cartes ou plus qui se suivent dans la même couleur). `analyser` trouve le meilleur rangement possible d'une main.
 */
export const COULEURS = ['E', 'P', 'T', 'C', 'D'] as const; // étoile, pique, trèfle, cœur, carreau
export const NOM_COULEUR = ['Étoile', 'Pique', 'Trèfle', 'Cœur', 'Carreau'] as const;
export const NB_CARTES = 116;
export const PREMIER_JOKER = 110;

export interface CarteC { s: number; r: number } // s = couleur 0..4 (-1 = joker), r = valeur 3..13 (0 = joker)
export function carte(c: number): CarteC {
  if (c >= PREMIER_JOKER) return { s: -1, r: 0 };
  const i = c % 55;
  return { s: Math.floor(i / 11), r: 3 + (i % 11) };
}
export const estJoker = (c: number): boolean => c >= PREMIER_JOKER;
export const estSauvage = (c: number, sauvage: number): boolean => c >= PREMIER_JOKER || carte(c).r === sauvage;
/** Points d'une carte restée en main : joker 50, valeur sauvage de la manche 20, sinon sa valeur (valet 11, dame 12, roi 13). */
export const points = (c: number, sauvage: number): number => (c >= PREMIER_JOKER ? 50 : carte(c).r === sauvage ? 20 : carte(c).r);
export const libelleValeur = (r: number): string => (r === 11 ? 'V' : r === 12 ? 'D' : r === 13 ? 'R' : String(r));

const popcount = (x: number): number => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const ctz = (x: number): number => 31 - Math.clz32(x & -x);

/** Vrai si ces cartes forment à elles seules un brelan ou une suite valide (jokers compris). */
export function combinaisonValide(cs: number[], sauvage: number): boolean {
  const k = cs.length;
  if (k < 3) return false;
  const nat = cs.filter((c) => !estSauvage(c, sauvage)).map(carte);
  if (!nat.length) return true;
  if (nat.every((x) => x.r === nat[0].r)) return true;
  if (k > 11 || !nat.every((x) => x.s === nat[0].s)) return false;
  const rs = nat.map((x) => x.r);
  if (new Set(rs).size !== rs.length) return false;
  const rmin = Math.min(...rs), rmax = Math.max(...rs);
  return rmax - rmin + 1 <= k && Math.max(3, rmax - k + 1) <= Math.min(rmin, 14 - k);
}

export interface Analyse { penalite: number; groupes: number[][]; restantes: number[] }
const cache = new Map<string, Analyse>();

/** Meilleur rangement d'une main : combinaisons disjointes qui minimisent les points des cartes restantes. */
export function analyser(main: number[], sauvage: number): Analyse {
  const cle = `${sauvage}:${[...main].sort((a, b) => a - b).join(',')}`;
  const connu = cache.get(cle);
  if (connu) return connu;
  const n = main.length;
  if (n === 0) return { penalite: 0, groupes: [], restantes: [] };
  const sau = main.map((c) => estSauvage(c, sauvage));
  const cs = main.map(carte);
  const pts = main.map((c) => points(c, sauvage));
  const plein = (1 << n) - 1;
  const k = new Uint8Array(plein + 1), w = new Uint8Array(plein + 1), sm = new Uint8Array(plein + 1), dup = new Uint8Array(plein + 1);
  const rm = new Uint16Array(plein + 1);
  const parBas: number[][] = Array.from({ length: n }, () => []);
  for (let m = 1; m <= plein; m++) {
    const bas = m & -m, i = ctz(bas), p = m ^ bas;
    k[m] = k[p] + 1;
    if (sau[i]) { w[m] = w[p] + 1; sm[m] = sm[p]; rm[m] = rm[p]; dup[m] = dup[p]; }
    else {
      const b = 1 << (cs[i].r - 3);
      w[m] = w[p]; sm[m] = sm[p] | (1 << cs[i].s); dup[m] = dup[p] | (rm[p] & b ? 1 : 0); rm[m] = rm[p] | b;
    }
    if (k[m] < 3) continue;
    let ok = false;
    if (k[m] === w[m] || popcount(rm[m]) === 1) ok = true;
    else if (popcount(sm[m]) === 1 && !dup[m] && k[m] <= 11) {
      const rmin = ctz(rm[m]) + 3, rmax = 31 - Math.clz32(rm[m]) + 3;
      ok = rmax - rmin + 1 <= k[m] && Math.max(3, rmax - k[m] + 1) <= Math.min(rmin, 14 - k[m]);
    }
    if (ok) parBas[i].push(m);
  }
  const memo = new Int16Array(plein + 1).fill(-1);
  const f = (mask: number): number => {
    if (!mask) return 0;
    if (memo[mask] >= 0) return memo[mask];
    const bas = mask & -mask, i = ctz(bas);
    let meilleur = pts[i] + f(mask ^ bas);
    for (const m of parBas[i]) if ((m & mask) === m) { const v = f(mask ^ m); if (v < meilleur) meilleur = v; }
    memo[mask] = meilleur;
    return meilleur;
  };
  const penalite = f(plein);
  const groupes: number[][] = [];
  const restantes: number[] = [];
  let mask = plein;
  while (mask) {
    const bas = mask & -mask, i = ctz(bas);
    const cible = f(mask);
    if (cible === pts[i] + f(mask ^ bas)) { restantes.push(main[i]); mask ^= bas; continue; }
    const m = parBas[i].find((x) => (x & mask) === x && f(mask ^ x) === cible)!;
    groupes.push(main.filter((_, j) => (m >> j) & 1));
    mask ^= m;
  }
  const res = { penalite, groupes, restantes };
  if (cache.size > 4000) cache.clear();
  cache.set(cle, res);
  return res;
}
