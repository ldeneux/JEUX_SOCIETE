/** Simulateur de parties 100 % IA (sans base) pour mesurer le Tarot : `npm run sim:tarot`. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatT } from './etat';
import { iaT } from './ia';
import { appliquerT, avancerT, courant, creerEtatT, joueurDe, validerT } from './regles';

export interface StatsTarot { coups: number; bloquee: boolean; contrats: number[]; reussites: number; donnes: number; redistributions: number }

export function simuler(nb: number, graine: string, options: Partial<Config> = {}): { etat: EtatT; stats: StatsTarot } {
  const config = configSchema.parse(options);
  const js: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatT(js, 'standard', config, creerRng(`${graine}:setup`)).etat;
  const stats: StatsTarot = { coups: 0, bloquee: false, contrats: [0, 0, 0, 0, 0], reussites: 0, donnes: 0, redistributions: 0 };
  let derniereDonne = 1;
  for (let pas = 0; !d.fin && pas < 100_000; pas++) {
    const rng = creerRng(`${graine}:${pas}`);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
    const j = d.phase === 'entre' ? null : courant(d);
    const a = j ? iaT(d, j.id, rng) : null;
    if (j && a && validerT(d, j.id, a).ok) { appliquerT(c, joueurDe(c.d, j.id)!, a); stats.coups++; }
    else avancerT(c);
    if (c.d.phase === 'entre' && d.phase !== 'entre' && c.d.bilan) { stats.donnes++; stats.contrats[c.d.bilan.contrat]++; if (c.d.bilan.reussi) stats.reussites++; }
    if (c.d.journal.some((l) => l.texte.startsWith('Tout le monde passe')) && c.d.donne === derniereDonne && c.d.compteur !== d.compteur && c.d.journal[c.d.journal.length - 2]?.texte.startsWith('Tout le monde passe')) stats.redistributions++;
    derniereDonne = c.d.donne;
    d = c.d;
  }
  stats.bloquee = !d.fin;
  return { etat: d, stats };
}
