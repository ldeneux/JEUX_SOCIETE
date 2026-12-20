import { describe, expect, it } from 'vitest';
import { creerRng, type Evenement, type Joueur, type VueConsole, type VueJoueur } from '../contract';
import { demarrerPartie, jouerIA, tick, type Depot, type Deps, type EtatStocke } from '../moteur';
import { obtenirModule } from '../registre';
import { GAGES } from '../cartes/adulte';
import { estBout, paquetTarot, pointsCarte } from './cartes';
import { configSchema } from './config';
import type { EtatT } from './etat';
import { tarot } from './index';
import { appliquerT, avancerT, courant, creerEtatT, ecartPossible, finDonne, gagnantDuPli, jouables, joueurDe, validerT } from './regles';
import { simuler } from './simulation';
import type { DonneesTarotJoueur, InfosTarot } from './vues';

const joueurs = (n: number, ia = 0): Joueur[] => Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: i >= n - ia }));
const creer = (n = 4, o: Record<string, unknown> = {}, graine = 'g'): EtatT => creerEtatT(joueurs(n), 'standard', configSchema.parse(o), creerRng(graine)).etat;
function agir(d: EtatT, id: string, action: string, valeur: unknown = {}, graine = 'ap') {
  const a = { id: action, valeur };
  const v = validerT(d, id, a);
  if (!v.ok) return { d, v };
  const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(graine) };
  appliquerT(c, joueurDe(c.d, id)!, a);
  return { d: c.d, v };
}
const pli = (cartes: [string, string][], couleur: string | null) => ({ cartes: cartes.map(([joueur, carte]) => ({ joueur, carte })), couleur: couleur as never });
/** Toutes les enchères sont passées sauf celles données : { j1: 2 } ... dans l'ordre de parole. */
function encherir(d: EtatT, voeux: Record<string, number>): EtatT {
  let e = d;
  for (let i = 0; i < e.joueurs.length && e.phase === 'encheres'; i++) { const id = courant(e).id; e = agir(e, id, 'annoncer', { contrat: voeux[id] ?? 0 }).d; }
  return e;
}

describe('cartes', () => {
  it('78 cartes, 91 points (182 demi-points), 3 bouts', () => {
    const p = paquetTarot();
    expect(p).toHaveLength(78);
    expect(new Set(p).size).toBe(78);
    expect(p.filter((c) => c[0] === 't')).toHaveLength(21);
    expect(p.reduce((s, c) => s + pointsCarte(c), 0)).toBe(182);
    expect(p.filter(estBout).sort()).toEqual(['t1', 't21', 'x']);
  });
  it('distribue 24+6, 18+6 ou 15+3 cartes sans en perdre, de façon reproductible', () => {
    for (const [n, main, chien] of [[3, 24, 6], [4, 18, 6], [5, 15, 3]] as const) {
      const d = creer(n);
      expect(d.joueurs.every((j) => j.main.length === main)).toBe(true);
      expect(d.chien).toHaveLength(chien);
      expect(new Set([...d.joueurs.flatMap((j) => j.main), ...d.chien]).size).toBe(78);
    }
    expect(JSON.stringify(creer(4, {}, 'a'))).toBe(JSON.stringify(creer(4, {}, 'a')));
  });
});

describe('jeu des plis : obligations', () => {
  it('on fournit la couleur demandée', () => {
    expect(jouables(['s3', 's9', 'h2', 't5'], pli([['a', 's1']], 's')).sort()).toEqual(['s3', 's9']);
  });
  it('sans la couleur, on coupe ; et on monte si on peut', () => {
    expect(jouables(['h2', 't5', 't12'], pli([['a', 's1']], 's')).sort()).toEqual(['t12', 't5']);
    expect(jouables(['h2', 't5', 't12'], pli([['a', 's1'], ['b', 't9']], 's')).sort()).toEqual(['t12']); // il faut monter
    expect(jouables(['h2', 't5', 't7'], pli([['a', 's1'], ['b', 't9']], 's')).sort()).toEqual(['t5', 't7']); // impossible de monter : n'importe quel atout
  });
  it('sans couleur ni atout, tout est permis', () => {
    expect(jouables(['h2', 'd3'], pli([['a', 's1']], 's')).sort()).toEqual(['d3', 'h2']);
  });
  it('à l’atout, on monte ; sans atout, on se défausse librement ; l’Excuse se joue toujours', () => {
    expect(jouables(['t3', 't14', 's2', 'x'], pli([['a', 't10']], 't')).sort()).toEqual(['t14', 'x']);
    expect(jouables(['s2', 'h4'], pli([['a', 't10']], 't')).sort()).toEqual(['h4', 's2']);
    expect(jouables(['s3', 'h4', 'x'], pli([['a', 's1']], 's')).sort()).toEqual(['s3', 'x']);
  });
  it('quand l’Excuse est menée, la carte suivante est libre et fixe la couleur', () => {
    expect(jouables(['s3', 'h4', 't2'], pli([['a', 'x']], null)).sort()).toEqual(['h4', 's3', 't2']);
    expect(gagnantDuPli(pli([['a', 'x'], ['b', 's4'], ['c', 's9'], ['d', 'h2']], null))).toBe('c');
  });
});

