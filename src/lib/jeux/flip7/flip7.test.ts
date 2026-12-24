import { describe, expect, it } from 'vitest';
import { creerRng } from '../contract';
import { estAction, estModif, estNombre, paquetFlip7, scoreMain, TAILLE_PAQUET } from './cartes';
import { configSchema } from './config';
import { flip7 } from './index';
import { risqueBrulure } from './ia';
import { appliquerF7, avancerF7, creerEtatF7, validerF7, type Ctx } from './regles';
import { simulerF7 } from './simulation';
import type { DonneesF7Joueur } from './vues';

const partie = (n = 3, mode = 'partie', o: Record<string, unknown> = {}) =>
  creerEtatF7(Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), mode, configSchema.parse(o), creerRng('f7')).etat;
/** Situation de départ propre : personne n'a rien devant soi, c'est au joueur 0 de jouer, la pioche est celle donnée (la dernière carte est piochée en premier). */
const situation = (n: number, pioche: string[], o: Record<string, unknown> = {}) => {
  const d = partie(n, 'partie', o);
  d.defausse.push(...d.joueurs.flatMap((j) => j.devant), ...d.effets.map((e) => e.carte));
  for (const j of d.joueurs) { j.devant = []; j.etat = 'actif'; j.gele = false; }
  d.effets = []; d.flip7 = null; d.phase = 'tour'; d.courant = 0; d.donneRestant = 0; d.pioche = pioche;
  return d;
};
const agir = (d: ReturnType<typeof partie>, id: string, action: string, valeur: Record<string, unknown> = {}) => {
  expect(validerF7(d, id, { id: action, valeur }), `${action} de ${id}`).toEqual({ ok: true });
  const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('x') };
  appliquerF7(c, c.d.joueurs.find((j) => j.id === id)!, { id: action, valeur });
  return c.d;
};
/** Toutes les cartes : pioche, défausse, devant les joueurs, et cartes action en main qui attendent leur cible. */
const total = (d: ReturnType<typeof partie>) => d.pioche.length + d.defausse.length + d.effets.length + d.joueurs.reduce((s, j) => s + j.devant.length, 0);

describe('cartes et points', () => {
  it('94 cartes : 79 nombres (n exemplaires de n, un seul 0), 6 modificateurs, 9 actions', () => {
    const p = paquetFlip7();
    expect(p).toHaveLength(TAILLE_PAQUET);
    expect(p.filter(estNombre)).toHaveLength(79);
    expect(p.filter(estModif)).toHaveLength(6);
    expect(p.filter(estAction)).toHaveLength(9);
    expect(p.filter((c) => c === 'N12')).toHaveLength(12);
    expect(p.filter((c) => c === 'N0')).toHaveLength(1);
    expect(p.filter((c) => c === 'N1')).toHaveLength(1);
  });
  it('le score : somme des nombres, ×2 sur les nombres seulement, +n ensuite, +15 pour 7 nombres différents', () => {
    expect(scoreMain(['N3', 'N5'])).toBe(8);
    expect(scoreMain(['N3', 'N5', 'Mx2'])).toBe(16);
    expect(scoreMain(['N3', 'N5', 'Mx2', 'M+4'])).toBe(20);
    expect(scoreMain(['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7'])).toBe(28 + 15);
    expect(scoreMain(['N1', 'N2', 'N3', 'N4', 'N5', 'N6', 'N7', 'Mx2', 'M+10'])).toBe(56 + 10 + 15);
  });
});

describe('la distribution', () => {
  it('chacun reçoit une carte (les cartes action sont résolues tout de suite) et le jeu reste complet', () => {
    for (const g of ['a', 'b', 'c', 'd', 'e']) {
      const d = creerEtatF7([0, 1, 2, 3].map((i) => ({ id: `j${i}`, pseudo: `J${i}`, place: i, ia: false })), 'partie', configSchema.parse({}), creerRng(`deal${g}`)).etat;
      expect(total(d)).toBe(94);
      if (d.phase !== 'cible') expect(d.donneRestant).toBe(0); // sinon la distribution attend le choix d'une cible, puis reprend
    }
  });
});

