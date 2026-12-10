/**
 * CARTES (lieux de bataille). Une carte est une DONNÉE : le serveur ne lit jamais d'image.
 * Fabriquer une nouvelle carte : outils/build_carte.py puis un fichier dans ./cartes/ et une ligne dans CARTES ci-dessous.
 */
import { MEDITERRANEE } from './cartes/mediterranee';

export interface DonneesCarte {
  id: string;
  nom: string;
  cols: number;
  rows: number;
  bbox: { lon0: number; lon1: number; lat0: number; lat1: number };
  departs: { nom: string; x: number; y: number }[];
  landBits: string;
}

export interface Carte {
  id: string;
  nom: string;
  cols: number;
  rows: number;
  /** 1 = terre, 0 = mer ; index = ligne × cols + colonne. */
  terre: Uint8Array;
  departs: DonneesCarte['departs'];
}

export const CARTES: Record<string, DonneesCarte> = { mediterranee: MEDITERRANEE };

function base64Vers(octets: string): Uint8Array {
  if (typeof atob === 'function') {
    const s = atob(octets);
    const r = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) r[i] = s.charCodeAt(i);
    return r;
  }
  return Uint8Array.from(Buffer.from(octets, 'base64'));
}

const cache = new Map<string, Carte>();

/** Décode (une fois) la grille d'une carte. Pur : mêmes données => même carte. */
export function obtenirCarte(id: string): Carte {
  const connue = cache.get(id);
  if (connue) return connue;
  const d = CARTES[id];
  if (!d) throw new Error(`Carte inconnue : ${id}`);
  const octets = base64Vers(d.landBits);
  const terre = new Uint8Array(d.cols * d.rows);
  for (let i = 0; i < terre.length; i++) terre[i] = (octets[i >> 3] >> (7 - (i & 7))) & 1;
  const c: Carte = { id: d.id, nom: d.nom, cols: d.cols, rows: d.rows, terre, departs: d.departs };
  cache.set(id, c);
  return c;
}

/** Hors de la grille = terre : les bords de la carte bloquent les navires et les torpilles. */
export function estTerre(c: Carte, x: number, y: number): boolean {
  const col = Math.floor(x);
  const lig = Math.floor(y);
  if (col < 0 || lig < 0 || col >= c.cols || lig >= c.rows) return true;
  return c.terre[lig * c.cols + col] === 1;
}

/** Aucune case de terre entre les deux points (parcours de la ligne, pas de 0,5 case). */
export function ligneLibre(c: Carte, x1: number, y1: number, x2: number, y2: number): boolean {
  const d = Math.hypot(x2 - x1, y2 - y1);
  const n = Math.max(1, Math.ceil(d / 0.5));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    if (estTerre(c, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)) return false;
  }
  return true;
}

/** Mer libre la plus proche d'un point (spirale), avec une marge d'au moins 2 cases autour. */
export function trouverMer(c: Carte, x: number, y: number): { x: number; y: number } {
  const ok = (X: number, Y: number) => ![[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]].some(([i, j]) => estTerre(c, X + i, Y + j));
  for (let r = 0; r < 60; r++) {
    for (let a = 0; a < 6.283; a += 0.4) {
      const X = x + Math.cos(a) * r;
      const Y = y + Math.sin(a) * r;
      if (ok(X, Y)) return { x: X, y: Y };
    }
  }
  return { x, y };
}

/** Chemin SVG (une case = 1 unité) de toute la terre, par segments horizontaux : sert aux écrans, pas au moteur. */
export function cheminTerre(c: Carte): string {
  const p: string[] = [];
  for (let l = 0; l < c.rows; l++) {
    let debut = -1;
    for (let k = 0; k <= c.cols; k++) {
      const t = k < c.cols && c.terre[l * c.cols + k] === 1;
      if (t && debut < 0) debut = k;
      if (!t && debut >= 0) {
        p.push(`M${debut} ${l}h${k - debut}v1h${debut - k}z`);
        debut = -1;
      }
    }
  }
  return p.join('');
}
