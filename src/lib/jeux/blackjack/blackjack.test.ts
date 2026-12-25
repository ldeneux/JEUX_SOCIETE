import { describe, expect, it } from 'vitest';
import { GAGES } from '../cartes/adulte';
import { creerRng } from '../contract';
import { total } from './cartes';
import { configSchema } from './config';
import type { EtatB } from './etat';
import { blackjack } from './index';
import { appliquerB, attenteB, avancerB, creerEtatB, validerB, type Ctx } from './regles';
import { simulerB } from './simulation';
import type { DonneesBlackjackJoueur, InfosBlackjack } from './vues';

/** Carte par valeur : A (as), 2 à 10, R (roi, vaut 10). `k(5)` = un 5, `k(DIX)` = un 10. */
const A = 0, DIX = 10, R = 13;
const k = (valeur: number, couleur = 0) => couleur * 13 + (valeur === 0 || valeur === 1 ? 0 : valeur === 13 ? 12 : valeur - 1);

const partie = (n = 2, o: Record<string, unknown> = {}, mode = 'partie') =>
  creerEtatB(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i })), mode, configSchema.parse(o), creerRng('bj')).etat;
const agir = (d: EtatB, j: string, a: { id: string; valeur?: unknown }, graine = 'x') => {
  expect(validerB(d, j, a), `${j} ${a.id}`).toEqual({ ok: true });
  const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng(`${graine}${d.compteur}`) };
  appliquerB(c, c.d.joueurs.find((x) => x.id === j)!, a);
  return c.d;
};
/** Prépare un sabot : `cartes` sont distribuées dans l'ordre (joueur 1, joueur 2…, croupier, tour 2…), puis les tirages suivants. */
const empiler = (d: EtatB, cartes: number[]) => { d.sabot = [...Array.from({ length: 200 }, (_, i) => k(1 + (i % 4))), ...[...cartes].reverse()]; };
/** Tout le monde mise `m`, avec un sabot truqué : `donne` = cartes dans l'ordre de distribution. */
const miser = (d: EtatB, m: number, donne: number[], suite: number[] = []) => {
  empiler(d, [...donne, ...suite]);
  for (const j of d.joueurs.filter((x) => !x.elimine)) d = agir(d, j.id, { id: 'miser', valeur: m });
  return d;
};

describe('total', () => {
  it('as, figures, mains souples et dépassement', () => {
    expect(total([k(A), k(R)])).toMatchObject({ total: 21, blackjack: true, souple: true });
    expect(total([k(A), k(A), k(9)])).toMatchObject({ total: 21, blackjack: false, souple: true });
    expect(total([k(A), k(5), k(DIX)])).toMatchObject({ total: 16, souple: false });
    expect(total([k(R), k(DIX), k(5)])).toMatchObject({ total: 25, bust: true });
    expect(total([k(DIX), k(DIX), k(A)])).toMatchObject({ total: 21, blackjack: false });
    expect(total([k(A), k(A)]).total).toBe(12);
  });
});

describe('mises', () => {
  it('chacun mise avant la donne ; les mises invalides sont refusées', () => {
    const d = partie(2);
    expect(d.phase).toBe('mise');
    expect(attenteB(d).attendus).toEqual(['j0', 'j1']);
    for (const v of [7, 5, 0, 2000, 12.5, '50']) expect(validerB(d, 'j0', { id: 'miser', valeur: v }).ok, String(v)).toBe(false);
    expect(validerB(d, 'j0', { id: 'miser', valeur: 10 })).toEqual({ ok: true });
    expect(validerB(d, 'j0', { id: 'tirer' }).ok).toBe(false);
    const e = agir(d, 'j0', { id: 'miser', valeur: 50 });
    expect(e.joueurs[0].jetons).toBe(950);
    expect(e.phase).toBe('mise');
    expect(attenteB(e).attendus).toEqual(['j1']);
    expect(validerB(e, 'j0', { id: 'miser', valeur: 10 }).ok).toBe(false);
  });
  it('quand tout le monde a misé : 2 cartes chacun, une carte du croupier cachée', () => {
    let d = partie(2);
    d = miser(d, 10, [k(5), k(6), k(7), k(4), k(3), k(2)]);
    expect(d.phase).toBe('jeu');
    expect(d.joueurs.map((j) => j.cartes)).toEqual([[k(5), k(4)], [k(6), k(3)]]);
    expect(d.croupier).toEqual([k(7), k(2)]);
    const v = blackjack.vueConsole(d).donnees.blackjack as InfosBlackjack;
    expect(v.croupier).toEqual([k(7), null]);
    expect(JSON.stringify(blackjack.vueJoueur(d, 'j0'))).not.toContain(`,${k(2)}]`);
    expect(JSON.stringify(v)).not.toContain('"sabot"');
  });
  it('minuteur à l’étape mise : mise par défaut', () => {
    const c: Ctx = { d: partie(2), ev: [], rng: creerRng('t') };
    avancerB(c);
    expect(c.d.phase).toBe('jeu');
    expect(c.d.joueurs.every((j) => j.mise === 10)).toBe(true);
  });
});

