/** Simulateur : parties 100 % IA directement sur le moteur (sans base), pour mesurer l'équilibrage. `npm run sim:biomes`. */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatB } from './etat';
import { iaB } from './ia';
import { appliquerB, avancerB, creerEtatB, joueurDe, statsJoueur, validerB } from './regles';

export interface StatsBiomes { graine: string; joueurs: number; fin: string; tours: number; equilibre: number; territoires: number; renouvelables: number; extractifs: number; actions: number; ecart: number }

export function simuler(nb: number, graine: string, options: Partial<Config> = {}): { stats: StatsBiomes; etat: EtatB } {
  const config = configSchema.parse(options);
  const joueurs: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtatB(joueurs, 'standard', config, creerRng(`${graine}:setup`)).etat;
  let actions = 0;
  for (let tick = 0; !d.fin && tick < 20_000; tick++) {
    for (let i = 0; i < 300; i++) {
      let joue = false;
      for (const j of d.joueurs) {
        const rng = creerRng(`${graine}:ia:${tick}:${i}:${j.id}`);
        const a = iaB(d, j.id, rng);
        if (!a || !validerB(d, j.id, a).ok) continue;
        const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
        appliquerB(c, joueurDe(c.d, j.id)!, a);
        d = c.d; actions++; joue = true; break;
      }
      if (!joue) break;
    }
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(`${graine}:av:${tick}`) };
    avancerB(c);
    d = c.d;
  }
  const st = d.joueurs.map((j) => statsJoueur(d, j.id));
  const t = st.map((s) => s.territoires);
  return {
    etat: d,
    stats: {
      graine, joueurs: nb, fin: d.fin?.type ?? 'en cours', tours: Math.min(d.tour, config.toursMax), equilibre: d.equilibre,
      territoires: t.reduce((a, b) => a + b, 0), renouvelables: st.reduce((a, s) => a + s.renouvelables, 0), extractifs: st.reduce((a, s) => a + s.extractifs, 0),
      actions, ecart: Math.max(...t) - Math.min(...t),
    },
  };
}
