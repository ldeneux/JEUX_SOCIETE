/** IA du Skyjo : cherche les colonnes à trois cartes identiques, garde les petites valeurs et remplace les grosses. Ne regarde que ce qu'un humain voit. */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import type { CaseS } from './etat';
import type { EtatS } from './etat';
import { COLONNES, LIGNES, courant, dessus, joueurDe, revelees } from './regles';

type Grille = (CaseS | null)[];
const cachee = (g: Grille) => g.map((x, i) => (x && !x.revele ? i : -1)).filter((i) => i >= 0);

/** Case où poser la valeur `v` (ou null si mieux vaut défausser une carte piochée). */
function meilleurePlace(g: Grille, v: number, obligatoire: boolean, rng: Rng): number | null {
  // 1. compléter une colonne : deux cartes visibles identiques à v et une troisième à remplacer
  for (let col = 0; col < COLONNES; col++) {
    const idx = [0, 1, 2].map((l) => col * LIGNES + l);
    const egales = idx.filter((i) => g[i]?.revele && g[i]!.v === v);
    if (egales.length === 2) { const reste = idx.find((i) => g[i] && !egales.includes(i)); if (reste !== undefined) return reste; }
  }
  const visibles = g.map((x, i) => (x && x.revele ? i : -1)).filter((i) => i >= 0);
  const plusGrosse = visibles.sort((a, b) => g[b]!.v - g[a]!.v)[0];
  const cachees = cachee(g);
  // 2. une petite carte vaut mieux qu'une inconnue (moyenne ≈ 5) ou qu'une grosse carte visible
  if (v <= 2) return plusGrosse !== undefined && g[plusGrosse]!.v >= v + 5 ? plusGrosse : cachees.length ? rng.tirer(cachees) : plusGrosse ?? null;
  if (v <= 5 && plusGrosse !== undefined && g[plusGrosse]!.v >= v + 3) return plusGrosse;
  if (v <= 4 && cachees.length) return rng.tirer(cachees);
  if (v <= 8 && plusGrosse !== undefined && g[plusGrosse]!.v >= v + 4) return plusGrosse;
  if (obligatoire) return plusGrosse !== undefined && g[plusGrosse]!.v > v ? plusGrosse : cachees.length ? rng.tirer(cachees) : plusGrosse ?? null;
  return null;
}

export function iaS(d: EtatS, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  const j = joueurDe(d, joueurId);
  if (!j || d.fin || d.phase === 'entre') return null;
  if (d.phase === 'depart') {
    if (revelees(j) >= 2) return null;
    // deux colonnes différentes de préférence
    const deja = new Set(j.grille.map((x, i) => (x?.revele ? Math.floor(i / LIGNES) : -1)));
    const choix = cachee(j.grille).filter((i) => !deja.has(Math.floor(i / LIGNES)));
    return { id: 'reveler', valeur: { case: rng.tirer(choix.length ? choix : cachee(j.grille)) } };
  }
  if (courant(d).id !== joueurId) return null;
  if (d.aReveler) return { id: 'reveler', valeur: { case: rng.tirer(cachee(j.grille)) } };
  if (!d.tenue) {
    const dv = dessus(d);
    const place = meilleurePlace(j.grille, dv, true, rng);
    const bonneAffaire = place !== null && (dv <= 3 || (j.grille[place]?.revele && j.grille[place]!.v >= dv + 4));
    return { id: bonneAffaire ? 'prendre' : 'piocher', valeur: {} };
  }
  const place = meilleurePlace(j.grille, d.tenue.valeur, d.tenue.source === 'defausse', rng);
  if (place === null) return { id: 'defausser', valeur: {} };
  return { id: 'poser', valeur: { case: place } };
}
