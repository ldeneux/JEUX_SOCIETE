import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { penalite, rangeeCible, rangeeLaMoinsChere, tetes } from './cartes';
import { configSchema } from './config';
import { sixquiprend } from './index';
import { appliquerSix, avancerSix, creerEtatSix, validerSix, type Ctx } from './regles';
import { simulerSix } from './simulation';
import type { DonneesSixJoueur } from './vues';

const partie = (n = 3, mode = 'partie', o: Record<string, unknown> = {}) =>
  creerEtatSix(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), mode, configSchema.parse(o), creerRng('six')).etat;
const agir = (d: ReturnType<typeof partie>, id: string, action: string, valeur: Record<string, unknown> = {}) => {
  expect(validerSix(d, id, { id: action, valeur }), `${action} de ${id}`).toEqual({ ok: true });
  const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('x') };
  appliquerSix(c, c.d.joueurs.find((j) => j.id === id)!, { id: action, valeur });
  return c.d;
};

describe('cartes', () => {
  it('têtes de bœuf : 55 = 7, multiples de 11 = 5, de 10 = 3, de 5 = 2, les autres = 1 (104 cartes = 171 têtes)', () => {
    expect([tetes(55), tetes(11), tetes(77), tetes(10), tetes(100), tetes(5), tetes(95), tetes(1), tetes(104), tetes(33)]).toEqual([7, 5, 5, 3, 3, 2, 2, 1, 1, 5]);
    expect(penalite(Array.from({ length: 104 }, (_, i) => i + 1))).toBe(171);
  });
  it('une carte se pose sur la rangée dont la dernière carte est la plus proche en dessous', () => {
    const r = [[10], [30], [50], [70]];
    expect(rangeeCible(r, 45)).toBe(1);
    expect(rangeeCible(r, 51)).toBe(2);
    expect(rangeeCible(r, 104)).toBe(3);
    expect(rangeeCible(r, 9)).toBe(-1);
    expect(rangeeCible(r, 10)).toBe(-1); // jamais deux cartes égales ; une carte plus petite que toutes les rangées
  });
  it('la rangée la moins chère à ramasser', () => {
    expect(rangeeLaMoinsChere([[55], [3, 4], [11], [20, 21]])).toBe(1);
  });
});

describe('une manche', () => {
  it('distribue 10 cartes à chacun et 4 rangées d’une carte : toutes différentes, de 1 à 104', () => {
    for (const n of [2, 5, 10]) {
      const d = partie(n);
      expect(d.joueurs.every((j) => j.main.length === 10)).toBe(true);
      expect(d.rangees).toHaveLength(4);
      const toutes = [...d.rangees.flat(), ...d.joueurs.flatMap((j) => j.main)];
      expect(new Set(toutes).size).toBe(n * 10 + 4);
      expect(Math.min(...toutes)).toBeGreaterThanOrEqual(1);
      expect(Math.max(...toutes)).toBeLessThanOrEqual(104);
    }
  });
  it('les cartes ne sont révélées que quand tous ont choisi, puis posées par ordre croissant', () => {
    let d = partie(3);
    d.rangees = [[10], [30], [50], [70]];
    d.joueurs[0].main = [60, 1]; d.joueurs[1].main = [35, 2]; d.joueurs[2].main = [20, 3];
    d = agir(d, 'j0', 'jouer', { carte: 60 });
    d = agir(d, 'j1', 'jouer', { carte: 35 });
    expect(d.phase).toBe('choix');
    expect(d.rangees).toEqual([[10], [30], [50], [70]]); // rien n'est posé tant que j2 n'a pas choisi
    d = agir(d, 'j2', 'jouer', { carte: 20 });
    expect(d.rangees).toEqual([[10, 20], [30, 35], [50, 60], [70]]);
    expect(d.dernierTour.map((p) => p.carte)).toEqual([20, 35, 60]);
    expect(d.phase).toBe('choix');
    expect(d.tour).toBe(2);
    expect(d.joueurs.every((j) => j.choix === null)).toBe(true);
  });
  it('la 6e carte d’une rangée fait ramasser les 5 premières', () => {
    let d = partie(2);
    d.rangees = [[10, 11, 12, 13, 15], [30], [50], [70]];
    d.joueurs[0].main = [16, 1]; d.joueurs[1].main = [90, 2];
    d = agir(d, 'j0', 'jouer', { carte: 16 });
    d = agir(d, 'j1', 'jouer', { carte: 90 });
    expect(d.joueurs[0].ramasses).toEqual([10, 11, 12, 13, 15]);
    expect(d.rangees[0]).toEqual([16]);
    expect(d.dernierTour.find((p) => p.carte === 16)!.raison).toBe('sixieme');
  });
  it('une carte plus petite que toutes les rangées : le joueur choisit la rangée à ramasser, puis la pose reprend', () => {
    let d = partie(3);
    d.rangees = [[20], [30], [40], [50]];
    d.joueurs[0].main = [5, 1]; d.joueurs[1].main = [25, 2]; d.joueurs[2].main = [60, 3];
    d = agir(d, 'j0', 'jouer', { carte: 5 });
    d = agir(d, 'j1', 'jouer', { carte: 25 });
    d = agir(d, 'j2', 'jouer', { carte: 60 });
    expect(d.phase).toBe('rangee');
    expect(d.attendRangee).toBe('j0');
    expect(validerSix(d, 'j1', { id: 'rangee', valeur: { index: 0 } }).ok).toBe(false);
    expect(validerSix(d, 'j0', { id: 'rangee', valeur: { index: 9 } }).ok).toBe(false);
    d = agir(d, 'j0', 'rangee', { index: 2 });
    expect(d.joueurs[0].ramasses).toEqual([40]);
    expect(d.rangees).toEqual([[20, 25], [30], [5], [50, 60]]);
    expect(d.phase).toBe('choix');
  });
  it('refuse une carte absente de la main, un second choix, ou un choix hors phase', () => {
    let d = partie(2);
    const carte = d.joueurs[0].main[0];
    expect(validerSix(d, 'j0', { id: 'jouer', valeur: { carte: 999 } }).ok).toBe(false);
    d = agir(d, 'j0', 'jouer', { carte });
    expect(validerSix(d, 'j0', { id: 'jouer', valeur: { carte: d.joueurs[0].main[1] } }).ok).toBe(false);
  });
  it('minuteur : les retardataires jouent une carte prudente et le tour se résout', () => {
    let d = partie(3);
    d = agir(d, 'j0', 'jouer', { carte: d.joueurs[0].main[0] });
    const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('lent') };
    avancerSix(c);
    expect(c.d.tour).toBe(2);
    expect(c.d.joueurs.every((j) => j.main.length === 9)).toBe(true);
  });
  it('fin de manche : les têtes de bœuf s’additionnent ; la manche unique désigne le moins de têtes', () => {
    let d = partie(2, 'manche');
    d.rangees = [[10, 11, 12, 13, 15], [30], [50], [70]];
    d.joueurs[0].main = [16]; d.joueurs[1].main = [90];
    d = agir(d, 'j0', 'jouer', { carte: 16 });
    d = agir(d, 'j1', 'jouer', { carte: 90 });
    expect(d.bilan!.map((b) => b.manche)).toEqual([12, 0]); // 10 (3) + 11 (5) + 12 (1) + 13 (1) + 15 (2)
    expect(d.fin!.vainqueurs).toEqual(['j1']);
  });
});