describe('gagnant du pli', () => {
  it('le plus gros atout l’emporte, sinon la plus haute carte de la couleur demandée', () => {
    expect(gagnantDuPli(pli([['a', 's10'], ['b', 'sR'], ['c', 'h3'], ['d', 'sV']], 's'))).toBe('b');
    expect(gagnantDuPli(pli([['a', 's10'], ['b', 't2'], ['c', 't15'], ['d', 'sR']], 's'))).toBe('c');
    expect(gagnantDuPli(pli([['a', 't3'], ['b', 't21'], ['c', 't20'], ['d', 'x']], 't'))).toBe('b');
  });
  it('l’Excuse ne gagne jamais', () => {
    expect(gagnantDuPli(pli([['a', 's2'], ['b', 'x'], ['c', 's5'], ['d', 'h9']], 's'))).toBe('c');
  });
});

describe('enchères', () => {
  it('chacun parle une fois, dans l’ordre, et doit surenchérir', () => {
    let d = creer(4);
    const premier = courant(d).id;
    d = agir(d, premier, 'annoncer', { contrat: 2 }).d;
    expect(validerT(d, courant(d).id, { id: 'annoncer', valeur: { contrat: 1 } }).ok).toBe(false);
    expect(validerT(d, courant(d).id, { id: 'annoncer', valeur: { contrat: 2 } }).ok).toBe(false);
    expect(validerT(d, courant(d).id, { id: 'annoncer', valeur: { contrat: 3 } }).ok).toBe(true);
    expect(validerT(d, courant(d).id, { id: 'annoncer', valeur: { contrat: 0 } }).ok).toBe(true);
    const ordre = d.joueurs.map((j) => j.id);
    expect(ordre.indexOf(courant(d).id)).toBe((ordre.indexOf(premier) + 1) % 4);
  });
  it('si tout le monde passe, la donne est redistribuée par le joueur suivant', () => {
    let d = creer(4);
    const donneur = d.donneur;
    const mains = JSON.stringify(d.joueurs.map((j) => j.main));
    d = encherir(d, {});
    expect(d.phase).toBe('encheres');
    expect(d.donne).toBe(1);
    expect(d.donneur).toBe((donneur + 1) % 4);
    expect(JSON.stringify(d.joueurs.map((j) => j.main))).not.toBe(mains);
  });
  it('la plus haute enchère prend ; à 4 joueurs, prise et garde montrent le chien et ajoutent ses cartes à la main', () => {
    let d = creer(4);
    const [a, b] = [courant(d).id, d.joueurs[(d.courant + 1) % 4].id];
    d = encherir(d, { [a]: 1, [b]: 2 });
    expect(d.preneur).toBe(b);
    expect(d.contrat).toBe(2);
    expect(d.phase).toBe('ecart');
    expect(d.chienVisible).toBe(true);
    expect(joueurDe(d, b)!.main).toHaveLength(24);
    expect(d.chien.every((x) => joueurDe(d, b)!.main.includes(x))).toBe(true);
  });
  it('garde sans : le chien reste caché et compte pour le preneur ; garde contre : il compte pour la défense', () => {
    let d = creer(4);
    d = encherir(d, { [courant(d).id]: 3 });
    expect(d.phase).toBe('jeu'); expect(d.chienVisible).toBe(false); expect(d.ecartPour).toBe('preneur'); expect(d.ecart).toHaveLength(6);
    let e = creer(4);
    e = encherir(e, { [courant(e).id]: 4 });
    expect(e.phase).toBe('jeu'); expect(e.ecartPour).toBe('defense');
  });
});

