import { describe, expect, it } from 'vitest';
import { GAGES } from '../cartes/adulte';
import { creerRng } from '../contract';
import { analyser, carte, combinaisonValide, estSauvage, NB_CARTES, points } from './cartes';
import { configSchema } from './config';
import type { EtatC } from './etat';
import { cinqrois } from './index';
import { appliquerC, avancerC, courant, creerEtatC, validerC, type Ctx } from './regles';
import { simulerC } from './simulation';
import type { DonneesCinqRoisJoueur, InfosCinqRois } from './vues';

/** Carte par couleur (0 étoile, 1 pique, 2 trèfle, 3 cœur, 4 carreau), valeur 3..13 et exemplaire (0 ou 1). */
const id = (s: number, r: number, copie = 0) => copie * 55 + s * 11 + (r - 3);
const JK = 110;
const SAU = 99; // valeur sauvage impossible : aucune carte sauvage hors jokers

const partie = (n = 3, mode = 'partie', o: Record<string, unknown> = {}) =>
  creerEtatC(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i })), mode, configSchema.parse(o), creerRng('5r')).etat;
const agir = (d: EtatC, j: string, a: { id: string; valeur?: unknown }, graine = 'x') => {
  expect(validerC(d, j, a), `${j} ${a.id}`).toEqual({ ok: true });
  const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng(`${graine}${d.compteur}`) };
  appliquerC(c, c.d.joueurs.find((x) => x.id === j)!, a);
  return c.d;
};

describe('cartes', () => {
  it('116 cartes : 2 exemplaires de 5 couleurs × 11 valeurs, plus 6 jokers', () => {
    const tout = Array.from({ length: NB_CARTES }, (_, i) => carte(i));
    expect(tout.filter((x) => x.s === -1)).toHaveLength(6);
    for (let s = 0; s < 5; s++) for (let r = 3; r <= 13; r++) expect(tout.filter((x) => x.s === s && x.r === r), `${s}-${r}`).toHaveLength(2);
  });
  it('points : joker 50, valeur sauvage 20, sinon la valeur', () => {
    expect(points(JK, 5)).toBe(50);
    expect(points(id(2, 5), 5)).toBe(20);
    expect(points(id(2, 12), 5)).toBe(12);
    expect(estSauvage(id(1, 5), 5)).toBe(true);
    expect(estSauvage(id(1, 6), 5)).toBe(false);
  });
});

describe('combinaisons', () => {
  it('brelans', () => {
    expect(combinaisonValide([id(0, 7), id(1, 7), id(2, 7)], SAU)).toBe(true);
    expect(combinaisonValide([id(0, 7), id(0, 7, 1), id(3, 7), id(4, 7)], SAU)).toBe(true);
    expect(combinaisonValide([id(0, 7), id(1, 7), id(2, 8)], SAU)).toBe(false);
    expect(combinaisonValide([id(0, 7), id(1, 7)], SAU)).toBe(false);
  });
  it('suites, avec jokers aux trous et aux extrémités', () => {
    expect(combinaisonValide([id(3, 4), id(3, 5), id(3, 6)], SAU)).toBe(true);
    expect(combinaisonValide([id(3, 4), id(3, 6), id(3, 7)], SAU)).toBe(false);
    expect(combinaisonValide([id(3, 4), JK, id(3, 6)], SAU)).toBe(true);
    expect(combinaisonValide([id(3, 12), id(3, 13), JK], SAU)).toBe(true);
    expect(combinaisonValide([id(3, 3), id(3, 4), JK + 1, JK + 2], SAU)).toBe(true);
    expect(combinaisonValide([id(3, 4), id(2, 5), id(3, 6)], SAU)).toBe(false);
    expect(combinaisonValide([id(3, 12), id(3, 13), id(3, 3)], SAU)).toBe(false); // pas de retour du roi au 3
    expect(combinaisonValide([id(3, 5), id(3, 5, 1), id(3, 6)], SAU)).toBe(false);
  });
  it('une carte de la valeur sauvage est un joker', () => {
    expect(combinaisonValide([id(3, 4), id(0, 9), id(3, 6)], 9)).toBe(true);
    expect(combinaisonValide([JK, JK + 1, id(0, 9)], 9)).toBe(true);
  });
});

