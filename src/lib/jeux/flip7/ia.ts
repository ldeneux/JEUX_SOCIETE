/** IA de « Flip 7 » : compare le gain moyen d'une carte de plus au risque de tout perdre, d'après les cartes visibles (tout est public). */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import { aChance, estNombre, nombresDe, paquetFlip7, scoreMain, valeur } from './cartes';
import type { EtatF7, Effet, JoueurF7 } from './etat';

/** Cartes encore dans la pioche, par nombre (0 à 12) : composition du jeu moins tout ce qui est visible (devant les joueurs, défausse). */
export function nombresRestants(d: EtatF7): number[] {
  const restant = new Array<number>(13).fill(0);
  for (const c of paquetFlip7()) if (estNombre(c)) restant[valeur(c)]++;
  const vues = [...d.defausse, ...d.joueurs.flatMap((j) => j.devant)];
  for (const c of vues) if (estNombre(c)) restant[valeur(c)]--;
  return restant;
}

/** Probabilité (0 à 1) de brûler à la prochaine carte : un doublon d'un nombre que j'ai déjà, sauf si une Seconde chance me protège. */
export function risqueBrulure(d: EtatF7, j: JoueurF7): number {
  if (aChance(j.devant) || !d.pioche.length) return 0;
  const restant = nombresRestants(d);
  const doublons = new Set(nombresDe(j.devant));
  let n = 0;
  doublons.forEach((v) => { n += Math.max(0, restant[v]); });
  return Math.min(1, n / d.pioche.length);
}

/** Cibles possibles d'une carte action (joueurs encore en jeu ; Seconde chance : seulement ceux qui n'en ont pas, et pas soi-même). */
export function cibles(d: EtatF7, e: Effet): JoueurF7[] {
  const actifs = d.joueurs.filter((j) => j.etat === 'actif');
  return e.type === 'chance' ? actifs.filter((j) => j.id !== e.de && !aChance(j.devant)) : actifs;
}

export function choisirCible(d: EtatF7, e: Effet, rng: Rng): JoueurId {
  const liste = cibles(d, e);
  const moi = d.joueurs.find((j) => j.id === e.de)!;
  const autres = liste.filter((j) => j.id !== e.de);
  if (e.type === 'gel') {
    if (scoreMain(moi.devant) >= 18 && moi.etat === 'actif') return moi.id; // je sécurise mes points
    if (autres.length) return autres.reduce((a, b) => (nombresDe(b.devant).length > nombresDe(a.devant).length ? b : a)).id; // je stoppe celui qui avance le plus
    return moi.id;
  }
  if (e.type === 'trois') {
    const fragiles = autres.filter((j) => !aChance(j.devant) && nombresDe(j.devant).length >= 3);
    if (fragiles.length) return fragiles.reduce((a, b) => (nombresDe(b.devant).length > nombresDe(a.devant).length ? b : a)).id; // il a le plus de risque de brûler
    if (nombresDe(moi.devant).length <= 2 && risqueBrulure(d, moi) < 0.15) return moi.id;
    return autres.length ? rng.tirer(autres).id : moi.id;
  }
  return liste.length ? rng.tirer(liste).id : e.de;
}

/** Piocher ou s'arrêter ? On pioche si le gain attendu dépasse la perte attendue. */
export function veutPiocher(d: EtatF7, j: JoueurF7): boolean {
  const noms = nombresDe(j.devant);
  if (!noms.length) return true;
  const risque = risqueBrulure(d, j);
  const s = scoreMain(j.devant);
  const restant = nombresDe(j.devant);
  const dispo = nombresRestants(d).map((n, v) => (restant.includes(v) ? 0 : Math.max(0, n)));
  const total = dispo.reduce((a, b) => a + b, 0);
  const moyenne = total ? dispo.reduce((a, n, v) => a + n * v, 0) / total : 5;
  let gain = Math.max(moyenne, 4);
  if (new Set(noms).size === 6) gain += 15 * (1 - risque); // le 7e nombre différent rapporte 15 de plus et finit la manche
  return (1 - risque) * gain > risque * s;
}

export function iaF7(d: EtatF7, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  if (d.fin) return null;
  const j = d.joueurs.find((x) => x.id === joueurId);
  if (!j) return null;
  if (d.phase === 'cible' && d.effets[0]?.de === joueurId) return { id: 'cible', valeur: { joueur: choisirCible(d, d.effets[0], rng) } };
  if (d.phase === 'tour' && d.joueurs[d.courant]?.id === joueurId && j.etat === 'actif') return { id: veutPiocher(d, j) ? 'piocher' : 'rester', valeur: {} };
  return null;
}
