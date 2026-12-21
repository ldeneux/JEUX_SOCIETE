/** IA de la Scopa : cherche le settebello, les deniers, la scopa et les cartes de primiera ; évite de laisser une scopa facile. Ne regarde que ce qu'un humain voit. */
import type { ActionJoueur, JoueurId, Rng } from '../contract';
import type { EtatSc } from './etat';
import { couleur, optionsCapture, SETTEBELLO, valeur } from './cartes';

const PRIX_PRIMIERA: Record<number, number> = { 7: 3, 6: 2, 1: 1.5, 5: 1.2, 4: 0.8, 3: 0.6, 2: 0.5 };
/** Intérêt d'une carte pour celui qui la capture (ou la garde). */
export function prixCarte(id: number): number {
  return 1 + (couleur(id) === 0 ? 1.4 : 0) + (id === SETTEBELLO ? 12 : 0) + (PRIX_PRIMIERA[valeur(id)] ?? 0.2);
}

export interface Coup { carte: number; prise: number[] }

/** Meilleur coup d'une main sur une table. `dernierCoup` : plus aucune carte à venir (pas de scopa sur la dernière prise). */
export function choisirCoup(main: number[], table: number[], dernierCoup: boolean, rng: Rng): Coup {
  let meilleur: Coup | null = null;
  let note = -Infinity;
  for (const carte of main) {
    const options = optionsCapture(table, carte);
    const candidats: number[][] = options.length ? options : [[]];
    for (const prise of candidats) {
      let s: number;
      if (prise.length) {
        s = prixCarte(carte) + prise.reduce((a, p) => a + prixCarte(p), 0);
        if (prise.length === table.length && !dernierCoup) s += 14; // scopa
      } else {
        const reste = table.reduce((a, t) => a + valeur(t), 0) + valeur(carte);
        s = -prixCarte(carte) * 1.2;
        if (reste <= 10) s -= 6; // laisse une scopa facile à l'adversaire
        if (table.length === 0) s += 1;
      }
      s += rng.suivant() * 0.3;
      if (s > note) { note = s; meilleur = { carte, prise }; }
    }
  }
  return meilleur!;
}

export function iaSc(d: EtatSc, joueurId: JoueurId, rng: Rng): ActionJoueur | null {
  if (d.fin || d.phase !== 'jeu') return null;
  const j = d.joueurs[d.courant];
  if (!j || j.id !== joueurId || !j.main.length) return null;
  const dernier = !d.pioche.length && d.joueurs.every((x) => x.main.length <= 1);
  const c = choisirCoup(j.main, d.table, dernier, rng);
  return { id: 'jouer', valeur: { carte: c.carte, prise: c.prise } };
}
