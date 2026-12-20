/**
 * Évaluateur RAPIDE de 5 à 7 cartes (comptage par rang et par couleur, sans énumérer les 21 mains de 5 cartes).
 * Il renvoie EXACTEMENT le même score que `meilleureMain` (testé sur des milliers de mains) : sert aux simulations (équité).
 * Carte = entier rang*4 + couleur (rang 0 = « 2 » … 12 = As ; couleurs s h d c = 0 à 3).
 */
import { COULEURS_P, RANGS } from './cartes';

export const carteVersEntier = (c: string): number => RANGS.indexOf(c[0]) * 4 + (COULEURS_P as readonly string[]).indexOf(c[1]);
export const entierVersCarte = (n: number): string => RANGS[n >> 2] + COULEURS_P[n & 3];

/** Même encodage que score5 : catégorie puis 5 chiffres en base 15 (valeur = rang + 2). */
export function encoder(cat: number, d: number[]): number {
  let s = cat;
  for (let i = 0; i < 5; i++) s = s * 15 + (d[i] ?? 0);
  return s;
}
export const BASE_CATEGORIE = 15 ** 5;

const rc = new Int8Array(13);
const sc = new Int8Array(4);
const sm = new Int32Array(4);

/** Chiffre (rang + 2) de la carte haute de la plus grande suite présente dans le masque de rangs, ou 0. L'as vaut aussi 1 (roue). */
function hautSuite(masque: number): number {
  const m = (masque << 1) | ((masque >> 12) & 1);
  for (let b = 9; b >= 0; b--) if (((m >> b) & 31) === 31) return b + 5;
  return 0;
}

export function scoreRapide(cs: ArrayLike<number>, n: number = cs.length): number {
  rc.fill(0); sc.fill(0); sm.fill(0);
  let masque = 0;
  for (let i = 0; i < n; i++) {
    const r = cs[i] >> 2, s = cs[i] & 3;
    rc[r]++; sc[s]++; sm[s] |= 1 << r; masque |= 1 << r;
  }
  let fs = -1;
  for (let s = 0; s < 4; s++) if (sc[s] >= 5) fs = s;
  if (fs >= 0) { const t = hautSuite(sm[fs]); if (t) return encoder(8, [t]); }

  let quad = -1, t1 = -1, t2 = -1, p1 = -1, p2 = -1, p3 = -1;
  for (let r = 12; r >= 0; r--) {
    const k = rc[r];
    if (k === 4) { if (quad < 0) quad = r; }
    else if (k === 3) { if (t1 < 0) t1 = r; else if (t2 < 0) t2 = r; }
    else if (k === 2) { if (p1 < 0) p1 = r; else if (p2 < 0) p2 = r; else if (p3 < 0) p3 = r; }
  }
  const meilleurAutre = (ex1: number, ex2: number, ex3: number, out: number[], nb: number) => {
    for (let r = 12; r >= 0 && out.length < nb; r--) if (rc[r] > 0 && r !== ex1 && r !== ex2 && r !== ex3) out.push(r + 2);
    return out;
  };
  if (quad >= 0) { const k = meilleurAutre(quad, -1, -1, [], 1); const q = quad + 2; return encoder(7, [q, q, q, q, k[0]]); }
  if (t1 >= 0 && (t2 >= 0 || p1 >= 0)) {
    const p = t2 >= 0 && (p1 < 0 || t2 > p1) ? t2 : p1;
    const t = t1 + 2, q = p + 2;
    return encoder(6, [t, t, t, q, q]);
  }
  if (fs >= 0) {
    const cinq: number[] = [];
    for (let r = 12; r >= 0 && cinq.length < 5; r--) if (sm[fs] & (1 << r)) cinq.push(r + 2);
    return encoder(5, cinq);
  }
  const h = hautSuite(masque);
  if (h) return encoder(4, [h]);
  if (t1 >= 0) { const k = meilleurAutre(t1, -1, -1, [], 2); const t = t1 + 2; return encoder(3, [t, t, t, k[0], k[1]]); }
  if (p1 >= 0 && p2 >= 0) { const k = meilleurAutre(p1, p2, -1, [], 1); const a = p1 + 2, b = p2 + 2; return encoder(2, [a, a, b, b, k[0]]); }
  if (p1 >= 0) { const k = meilleurAutre(p1, -1, -1, [], 3); const a = p1 + 2; return encoder(1, [a, a, k[0], k[1], k[2]]); }
  return encoder(0, meilleurAutre(-1, -1, -1, [], 5));
}
