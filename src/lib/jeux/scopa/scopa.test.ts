import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { optionsCapture, primiera, priseValide, SETTEBELLO, valeur, couleur } from './cartes';
import { configSchema } from './config';
import { scopa } from './index';
import { appliquerSc, avancerSc, creerEtatSc, validerSc, type Ctx } from './regles';
import { simulerSc } from './simulation';
import type { DonneesScopaJoueur } from './vues';

/** Carte par valeur (1 à 10) et couleur (0 Deniers, 1 Coupes, 2 Épées, 3 Bâtons). */
const c = (v: number, s = 0) => s * 10 + v - 1;
const partie = (n = 2, mode = 'partie', o: Record<string, unknown> = {}) =>
  creerEtatSc(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), mode, configSchema.parse(o), creerRng('scopa')).etat;
const jouer = (d: ReturnType<typeof partie>, id: string, carte: number, prise: number[] = []) => {
  expect(validerSc(d, id, { id: 'jouer', valeur: { carte, prise } }), `coup de ${id}`).toEqual({ ok: true });
  const ctx: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('x') };
  appliquerSc(ctx, ctx.d.joueurs.find((j) => j.id === id)!, { id: 'jouer', valeur: { carte, prise } });
  return ctx.d;
};

describe('prises', () => {
  it('une carte de même valeur sur la table est à prendre en priorité (jamais une somme)', () => {
    const o = optionsCapture([c(3, 0), c(4, 1), c(7, 2), c(7, 3)], c(7, 1));
    expect(o).toEqual([[c(7, 2)], [c(7, 3)]]);
  });
  it('sans carte égale : toutes les combinaisons dont la somme égale la carte', () => {
    const o = optionsCapture([c(1), c(2, 1), c(4, 2), c(5, 3), c(6, 1)], c(7, 2));
    const cles = o.map((x) => x.map(valeur).sort((a, b) => a - b).join('+')).sort();
    expect(cles).toEqual(['1+2+4', '1+6', '2+5'].sort());
  });
  it('aucune prise possible : la carte se pose', () => {
    expect(optionsCapture([c(10, 0), c(9, 1)], c(5, 2))).toEqual([]);
    expect(priseValide([c(10, 0)], c(5, 2), [])).toBe(true);
    expect(priseValide([c(10, 0)], c(5, 2), [c(10, 0)])).toBe(false);
  });
  it('refuse une somme quand une carte égale existe, une carte absente de la table ou un doublon', () => {
    expect(priseValide([c(3), c(4, 1), c(7, 2)], c(7, 1), [c(3), c(4, 1)])).toBe(false);
    expect(priseValide([c(3), c(4, 1)], c(7, 1), [c(3), c(5, 1)])).toBe(false);
    expect(priseValide([c(3), c(4, 1)], c(7, 1), [c(3), c(3)])).toBe(false);
    expect(priseValide([c(3), c(4, 1)], c(7, 1), [c(4, 1), c(3)])).toBe(true);
  });
  it('primiera : meilleure carte de chaque couleur, quatre couleurs requises', () => {
    expect(primiera([c(7, 0), c(7, 1), c(7, 2), c(7, 3)])).toBe(84);
    expect(primiera([c(7, 0), c(6, 1), c(1, 2), c(5, 3), c(2, 0)])).toBe(21 + 18 + 16 + 15);
    expect(primiera([c(7, 0), c(7, 1), c(7, 2)])).toBeNull();
    expect(SETTEBELLO).toBe(c(7, 0));
  });
});

