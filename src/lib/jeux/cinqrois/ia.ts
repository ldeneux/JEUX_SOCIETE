/** IA des 5 Rois : garde ce qui s'assemble, prend la défausse si elle améliore le rangement, se couche dès que possible. Ne regarde que sa main. */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import { analyser, carte, estSauvage, points } from './cartes';
import type { EtatC, JoueurC } from './etat';

export const sauvageDe = (manche: number): number => manche + 2;

/** Cartes qu'on peut défausser, avec les points restants si on la défausse ; la meilleure en premier. Une seule carte par valeur identique. */
export function evaluerDefausses(main: number[], sauvage: number, interdite: number | null): { carte: number; penalite: number }[] {
  const vus = new Set<string>();
  const res: { carte: number; penalite: number }[] = [];
  for (const c of main) {
    if (c === interdite) continue;
    const { s, r } = carte(c);
    const cle = estSauvage(c, sauvage) ? `w${c >= 110 ? 'J' : 'W'}` : `${s}:${r}`;
    if (vus.has(cle)) continue;
    vus.add(cle);
    res.push({ carte: c, penalite: analyser(main.filter((x) => x !== c), sauvage).penalite });
  }
  return res.sort((a, b) => a.penalite - b.penalite || points(b.carte, sauvage) - points(a.carte, sauvage));
}

/** Meilleure défausse pour `j` (qui tient déjà sa carte piochée) ; `sortir` = elle range toute la main. */
export function meilleureDefausse(d: EtatC, j: JoueurC): { carte: number; sortir: boolean } {
  const interdite = d.derniere?.source === 'defausse' ? d.derniere.carte : null;
  let ev = evaluerDefausses(j.main, sauvageDe(d.manche), interdite);
  if (!ev.length) ev = evaluerDefausses(j.main, sauvageDe(d.manche), null);
  const b = ev[0];
  return { carte: b.carte, sortir: !d.sorti && b.penalite === 0 };
}

export function iaC(d: EtatC, joueurId: JoueurId, _rng: Rng): ActionJoueur | null {
  if (d.fin || d.phase === 'entre' || d.joueurs[d.courant].id !== joueurId) return null;
  const j = d.joueurs[d.courant];
  const sauvage = sauvageDe(d.manche);
  if (d.phase === 'piocher') {
    const top = d.defausse[d.defausse.length - 1];
    if (top === undefined) return { id: 'piocher', valeur: 'pioche' };
    if (estSauvage(top, sauvage)) return { id: 'piocher', valeur: 'defausse' };
    const avant = analyser(j.main, sauvage).penalite;
    const apres = evaluerDefausses([...j.main, top], sauvage, top)[0]?.penalite ?? avant;
    return { id: 'piocher', valeur: apres <= avant - 4 ? 'defausse' : 'pioche' };
  }
  const m = meilleureDefausse(d, j);
  return { id: m.sortir ? 'sortir' : 'defausser', valeur: { carte: m.carte } };
}
