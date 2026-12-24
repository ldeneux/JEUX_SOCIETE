/** Simulateur de parties 100 % IA (sans base) pour vérifier « Flip 7 ». */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatF7 } from './etat';
import { iaF7 } from './ia';
import { appliquerF7, attenteF7, avancerF7, creerEtatF7, joueurDe, validerF7 } from './regles';

export function simulerF7(nb: number, graine: string, mode = 'partie', options: Partial<Config> = {}, controle?: (d: EtatF7) => void): { etat: EtatF7; coups: number; ok: boolean } {
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatF7(js, mode, configSchema.parse(options), creerRng(`${graine}:setup`)).etat;
  let coups = 0;
  for (let pas = 0; !d.fin && pas < 20_000; pas++) {
    controle?.(d);
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    let joue = false;
    for (const id of attenteF7(d).attendus) {
      const a = iaF7(d, id, rng);
      if (a && validerF7(d, id, a).ok) { appliquerF7(c, joueurDe(c.d, id)!, a); coups++; joue = true; break; }
    }
    if (!joue) avancerF7(c);
    d = c.d;
  }
  controle?.(d);
  return { etat: d, coups, ok: !!d.fin };
}
