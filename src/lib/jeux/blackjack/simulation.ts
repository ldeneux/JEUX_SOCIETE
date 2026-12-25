/** Simulateur de parties 100 % IA (sans base) pour le Blackjack : `npm run sim:blackjack`. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatB } from './etat';
import { iaB } from './ia';
import { appliquerB, attenteB, avancerB, creerEtatB, joueurDe, validerB } from './regles';

export function simulerB(nb: number, mode: string, graine: string, options: Partial<Config> = {}): { etat: EtatB; coups: number; bloquee: boolean } {
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatB(js, mode, configSchema.parse(options), creerRng(`${graine}:setup`)).etat;
  let coups = 0;
  for (let pas = 0; !d.fin && pas < 20_000; pas++) {
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    let joue = false;
    for (const id of attenteB(d).attendus) {
      const a = iaB(d, id, rng);
      if (a && validerB(d, id, a).ok) { appliquerB(c, joueurDe(c.d, id)!, a); coups++; joue = true; break; }
    }
    if (!joue) avancerB(c);
    d = c.d;
  }
  return { etat: d, coups, bloquee: !d.fin };
}