describe('une manche', () => {
  it('distribue 3 cartes à chacun, 4 sur la table, jamais trois rois, et toutes les cartes sont distinctes', () => {
    for (let i = 0; i < 40; i++) {
      const d = creerEtatSc([0, 1, 2].map((k) => ({ id: `j${k}`, pseudo: `J${k}`, place: k, ia: false })), 'partie', configSchema.parse({}), creerRng(`deal${i}`)).etat;
      expect(d.table).toHaveLength(4);
      expect(d.table.filter((x) => valeur(x) === 10).length).toBeLessThan(3);
      expect(d.joueurs.every((j) => j.main.length === 3)).toBe(true);
      const toutes = [...d.table, ...d.pioche, ...d.joueurs.flatMap((j) => j.main)];
      expect(new Set(toutes).size).toBe(40);
    }
  });
  it('vider la table fait une SCOPA, sauf à la toute dernière prise', () => {
    let d = partie();
    d.table = [c(3), c(4, 1)]; d.joueurs[0].main = [c(7, 2), c(1, 3)]; d.joueurs[1].main = [c(5), c(6)]; d.courant = 0;
    d = jouer(d, 'j0', c(7, 2), [c(3), c(4, 1)]);
    expect(d.unites[0].scope).toBe(1);
    expect(d.dernier!.scopa).toBe(true);

    let e = partie();
    e.table = [c(3), c(4, 1)]; e.pioche = []; e.joueurs[0].main = [c(7, 2)]; e.joueurs[1].main = []; e.courant = 0;
    e = jouer(e, 'j0', c(7, 2), [c(3), c(4, 1)]);
    expect(e.unites[0].scope).toBe(0);
    expect(e.phase).toBe('entre');
  });
  it('à la fin, les cartes restantes vont à celui qui a pris en dernier', () => {
    let d = partie();
    d.table = [c(10), c(9, 1)]; d.pioche = []; d.derniere = 1;
    d.joueurs[0].main = [c(2, 2)]; d.joueurs[1].main = []; d.courant = 0;
    d = jouer(d, 'j0', c(2, 2), []);
    expect(d.unites[1].prises).toEqual(expect.arrayContaining([c(10), c(9, 1), c(2, 2)]));
    expect(d.table).toEqual([]);
  });
  it('le décompte : cartes, deniers, settebello, primiera et scope, égalités sans point', () => {
    let d = partie();
    d.table = [c(7, 0)]; d.pioche = []; d.joueurs[0].main = [c(7, 1)]; d.joueurs[1].main = []; d.courant = 0;
    d.unites[0].prises = [c(6, 1), c(1, 2), c(5, 3), c(2, 0), c(3, 0)]; d.unites[0].scope = 1;
    d.unites[1].prises = [c(10, 1), c(9, 2), c(8, 3)];
    d = jouer(d, 'j0', c(7, 1), [c(7, 0)]);
    const b0 = d.bilan![0];
    expect(b0.settebello).toBe(true);
    expect(b0.details).toEqual(expect.arrayContaining(['Cartes', 'Deniers', 'Settebello', 'Primiera', '1 scopa']));
    expect(b0.gagnes).toBe(5);
    expect(d.bilan![1].gagnes).toBe(0);
  });
  it('à 4 joueurs, deux équipes : 1er et 3e contre 2e et 4e', () => {
    const d = partie(4);
    expect(d.unites).toHaveLength(2);
    expect(d.unites[0].membres).toEqual(['j0', 'j2']);
    expect(d.unites[1].membres).toEqual(['j1', 'j3']);
    expect(partie(4, 'partie', { equipes: false }).unites).toHaveLength(4);
  });
  it('refuse un coup hors tour, une carte qui n’est pas en main, ou une prise obligatoire oubliée', () => {
    const d = partie();
    d.table = [c(7, 2)]; d.joueurs[0].main = [c(7, 1), c(2, 1)]; d.courant = 0;
    expect(validerSc(d, 'j1', { id: 'jouer', valeur: { carte: d.joueurs[1].main[0], prise: [] } }).ok).toBe(false);
    expect(validerSc(d, 'j0', { id: 'jouer', valeur: { carte: c(9, 3), prise: [] } }).ok).toBe(false);
    expect(validerSc(d, 'j0', { id: 'jouer', valeur: { carte: c(7, 1), prise: [] } }).ok).toBe(false);
    expect(validerSc(d, 'j0', { id: 'jouer', valeur: { carte: c(2, 1), prise: [] } }).ok).toBe(true);
  });
  it('un joueur trop lent : le coup prudent est joué automatiquement', () => {
    const d = partie();
    const ctx: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('lent') };
    const i = ctx.d.courant;
    expect(i).toBe(1); // le joueur à gauche du donneur commence
    const avant = ctx.d.joueurs[i].main.length;
    avancerSc(ctx);
    expect(ctx.d.joueurs[i].main.length).toBe(avant - 1);
    expect(ctx.d.courant).toBe(0);
  });
});