describe('analyse du rangement', () => {
  it('une main entièrement rangée vaut 0', () => {
    const a = analyser([id(0, 7), id(1, 7), id(2, 7), id(3, 4), id(3, 5), id(3, 6), id(3, 8)], SAU);
    expect(a.penalite).toBe(8);
    expect(a.groupes).toHaveLength(2);
    expect(a.restantes).toEqual([id(3, 8)]);
    expect(analyser([id(0, 7), id(1, 7), id(2, 7), id(3, 4), id(3, 5), id(3, 6), id(3, 7)], SAU).penalite).toBe(0);
  });
  it('choisit le rangement qui laisse le moins de points', () => {
    // 7-8-9 de cœur + 7 de pique + 7 de trèfle : brelan de 7 (cœur, pique, trèfle) laisse 8+9 = 17 ; suite laisse 7+7 = 14 ; le meilleur est la suite
    const a = analyser([id(3, 7), id(3, 8), id(3, 9), id(1, 7), id(2, 7)], SAU);
    expect(a.penalite).toBe(14);
    expect(a.groupes[0].sort()).toEqual([id(3, 7), id(3, 8), id(3, 9)].sort());
  });
  it('les cartes sauvages et les jokers servent à compléter', () => {
    expect(analyser([id(0, 5), id(1, 5), JK], SAU).penalite).toBe(0);
    // 12 de trèfle + 12 de pique + joker = brelan ; il reste le 5 et le 6 : 11 points
    expect(analyser([id(0, 5), id(1, 6), JK, id(2, 12), id(1, 12)], SAU).penalite).toBe(11);
    // joker laissé seul : 50 points, plus 3 et 9
    expect(analyser([JK, id(0, 3), id(1, 9)], SAU).penalite).toBe(62);
    // valeur sauvage de la manche (9) restée en main : 20 points
    expect(analyser([id(0, 9), id(1, 4), id(2, 12)], 9).penalite).toBe(36);
  });
  it('une main de 14 cartes se calcule vite', () => {
    const main = [id(0, 3), id(0, 4), id(0, 5), id(1, 6), id(1, 7), id(2, 9), id(2, 9, 1), id(3, 13), id(3, 12), id(4, 11), JK, id(4, 8), id(4, 8, 1), id(0, 10)];
    const t0 = performance.now();
    const a = analyser(main, 8);
    expect(performance.now() - t0).toBeLessThan(500);
    expect(a.penalite).toBeGreaterThanOrEqual(0);
    expect(a.groupes.flat().length + a.restantes.length).toBe(14);
  });
});

