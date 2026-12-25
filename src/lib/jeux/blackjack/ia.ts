/** IA du Blackjack : stratégie de base simplifiée (tirer, rester, doubler selon la carte visible du croupier) et petites mises prudentes. */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import { total, valeurCarte } from './cartes';
import type { EtatB, JoueurB } from './etat';

export function miseIA(j: JoueurB, miseMin: number, rng: Rng): number {
  const choix = [miseMin, miseMin * 2, miseMin * 3].filter((m) => m <= j.jetons && m % 5 === 0);
  return choix.length ? rng.tirer(choix) : Math.max(5, Math.floor(j.jetons / 5) * 5);
}

/** Décision de jeu pour un joueur (sans regarder la carte cachée du croupier). */
export function decisionJeu(j: JoueurB, carteVisible: number, peutDoubler: boolean): 'tirer' | 'rester' | 'doubler' {
  const t = total(j.cartes);
  const u = valeurCarte(carteVisible);
  if (t.souple) {
    if (t.total <= 17) return peutDoubler && t.total >= 15 && u >= 4 && u <= 6 ? 'doubler' : 'tirer';
    if (t.total === 18) return u >= 9 ? 'tirer' : 'rester';
    return 'rester';
  }
  if (t.total <= 8) return 'tirer';
  if (t.total === 9) return peutDoubler && u >= 3 && u <= 6 ? 'doubler' : 'tirer';
  if (t.total === 10 || t.total === 11) return peutDoubler && u <= 9 ? 'doubler' : 'tirer';
  if (t.total === 12) return u >= 4 && u <= 6 ? 'rester' : 'tirer';
  if (t.total <= 16) return u <= 6 ? 'rester' : 'tirer';
  return 'rester';
}

export function iaB(d: EtatB, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  if (d.fin || d.phase === 'entre') return null;
  const j = d.joueurs.find((x) => x.id === joueurId);
  if (!j || j.elimine) return null;
  if (d.phase === 'mise') return j.mise === null ? { id: 'miser', valeur: miseIA(j, d.config.miseMin, rng) } : null;
  if (d.joueurs[d.courant].id !== joueurId) return null;
  const peutDoubler = j.cartes.length === 2 && j.jetons >= (j.mise ?? 0);
  return { id: decisionJeu(j, d.croupier[0], peutDoubler), valeur: true };
}
