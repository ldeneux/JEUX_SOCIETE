/** IA du poker : prudente, avec un peu de bluff. Elle ne regarde que ses cartes, le tableau, les mises et le pot. */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import { meilleureMain, valeurP } from './cartes';
import type { EtatP } from './etat';
import { enTour, joueurDe, potTotal, variante } from './regles';

function forcePreflop(main: string[]): number {
  const [a, b] = main.map(valeurP).sort((x, y) => y - x);
  const paire = a === b;
  let f = ((a - 2) / 12) * 0.42 + ((b - 2) / 12) * 0.22;
  if (paire) f += 0.3 + ((a - 2) / 12) * 0.2;
  if (main[0][1] === main[1][1]) f += 0.05;
  if (!paire && a - b <= 2) f += 0.05;
  return Math.min(1, f);
}

function forcePostflop(main: string[], tableau: string[]): number {
  const m = meilleureMain([...main, ...tableau]);
  let f = [0.12, 0.45, 0.65, 0.75, 0.85, 0.9, 0.95, 0.99, 1][m.categorie];
  if (m.categorie === 0) f += (Math.max(...main.map(valeurP)) - 2) / 100;
  if (tableau.length < 5) {
    const couleurs: Record<string, number> = {};
    for (const c of [...main, ...tableau]) couleurs[c[1]] = (couleurs[c[1]] ?? 0) + 1;
    if (Object.values(couleurs).some((n) => n >= 4)) f = Math.max(f, 0.42); // tirage couleur
  }
  return Math.min(1, f);
}

export function iaP(d: EtatP, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  const j = joueurDe(d, joueurId);
  if (!j || d.fin) return null;

  if (d.phase === 'rachat' && j.rachat) {
    if (variante(d) === 'strip') return j.vetements.length ? { id: 'vendre', valeur: { vetement: j.vetements[0] } } : { id: 'abandonner', valeur: {} };
    return { id: 'gage_fait', valeur: {} };
  }
  if (!enTour(d) || d.joueurs[d.courant]?.id !== joueurId) return null;

  const f = d.tableau.length === 0 ? forcePreflop(j.main) : forcePostflop(j.main, d.tableau);
  const aSuivre = d.miseMax - j.mise;
  const pot = potTotal(d);
  const cote = aSuivre > 0 ? aSuivre / (pot + aSuivre) : 0;
  const maxVers = j.mise + j.jetons;
  const minVers = Math.min(maxVers, d.miseMax + d.relanceMin);
  const peutRelancer = maxVers > d.miseMax;
  const suivre: ActionJoueur = { id: 'suivre', valeur: {} };
  const relancer = (frac: number): ActionJoueur => {
    const vers = Math.max(minVers, Math.min(maxVers, d.miseMax + Math.round(Math.max(pot * frac, d.relanceMin))));
    return vers >= maxVers ? { id: 'tapis', valeur: {} } : { id: 'relancer', valeur: { vers } };
  };
  const bluff = rng.suivant() < 0.07;

  if (aSuivre >= j.jetons * 0.5 && f < 0.7 && f < cote + 0.25) return aSuivre === 0 ? suivre : { id: 'coucher', valeur: {} };
  if ((f > 0.85 || (bluff && f > 0.2)) && peutRelancer) return rng.suivant() < 0.15 ? { id: 'tapis', valeur: {} } : relancer(0.7);
  if (f > 0.6) return aSuivre === 0 && peutRelancer && rng.suivant() < 0.5 ? relancer(0.4) : suivre;
  if (f > cote + 0.1) return suivre;
  return aSuivre === 0 ? suivre : { id: 'coucher', valeur: {} };
}
