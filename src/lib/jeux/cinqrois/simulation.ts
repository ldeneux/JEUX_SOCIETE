/** Simulateur de parties 100 % IA (sans base) pour mesurer les 5 Rois : `npm run sim:cinqrois`. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatC } from './etat';
import { iaC } from './ia';
import { appliquerC, avancerC, creerEtatC, joueurDe, validerC } from './regles';

export function simulerC(nb: number, mode: string, graine: string, options: Partial<Config> = {}): { etat: EtatC; coups: number; bloquee: boolean } {
  const config = configSchema.parse(options);
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatC(js, mode, config, creerRng(`${graine}:setup`)).etat;
  let coups = 0;
  for (let pas = 0; !d.fin && pas < 20_000; pas++) {
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    let joue = false;
    for (const j of d.joueurs) {
      const a = iaC(d, j.id, rng);
      if (a && validerC(d, j.id, a).ok) { appliquerC(c, joueurDe(c.d, j.id)!, a); coups++; joue = true; break; }
    }
    if (!joue) avancerC(c);
    d = c.d;
  }
  return { etat: d, coups, bloquee: !d.fin };
}
