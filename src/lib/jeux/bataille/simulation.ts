/**
 * SIMULATEUR : joue des parties 100 % IA directement sur le moteur (sans base) pour mesurer l'équilibrage.
 * Utilisé par `npm run sim:bataille` et par les tests. Mêmes graines => mêmes parties.
 */
import { creerRng, type Evenement, type Joueur } from '../contract';
import { configSchema, type Config } from './config';
import type { EtatBN } from './etat';
import { iaBN } from './ia';
import { appliquerBN, avancerBN, creerEtat, joueurDe, validerBN } from './regles';

export interface StatsPartie {
  graine: string;
  mode: string;
  joueurs: number;
  secondes: number;
  finiParElimination: boolean;
  tirs: number;
  coules: number;
  tirsAlliesCoules: number;
  penalitesInactivite: number;
  reparations: number;
  ravitaillements: number;
  sonars: number;
  ordresDeplacement: number;
  scores: number[];
  naviresRestants: number;
  vainqueurs: string[];
}

export function simuler(nb: number, mode: string, graine: string, options: Partial<Config> = {}): { stats: StatsPartie; etat: EtatBN } {
  const config = configSchema.parse(options);
  const joueurs: Joueur[] = Array.from({ length: nb }, (_, i) => ({ id: `j${i}`, pseudo: `IA${i}`, place: i, ia: true }));
  let d = creerEtat(joueurs, mode, config, creerRng(`${graine}:setup`)).etat;
  const actions: Record<string, number> = {};
  let n = 0;
  const duree = config.dureeMinutes * 60;
  for (let tick = 0; !d.vainqueur && tick < 10_000; tick++) {
    // Les IA jouent tant qu'elles ont quelque chose à faire (comme `jouerIA` du moteur générique).
    for (let i = 0; i < 200; i++) {
      let joue = false;
      for (const j of d.joueurs) {
        if (j.elimine) continue;
        const rng = creerRng(`${graine}:ia:${tick}:${i}:${j.id}`);
        const a = iaBN(d, j.id, rng);
        if (!a || !validerBN(d, j.id, a).ok) continue;
        const c = { d: structuredClone(d), ev: [] as Evenement[], rng };
        appliquerBN(c, joueurDe(c.d, j.id)!, a);
        d = c.d;
        actions[a.id] = (actions[a.id] ?? 0) + 1;
        joue = true;
        break;
      }
      if (!joue) break;
    }
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(`${graine}:av:${tick}`) };
    avancerBN(c);
    d = c.d;
    n++;
  }
  const stats: StatsPartie = {
    graine, mode, joueurs: nb, secondes: Math.round(d.t), finiParElimination: d.t < duree - 1,
    tirs: actions.tirer ?? 0,
    coules: d.navires.filter((x) => x.coule).length,
    tirsAlliesCoules: 0,
    penalitesInactivite: 0,
    reparations: actions.reparer ?? 0,
    ravitaillements: actions.ravitailler ?? 0,
    sonars: actions.sonar ?? 0,
    ordresDeplacement: actions.deplacer ?? 0,
    scores: d.joueurs.map((j) => j.score),
    naviresRestants: d.navires.filter((x) => !x.coule).length,
    vainqueurs: d.vainqueur?.vainqueurs ?? [],
  };
  return { stats, etat: d };
}
