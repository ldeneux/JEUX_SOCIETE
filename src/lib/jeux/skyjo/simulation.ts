/** Simulateur de parties 100 % IA (sans base) pour mesurer le Skyjo : `npm run sim:skyjo`. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatS } from './etat';
import { iaS } from './ia';
import { appliquerS, avancerS, creerEtatS, joueurDe, validerS } from './regles';

export function simuler(nb: number, mode: string, graine: string, options: Partial<Config> = {}): { etat: EtatS; coups: number; bloquee: boolean } {
  const config = configSchema.parse(options);
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatS(js, mode, config, creerRng(`${graine}:setup`)).etat;
  let coups = 0;
  for (let pas = 0; !d.fin && pas < 60_000; pas++) {
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    let joue = false;
    for (const j of d.joueurs) {
      const a = iaS(d, j.id, rng);
      if (a && validerS(d, j.id, a).ok) { appliquerS(c, joueurDe(c.d, j.id)!, a); coups++; joue = true; break; }
    }
    if (!joue) avancerS(c);
    d = c.d;
  }
  return { etat: d, coups, bloquee: !d.fin };
}
