import { describe, expect, it } from 'vitest';
import { creerRng, type Evenement, type Joueur, type VueConsole, type VueJoueur } from '../contract';
import { demarrerPartie, jouerIA, tick, type Depot, type Deps, type EtatStocke } from '../moteur';
import { obtenirModule } from '../registre';
import { GAGES } from '../cartes/adulte';
import { configSchema } from './config';
import type { CaseS, EtatS } from './etat';
import { skyjo } from './index';
import { appliquerS, avancerS, cachees, courant, creerEtatS, joueurDe, paquetSkyjo, sommeTotale, validerS } from './regles';
import { simuler } from './simulation';
import type { DonneesSkyjoJoueur, InfosSkyjo } from './vues';

const joueurs = (n: number, ia = 0): Joueur[] => Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: i >= n - ia }));
const creer = (n = 3, mode = 'partie', o: Record<string, unknown> = {}, graine = 'g'): EtatS => creerEtatS(joueurs(n), mode, configSchema.parse(o), creerRng(graine)).etat;
function agir(d: EtatS, id: string, action: string, valeur: unknown = {}, graine = 'ap') {
  const a = { id: action, valeur };
  const v = validerS(d, id, a);
  if (!v.ok) return { d, v };
  const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(graine) };
  appliquerS(c, joueurDe(c.d, id)!, a);
  return { d: c.d, v };
}
/** Passe directement en jeu avec des grilles choisies : une liste de 12 valeurs, `r` = face visible. */
function enJeu(d: EtatS, grilles: Record<string, (number | [number, boolean])[]>, cour = 0): EtatS {
  d.phase = 'tour'; d.courant = cour; d.tenue = null; d.aReveler = false; d.declencheur = null; d.restants = [];
  for (const j of d.joueurs) {
    const g = grilles[j.id] ?? Array.from({ length: 12 }, () => [5, false] as [number, boolean]);
    j.grille = g.map((x): CaseS => (Array.isArray(x) ? { v: x[0], revele: x[1] } : { v: x, revele: false }));
  }
  return d;
}
const R = (v: number): [number, boolean] => [v, true];
const H = (v: number): [number, boolean] => [v, false];
/** Grille dont toutes les cartes sont visibles sauf une : valeurs v, v+1, v+2 dans chaque colonne (total 12 v + 12, aucune colonne retirée). */
function grilleSauf(derniereCachee: number, v = 4): (number | [number, boolean])[] {
  return Array.from({ length: 12 }, (_, i) => (i === derniereCachee ? H(v + (i % 3)) : R(v + (i % 3))));
}

describe('paquet et distribution', () => {
  it('150 cartes de −2 à 12 (total 760)', () => {
    const p = paquetSkyjo();
    expect(p).toHaveLength(150);
    expect(p.filter((v) => v === -2)).toHaveLength(5);
    expect(p.filter((v) => v === -1)).toHaveLength(10);
    expect(p.filter((v) => v === 0)).toHaveLength(15);
    expect(p.filter((v) => v === 7)).toHaveLength(10);
    expect(p.reduce((s, v) => s + v, 0)).toBe(760);
  });
  it('12 cartes cachées par joueur, une carte en défausse, aucune carte perdue, déterministe', () => {
    const d = creer(4);
    expect(d.phase).toBe('depart');
    expect(d.joueurs.every((j) => j.grille.length === 12 && j.grille.every((x) => x && !x.revele))).toBe(true);
    expect(d.joueurs.length * 12 + d.pioche.length + d.defausse.length).toBe(150);
    expect(JSON.stringify(creer(3, 'partie', {}, 'z'))).toBe(JSON.stringify(creer(3, 'partie', {}, 'z')));
  });
});

