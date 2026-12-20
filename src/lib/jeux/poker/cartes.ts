/** Cartes et évaluateur de mains du Texas Hold'em. Carte = rang + couleur : « As », « Td » (rang 23456789TJQKA, couleur s h d c). */
import type { Rng } from '../contract';

export const RANGS = '23456789TJQKA';
export const COULEURS_P = ['s', 'h', 'd', 'c'] as const;
export const SYMBOLE: Record<string, string> = { s: '♠', h: '♥', d: '♦', c: '♣' };
export const NOMS_MAINS = ['Carte haute', 'Paire', 'Double paire', 'Brelan', 'Quinte', 'Couleur', 'Full', 'Carré', 'Quinte flush'];
const NOM_RANG: Record<number, string> = { 14: 'As', 13: 'Rois', 12: 'Dames', 11: 'Valets', 10: '10', 9: '9', 8: '8', 7: '7', 6: '6', 5: '5', 4: '4', 3: '3', 2: '2' };
const NOM_RANG_1: Record<number, string> = { ...NOM_RANG, 13: 'Roi', 12: 'Dame', 11: 'Valet' };

export const creerPaquetP = (rng: Rng): string[] => rng.melanger(RANGS.split('').flatMap((r) => COULEURS_P.map((s) => r + s)));
export const valeurP = (c: string): number => RANGS.indexOf(c[0]) + 2;

/** Score numérique d'une main de 5 cartes : plus grand = meilleure main (catégorie puis cartes décisives, base 15). */
export function score5(cs: string[]): number {
  const v = cs.map(valeurP).sort((a, b) => b - a);
  const couleur = cs.every((c) => c[1] === cs[0][1]);
  let haut = 0;
  if (new Set(v).size === 5) { if (v[0] - v[4] === 4) haut = v[0]; else if (v[0] === 14 && v[1] === 5) haut = 5; }
  const cnt = new Map<number, number>();
  for (const x of v) cnt.set(x, (cnt.get(x) ?? 0) + 1);
  const groupes = [...cnt.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const ordre = groupes.flatMap(([x, n]) => Array<number>(n).fill(x));
  let cat = 0;
  if (haut && couleur) cat = 8;
  else if (groupes[0][1] === 4) cat = 7;
  else if (groupes[0][1] === 3 && groupes[1]?.[1] === 2) cat = 6;
  else if (couleur) cat = 5;
  else if (haut) cat = 4;
  else if (groupes[0][1] === 3) cat = 3;
  else if (groupes[0][1] === 2 && groupes[1]?.[1] === 2) cat = 2;
  else if (groupes[0][1] === 2) cat = 1;
  const decisives = cat === 4 || cat === 8 ? [haut, 0, 0, 0, 0] : ordre;
  let s = cat;
  for (let i = 0; i < 5; i++) s = s * 15 + decisives[i];
  return s;
}

export interface MainEvaluee { score: number; categorie: number; nom: string }

export function decrire(score: number): { categorie: number; nom: string } {
  const d: number[] = [];
  let s = score;
  for (let i = 0; i < 5; i++) { d.unshift(s % 15); s = Math.floor(s / 15); }
  const cat = s;
  const de = (x: number, pluriel = true) => { const n = (pluriel ? NOM_RANG : NOM_RANG_1)[x]; return n === 'As' ? 'd’As' : `de ${n}`; };
  const nom = [
    `Carte haute ${NOM_RANG_1[d[0]]}`,
    `Paire ${de(d[0])}`,
    `Double paire (${NOM_RANG[d[0]]} et ${NOM_RANG[d[2]]})`,
    `Brelan ${de(d[0])}`,
    `Quinte au ${NOM_RANG_1[d[0]]}`,
    `Couleur au ${NOM_RANG_1[d[0]]}`,
    `Full (${NOM_RANG[d[0]]} par ${NOM_RANG[d[3]]})`,
    `Carré ${de(d[0])}`,
    d[0] === 14 ? 'Quinte flush royale' : `Quinte flush au ${NOM_RANG_1[d[0]]}`,
  ][cat];
  return { categorie: cat, nom };
}

/** Meilleure main de 5 cartes parmi 5 à 7. */
export function meilleureMain(cartes: string[]): MainEvaluee {
  let best = -1;
  const n = cartes.length;
  const choisir = (debut: number, pris: string[]) => {
    if (pris.length === 5) { const s = score5(pris); if (s > best) best = s; return; }
    for (let i = debut; i <= n - (5 - pris.length); i++) choisir(i + 1, [...pris, cartes[i]]);
  };
  choisir(0, []);
  const { categorie, nom } = decrire(best);
  return { score: best, categorie, nom };
}