describe('déroulé', () => {
  it('manche 1 : 3 cartes chacun, une carte retournée, le joueur à gauche du donneur commence', () => {
    const d = partie(3);
    expect(d.joueurs.every((j) => j.main.length === 3)).toBe(true);
    expect(d.defausse).toHaveLength(1);
    expect(d.pioche).toHaveLength(NB_CARTES - 9 - 1);
    expect(courant(d).id).toBe('j1');
    expect(d.phase).toBe('piocher');
    expect(new Set([...d.pioche, ...d.defausse, ...d.joueurs.flatMap((j) => j.main)]).size).toBe(NB_CARTES);
  });
  it('piocher puis défausser passe la main au suivant', () => {
    let d = partie(3);
    d = agir(d, 'j1', { id: 'piocher', valeur: 'pioche' });
    expect(d.joueurs[1].main).toHaveLength(4);
    expect(d.phase).toBe('defausser');
    const c = d.joueurs[1].main[0];
    d = agir(d, 'j1', { id: 'defausser', valeur: { carte: c } });
    expect(d.defausse[d.defausse.length - 1]).toBe(c);
    expect(courant(d).id).toBe('j2');
    expect(d.phase).toBe('piocher');
  });
  it('refus : mauvais joueur, carte absente, rejeter la carte prise dans la défausse', () => {
    let d = partie(3);
    expect(validerC(d, 'j0', { id: 'piocher', valeur: 'pioche' }).ok).toBe(false);
    expect(validerC(d, 'j1', { id: 'defausser', valeur: { carte: 0 } }).ok).toBe(false);
    expect(validerC(d, 'j1', { id: 'piocher', valeur: 'autre' }).ok).toBe(false);
    const dessus = d.defausse[0];
    d = agir(d, 'j1', { id: 'piocher', valeur: 'defausse' });
    expect(validerC(d, 'j1', { id: 'defausser', valeur: { carte: dessus } }).ok).toBe(false);
    expect(validerC(d, 'j1', { id: 'defausser', valeur: { carte: d.joueurs[1].main[0] } }).ok).toBe(true);
  });
  it('se coucher n’est possible que si toute la main est rangée ; les autres jouent un dernier tour ; puis les points', () => {
    let d = partie(3);
    d.manche = 1; // 3 cartes, sauvage = 3
    d.joueurs[1].main = [id(0, 7), id(1, 7), id(2, 7)];
    d.joueurs[2].main = [id(0, 12), id(1, 5), id(2, 10)];
    d.joueurs[0].main = [id(3, 13), id(1, 9), id(2, 8)];
    d.pioche = [id(4, 9), id(4, 6), id(4, 4), ...d.pioche];
    d.defausse = [id(4, 11)];
    d = agir(d, 'j1', { id: 'piocher', valeur: 'pioche' }); // pioche le dernier de la liste... on forcera la main
    d.joueurs[1].main = [id(0, 7), id(1, 7), id(2, 7), id(4, 9)];
    expect(validerC(d, 'j1', { id: 'sortir', valeur: { carte: id(0, 7) } }).ok).toBe(false);
    d = agir(d, 'j1', { id: 'sortir', valeur: { carte: id(4, 9) } });
    expect(d.sorti).toBe('j1');
    expect(d.restants).toEqual(['j2', 'j0']);
    expect(courant(d).id).toBe('j2');
    d.joueurs[2].main = [id(0, 12), id(1, 5), id(2, 10)];
    d = agir(d, 'j2', { id: 'piocher', valeur: 'pioche' });
    d = agir(d, 'j2', { id: 'defausser', valeur: { carte: d.joueurs[2].main[3] } });
    expect(courant(d).id).toBe('j0');
    expect(validerC(d, 'j0', { id: 'piocher', valeur: 'pioche' }).ok).toBe(true);
    d.joueurs[0].main = [id(3, 13), id(1, 9), id(2, 8)];
    d = agir(d, 'j0', { id: 'piocher', valeur: 'pioche' });
    const x = d.joueurs[0].main[3];
    expect(validerC(d, 'j0', { id: 'sortir', valeur: { carte: x } }).ok).toBe(false); // quelqu'un s'est déjà couché
    d = agir(d, 'j0', { id: 'defausser', valeur: { carte: x } });
    expect(d.phase).toBe('entre');
    expect(d.recap!.find((r) => r.id === 'j1')!.scoreManche).toBe(0);
    expect(d.recap!.every((r) => r.scoreManche! >= 0)).toBe(true);
    expect(d.joueurs.map((j) => j.total)).toEqual(d.recap!.map((r) => r.scoreManche).map((s, i) => [d.recap![i].total][0]));
  });
  it('la manche suivante distribue une carte de plus et change la valeur sauvage', () => {
    let d = partie(3, 'courte');
    const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('n') };
    c.d.phase = 'entre';
    avancerC(c);
    d = c.d;
    expect(d.manche).toBe(2);
    expect(d.joueurs.every((j) => j.main.length === 4)).toBe(true);
    expect(courant(d).id).toBe('j2');
    expect((cinqrois.vueConsole(d).donnees.cinqrois as InfosCinqRois).sauvage).toBe(4);
  });
  it('minuteur expiré : pioche puis défausse la carte la moins utile, sans bloquer', () => {
    const c: Ctx = { d: partie(3), ev: [], rng: creerRng('t') };
    avancerC(c);
    expect(c.d.joueurs[1].main).toHaveLength(3);
    expect(courant(c.d).id).toBe('j2');
  });
  it('la pioche épuisée se reforme avec la défausse', () => {
    const d = partie(2);
    d.pioche = [];
    d.defausse = [1, 2, 3, 4, 5];
    const e = agir(d, 'j1', { id: 'piocher', valeur: 'pioche' });
    expect(e.pioche.length + e.defausse.length).toBe(4 + 0 + 0);
    expect(e.defausse).toEqual([5]);
  });
});