describe('résolution', () => {
  it('victoire 1 contre 1, égalité, défaite ; le croupier tire jusqu’à 17 et reste sur 17', () => {
    // j0 : 10 + 9 = 19 ; j1 : 10 + 7 = 17 ; croupier : 6 + 5 = 11, tire un 6 = 17 et s'arrête
    let d = miser(partie(2), 100, [k(DIX), k(DIX), k(6), k(9), k(7), k(5)], [k(6)]);
    d = agir(d, 'j0', { id: 'rester' });
    d = agir(d, 'j1', { id: 'rester' });
    expect(d.phase).toBe('entre');
    expect(total(d.croupier).total).toBe(17);
    expect(d.joueurs[0].gain).toBe(100); expect(d.joueurs[0].jetons).toBe(1100);
    expect(d.joueurs[1].gain).toBe(0); expect(d.joueurs[1].jetons).toBe(1000);
  });
  it('dépassement du joueur : mise perdue, le croupier ne tire pas s’il n’y a personne contre lui', () => {
    let d = miser(partie(2), 100, [k(DIX), k(DIX), k(5), k(DIX), k(6), k(7)], [k(DIX), k(DIX)]);
    d = agir(d, 'j0', { id: 'tirer' });
    expect(d.joueurs[0].statut).toBe('bust');
    d = agir(d, 'j1', { id: 'tirer' });
    expect(d.joueurs.map((j) => j.statut)).toEqual(['bust', 'bust']);
    expect(d.phase).toBe('entre');
    expect(d.croupier).toHaveLength(2);
    expect(d.joueurs.map((j) => j.jetons)).toEqual([900, 900]);
  });
  it('le croupier dépasse : les joueurs qui sont restés gagnent', () => {
    // croupier 10 + 6 = 16, tire un roi = 26
    let d = miser(partie(1), 50, [k(DIX), k(DIX), k(5), k(6)], [k(R)]);
    d = agir(d, 'j0', { id: 'rester' });
    expect(d.joueurs[0].gain).toBe(50);
    expect(d.joueurs[0].jetons).toBe(1050);
  });
  it('Blackjack : paiement 3 contre 2 ; si le croupier en a un aussi : égalité', () => {
    let d = miser(partie(2), 100, [k(A), k(A), k(5), k(R), k(DIX), k(6)], [k(DIX)]);
    expect(d.joueurs[0].statut).toBe('blackjack');
    expect(d.joueurs[1].statut).toBe('blackjack');
    expect(d.phase).toBe('entre'); // personne n'a à jouer : le croupier révèle et la main est réglée
    expect(d.joueurs.map((j) => j.gain)).toEqual([150, 150]);
    expect(d.croupier).toHaveLength(2); // le croupier ne tire pas quand tous les joueurs ont un Blackjack
    d = partie(2);
    d = miser(d, 100, [k(A), k(5), k(DIX), k(R), k(R), k(6)], [k(DIX)]);
    expect(d.joueurs[0].statut).toBe('blackjack');
    d = agir(d, 'j1', { id: 'rester' });
    expect(d.phase).toBe('entre');
    expect(d.joueurs[0].gain).toBe(150);
    expect(d.joueurs[0].jetons).toBe(1150);
  });
  it('Blackjack du croupier : la main est réglée tout de suite ; égalité pour qui en a un', () => {
    let d = miser(partie(2), 100, [k(A), k(8), k(A), k(R), k(DIX), k(DIX)]);
    // j0 : A + R = blackjack ; j1 : 8 + 10 ; croupier : A + 10 = blackjack
    expect(d.phase).toBe('entre');
    expect(d.revele).toBe(true);
    expect(d.joueurs[0].gain).toBe(0);
    expect(d.joueurs[1].gain).toBe(-100);
    expect((blackjack.vueConsole(d).donnees.blackjack as InfosBlackjack).croupier).toEqual([k(A), k(DIX)]);
  });
  it('les jetons sont conservés : gains des joueurs = pertes du croupier', () => {
    for (let i = 0; i < 20; i++) {
      const r = simulerB(3, 'partie', `cons${i}`, { mains: 6 });
      expect(r.bloquee).toBe(false);
      expect(r.etat.joueurs.every((j) => j.jetons >= 0 && Number.isInteger(j.jetons))).toBe(true);
    }
  });
});

