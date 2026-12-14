/** Simulateur de parties 100 % IA (sans base) pour mesurer le UNO : `npm run sim:uno`. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatU } from './etat';
import { iaU } from './ia';
import { appliquerU, avancerU, courant, creerEtatU, joueurDe, validerU } from './regles';

export interface StatsUno { joueurs: number; coups: number; manches: number; fin: string; vainqueur: number; contres: number }

export function simuler(nb: number, mode: string, graine: string, options: Partial<Config> = {}): { stats: StatsUno; etat: EtatU } {
  const config = configSchema.parse(options);
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatU(js, mode, config, creerRng(`${graine}:setup`)).etat;
  let coups = 0; let contres = 0;
  for (let pas = 0; !d.fin && pas < 20_000; pas++) {
    const j = d.entreManches ? null : courant(d);
    const rng = creerRng(`${graine}:${pas}`);
    const a = j ? iaU(d, j.id, rng) : null;
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    if (j && a && validerU(d, j.id, a).ok) { appliquerU(c, joueurDe(c.d, j.id)!, a); coups++; if (a.id === 'contre') contres++; }
    else avancerU(c);
    d = c.d;
  }
  return { etat: d, stats: { joueurs: nb, coups, manches: d.manche, fin: d.fin ? 'ok' : 'bloquée', vainqueur: d.joueurs.findIndex((j) => j.id === d.fin?.vainqueurs[0]), contres } };
}
