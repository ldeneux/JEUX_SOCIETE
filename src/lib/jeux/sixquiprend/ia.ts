/** IA de « 6 qui prend ! » : joue la carte qui expose au moins de têtes de bœuf, sans rien savoir des cartes des autres. */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import type { EtatSix } from './etat';
import { penalite, rangeeCible, rangeeLaMoinsChere } from './cartes';

/** Coût attendu d'une carte : ramasser une rangée (certain si c'est la 6e, ou si la carte est trop petite), ou risque qu'on s'intercale avant nous. */
export function coutCarte(rangees: number[][], carte: number, nbJoueurs: number): number {
  const i = rangeeCible(rangees, carte);
  if (i < 0) return penalite(rangees[rangeeLaMoinsChere(rangees)]) + 2;
  const r = rangees[i];
  if (r.length >= 5) return penalite(r);
  const ecart = carte - r[r.length - 1] - 1; // cartes qui pourraient s'intercaler avant la nôtre
  const risque = Math.min(1, ((ecart * (nbJoueurs - 1)) / 100) * 1.2);
  return risque * penalite(r) * (r.length === 4 ? 1 : r.length / 5) + ecart * 0.015;
}

/** Carte à jouer (prudente) parmi la main. */
export function choisirCarte(main: number[], rangees: number[][], nbJoueurs: number, rng: Rng): number {
  let meilleure = main[0];
  let note = Infinity;
  for (const c of main) {
    const s = coutCarte(rangees, c, nbJoueurs) + rng.suivant() * 0.3;
    if (s < note) { note = s; meilleure = c; }
  }
  return meilleure;
}

export function iaSix(d: EtatSix, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  if (d.fin) return null;
  const j = d.joueurs.find((x) => x.id === joueurId);
  if (!j) return null;
  if (d.phase === 'choix' && j.choix === null && j.main.length) return { id: 'jouer', valeur: { carte: choisirCarte(j.main, d.rangees, d.joueurs.length, rng) } };
  if (d.phase === 'rangee' && d.attendRangee === joueurId) return { id: 'rangee', valeur: { index: rangeeLaMoinsChere(d.rangees) } };
  return null;
}