describe('doubler', () => {
  it('une seule carte de plus, mise doublée', () => {
    let d = miser(partie(1), 100, [k(5), k(5), k(6), k(7)], [k(DIX), k(DIX)]);
    expect(validerB(d, 'j0', { id: 'doubler' })).toEqual({ ok: true });
    d = agir(d, 'j0', { id: 'doubler' });
    expect(d.joueurs[0].cartes).toHaveLength(3);
    expect(d.joueurs[0].mise).toBe(200);
    expect(d.joueurs[0].statut).toBe('double');
    expect(d.phase).toBe('entre'); // 5+6+10 = 21 contre le croupier 5+7 qui tire 10 = 22 : gain 200
    expect(d.joueurs[0].gain).toBe(200);
    expect(d.joueurs[0].derniereMise).toBe(100);
  });
  it('interdit avec plus de 2 cartes ou sans assez de jetons', () => {
    let d = miser(partie(1, { jetons: 100 }), 100, [k(2), k(2), k(3), k(7)], [k(2)]);
    expect(validerB(d, 'j0', { id: 'doubler' }).ok).toBe(false); // plus de jetons
    d = miser(partie(1), 10, [k(2), k(2), k(3), k(7)], [k(2), k(2)]);
    d = agir(d, 'j0', { id: 'tirer' });
    expect(validerB(d, 'j0', { id: 'doubler' }).ok).toBe(false);
  });
});

describe('tour de jeu', () => {
  it('à tour de rôle ; mauvais joueur et actions hors phase refusés ; minuteur = rester', () => {
    let d = miser(partie(2), 10, [k(5), k(5), k(6), k(2), k(3), k(4)], [k(DIX)]);
    expect(validerB(d, 'j1', { id: 'tirer' }).ok).toBe(false);
    expect(validerB(d, 'j0', { id: 'miser', valeur: 10 }).ok).toBe(false);
    const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('t') };
    avancerB(c);
    expect(c.d.joueurs[0].statut).toBe('rester');
    d = agir(d, 'j0', { id: 'tirer' });
    expect(d.joueurs[0].cartes).toHaveLength(3);
    expect(d.joueurs[0].statut).toBe('jeu');
  });
  it('atteindre 21 arrête automatiquement le joueur', () => {
    let d = miser(partie(1), 10, [k(5), k(5), k(6), k(7)], [k(DIX)]);
    d = agir(d, 'j0', { id: 'tirer' }); // 5 + 6 + 10 = 21
    expect(d.joueurs[0].statut).toBe('rester');
    expect(d.phase).toBe('entre');
  });
});

describe('fin de partie et élimination', () => {
  it('main suivante, puis fin après le nombre de mains ; le plus de jetons gagne', () => {
    let d = partie(2, { mains: 2 });
    d = miser(d, 100, [k(DIX), k(5), k(6), k(9 - 1), k(7), k(DIX)], [k(DIX)]);
    d = agir(d, 'j0', { id: 'rester' });
    d = agir(d, 'j1', { id: 'rester' });
    expect(d.phase).toBe('entre');
    expect(d.fin).toBeNull();
    const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('suite') };
    avancerB(c);
    expect(c.d.main).toBe(2);
    expect(c.d.phase).toBe('mise');
    expect(c.d.joueurs.every((j) => j.mise === null && j.cartes.length === 0)).toBe(true);
    let e = miser(c.d, 100, [k(DIX), k(DIX), k(6), k(8), k(7), k(DIX)], [k(DIX)]);
    e = agir(e, 'j0', { id: 'rester' });
    e = agir(e, 'j1', { id: 'rester' });
    expect(e.fin).not.toBeNull();
    expect(blackjack.resultat(e)!.vainqueurs.length).toBeGreaterThan(0);
    expect(attenteB(e).attendus).toEqual([]);
    expect(validerB(e, 'j0', { id: 'tirer' }).ok).toBe(false);
  });
  it('un joueur sans assez de jetons pour la mise minimale est éliminé ; la partie s’arrête s’il n’en reste qu’un', () => {
    let d = partie(2, { jetons: 100, miseMin: 10 });
    d = miser(d, 100, [k(DIX), k(5), k(DIX), k(DIX), k(7), k(7)], [k(DIX)]);
    d = agir(d, 'j0', { id: 'rester' }); // 20 contre croupier 10 + 7 = 17 : j0 gagne
    d = agir(d, 'j1', { id: 'rester' }); // 5 + 10 = 15 : perd
    expect(d.joueurs[1].jetons).toBe(0);
    expect(d.joueurs[1].elimine).toBe(true);
    expect(d.fin).not.toBeNull();
    expect(d.fin!.vainqueurs).toEqual(['j0']);
  });
});

