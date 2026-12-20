import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { meilleureMain, score5 } from './cartes';
import { configSchema } from './config';
import { poker } from './index';
import { appliquerP, construirePots, creerEtatP, validerP, type Ctx } from './regles';
import { simulerP } from './simulation';

const cat = (s: string) => meilleureMain(s.split(' ')).categorie;

describe('évaluateur de mains', () => {
  it('reconnaît les 9 catégories', () => {
    expect(cat('As Kd 9c 5h 2s')).toBe(0);
    expect(cat('As Ad 9c 5h 2s')).toBe(1);
    expect(cat('As Ad 9c 9h 2s')).toBe(2);
    expect(cat('As Ad Ac 5h 2s')).toBe(3);
    expect(cat('5s 6d 7c 8h 9s')).toBe(4);
    expect(cat('As 3s 9s 5s 2s')).toBe(5);
    expect(cat('As Ad Ac 5h 5s')).toBe(6);
    expect(cat('As Ad Ac Ah 2s')).toBe(7);
    expect(cat('5s 6s 7s 8s 9s')).toBe(8);
  });
  it('la roue A-2-3-4-5 est la plus petite suite ; le kicker départage', () => {
    expect(cat('As 2d 3c 4h 5s')).toBe(4);
    expect(score5('As 2d 3c 4h 5s'.split(' '))).toBeLessThan(score5('2s 3d 4c 5h 6s'.split(' ')));
    expect(score5('As Ad Kc 5h 2s'.split(' '))).toBeGreaterThan(score5('As Ad Qc 5h 2s'.split(' ')));
  });
  it('choisit la meilleure main parmi 7 cartes et la décrit', () => {
    const m = meilleureMain('As Ad Ac Kh Ks 2d 7c'.split(' '));
    expect(m.categorie).toBe(6);
    expect(m.nom).toContain('Full');
    expect(meilleureMain('2s 3d 8c Th Js Qd Ac'.split(' ')).categorie).toBe(0);
  });
});

describe('pots annexes', () => {
  it('répartit un tapis court dans le pot principal, le reste dans un pot annexe', () => {
    const d = creerEtatP(Array.from({ length: 3 }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), 'texas', configSchema.parse({}), creerRng('p')).etat;
    d.joueurs[0].total = 100; d.joueurs[1].total = 300; d.joueurs[2].total = 300;
    for (const j of d.joueurs) j.couche = false;
    const pots = construirePots(d);
    expect(pots.map((p) => p.montant)).toEqual([300, 400]);
    expect(pots[0].eligibles).toHaveLength(3);
    expect(pots[1].eligibles).toEqual(['j1', 'j2']);
  });
  it('les mises d’un joueur couché restent dans le pot mais il n’est pas éligible', () => {
    const d = creerEtatP(Array.from({ length: 3 }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), 'texas', configSchema.parse({}), creerRng('p')).etat;
    d.joueurs[0].total = 50; d.joueurs[0].couche = true;
    d.joueurs[1].total = 200; d.joueurs[1].couche = false;
    d.joueurs[2].total = 200; d.joueurs[2].couche = false;
    const pots = construirePots(d);
    expect(pots.reduce((s, p) => s + p.montant, 0)).toBe(450);
    expect(pots.every((p) => !p.eligibles.includes('j0'))).toBe(true);
  });
});