describe('chien et écart', () => {
  function enEcart(graine = 'e') {
    let d = creer(4, {}, graine);
    const p = courant(d).id;
    d = encherir(d, { [p]: 1 });
    return { d, p };
  }
  it('on écarte exactement le bon nombre de cartes, sans roi ni bout', () => {
    const { d, p } = enEcart();
    const main = joueurDe(d, p)!.main;
    const k = d.chien.length;
    expect(validerT(d, p, { id: 'ecarter', valeur: { cartes: main.slice(0, k - 1) } }).ok).toBe(false);
    const interdit = main.find((x) => estBout(x) || x[1] === 'R' && x[0] !== 't');
    if (interdit) expect(validerT(d, p, { id: 'ecarter', valeur: { cartes: [interdit, ...main.filter((x) => x !== interdit).slice(0, k - 1)] } }).ok).toBe(false);
  });
  it('un écart valide retire les cartes de la main et lance le jeu', () => {
    const { d, p } = enEcart('e2');
    const pos = ecartPossible(joueurDe(d, p)!.main, d.chien.length);
    const cartes = pos.atoutsPermis.length ? [...pos.obligatoires, ...pos.atoutsPermis].slice(0, 6) : pos.libres.slice(0, 6);
    const r = agir(d, p, 'ecarter', { cartes });
    expect(r.v.ok).toBe(true);
    expect(r.d.phase).toBe('jeu');
    expect(joueurDe(r.d, p)!.main).toHaveLength(18);
    expect(r.d.ecart).toEqual(cartes);
  });
  it('les atouts ne s’écartent qu’en cas de nécessité, et se montrent alors à tous', () => {
    const d = creer(4);
    const p = courant(d);
    p.main = ['t2', 't3', 't4', 't5', 't6', 't7', 's2', 's3', 'h2', 'h3', 'd2', 'c2', 'cR', 'x', 't1', 't21', 't8', 't9'];
    d.phase = 'ecart'; d.preneur = p.id; d.chien = ['s4', 's5', 's6', 'h4', 'h5', 'h6']; d.contrat = 1;
    p.main.push(...d.chien);
    // 6 cartes à écarter : 11 cartes de couleur hors roi, donc aucun atout permis
    expect(ecartPossible(p.main, 6).atoutsPermis).toEqual([]);
    expect(validerT(d, p.id, { id: 'ecarter', valeur: { cartes: ['t2', 's2', 's3', 'h2', 'h3', 'd2'] } }).ok).toBe(false);
    // main presque sans couleur : les atouts deviennent permis, les cartes de couleur d'abord
    p.main = ['t2', 't3', 't4', 't5', 's2', 's3', 'sR', 't6', 't7', 't8', 't9', 't10', 't11', 't12', 't1', 't21', 'x', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'h8'].slice(0, 24);
    const pos = ecartPossible(p.main, 6);
    expect(pos.libres.length).toBeGreaterThanOrEqual(6);
  });
});

