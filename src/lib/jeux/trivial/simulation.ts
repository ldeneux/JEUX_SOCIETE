/** Simulateur de parties 100 % IA (sans base) pour vérifier le Quiz. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatTr } from './etat';
import { iaTr } from './ia';
import { appliquerTr, attenteTr, avancerTr, creerEtatTr, joueurDe, validerTr } from './regles';

export function simulerTr(nb: number, graine: string, mode = 'adapte', options: Partial<Config> = {}): { etat: EtatTr; coups: number; ok: boolean } {
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatTr(js, mode, configSchema.parse(options), creerRng(`${graine}:setup`)).etat;
  let coups = 0;
  for (let pas = 0; !d.fin && pas < 20_000; pas++) {
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    let joue = false;
    for (const id of attenteTr(d).attendus) {
      const a = iaTr(d, id, rng);
      if (a && validerTr(d, id, a).ok) { appliquerTr(c, joueurDe(c.d, id)!, a); coups++; joue = true; break; }
    }
    if (!joue) avancerTr(c);
    d = c.d;
  }
  return { etat: d, coups, ok: !!d.fin };
}