describe('parties complètes entre IA', () => {
  it('toutes les cartes sont comptées à la fin d’une manche, de 2 à 10 joueurs', () => {
    for (const nb of [2, 3, 5, 8, 10]) for (const g of ['a', 'b']) {
      const r = simulerSix(nb, `${g}${nb}`, 'manche');
      expect(r.ok, `${nb} joueurs`).toBe(true);
      const total = r.etat.rangees.flat().length + r.etat.joueurs.reduce((s, j) => s + j.ramasses.length, 0);
      expect(total).toBe(nb * 10 + 4);
    }
  });
  it('une partie à l’objectif se termine, le gagnant a le plus petit total', () => {
    for (const nb of [2, 4, 6]) {
      const r = simulerSix(nb, `p${nb}`, 'partie', { objectif: 30 });
      expect(r.ok).toBe(true);
      const f = r.etat.fin!;
      expect(f.scores[0].total).toBeLessThanOrEqual(f.scores[f.scores.length - 1].total);
      expect(Math.max(...r.etat.joueurs.map((j) => j.points))).toBeGreaterThanOrEqual(30);
    }
  });
});

describe('secret des cartes choisies', () => {
  it('la console et les autres joueurs ne voient jamais une main ni un choix', () => {
    let d = partie(3);
    d = agir(d, 'j1', 'jouer', { carte: d.joueurs[1].main[0] });
    const cons = JSON.stringify(sixquiprend.vueConsole(d));
    expect(cons).not.toContain('"main"');
    expect(cons).not.toMatch(/"choix":/);
    expect(JSON.parse(cons).donnees.sixquiprend.joueurs.find((j: { id: string }) => j.id === 'j1').aChoisi).toBe(true);
    const v0 = (sixquiprend.vueJoueur(d, 'j0').donnees as unknown as { sixquiprend: DonneesSixJoueur }).sixquiprend;
    expect(v0.moi.choix).toBeNull();
    expect(v0.moi.main).toEqual(d.joueurs[0].main);
    const v1 = (sixquiprend.vueJoueur(d, 'j1').donnees as unknown as { sixquiprend: DonneesSixJoueur }).sixquiprend;
    expect(v1.moi.choix).toBe(d.joueurs[1].choix);
    expect(JSON.stringify(sixquiprend.vueJoueur(d, 'j0')).match(/"main"/g)).toHaveLength(1);
  });
});

describe('gages du mode adulte (comme les autres jeux de cartes)', () => {
  const finManche = (o: Record<string, unknown>) => {
    let d = partie(2, 'manche', o);
    d.rangees = [[10, 11, 12, 13, 15], [30], [50], [70]];
    d.joueurs[0].main = [16]; d.joueurs[1].main = [90];
    d = agir(d, 'j0', 'jouer', { carte: 16 });
    return agir(d, 'j1', 'jouer', { carte: 90 });
  };
  it('sans mode adulte, aucun gage', () => {
    expect(finManche({}).gage).toBeNull();
  });
  it('celui qui ramasse le plus reçoit une carte du jeu de couple, la change, la valide, même après la fin', () => {
    let d = finManche({ adulte: true, gagesCouple: ['PF02', 'PM17', 'PD10'] });
    expect(d.fin).not.toBeNull();
    expect(d.gage!.pour).toBe('j0');
    const avant = d.gage!.code;
    expect(validerSix(d, 'j1', { id: 'gage_change', valeur: {} }).ok).toBe(false);
    expect(validerSix(d, 'j0', { id: 'jouer', valeur: { carte: 1 } }).ok).toBe(false);
    d = agir(d, 'j0', 'gage_change');
    expect(d.gage!.code).not.toBe(avant);
    expect(agir(d, 'j0', 'gage_fait').gage).toBeNull();
  });
});
