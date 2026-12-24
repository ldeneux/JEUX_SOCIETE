/** Simulateur de parties 100 % IA (sans base) pour vérifier « 6 qui prend ! ». */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatSix } from './etat';
import { iaSix } from './ia';
import { appliquerSix, attenteSix, avancerSix, creerEtatSix, joueurDe, validerSix } from './regles';

export function simulerSix(nb: number, graine: string, mode = 'partie', options: Partial<Config> = {}): { etat: EtatSix; coups: number; ok: boolean } {
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatSix(js, mode, configSchema.parse(options), creerRng(`${graine}:setup`)).etat;
  let coups = 0;
  for (let pas = 0; !d.fin && pas < 20_000; pas++) {
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    let joue = false;
    for (const id of attenteSix(d).attendus) {
      const a = iaSix(d, id, rng);
      if (a && validerSix(d, id, a).ok) { appliquerSix(c, joueurDe(c.d, id)!, a); coups++; joue = true; break; }
    }
    if (!joue) avancerSix(c);
    d = c.d;
  }
  return { etat: d, coups, ok: !!d.fin };
}
