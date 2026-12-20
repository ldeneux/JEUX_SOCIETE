/**
 * Cartes du Tarot français (78 cartes). Codes : atouts « t1 » à « t21 », l'Excuse « x », puis couleur + rang : s pique, h cœur, d carreau, c trèfle ;
 * rangs 1 à 10, V valet, C cavalier, D dame, R roi (ex. « s7 », « hR », « cV »).
 * Les points sont comptés en DEMI-POINTS (×2) pour éviter les décimales : roi / bout = 9, dame = 7, cavalier = 5, valet = 3, autre = 1. Total du jeu : 182.
 */
export type Couleur = 's' | 'h' | 'd' | 'c';
export const COULEURS: Couleur[] = ['s', 'h', 'd', 'c'];
export const NOM_COULEUR: Record<Couleur, string> = { s: 'pique', h: 'cœur', d: 'carreau', c: 'trèfle' };
export const SYMBOLE: Record<Couleur, string> = { s: '♠', h: '♥', d: '♦', c: '♣' };
export const RANGS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'V', 'C', 'D', 'R'] as const;
const NOM_RANG: Record<string, string> = { V: 'valet', C: 'cavalier', D: 'dame', R: 'roi' };

export function paquetTarot(): string[] {
  const p: string[] = [];
  for (let n = 1; n <= 21; n++) p.push(`t${n}`);
  p.push('x');
  for (const c of COULEURS) for (const r of RANGS) p.push(`${c}${r}`);
  return p;
}

export const estAtout = (c: string) => c[0] === 't';
export const estExcuse = (c: string) => c === 'x';
export const estBout = (c: string) => c === 'x' || c === 't1' || c === 't21';
export const estRoi = (c: string) => c.length === 2 && c[1] === 'R' && c[0] !== 't';
export const couleurDe = (c: string): Couleur | 't' | 'x' => (c === 'x' ? 'x' : (c[0] as Couleur | 't'));
export const forceAtout = (c: string) => Number(c.slice(1));
export const ordreRang = (c: string) => RANGS.indexOf(c.slice(1) as (typeof RANGS)[number]);

export function pointsCarte(c: string): number {
  if (estBout(c)) return 9;
  if (estAtout(c)) return 1;
  const r = c.slice(1);
  return r === 'R' ? 9 : r === 'D' ? 7 : r === 'C' ? 5 : r === 'V' ? 3 : 1;
}

export function libelleCarte(c: string): string {
  if (c === 'x') return 'l’Excuse';
  if (estAtout(c)) return c === 't1' ? 'le Petit (1 d’atout)' : c === 't21' ? 'le 21 d’atout' : `le ${forceAtout(c)} d’atout`;
  const r = c.slice(1);
  return `${NOM_RANG[r] ? `le ${NOM_RANG[r]}` : `le ${r}`} de ${NOM_COULEUR[c[0] as Couleur]}`;
}

/** Tri d'affichage : pique, cœur, trèfle, carreau, puis les atouts, l'Excuse en tête. */
const ORDRE_AFFICHAGE: (Couleur | 't' | 'x')[] = ['x', 's', 'h', 'c', 'd', 't'];
export const comparerAffichage = (a: string, b: string) => {
  const ca = ORDRE_AFFICHAGE.indexOf(couleurDe(a));
  const cb = ORDRE_AFFICHAGE.indexOf(couleurDe(b));
  if (ca !== cb) return ca - cb;
  return estAtout(a) ? forceAtout(a) - forceAtout(b) : ordreRang(a) - ordreRang(b);
};