describe('départ : deux cartes retournées chacun', () => {
  it('refuse une troisième carte, une carte déjà visible, puis le plus gros total commence', () => {
    let d = creer(3);
    expect(validerS(d, 'j0', { id: 'piocher', valeur: {} }).ok).toBe(false);
    d.joueurs[0].grille[0]!.v = 12; d.joueurs[0].grille[3]!.v = 12; // j0 aura 24
    d.joueurs[1].grille[0]!.v = 1; d.joueurs[1].grille[3]!.v = 1;
    d.joueurs[2].grille[0]!.v = 2; d.joueurs[2].grille[3]!.v = 2;
    for (const j of ['j0', 'j1', 'j2']) { d = agir(d, j, 'reveler', { case: 0 }).d; d = agir(d, j, 'reveler', { case: 3 }).d; }
    expect(validerS(d, 'j0', { id: 'reveler', valeur: { case: 6 } }).ok).toBe(false);
    expect(d.phase).toBe('tour');
    expect(courant(d).id).toBe('j0');
  });
  it('un joueur ne peut pas retourner deux fois la même carte', () => {
    let d = creer(2);
    d = agir(d, 'j0', 'reveler', { case: 4 }).d;
    expect(validerS(d, 'j0', { id: 'reveler', valeur: { case: 4 } }).ok).toBe(false);
  });
  it('le temps écoulé retourne les cartes manquantes et lance la manche', () => {
    const d = creer(3);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng('t') };
    avancerS(c);
    expect(c.d.phase).toBe('tour');
    expect(c.d.joueurs.every((j) => j.grille.filter((x) => x?.revele).length === 2)).toBe(true);
  });
});

describe('un tour de jeu', () => {
  it('piocher puis poser : la carte remplacée va à la défausse, la nouvelle est visible', () => {
    let d = enJeu(creer(2), {}, 0);
    d.pioche.unshift(3);
    d = agir(d, 'j0', 'piocher').d;
    expect(d.tenue).toEqual({ valeur: 3, source: 'pioche' });
    const ancien = joueurDe(d, 'j0')!.grille[5]!.v;
    d = agir(d, 'j0', 'poser', { case: 5 }).d;
    expect(joueurDe(d, 'j0')!.grille[5]).toEqual({ v: 3, revele: true });
    expect(d.defausse[d.defausse.length - 1]).toBe(ancien);
    expect(courant(d).id).toBe('j1');
  });
  it('prendre la défausse oblige à poser ; défausser n’est permis que pour une carte piochée', () => {
    let d = enJeu(creer(2), {}, 0);
    d.defausse = [4];
    d = agir(d, 'j0', 'prendre').d;
    expect(d.tenue).toEqual({ valeur: 4, source: 'defausse' });
    expect(validerS(d, 'j0', { id: 'defausser', valeur: {} }).ok).toBe(false);
    expect(validerS(d, 'j0', { id: 'poser', valeur: { case: 0 } }).ok).toBe(true);
  });
  it('défausser la carte piochée oblige à retourner une carte cachée', () => {
    let d = enJeu(creer(2), { j0: [R(1), H(5), H(5), H(5), H(5), H(5), H(5), H(5), H(5), H(5), H(5), H(5)] }, 0);
    d.pioche.unshift(11);
    d = agir(d, 'j0', 'piocher').d;
    d = agir(d, 'j0', 'defausser').d;
    expect(d.aReveler).toBe(true);
    expect(courant(d).id).toBe('j0');
    expect(validerS(d, 'j0', { id: 'reveler', valeur: { case: 0 } }).ok).toBe(false); // déjà visible
    d = agir(d, 'j0', 'reveler', { case: 7 }).d;
    expect(joueurDe(d, 'j0')!.grille[7]!.revele).toBe(true);
    expect(courant(d).id).toBe('j1');
  });
  it('ne joue pas hors de son tour', () => {
    const d = enJeu(creer(3), {}, 0);
    expect(validerS(d, 'j1', { id: 'piocher', valeur: {} }).ok).toBe(false);
  });
  it('la pioche se reconstitue avec la défausse quand elle est vide', () => {
    let d = enJeu(creer(2), {}, 0);
    d.pioche = []; d.defausse = [1, 2, 3, 4];
    d = agir(d, 'j0', 'piocher').d;
    expect(d.tenue).not.toBeNull();
    expect(d.defausse).toEqual([4]);
  });
  it('le temps écoulé joue le coup prudent (défausse la pioche et retourne une carte)', () => {
    const d = enJeu(creer(2), {}, 0);
    d.pioche.unshift(9);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng('t') };
    avancerS(c);
    expect(courant(c.d).id).toBe('j1');
    expect(cachees(joueurDe(c.d, 'j0')!)).toBe(11);
  });
});

