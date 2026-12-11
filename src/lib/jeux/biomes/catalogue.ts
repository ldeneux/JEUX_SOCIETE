/**
 * Catalogue des cartes d'« ELDORIA : L'ÉVEIL DES BIOMES » (public/eldoria/cartes.json : 80 cartes par peuple + 54 cartes communes).
 * Format compact d'une carte : [code, type, famille, nom, rareté, coût, pression, résilience, impact sur l'Équilibre, texte].
 * Cette première version automatise les cartes dont l'effet se déduit des chiffres de la carte ; les autres restent dans le fichier
 * mais ne sont pas distribuées (voir `jouable`). On étend en ajoutant un cas dans `jouable` et dans `appliquer` (regles.ts).
 */
import brut from '../../../../public/eldoria/cartes.json';
import type { Ressource } from '../eldoria/monde';

export interface CarteDef {
  code: string;
  type: string;
  famille: string | null;
  nom: string;
  rarete: string | null;
  cout: number;
  pression: number | null;
  resilience: number | null;
  impact: number;
  texte: string;
}

const NOMS_RES: Record<string, Ressource> = { Eau: 'eau', Énergie: 'energie', 'Terres fertiles': 'terres', Minerais: 'minerais' };

/** « Fournit 2 Eau » → { eau: 2 } ; null si la carte n'est pas une simple fourniture. */
export function gainRessource(c: CarteDef): { cle: Ressource; n: number } | null {
  const m = /^Fournit (\d+) (Eau|Énergie|Terres fertiles|Minerais)\b/.exec(c.texte);
  return m ? { cle: NOMS_RES[m[2]], n: Number(m[1]) } : null;
}

/** Cartes que le moteur sait appliquer entièrement. */
export function jouable(c: CarteDef): boolean {
  switch (c.type) {
    case 'Communauté':
    case 'Guide':
      return c.pression !== null && c.resilience !== null;
    case 'Aménagement':
      return /renouvelable|extractif/i.test(c.famille ?? '');
    case 'Ressource':
      return gainRessource(c) !== null;
    case 'Réserve':
    case 'Espèce':
      return true;
    default:
      return false;
  }
}

type Ligne = [string, string, string | null, string, string | null, number | string | null, number | string | null, number | string | null, number | string | null, string];
/** Les nombres négatifs du fichier utilisent le vrai signe moins (« −2 ») : on les lit comme tels. */
const nombre = (v: unknown): number | null => {
  if (typeof v === 'number') return v;
  if (typeof v === 'string') { const n = Number(v.replace('−', '-').replace('+', '').trim()); return Number.isFinite(n) ? n : null; }
  return null;
};
const decoder = (l: Ligne): CarteDef => ({
  code: l[0], type: l[1], famille: l[2], nom: l[3], rarete: l[4], cout: nombre(l[5]) ?? 0, pression: nombre(l[6]), resilience: nombre(l[7]), impact: nombre(l[8]) ?? 0, texte: l[9],
});

const PAQUETS: Record<string, CarteDef[]> = {};
for (const [peuple, lignes] of Object.entries((brut as unknown as { peuples: Record<string, Ligne[]> }).peuples)) PAQUETS[peuple] = lignes.map(decoder);

export const PEUPLES_AVEC_CARTES = Object.keys(PAQUETS);

/** Tous les exemplaires d'un peuple (jouables ou non). */
export const cartesDuPeuple = (peuple: string): CarteDef[] => PAQUETS[peuple] ?? [];

/** Les cartes distribuées en jeu pour ce peuple. */
export const paquetDuPeuple = (peuple: string): CarteDef[] => cartesDuPeuple(peuple).filter(jouable);

export const carteDuPeuple = (peuple: string, code: string): CarteDef | undefined => cartesDuPeuple(peuple).find((c) => c.code === code);