describe('un tour de jeu', () => {
  it('un doublon fait brûler : on perd toute la manche', () => {
    let d = situation(2, ['N9', 'N5']);
    d.joueurs[0].devant = ['N5', 'N2'];
    d = agir(d, 'j0', 'piocher');
    expect(d.joueurs[0].etat).toBe('brule');
    expect(d.courant).toBe(1);
  });
  it('la Seconde chance sauve du doublon : elle part avec la carte en trop', () => {
    let d = situation(2, ['N9', 'N5']);
    d.joueurs[0].devant = ['N5', 'Achance'];
    d = agir(d, 'j0', 'piocher');
    expect(d.joueurs[0].etat).toBe('actif');
    expect(d.joueurs[0].devant).toEqual(['N5']);
    expect(d.defausse).toEqual(expect.arrayContaining(['Achance', 'N5']));
  });
  it('s’arrêter : le joueur sort de la manche avec ses points', () => {
    let d = situation(3, ['N9']);
    d.joueurs[0].devant = ['N7', 'N4'];
    d = agir(d, 'j0', 'rester');
    expect(d.joueurs[0].etat).toBe('reste');
    expect(d.courant).toBe(1);
  });
  it('7 nombres différents : Flip 7, +15 points, la manche s’arrête aussitôt', () => {
    let d = situation(3, ['N7']);
    d.joueurs[0].devant = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6'];
    d = agir(d, 'j0', 'piocher');
    expect(d.phase).toBe('entre');
    const b = d.bilan!.find((x) => x.joueur === 'j0')!;
    expect(b.flip7).toBe(true);
    expect(b.manche).toBe(28 + 15);
    expect(d.joueurs[1].etat).toBe('actif'); // les autres n'ont pas fini : la manche s'arrête quand même
  });
  it('Gel : la cible s’arrête et marque ses points (choix de la cible quand il y en a plusieurs)', () => {
    let d = situation(3, ['Agel']);
    d.joueurs[1].devant = ['N8'];
    d = agir(d, 'j0', 'piocher');
    expect(d.phase).toBe('cible');
    expect(validerF7(d, 'j1', { id: 'cible', valeur: { joueur: 'j0' } }).ok).toBe(false);
    d = agir(d, 'j0', 'cible', { joueur: 'j1' });
    expect(d.joueurs[1].etat).toBe('reste');
    expect(d.joueurs[1].gele).toBe(true);
    expect(d.courant).toBe(2); // le tour passe au joueur suivant encore en jeu (j1 est sorti)
  });
  it('Flip Three : la cible pioche trois cartes d’affilée, et s’arrête dès qu’elle brûle', () => {
    let d = situation(2, ['N9', 'N8', 'N7', 'Atrois']);
    d = agir(d, 'j0', 'piocher');
    d = agir(d, 'j0', 'cible', { joueur: 'j1' });
    expect(d.joueurs[1].devant).toEqual(['N7', 'N8', 'N9']);

    let e = situation(2, ['N9', 'N6', 'N6', 'Atrois']);
    e = agir(e, 'j0', 'piocher');
    e = agir(e, 'j0', 'cible', { joueur: 'j1' });
    expect(e.joueurs[1].etat).toBe('brule'); // 6 puis 6 : brûlé, la 3e carte (N9) reste dans la pioche
    expect(e.pioche).toEqual(['N9']);
  });
  it('les cartes action piochées pendant un Flip Three sont résolues après les trois cartes', () => {
    let d = situation(3, ['N9', 'Agel', 'N3', 'Atrois']);
    d = agir(d, 'j0', 'piocher');
    d = agir(d, 'j0', 'cible', { joueur: 'j1' }); // j1 retourne N3, Agel (mise de côté), N9
    expect(d.joueurs[1].devant).toEqual(['N3', 'N9']);
    expect(d.phase).toBe('cible');
    expect(d.effets[0].de).toBe('j1'); // c'est j1 qui choisit qui gelé
    d = agir(d, 'j1', 'cible', { joueur: 'j2' });
    expect(d.joueurs[2].etat).toBe('reste');
  });
  it('une Seconde chance en double est donnée à un autre joueur', () => {
    let d = situation(3, ['Achance']);
    d.joueurs[0].devant = ['N4', 'Achance'];
    d = agir(d, 'j0', 'piocher');
    expect(d.phase).toBe('cible');
    expect(validerF7(d, 'j0', { id: 'cible', valeur: { joueur: 'j0' } }).ok).toBe(false); // pas à soi-même
    d = agir(d, 'j0', 'cible', { joueur: 'j2' });
    expect(d.joueurs[2].devant).toEqual(['Achance']);
  });
  it('quand il n’y a qu’une cible possible, elle est choisie automatiquement', () => {
    let d = situation(2, ['Agel']);
    d.joueurs[1].etat = 'reste';
    d = agir(d, 'j0', 'piocher');
    expect(d.joueurs[0].etat).toBe('reste'); // seule cible active : lui-même
  });
  it('refuse de jouer hors tour, ou de donner une carte qu’on n’a pas', () => {
    const d = situation(3, ['N5']);
    expect(validerF7(d, 'j1', { id: 'piocher', valeur: {} }).ok).toBe(false);
    expect(validerF7(d, 'j0', { id: 'cible', valeur: { joueur: 'j1' } }).ok).toBe(false);
  });
  it('quand tout le monde est arrêté ou brûlé, la manche se termine et marque les points', () => {
    let d = situation(2, ['N9']);
    d.joueurs[0].devant = ['N7', 'N4']; d.joueurs[1].devant = ['N6'];
    d = agir(d, 'j0', 'rester');
    d = agir(d, 'j1', 'rester');
    expect(d.phase).toBe('entre');
    expect(d.bilan!.map((b) => b.manche)).toEqual([11, 6]);
    expect(d.joueurs.map((j) => j.total)).toEqual([11, 6]);
  });
  it('minuteur : on s’arrête si on a des points, sinon on pioche', () => {
    const d = situation(2, ['N9', 'N5']);
    const c: Ctx = { d: structuredClone(d), ev: [], rng: creerRng('lent') };
    avancerF7(c); // j0 n'a rien : il pioche
    expect(c.d.joueurs[0].devant).toEqual(['N5']);
    const e = situation(2, ['N9']);
    e.joueurs[0].devant = ['N8'];
    const c2: Ctx = { d: structuredClone(e), ev: [], rng: creerRng('lent') };
    avancerF7(c2);
    expect(c2.d.joueurs[0].etat).toBe('reste');
  });
  it('la défausse est mélangée quand la pioche est vide', () => {
    let d = situation(2, []);
    d.defausse = ['N3', 'N4'];
    d = agir(d, 'j0', 'piocher');
    expect(d.joueurs[0].devant).toHaveLength(1);
    expect(total(d)).toBe(2);
  });
});

