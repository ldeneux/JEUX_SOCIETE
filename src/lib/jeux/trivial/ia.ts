/** IA du Quiz : simule un joueur qui trouve la bonne réponse avec une probabilité décroissante avec la difficulté et l’écart d’âge (elle ne lit pas l’explication). */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import type { EtatTr } from './etat';
import { courant } from './regles';

const PROBA = [0.85, 0.65, 0.45];

export function iaTr(d: EtatTr, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  if (d.fin || d.phase === 'age') return null;
  if (courant(d).id !== joueurId) return null;
  if (d.phase === 'theme') return { id: 'theme', valeur: rng.tirer(d.propositions) };
  if (d.phase === 'revelation') return { id: 'suite', valeur: true };
  const q = d.courante;
  if (!q) return null;
  const p = Math.min(0.95, Math.max(0.2, (PROBA[q.difficulte - 1] ?? 0.6) - 0.08 * q.ecart));
  const idx = rng.suivant() < p ? q.bonne : rng.tirer([0, 1, 2, 3].filter((i) => i !== q.bonne));
  return { id: 'repondre', valeur: 'ABCD'[idx] };
}