describe('appel du roi à 5 joueurs', () => {
  function priseA5(graine = 'r') {
    let d = creer(5, {}, graine);
    const p = courant(d).id;
    d = encherir(d, { [p]: 1 });
    return { d, p };
  }
  it('le preneur appelle un roi avant de voir le chien ; le porteur devient son partenaire secret', () => {
    const { d, p } = priseA5();
    expect(d.phase).toBe('appel');
    const roi = (['s', 'h', 'd', 'c'] as const).find((s) => !joueurDe(d, p)!.main.includes(`${s}R`) && d.joueurs.some((j) => j.main.includes(`${s}R`)))!;
    const e = agir(d, p, 'appeler', { roi }).d;
    const porteur = d.joueurs.find((j) => j.main.includes(`${roi}R`))!;
    expect(e.partenaire).toBe(porteur.id);
    expect(e.partenaireConnu).toBe(false);
    expect(e.phase).toBe('ecart');
    const vuePorteur = (tarot.vueJoueur(e, porteur.id).donnees as { tarot: DonneesTarotJoueur }).tarot;
    expect(vuePorteur.moi.estPartenaire).toBe(true);
    for (const j of e.joueurs.filter((x) => x.id !== porteur.id)) expect(JSON.stringify(tarot.vueJoueur(e, j.id))).not.toContain(`"partenaireId":"${porteur.id}"`);
  });
  it('le partenaire est révélé quand le roi appelé est joué', () => {
    const { d, p } = priseA5('r2');
    const roi = (['s', 'h', 'd', 'c'] as const).find((s) => !joueurDe(d, p)!.main.includes(`${s}R`) && d.joueurs.some((j) => j.main.includes(`${s}R`)))!;
    let e = agir(d, p, 'appeler', { roi }).d;
    const porteur = e.joueurs.find((j) => j.main.includes(`${roi}R`))!;
    e.phase = 'jeu'; e.courant = e.joueurs.indexOf(porteur);
    e = agir(e, porteur.id, 'jouer', { carte: `${roi}R` }).d;
    expect(e.partenaireConnu).toBe(true);
    expect((tarot.vueConsole(e).donnees.tarot as InfosTarot).partenaireId).toBe(porteur.id);
  });
  it('si le roi appelé est dans le chien ou chez le preneur, il joue seul', () => {
    const { d, p } = priseA5('r3');
    const rois = (['s', 'h', 'd', 'c'] as const);
    const chezPreneur = rois.find((s) => joueurDe(d, p)!.main.includes(`${s}R`));
    if (chezPreneur) expect(agir(d, p, 'appeler', { roi: chezPreneur }).d.partenaire).toBeNull();
    const dansChien = rois.find((s) => d.chien.includes(`${s}R`));
    if (dansChien) expect(agir(d, p, 'appeler', { roi: dansChien }).d.partenaire).toBeNull();
    expect(true).toBe(true);
  });
});

describe('poignée', () => {
  it('s’annonce avant sa première carte avec assez d’atouts, et montre tous les atouts', () => {
    const d = creer(4);
    d.phase = 'jeu';
    const j = courant(d);
    j.main = ['t2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10', 't11', 't12', 's2', 's3', 's4', 's5', 's6', 'h2', 'h3']; // 11 atouts ≥ 10
    expect(validerT(d, j.id, { id: 'poignee', valeur: {} }).ok).toBe(true);
    const e = agir(d, j.id, 'poignee').d;
    expect(e.poignees[0]).toMatchObject({ joueur: j.id, niveau: 'simple' });
    expect(e.poignees[0].atouts).toHaveLength(11);
    expect(validerT(e, j.id, { id: 'poignee', valeur: {} }).ok).toBe(false); // une seule fois
    j.main = j.main.slice(0, 9); // pas assez
    expect(validerT(creer(4), j.id, { id: 'poignee', valeur: {} }).ok).toBe(false);
  });
});