describe('colonnes identiques', () => {
  it('trois cartes visibles identiques dans une colonne la retirent (elles vont en défausse)', () => {
    let d = enJeu(creer(2), { j0: [R(7), R(7), H(5), ...Array.from({ length: 9 }, () => H(5))] }, 0);
    d.pioche.unshift(7);
    d = agir(d, 'j0', 'piocher').d;
    d = agir(d, 'j0', 'poser', { case: 2 }).d;
    const g = joueurDe(d, 'j0')!.grille;
    expect(g.slice(0, 3)).toEqual([null, null, null]);
    expect(d.defausse.slice(-3)).toEqual([7, 7, 7]);
    expect(validerS(enJeu(d, {}, 0), 'j0', { id: 'reveler', valeur: { case: 0 } }).ok).toBe(false);
  });
  it('des cartes identiques mais cachées ne sont pas retirées', () => {
    const d = enJeu(creer(2), { j0: [H(7), R(7), R(7), ...Array.from({ length: 9 }, () => H(5))] }, 0);
    d.pioche.unshift(1);
    const r = agir(agir(d, 'j0', 'piocher').d, 'j0', 'poser', { case: 3 }).d;
    expect(joueurDe(r, 'j0')!.grille[0]).not.toBeNull();
  });
});

describe('fin de manche et score', () => {
  it('retourner la dernière carte déclenche un dernier tour pour tous les autres', () => {
    let d = enJeu(creer(3), { j0: grilleSauf(11), j1: grilleSauf(11), j2: grilleSauf(11) }, 0);
    d.pioche.unshift(6);
    d = agir(agir(d, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    expect(d.declencheur).toBe('j0');
    expect(d.phase).toBe('tour');
    expect(courant(d).id).toBe('j1');
    d.pioche.unshift(6);
    d = agir(agir(d, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
    expect(d.phase).toBe('tour');
    d.pioche.unshift(6);
    d = agir(agir(d, 'j2', 'piocher').d, 'j2', 'poser', { case: 11 }).d;
    expect(d.phase).toBe('entre');
    expect(d.recap).toHaveLength(3);
  });
  it('le déclencheur voit son score doublé s’il n’a pas strictement le plus petit', () => {
    let d = enJeu(creer(2), { j0: grilleSauf(11, 5), j1: grilleSauf(11, 5) }, 0);
    d.pioche.unshift(7); d.pioche.unshift(7);
    d = agir(agir(d, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    d = agir(agir(d, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
    const j0 = joueurDe(d, 'j0')!; const j1 = joueurDe(d, 'j1')!;
    expect(j1.scoreManche).toBe(72);
    expect(j0.scoreManche).toBe(144); // 72 doublé : égalité = pas strictement le plus petit
    expect(d.recap!.find((r) => r.id === 'j0')!.doubleDe).toBe(true);
  });
  it('pas de doublement quand le déclencheur a strictement le plus petit score, ni quand son score est négatif', () => {
    let d = enJeu(creer(2), { j0: grilleSauf(11, 1), j1: grilleSauf(11, 6) }, 0);
    d.pioche.unshift(8); d.pioche.unshift(3);
    d = agir(agir(d, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    d = agir(agir(d, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
    expect(joueurDe(d, 'j0')!.scoreManche).toBe(24);
    let e = enJeu(creer(2), { j0: grilleSauf(11, -3), j1: grilleSauf(11, -3) }, 0);
    e.pioche.unshift(-1); e.pioche.unshift(-1);
    e = agir(agir(e, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    e = agir(agir(e, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
    expect(joueurDe(e, 'j0')!.scoreManche).toBe(-24); // un score négatif n'est jamais doublé, même à égalité
  });
  it('la pause enchaîne une nouvelle manche avec une nouvelle distribution', () => {
    let d = enJeu(creer(2, 'partie', { objectif: 300 }), { j0: grilleSauf(11), j1: grilleSauf(11) }, 0);
    d.pioche.unshift(6); d.pioche.unshift(6);
    d = agir(agir(d, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    d = agir(agir(d, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
    expect(d.phase).toBe('entre');
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng('n') };
    avancerS(c);
    expect(c.d.manche).toBe(2);
    expect(c.d.phase).toBe('depart');
    expect(c.d.joueurs.every((j) => j.grille.length === 12 && cachees(j) === 12)).toBe(true);
    expect(c.d.joueurs.every((j) => j.total > 0)).toBe(true);
  });
  it('mode partie : s’arrête quand un total atteint l’objectif, le plus petit total gagne ; mode manche : une seule manche', () => {
    let d = enJeu(creer(2, 'partie', { objectif: 30 }), { j0: grilleSauf(11, 1), j1: grilleSauf(11, 6) }, 0);
    d.pioche.unshift(8); d.pioche.unshift(3);
    d = agir(agir(d, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    d = agir(agir(d, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
    expect(joueurDe(d, 'j1')!.total).toBe(84);
    expect(d.fin?.vainqueurs).toEqual(['j0']);
    expect(skyjo.resultat(d)!.vainqueurs).toEqual(['j0']);
    let e = enJeu(creer(2, 'manche'), { j0: grilleSauf(11, 2), j1: grilleSauf(11, 3) }, 0);
    e.pioche.unshift(5); e.pioche.unshift(4);
    e = agir(agir(e, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    e = agir(agir(e, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
    expect(e.fin?.vainqueurs).toEqual(['j0']);
  });
});

describe('mode adulte caché : gages', () => {
  function finirManche(adulte: boolean) {
    let d = enJeu(creer(2, 'partie', { adulte, objectif: 300 }), { j0: grilleSauf(11, 1), j1: grilleSauf(11, 8) }, 0);
    d.pioche.unshift(10); d.pioche.unshift(3);
    d = agir(agir(d, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    return agir(agir(d, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
  }
  it('sans l’option, aucun gage ; avec l’option, le pire score de la manche en reçoit un', () => {
    expect(finirManche(false).gage).toBeNull();
    const d = finirManche(true);
    expect(d.gage?.pour).toBe('j1');
    expect(GAGES.map((g) => g.texte)).toContain(d.gage!.texte);
    expect(validerS(d, 'j0', { id: 'gage_fait', valeur: {} }).ok).toBe(false);
    expect(agir(d, 'j1', 'gage_fait').d.gage).toBeNull();
    expect((skyjo.vueConsole(finirManche(false)).donnees.skyjo as InfosSkyjo).gage).toBeNull();
  });
  it('gages du jeu de couple : une carte de la liste (code), changeable, et encore possible après la fin de la partie', () => {
    let d = enJeu(creer(2, 'manche', { adulte: true, gagesCouple: ['PF02', 'PM17', 'PD10'] }), { j0: grilleSauf(11, 1), j1: grilleSauf(11, 8) }, 0);
    d.pioche.unshift(10); d.pioche.unshift(3);
    d = agir(agir(d, 'j0', 'piocher').d, 'j0', 'poser', { case: 11 }).d;
    d = agir(agir(d, 'j1', 'piocher').d, 'j1', 'poser', { case: 11 }).d;
    expect(d.fin).not.toBeNull();
    expect(['PF02', 'PM17', 'PD10']).toContain(d.gage!.code);
    const avant = d.gage!.code;
    expect(validerS(d, 'j0', { id: 'gage_change', valeur: {} }).ok).toBe(false);
    expect(validerS(d, 'j1', { id: 'reveler', valeur: { case: 0 } }).ok).toBe(false);
    d = agir(d, 'j1', 'gage_change').d;
    expect(d.gage!.code).not.toBe(avant);
    expect(d.gage!.pour).toBe('j1');
    expect(agir(d, 'j1', 'gage_fait').d.gage).toBeNull();
  });
});

describe('vues', () => {
  it('une carte face cachée ne montre jamais sa valeur, ni à son propriétaire ni aux autres, ni sur la console', () => {
    const d = enJeu(creer(3), { j0: [R(3), H(77), H(5), H(5), H(5), H(5), H(5), H(5), H(5), H(5), H(5), H(5)] }, 0);
    for (const vue of [skyjo.vueJoueur(d, 'j0'), skyjo.vueJoueur(d, 'j1'), skyjo.vueConsole(d)]) {
      const u = (vue.donnees as { skyjo: InfosSkyjo }).skyjo;
      const g = u.joueurs[0].grille;
      expect(g[0]).toEqual({ v: 3, revele: true });
      expect(g[1]).toEqual({ v: null, revele: false });
      expect(JSON.stringify(vue)).not.toContain('77');
    }
  });
  it('la pioche n’est jamais dévoilée', () => {
    const d = creer(2);
    expect(JSON.stringify(skyjo.vueJoueur(d, 'j0'))).not.toContain('"pioche":[');
    expect((skyjo.vueJoueur(d, 'j0').donnees as { skyjo: DonneesSkyjoJoueur }).skyjo.pioche).toBe(d.pioche.length);
  });
});

// ---------------------------------------------------------------- parties complètes entre IA, via le moteur générique

function monde(n: number) {
  const js = joueurs(n, n);
  let stocke: EtatStocke | null = null;
  let horloge = Date.parse('2026-12-15T20:00:00Z');
  const depot: Depot = {
    charger: async () => (stocke ? structuredClone(stocke) : null),
    creer: async (_s, s) => { stocke = { ...s, version: 0 }; },
    sauver: async (_s, v, etat, echeance) => { if (!stocke || stocke.version !== v) return false; stocke = { ...stocke, etat: structuredClone(etat), echeance, version: v + 1 }; return true; },
    joueurs: async () => js, joueurDeUser: async () => null, journaliser: async () => undefined,
  };
  const deps: Deps = { depot, maintenant: () => horloge, diffuseur: { console: async () => undefined, joueur: async () => undefined } };
  return { deps, get stocke() { return stocke!; }, avancer: (ms: number) => (horloge += ms), get horloge() { return horloge; } };
}
async function partieIA(nb: number, mode: string, opts: Record<string, unknown>, salon: string) {
  const m = monde(nb);
  const mod = obtenirModule('skyjo');
  await demarrerPartie(m.deps, salon, 'skyjo', mode, opts);
  await jouerIA(m.deps, salon);
  let ticks = 0;
  while (!mod.resultat(m.stocke.etat) && ticks++ < 6000) {
    if (m.stocke.echeance) m.avancer(Math.max(0, Date.parse(m.stocke.echeance) - m.horloge) + 1);
    await tick(m.deps, salon);
    await jouerIA(m.deps, salon);
  }
  return { d: m.stocke.etat as EtatS, ticks };
}

describe('parties complètes entre IA', () => {
  for (const [nb, mode, opts] of [[2, 'manche', {}], [3, 'partie', { objectif: 40 }], [5, 'partie', { objectif: 40 }], [2, 'partie', { objectif: 40, adulte: true }]] as [number, string, Record<string, unknown>][]) {
    it(`${nb} joueurs, ${mode}, ${JSON.stringify(opts)} : via le moteur générique, va au bout, reproductible, cartes conservées`, async () => {
      const { d, ticks } = await partieIA(nb, mode, opts, `s-${nb}-${mode}-${JSON.stringify(opts)}`);
      expect(d.fin).not.toBeNull();
      expect(ticks).toBeLessThan(6000);
      const bis = await partieIA(nb, mode, opts, `s-${nb}-${mode}-${JSON.stringify(opts)}`);
      expect(JSON.stringify(bis.d)).toBe(JSON.stringify(d));
    }, 120_000);
  }
  it('conserve 150 cartes dans une partie simulée (grilles, pioche, défausse)', () => {
    const { etat, bloquee } = simuler(4, 'partie', 'cons', { objectif: 40 });
    expect(bloquee).toBe(false);
    const dans = etat.joueurs.reduce((s, j) => s + j.grille.filter(Boolean).length, 0) + etat.pioche.length + etat.defausse.length;
    expect(dans).toBe(150);
    expect(etat.joueurs.every((j) => typeof sommeTotale(j) === 'number')).toBe(true);
  });
});

void ({} as VueJoueur); void ({} as VueConsole);