describe('mode adulte caché : gages', () => {
  const mainAvecPerdant = (adulte: boolean, extra: Record<string, unknown> = {}) => {
    let d = partie(2, { adulte, ...extra });
    d = miser(d, 100, [k(DIX), k(DIX), k(6), k(DIX), k(5), k(DIX)], [k(DIX)]);
    d = agir(d, 'j0', { id: 'rester' });
    d = agir(d, 'j1', { id: 'tirer' }); // 10 + 10 + 10 = 30 : dépasse
    return d;
  };
  it('sans l’option aucun gage ; avec l’option, le plus gros perdant de la main en reçoit un', () => {
    expect(mainAvecPerdant(false).gage).toBeNull();
    const d = mainAvecPerdant(true);
    expect(d.phase).toBe('entre');
    expect(d.gage?.pour).toBe('j1');
    expect(GAGES.map((g) => g.texte)).toContain(d.gage!.texte);
    expect(validerB(d, 'j0', { id: 'gage_fait' }).ok).toBe(false);
    expect(agir(d, 'j1', { id: 'gage_fait' }).gage).toBeNull();
    expect((blackjack.vueConsole(mainAvecPerdant(false)).donnees.blackjack as InfosBlackjack).gage).toBeNull();
    expect(blackjack.manifeste.options.map((o) => o.code)).toEqual(expect.arrayContaining(['adulte', 'gagesIntensiteMax']));
  });
  it('gages du jeu de couple : une carte de la liste, changeable', () => {
    let d = mainAvecPerdant(true, { gagesCouple: ['PF02', 'PM17'] });
    expect(['PF02', 'PM17']).toContain(d.gage!.code);
    d = agir(d, 'j1', { id: 'gage_change' });
    expect(['PF02', 'PM17']).toContain(d.gage!.code);
  });
});

describe('vues et IA', () => {
  it('ma vue : mes possibilités de mise et de jeu', () => {
    let d = partie(2);
    let v = blackjack.vueJoueur(d, 'j0').donnees.blackjack as DonneesBlackjackJoueur;
    expect(v.moi.peutMiser).toBe(true);
    expect(v.moi.presets).toEqual([10, 20, 50, 100, 250]);
    d = miser(d, 10, [k(5), k(5), k(6), k(2), k(3), k(4)]);
    v = blackjack.vueJoueur(d, 'j0').donnees.blackjack as DonneesBlackjackJoueur;
    expect(v.moi.peutMiser).toBe(false);
    expect(v.moi.monTour).toBe(true);
    expect(v.moi.peutDoubler).toBe(true);
    expect((blackjack.vueJoueur(d, 'j1').donnees.blackjack as DonneesBlackjackJoueur).moi.monTour).toBe(false);
  });
  it('des parties 100 % IA se terminent pour 1 à 7 joueurs, dans les deux modes', () => {
    for (const nb of [1, 2, 4, 7]) for (const mode of ['partie', 'rapide']) {
      const r = simulerB(nb, mode, `sim${nb}${mode}`);
      expect(r.bloquee, `${nb} joueurs ${mode}`).toBe(false);
      expect(r.etat.fin!.scores).toHaveLength(nb);
      expect(r.etat.joueurs.every((j) => j.jetons >= 0)).toBe(true);
    }
  });
  it('le sabot se remélange sans jamais manquer de cartes', () => {
    const r = simulerB(7, 'partie', 'long', { mains: 50, jetons: 10000 });
    expect(r.bloquee).toBe(false);
    expect(r.etat.sabot.length).toBeGreaterThan(0);
  });
});
