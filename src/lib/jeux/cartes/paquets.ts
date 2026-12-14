/** Paquets de cartes. Une carte = un code texte court ; les paquets sont de simples listes (le mélange utilise le `rng` du moteur). */

export type CouleurUno = 'r' | 'j' | 'v' | 'b';
export const COULEURS_UNO: CouleurUno[] = ['r', 'j', 'v', 'b'];
export const NOM_COULEUR_UNO: Record<CouleurUno, string> = { r: 'rouge', j: 'jaune', v: 'vert', b: 'bleu' };

/**
 * Paquet de 108 cartes. Code = couleur + valeur : 'r5' (rouge 5), 'jS' (jaune passe ton tour), 'vI' (vert inversion), 'bP2' (bleu +2),
 * 'nC' (joker), 'nP4' (joker +4). Couleurs : r rouge, j jaune, v vert, b bleu, n noir.
 */
export function paquetUno(): string[] {
  const cartes: string[] = [];
  for (const c of COULEURS_UNO) {
    cartes.push(`${c}0`);
    for (let n = 1; n <= 9; n++) cartes.push(`${c}${n}`, `${c}${n}`);
    for (const a of ['S', 'I', 'P2']) cartes.push(`${c}${a}`, `${c}${a}`);
  }
  for (let i = 0; i < 4; i++) cartes.push('nC', 'nP4');
  return cartes;
}

export const couleurCarte = (code: string): CouleurUno | 'n' => code[0] as CouleurUno | 'n';
export const valeurCarte = (code: string): string => code.slice(1);