describe('parties complètes entre IA', () => {
  it('toutes les cartes sont comptées (40) et la manche se termine, à 2, 3 et 4 joueurs', () => {
    for (const nb of [2, 3, 4]) for (const g of ['a', 'b', 'c']) {
      const r = simulerSc(nb, `${g}${nb}`, 'manche');
      expect(r.ok, `${nb} joueurs graine ${g}`).toBe(true);
      expect(r.etat.bilan!.reduce((s, b) => s + b.cartes, 0)).toBe(40 - r.etat.table.length);
      expect(r.etat.fin!.vainqueurs.length).toBeGreaterThan(0);
    }
  });
  it('une partie à l’objectif se termine, avec un camp strictement en tête', () => {
    for (const nb of [2, 3, 4]) {
      const r = simulerSc(nb, `p${nb}`, 'partie', { objectif: 7 });
      expect(r.ok).toBe(true);
      const t = r.etat.fin!.scores.map((s) => s.total);
      expect(t[0]).toBeGreaterThanOrEqual(7);
      expect(t[0]).toBeGreaterThan(t[1]);
    }
  });
});

describe('secret des mains', () => {
  const d = partie(3);
  it('la console ne voit aucune main', () => {
    const json = JSON.stringify(scopa.vueConsole(d));
    expect(json).not.toContain('"main"');
    expect(JSON.parse(json).donnees.scopa.joueurs.every((j: { cartesEnMain: number }) => j.cartesEnMain === 3)).toBe(true);
  });
  it('un joueur ne voit que SA main', () => {
    const v = (scopa.vueJoueur(d, 'j1').donnees as unknown as { scopa: DonneesScopaJoueur }).scopa;
    expect(v.moi.main).toEqual(d.joueurs[1].main);
    const json = JSON.stringify(v);
    expect(json).not.toContain('"main":' + JSON.stringify(d.joueurs[0].main));
    expect(json.match(/"main"/g)).toHaveLength(1);
  });
});

describe('gages du mode adulte (comme les autres jeux de cartes)', () => {
  const finDeManche = (o: Record<string, unknown>) => {
    let d = partie(2, 'manche', o);
    d.table = [c(7, 0)]; d.pioche = []; d.joueurs[0].main = [c(7, 1)]; d.joueurs[1].main = []; d.courant = 0;
    d.unites[0].prises = [c(6, 1), c(1, 2)];
    d = jouer(d, 'j0', c(7, 1), [c(7, 0)]);
    return d;
  };
  it('sans mode adulte, aucun gage', () => {
    const d = finDeManche({});
    expect(d.gage).toBeNull();
    expect((scopa.vueConsole(d).donnees as unknown as { scopa: { gage: unknown } }).scopa.gage).toBeNull();
  });
  it('le perdant reçoit une carte du jeu de couple, la change, la valide, même après la fin', () => {
    let d = finDeManche({ adulte: true, gagesCouple: ['PF02', 'PM17', 'PD10'] });
    expect(d.fin).not.toBeNull();
    expect(d.gage!.pour).toBe('j1');
    expect(['PF02', 'PM17', 'PD10']).toContain(d.gage!.code);
    const avant = d.gage!.code;
    expect(validerSc(d, 'j0', { id: 'gage_change', valeur: {} }).ok).toBe(false);
    expect(validerSc(d, 'j1', { id: 'jouer', valeur: { carte: 0, prise: [] } }).ok).toBe(false);
    const ctx: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('chg') };
    appliquerSc(ctx, ctx.d.joueurs[1], { id: 'gage_change', valeur: {} });
    d = ctx.d;
    expect(d.gage!.code).not.toBe(avant);
    appliquerSc(ctx, ctx.d.joueurs[1], { id: 'gage_fait', valeur: {} });
    expect(ctx.d.gage).toBeNull();
  });
  it('sans liste chargée : gages intégrés', () => {
    const d = finDeManche({ adulte: true });
    expect(d.gage!.code).toBeUndefined();
    expect(d.gage!.texte.length).toBeGreaterThan(5);
  });
  it('couleurs : les 4 couleurs de 10 cartes', () => {
    expect([0, 1, 2, 3].map((s) => Array.from({ length: 10 }, (_, i) => couleur(s * 10 + i)).every((x) => x === s))).toEqual([true, true, true, true]);
  });
});