describe('aide : risque de brûler (calculé sur ce qui est visible)', () => {
  it('le risque est le nombre de doublons encore possibles sur la taille de la pioche, nul avec une Seconde chance', () => {
    const d = partie(2);
    d.joueurs[0].devant = ['N12'];
    d.defausse = []; d.joueurs[1].devant = [];
    d.pioche = paquetFlip7().filter((c) => c !== 'N12').concat(Array(11).fill('N12')); // 11 N12 sur 93 cartes
    d.pioche = d.pioche.slice(0, 93);
    const doublons = d.pioche.filter((c) => c === 'N12').length;
    expect(risqueBrulure(d, d.joueurs[0])).toBeCloseTo(doublons / d.pioche.length, 5);
    d.joueurs[0].devant = ['N12', 'Achance'];
    expect(risqueBrulure(d, d.joueurs[0])).toBe(0);
  });
});

describe('parties complètes entre IA', () => {
  it('une partie va au bout, de 2 à 8 joueurs ; le jeu reste toujours complet (94 cartes)', () => {
    for (const nb of [2, 3, 5, 8]) {
      const r = simulerF7(nb, `p${nb}`, 'partie', { objectif: 100 }, (d) => { expect(d.pioche.length + d.defausse.length + d.effets.length + d.joueurs.reduce((s, j) => s + j.devant.length, 0)).toBe(94); });
      expect(r.ok, `${nb} joueurs`).toBe(true);
      expect(Math.max(...r.etat.joueurs.map((j) => j.total))).toBeGreaterThanOrEqual(100);
      expect(r.etat.fin!.vainqueurs).toHaveLength(1);
    }
  });
  it('une manche seule se termine aussi', () => {
    for (const nb of [2, 4]) expect(simulerF7(nb, `m${nb}`, 'manche').ok).toBe(true);
  });
});

describe('vues', () => {
  it('tout est public, la vue d’un joueur ajoute si c’est à lui de jouer et son risque', () => {
    const d = situation(3, ['N5', 'N5', 'N1']);
    d.joueurs[0].devant = ['N5'];
    const v0 = (flip7.vueJoueur(d, 'j0').donnees as unknown as { flip7: DonneesF7Joueur }).flip7;
    expect(v0.moi.peutJouer).toBe(true);
    expect(v0.moi.risque).toBeGreaterThan(0);
    const v1 = (flip7.vueJoueur(d, 'j1').donnees as unknown as { flip7: DonneesF7Joueur }).flip7;
    expect(v1.moi.peutJouer).toBe(false);
    expect(v1.joueurs[0].devant).toEqual(['N5']);
    expect(JSON.stringify(flip7.vueConsole(d))).not.toContain('"pioche":[');
  });
});

describe('gages du mode adulte (comme les autres jeux de cartes)', () => {
  const finManche = (o: Record<string, unknown>) => {
    let d = situation(2, ['N9'], { ...o });
    d.mode = 'manche';
    d.joueurs[0].devant = ['N7', 'N4']; d.joueurs[1].devant = ['N2'];
    d = agir(d, 'j0', 'rester');
    return agir(d, 'j1', 'rester');
  };
  it('sans mode adulte, aucun gage', () => { expect(finManche({}).gage).toBeNull(); });
  it('le plus petit score reçoit une carte du jeu de couple, la change, la valide, même après la fin', () => {
    let d = finManche({ adulte: true, gagesCouple: ['PF02', 'PM17', 'PD10'] });
    expect(d.fin).not.toBeNull();
    expect(d.gage!.pour).toBe('j1');
    const avant = d.gage!.code;
    expect(validerF7(d, 'j0', { id: 'gage_change', valeur: {} }).ok).toBe(false);
    expect(validerF7(d, 'j1', { id: 'piocher', valeur: {} }).ok).toBe(false);
    d = agir(d, 'j1', 'gage_change');
    expect(d.gage!.code).not.toBe(avant);
    expect(agir(d, 'j1', 'gage_fait').gage).toBeNull();
  });
});
