/** Simulateur de parties 100 % IA (sans base) pour vérifier la Scopa. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatSc } from './etat';
import { iaSc } from './ia';
import { appliquerSc, attenteSc, avancerSc, creerEtatSc, joueurDe, validerSc } from './regles';

export function simulerSc(nb: number, graine: string, mode = 'partie', options: Partial<Config> = {}): { etat: EtatSc; coups: number; ok: boolean } {
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatSc(js, mode, configSchema.parse(options), creerRng(`${graine}:setup`)).etat;
  let coups = 0;
  for (let pas = 0; !d.fin && pas < 20_000; pas++) {
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    let joue = false;
    for (const id of attenteSc(d).attendus) {
      const a = iaSc(d, id, rng);
      if (a && validerSc(d, id, a).ok) { appliquerSc(c, joueurDe(c.d, id)!, a); coups++; joue = true; break; }
    }
    if (!joue) avancerSc(c);
    d = c.d;
  }
  return { etat: d, coups, ok: !!d.fin };
}