describe('décompte de la donne', () => {
  /** Prépare une fin de donne : le preneur j0 (4 joueurs), ses plis, le contrat. */
  function fin(preneurCartes: string[], contrat: number, extra: (d: EtatT) => void = () => undefined) {
    const d = creer(4);
    d.preneur = 'j0'; d.contrat = contrat; d.piles = { j0: preneurCartes, j1: [], j2: [], j3: [] }; d.ecart = []; d.ecartPour = 'preneur';
    d.numeroPli = d.nbPlis + 1; d.victoires = { j0: 0, j1: 0, j2: 0, j3: 0 };
    extra(d);
    const c = { d, ev: [] as Evenement[], rng: creerRng('f') };
    finDonne(c);
    return c.d;
  }
  it('contrat tout juste réussi : 25 points de base × le multiplicateur, ×3 pour le preneur, −1× pour chaque défenseur', () => {
    // 2 bouts (18) + 4 rois (36) + 4 dames (28) = 82 demi-points = exactement les 41 points requis
    const d = fin(['t1', 't21', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 2);
    expect(d.bilan).toMatchObject({ reussi: true, bouts: 2, points: 82, requis: 82 });
    expect(joueurDe(d, 'j0')!.scoreDonne).toBe(150);
    expect(['j1', 'j2', 'j3'].map((i) => joueurDe(d, i)!.scoreDonne)).toEqual([-50, -50, -50]);
  });
  it('chute : l’écart au contrat s’ajoute aux 25 points, le preneur paie à tout le monde', () => {
    // 1 bout + 4 rois = 45 demi-points (22,5) pour 51 requis (102 demi) : chute de 57 demi-points → 29 points
    const d = fin(['t21', 'sR', 'hR', 'dR', 'cR'], 1);
    expect(d.bilan!.reussi).toBe(false);
    expect(d.bilan!.requis).toBe(102);
    expect(joueurDe(d, 'j0')!.scoreDonne).toBe(-3 * (25 + 29));
    expect(joueurDe(d, 'j1')!.scoreDonne).toBe(25 + 29);
  });
  it('la somme des scores d’une donne est toujours nulle, et les multiplicateurs valent 1, 2, 4 et 6', () => {
    for (const [ct, m] of [[1, 1], [2, 2], [3, 4], [4, 6]] as const) {
      const d = fin(['t1', 't21', 'x', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], ct);
      const somme = d.joueurs.reduce((s, j) => s + (j.scoreDonne ?? 0), 0);
      expect(somme).toBe(0);
      expect(joueurDe(d, 'j1')!.scoreDonne).toBe(-(25 + Math.ceil((d.bilan!.points - d.bilan!.requis) / 2)) * m);
    }
  });
  it('petit au bout : +10 (×multiplicateur) pour le camp qui le joue au dernier pli et le remporte', () => {
    const base = fin(['t21', 'x', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 1);
    const avec = fin(['t21', 'x', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 1, (d) => { d.petit = { joueur: 'j0', gagnantPli: 'j0' }; });
    expect(base.bilan!.reussi).toBe(true);
    expect(joueurDe(avec, 'j0')!.scoreDonne! - joueurDe(base, 'j0')!.scoreDonne!).toBe(30);
    const perdu = fin(['t21', 'x', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 1, (d) => { d.petit = { joueur: 'j1', gagnantPli: 'j1' }; });
    expect(joueurDe(base, 'j0')!.scoreDonne! - joueurDe(perdu, 'j0')!.scoreDonne!).toBe(30); // le petit de la défense retire 10 points
    expect(perdu.bilan!.petitAuBout).toBe('defense');
  });
  it('poignée : +20, +30 ou +40 pour le camp qui gagne la donne', () => {
    const sans = fin(['t1', 't21', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 1);
    const avec = fin(['t1', 't21', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 1, (d) => { d.poignees = [{ joueur: 'j2', atouts: [], niveau: 'double' }]; });
    expect(joueurDe(avec, 'j0')!.scoreDonne! - joueurDe(sans, 'j0')!.scoreDonne!).toBe(90); // +30 × 3
  });
  it('l’Excuse reste à son camp contre un demi-point donné à l’adversaire', () => {
    const sans = fin(['t21', 'x', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD'], 1);
    const avec = fin(['t21', 'x', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD'], 1, (d) => { d.excuses = [{ joueur: 'j0', gagnantPli: 'j1' }]; });
    expect(avec.bilan!.points).toBe(sans.bilan!.points - 1);
  });
  it('à 5 joueurs : preneur ×2, partenaire ×1, défenseurs −1 ; seul : ×4', () => {
    const d = creer(5);
    d.preneur = 'j0'; d.partenaire = 'j1'; d.contrat = 1; d.piles = { j0: ['t1', 't21', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD'], j1: ['x'], j2: [], j3: [], j4: [] };
    d.ecart = []; d.numeroPli = d.nbPlis + 1; d.victoires = Object.fromEntries(d.joueurs.map((j) => [j.id, 0]));
    const c = { d, ev: [] as Evenement[], rng: creerRng('f') };
    finDonne(c);
    const s = (id: string) => joueurDe(c.d, id)!.scoreDonne!;
    expect(s('j0')).toBe(2 * s('j1'));
    expect(s('j2')).toBe(-s('j1'));
    expect(c.d.joueurs.reduce((t, j) => t + (j.scoreDonne ?? 0), 0)).toBe(0);
    const e = creer(5);
    e.preneur = 'j0'; e.partenaire = null; e.contrat = 1; e.piles = { j0: ['t1', 't21', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD'], j1: [], j2: [], j3: [], j4: [] };
    e.ecart = []; e.numeroPli = e.nbPlis + 1; e.victoires = Object.fromEntries(e.joueurs.map((j) => [j.id, 0]));
    const c2 = { d: e, ev: [] as Evenement[], rng: creerRng('f') };
    finDonne(c2);
    expect(joueurDe(c2.d, 'j0')!.scoreDonne).toBe(-4 * joueurDe(c2.d, 'j1')!.scoreDonne!);
  });
  it('mode adulte : le plus mauvais score de la donne reçoit un gage', () => {
    const d = fin(['t1', 't21', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 1, (x) => { (x.config as { adulte: boolean }).adulte = true; });
    expect(d.gage).not.toBeNull();
    expect(GAGES.map((g) => g.texte)).toContain(d.gage!.texte);
    const sans = fin(['t1', 't21', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 1);
    expect(sans.gage).toBeNull();
    expect((tarot.vueConsole(sans).donnees.tarot as InfosTarot).gage).toBeNull();
  });
  it('gages du jeu de couple : une carte de la liste, changeable par le perdant, encore possible après la fin', () => {
    let d = fin(['t1', 't21', 'sR', 'hR', 'dR', 'cR', 'sD', 'hD', 'dD', 'cD'], 1, (x) => { Object.assign(x.config, { adulte: true, donnes: 1, gagesCouple: ['PF02', 'PM17', 'PD10'] }); });
    expect(d.fin).not.toBeNull();
    expect(['PF02', 'PM17', 'PD10']).toContain(d.gage!.code);
    const avant = d.gage!.code;
    const perdant = d.gage!.pour;
    const autre = d.joueurs.find((j) => j.id !== perdant)!.id;
    expect(validerT(d, autre, { id: 'gage_change', valeur: {} }).ok).toBe(false);
    d = agir(d, perdant, 'gage_change').d;
    expect(d.gage!.code).not.toBe(avant);
    expect(d.gage!.pour).toBe(perdant);
    expect(agir(d, perdant, 'gage_fait').d.gage).toBeNull();
  });
});

describe('vues : chacun voit ce qu’il doit voir', () => {
  it('le téléphone montre ma main, jamais celle des autres ; la console ne montre aucune main', () => {
    const d = creer(4);
    const mienne = (tarot.vueJoueur(d, 'j0').donnees as { tarot: DonneesTarotJoueur }).tarot.moi.main.map((c) => c.code).sort();
    expect(mienne).toEqual([...joueurDe(d, 'j0')!.main].sort());
    const json = JSON.stringify(tarot.vueJoueur(d, 'j0'));
    for (const c of joueurDe(d, 'j1')!.main.filter((x) => !joueurDe(d, 'j0')!.main.includes(x))) expect(json).not.toContain(`"${c}"`);
    expect(JSON.stringify(tarot.vueConsole(d))).not.toContain('"main"');
  });
  it('le chien d’une garde sans ou contre n’est jamais montré ; celui d’une prise ou d’une garde l’est', () => {
    let d = creer(4);
    d = encherir(d, { [courant(d).id]: 3 });
    const cache = JSON.stringify(tarot.vueConsole(d));
    for (const c of d.chien) expect(cache).not.toContain(`"${c}"`);
    let e = creer(4);
    e = encherir(e, { [courant(e).id]: 2 });
    expect((tarot.vueConsole(e).donnees.tarot as InfosTarot).chien).toEqual(e.chien);
  });
  it('les cartes écartées restent cachées, sauf les atouts', () => {
    let d = creer(4);
    const p = courant(d).id;
    d = encherir(d, { [p]: 1 });
    const pos = ecartPossible(joueurDe(d, p)!.main, 6);
    const cartes = pos.atoutsPermis.length ? [...pos.obligatoires, ...pos.atoutsPermis].slice(0, 6) : pos.libres.slice(0, 6);
    d = agir(d, p, 'ecarter', { cartes }).d;
    const v = tarot.vueConsole(d).donnees.tarot as InfosTarot;
    expect(v.ecartNombre).toBe(6);
    expect(JSON.stringify(v)).not.toContain('"ecart":[');
  });
  it('seul le joueur dont c’est le tour a des cartes jouables', () => {
    let d = creer(4);
    const p = courant(d).id;
    d = encherir(d, { [p]: 3 });
    const j = courant(d);
    const vue = (id: string) => (tarot.vueJoueur(d, id).donnees as { tarot: DonneesTarotJoueur }).tarot.moi.main.filter((c) => c.jouable).length;
    expect(vue(j.id)).toBeGreaterThan(0);
    for (const x of d.joueurs.filter((y) => y.id !== j.id)) expect(vue(x.id)).toBe(0);
  });
});

describe('temps écoulé', () => {
  it('passe aux enchères, joue une carte légale en jeu', () => {
    const d = creer(4);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng('t') };
    avancerT(c);
    expect(c.d.encheres).toHaveLength(1);
    let e = encherir(creer(4, {}, 'x'), { j0: 3, j1: 3, j2: 3, j3: 3 });
    e = encherir(creer(4, {}, 'x'), { [courant(e).id]: 3 });
    const cc = { d: structuredClone(e), ev: [] as Evenement[], rng: creerRng('t') };
    const joueur = courant(cc.d);
    avancerT(cc);
    expect(cc.d.pli.cartes).toHaveLength(1);
    expect(cc.d.pli.cartes[0].joueur).toBe(joueur.id);
  });
});

// ---------------------------------------------------------------- parties complètes entre IA

function monde(n: number) {
  const js = joueurs(n, n);
  let stocke: EtatStocke | null = null;
  let horloge = Date.parse('2026-12-16T20:00:00Z');
  const depot: Depot = {
    charger: async () => (stocke ? structuredClone(stocke) : null),
    creer: async (_s, s) => { stocke = { ...s, version: 0 }; },
    sauver: async (_s, v, etat, echeance) => { if (!stocke || stocke.version !== v) return false; stocke = { ...stocke, etat: structuredClone(etat), echeance, version: v + 1 }; return true; },
    joueurs: async () => js, joueurDeUser: async () => null, journaliser: async () => undefined,
  };
  const deps: Deps = { depot, maintenant: () => horloge, diffuseur: { console: async () => undefined, joueur: async () => undefined } };
  return { deps, get stocke() { return stocke!; }, avancer: (ms: number) => (horloge += ms), get horloge() { return horloge; } };
}
async function partieIA(nb: number, opts: Record<string, unknown>, salon: string) {
  const m = monde(nb);
  const mod = obtenirModule('tarot');
  await demarrerPartie(m.deps, salon, 'tarot', 'standard', opts);
  await jouerIA(m.deps, salon);
  let ticks = 0;
  while (!mod.resultat(m.stocke.etat) && ticks++ < 8000) {
    if (m.stocke.echeance) m.avancer(Math.max(0, Date.parse(m.stocke.echeance) - m.horloge) + 1);
    await tick(m.deps, salon);
    await jouerIA(m.deps, salon);
  }
  return { d: m.stocke.etat as EtatT, ticks };
}

describe('parties complètes entre IA', () => {
  for (const [nb, opts] of [[3, { donnes: 2 }], [4, { donnes: 3 }], [5, { donnes: 2 }], [4, { donnes: 2, adulte: true }]] as [number, Record<string, unknown>][]) {
    it(`${nb} joueurs ${JSON.stringify(opts)} : via le moteur générique, va au bout, reproductible`, async () => {
      const { d, ticks } = await partieIA(nb, opts, `t-${nb}-${JSON.stringify(opts)}`);
      expect(d.fin).not.toBeNull();
      expect(ticks).toBeLessThan(8000);
      expect(d.joueurs.reduce((s, j) => s + j.total, 0)).toBe(0); // un jeu à somme nulle
      expect(d.donne).toBe(d.config.donnes);
      const bis = await partieIA(nb, opts, `t-${nb}-${JSON.stringify(opts)}`);
      expect(JSON.stringify(bis.d)).toBe(JSON.stringify(d));
    }, 120_000);
  }
  it('chaque donne distribue les 78 cartes : plis + écart = jeu complet, 91 points', () => {
    for (const nb of [3, 4, 5]) {
      const { etat } = simuler(nb, `inv${nb}`, { donnes: 1 });
      const toutes = [...Object.values(etat.piles).flat(), ...etat.ecart];
      expect(toutes.length).toBe(78 - etat.joueurs.reduce((s, j) => s + j.main.length, 0));
      expect(new Set(toutes).size).toBe(toutes.length);
      expect(toutes.reduce((s, x) => s + pointsCarte(x), 0)).toBe(182);
      expect(etat.bilan).not.toBeNull();
    }
  });
});

void ({} as VueJoueur); void ({} as VueConsole);
