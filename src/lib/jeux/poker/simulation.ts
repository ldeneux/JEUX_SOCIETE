/** Simulateur de parties 100 % IA (sans base) pour vérifier le poker. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatP } from './etat';
import { iaP } from './ia';
import { appliquerP, attenteP, avancerP, creerEtatP, joueurDe, validerP } from './regles';

export interface StatsPoker { joueurs: number; coups: number; mains: number; fin: string }

export function simulerP(nb: number, graine: string, options: Partial<Config> = {}): { stats: StatsPoker; etat: EtatP } {
  const config = configSchema.parse(options);
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatP(js, 'texas', config, creerRng(`${graine}:setup`)).etat;
  let coups = 0;
  for (let pas = 0; !d.fin && pas < 60_000; pas++) {
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    let joue = false;
    for (const id of attenteP(d).attendus) {
      const a = iaP(d, id, rng);
      if (a && validerP(d, id, a).ok) { appliquerP(c, joueurDe(c.d, id)!, a); coups++; joue = true; break; }
    }
    if (!joue) avancerP(c);
    d = c.d;
  }
  return { etat: d, stats: { joueurs: nb, coups, mains: d.numeroMain, fin: d.fin ? 'ok' : 'bloquée' } };
}
