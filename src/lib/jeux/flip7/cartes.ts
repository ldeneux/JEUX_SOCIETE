/**
 * Cartes de « Flip 7 » (94 cartes) : nombres 0 à 12 (0 une fois, n en n exemplaires), 6 modificateurs (+2 +4 +6 +8 +10 et ×2)
 * et 9 cartes action (3 Gel, 3 Flip Three, 3 Seconde chance). Carte = texte : « N7 », « M+4 », « Mx2 », « Agel », « Atrois », « Achance ».
 */
export const estNombre = (c: string) => c[0] === 'N';
export const estModif = (c: string) => c[0] === 'M';
export const estAction = (c: string) => c[0] === 'A';
export const valeur = (c: string) => Number(c.slice(1));

export function paquetFlip7(): string[] {
  const p: string[] = [];
  for (let n = 0; n <= 12; n++) for (let k = 0; k < Math.max(1, n); k++) p.push(`N${n}`);
  p.push('M+2', 'M+4', 'M+6', 'M+8', 'M+10', 'Mx2');
  for (let k = 0; k < 3; k++) p.push('Agel', 'Atrois', 'Achance');
  return p;
}
export const TAILLE_PAQUET = 94;

export const nombresDe = (devant: string[]): number[] => devant.filter(estNombre).map(valeur);
export const aChance = (devant: string[]) => devant.includes('Achance');

/** Points d'une main : somme des nombres (doublée par ×2), plus les +n, plus 15 pour 7 nombres différents. Un joueur brûlé marque 0 (géré à part). */
export function scoreMain(devant: string[]): number {
  const noms = nombresDe(devant);
  let s = noms.reduce((a, b) => a + b, 0);
  if (devant.includes('Mx2')) s *= 2;
  for (const c of devant) if (c.startsWith('M+')) s += Number(c.slice(2));
  if (new Set(noms).size === 7) s += 15;
  return s;
}

export function nomCarte(c: string): string {
  if (estNombre(c)) return c.slice(1);
  if (c === 'Mx2') return '×2';
  if (estModif(c)) return c.slice(1);
  return c === 'Agel' ? 'Gel' : c === 'Atrois' ? 'Flip Three' : 'Seconde chance';
}