describe('une main', () => {
  const partie = (n = 3, o: Record<string, unknown> = {}) => creerEtatP(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), 'texas', configSchema.parse(o), creerRng('main')).etat;
  const jouer = (d: ReturnType<typeof partie>, id: string, a: string, valeur: Record<string, unknown> = {}) => {
    expect(validerP(d, id, { id: a, valeur })).toEqual({ ok: true });
    const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('x') };
    appliquerP(c, c.d.joueurs.find((j) => j.id === id)!, { id: a, valeur });
    return c.d;
  };
  it('distribue 2 cartes, poste les blinds, et c’est au joueur après la grosse blind de parler', () => {
    const d = partie();
    expect(d.joueurs.every((j) => j.main.length === 2)).toBe(true);
    expect(d.joueurs[d.sb].mise).toBe(10);
    expect(d.joueurs[d.bb].mise).toBe(20);
    expect(d.courant).toBe((d.bb + 1) % 3);
  });
  it('refuse une relance trop faible et un joueur qui n’a pas la parole', () => {
    const d = partie();
    const courant = d.joueurs[d.courant].id;
    const autre = d.joueurs.find((j) => j.id !== courant)!.id;
    expect(validerP(d, autre, { id: 'suivre', valeur: {} }).ok).toBe(false);
    expect(validerP(d, courant, { id: 'relancer', valeur: { vers: 25 } }).ok).toBe(false);
    expect(validerP(d, courant, { id: 'relancer', valeur: { vers: 40 } }).ok).toBe(true);
  });
  it('si tout le monde se couche, le dernier gagne le pot sans abattage', () => {
    let d = partie();
    const total = d.joueurs.reduce((s, j) => s + j.jetons + j.total, 0);
    d = jouer(d, d.joueurs[d.courant].id, 'coucher');
    d = jouer(d, d.joueurs[d.courant].id, 'coucher');
    expect(d.phase).toBe('abattage');
    expect(d.abattage!.reveles).toEqual({});
    expect(d.joueurs.reduce((s, j) => s + j.jetons, 0)).toBe(total);
  });
  it('tour complet : flop, turn, river puis abattage avec conservation des jetons', () => {
    let d = partie();
    const total = d.joueurs.reduce((s, j) => s + j.jetons + j.total, 0);
    for (let i = 0; i < 40 && d.phase !== 'abattage'; i++) d = jouer(d, d.joueurs[d.courant].id, 'suivre');
    expect(d.phase).toBe('abattage');
    expect(d.tableau).toHaveLength(5);
    expect(Object.keys(d.abattage!.reveles)).toHaveLength(3);
    expect(d.joueurs.reduce((s, j) => s + j.jetons, 0)).toBe(total);
  });
  it('un tapis général déroule le tableau jusqu’à l’abattage', () => {
    let d = partie(2);
    d = jouer(d, d.joueurs[d.courant].id, 'tapis');
    d = jouer(d, d.joueurs[d.courant].id, 'tapis');
    expect(d.phase).toBe('abattage');
    expect(d.tableau).toHaveLength(5);
    expect(d.joueurs.reduce((s, j) => s + j.jetons, 0)).toBe(2000);
  });
});

describe('parties complètes entre IA', () => {
  it('classique : une partie se termine, les jetons sont conservés, il reste un vainqueur', () => {
    for (const graine of ['a', 'b', 'c']) {
      const r = simulerP(4, graine);
      expect(r.stats.fin).toBe('ok');
      expect(r.etat.joueurs.reduce((s, j) => s + j.jetons, 0)).toBe(4000);
      expect(r.etat.fin!.vainqueurs).toHaveLength(1);
      expect(r.etat.joueurs.filter((j) => !j.elimine)).toHaveLength(1);
    }
  });
  it('variante gage : finit au nombre de mains prévu, personne n’est éliminé sauf abandon, gage final attribué', () => {
    const r = simulerP(3, 'g', { adulte: true, adulteMode: 'gage', mainsMax: 12, jetons: 200, petiteBlind: 50, mainsParPalier: 0 });
    expect(r.stats.fin).toBe('ok');
    expect(r.etat.numeroMain).toBeLessThanOrEqual(12);
    expect(r.etat.recompense?.choisie).toBe(true);
  });
  it('variante strip : on vend ses vêtements, la partie finit, le gagnant choisit un gage', () => {
    const r = simulerP(3, 's', { adulte: true, adulteMode: 'strip', vetements: 3, mainsMax: 40, jetons: 200, petiteBlind: 50, mainsParPalier: 0 });
    expect(r.stats.fin).toBe('ok');
    expect(r.etat.joueurs.some((j) => j.vetements.length < 3)).toBe(true);
    expect(r.etat.recompense?.choisie).toBe(true);
  });
});

describe('secret des cartes', () => {
  const d = creerEtatP(Array.from({ length: 3 }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), 'texas', configSchema.parse({}), creerRng('secret')).etat;
  it('la vue console ne contient aucune carte privée', () => {
    const json = JSON.stringify(poker.vueConsole(d));
    for (const j of d.joueurs) for (const carte of j.main) expect(json).not.toContain(`"${carte}"`);
  });
  it('la vue d’un joueur ne contient que SES cartes', () => {
    const json = JSON.stringify(poker.vueJoueur(d, 'j0'));
    for (const carte of d.joueurs[0].main) expect(json).toContain(`"${carte}"`);
    for (const carte of [...d.joueurs[1].main, ...d.joueurs[2].main]) expect(json).not.toContain(`"${carte}"`);
  });
  it('les propositions de récompense ne sont visibles que du gagnant', () => {
    const r = simulerP(2, 'rec', { adulte: true, mainsMax: 5 });
    expect(r.etat.recompense).not.toBeNull();
    const e = structuredClone(r.etat);
    e.recompense = { gagnant: 'j0', propositions: [{ texte: 'SECRET-PROPOSITION', categorie: 'x' }], choisie: false, cible: null };
    expect(JSON.stringify(poker.vueConsole(e))).not.toContain('SECRET-PROPOSITION');
    expect(JSON.stringify(poker.vueJoueur(e, 'j1'))).not.toContain('SECRET-PROPOSITION');
    expect(JSON.stringify(poker.vueJoueur(e, 'j0'))).toContain('SECRET-PROPOSITION');
  });
});