describe('secret et fin', () => {
  it('ma main n’est visible que de moi ; la pioche et les mains des autres ne sortent pas', () => {
    const d = partie(3);
    const v0 = cinqrois.vueJoueur(d, 'j0').donnees.cinqrois as DonneesCinqRoisJoueur;
    expect(v0.moi.main).toEqual(d.joueurs[0].main);
    expect(v0.pioche).toBe(d.pioche.length);
    expect(v0.recap).toBeNull();
    for (const j of v0.joueurs) expect(Object.keys(j)).not.toContain('main');
    const v = cinqrois.vueConsole(d).donnees.cinqrois as InfosCinqRois;
    expect(v.joueurs.map((j) => j.nbCartes)).toEqual([3, 3, 3]);
    expect(JSON.stringify(v)).not.toContain('"main"');
    expect(JSON.stringify(cinqrois.vueConsole(d))).not.toContain('"moi"');
  });
  it('la carte prise dans la pioche reste secrète pour les autres, celle de la défausse est publique', () => {
    let d = partie(3);
    const dessus = d.defausse[0];
    d = agir(d, 'j1', { id: 'piocher', valeur: 'defausse' });
    expect((cinqrois.vueConsole(d).donnees.cinqrois as InfosCinqRois).derniere).toEqual({ source: 'defausse', carte: dessus });
    d = partie(3);
    d = agir(d, 'j1', { id: 'piocher', valeur: 'pioche' });
    expect((cinqrois.vueConsole(d).donnees.cinqrois as InfosCinqRois).derniere).toEqual({ source: 'pioche', carte: null });
  });
  it('des parties 100 % IA se terminent (2 à 7 joueurs, partie courte), avec des scores valides', () => {
    for (const nb of [2, 3, 5, 7]) {
      const r = simulerC(nb, 'courte', `sim${nb}`);
      expect(r.bloquee, `${nb} joueurs`).toBe(false);
      expect(r.etat.fin!.vainqueurs.length).toBeGreaterThan(0);
      expect(r.etat.joueurs.every((j) => j.total >= 0)).toBe(true);
      expect(r.etat.manche).toBe(6);
    }
  });
  it('une partie complète de 11 manches se termine', () => {
    const r = simulerC(4, 'partie', 'complete');
    expect(r.bloquee).toBe(false);
    expect(r.etat.manche).toBe(11);
    expect(cinqrois.resultat(r.etat)!.vainqueurs.length).toBeGreaterThan(0);
    expect(cinqrois.attente(r.etat).attendus).toEqual([]);
  });
});

describe('mode adulte caché : gages', () => {
  const finManche = (adulte: boolean, extra: Record<string, unknown> = {}) => {
    let d = partie(2, 'courte', { adulte, ...extra });
    d.manche = d.nbManches - 1;
    d.joueurs.forEach((j) => { j.main = []; });
    d.joueurs[0].main = [id(0, 7), id(1, 7), id(2, 7), id(4, 12)]; d.joueurs[1].main = [id(0, 3), id(1, 9), id(2, 5), id(3, 13)];
    d.manche = 1; d.nbManches = 6; d.phase = 'defausser'; d.courant = 0; d.derniere = null;
    d = agir(d, 'j0', { id: 'sortir', valeur: { carte: id(4, 12) } });
    d.joueurs[1].main = [id(0, 3), id(1, 9), id(2, 5), id(3, 13)]; // j1 a sa dernière pioche
    d = agir(d, 'j1', { id: 'piocher', valeur: 'pioche' });
    d = agir(d, 'j1', { id: 'defausser', valeur: { carte: d.joueurs[1].main[d.joueurs[1].main.length - 1] } });
    return d;
  };
  it('sans l’option, aucun gage ; avec l’option, le plus mauvais score de la manche en reçoit un', () => {
    expect(finManche(false).gage).toBeNull();
    const d = finManche(true);
    expect(d.phase).toBe('entre');
    expect(d.gage?.pour).toBe('j1');
    expect(GAGES.map((g) => g.texte)).toContain(d.gage!.texte);
    expect(validerC(d, 'j0', { id: 'gage_fait' }).ok).toBe(false);
    expect(agir(d, 'j1', { id: 'gage_fait' }).gage).toBeNull();
    expect((cinqrois.vueConsole(finManche(false)).donnees.cinqrois as InfosCinqRois).gage).toBeNull();
  });
  it('gages du jeu de couple : une carte de la liste (code), changeable', () => {
    let d = finManche(true, { gagesCouple: ['PF02', 'PM17', 'PD10'] });
    expect(['PF02', 'PM17', 'PD10']).toContain(d.gage!.code);
    d = agir(d, 'j1', { id: 'gage_change' });
    expect(['PF02', 'PM17', 'PD10']).toContain(d.gage!.code);
    expect(cinqrois.manifeste.options.map((o) => o.code)).toEqual(expect.arrayContaining(['adulte', 'gagesIntensiteMax']));
  });
});
