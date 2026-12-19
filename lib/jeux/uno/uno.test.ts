import { describe, expect, it } from 'vitest';
import { creerRng, type Evenement, type Joueur, type VueConsole, type VueJoueur } from '../contract';
import { demarrerPartie, jouerIA, tick, type Depot, type Deps, type EtatStocke } from '../moteur';
import { obtenirModule } from '../registre';
import { GAGES } from '../cartes/adulte';
import { paquetUno } from '../cartes/paquets';
import { configSchema } from './config';
import type { EtatU } from './etat';
import { uno } from './index';
import { appliquerU, avancerU, courant, creerEtatU, jouable, joueurDe, pointsCarte, validerU } from './regles';
import type { DonneesUnoJoueur, InfosUno } from './vues';

const joueurs = (n: number, ia = 0): Joueur[] => Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: i >= n - ia }));
const cfg = (o: Record<string, unknown> = {}) => configSchema.parse(o);
const creer = (n = 3, mode = 'manche', o: Record<string, unknown> = {}, graine = 'g'): EtatU => creerEtatU(joueurs(n), mode, cfg(o), creerRng(graine)).etat;
function jouer(d: EtatU, id: string, action: string, valeur: unknown = {}, graine = 'ap') {
  const a = { id: action, valeur };
  const v = validerU(d, id, a);
  if (!v.ok) return { d, v };
  const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(graine) };
  appliquerU(c, joueurDe(c.d, id)!, a);
  return { d: c.d, v };
}
/** Pose un scénario : main du joueur courant, défausse, couleur. */
function scenario(d: EtatU, main: string[], dessus: string, couleur = dessus[0] as 'r' | 'j' | 'v' | 'b') {
  courant(d).main = [...main];
  d.defausse = [dessus];
  d.couleur = couleur === ('n' as never) ? 'r' : couleur;
  d.aPiocher = 0; d.aPioche = null; d.sansUno = null;
  return d;
}

describe('paquet et distribution', () => {
  it('a 108 cartes : 76 numérotées, 24 actions de couleur, 8 jokers', () => {
    const p = paquetUno();
    expect(p).toHaveLength(108);
    expect(p.filter((c) => c === 'nC')).toHaveLength(4);
    expect(p.filter((c) => c === 'nP4')).toHaveLength(4);
    expect(p.filter((c) => /^[rjvb]0$/.test(c))).toHaveLength(4);
    expect(p.filter((c) => /^[rjvb][1-9]$/.test(c))).toHaveLength(72);
    expect(p.filter((c) => /^[rjvb](S|I|P2)$/.test(c))).toHaveLength(24);
    expect(p.reduce((s, c) => s + pointsCarte(c), 0)).toBe(1240); // 4 × (90 de chiffres + 120 d'actions) + 8 jokers × 50
  });
  it('distribue 7 cartes, retourne une première carte jamais « joker +4 », et ne perd aucune carte', () => {
    for (let g = 0; g < 40; g++) {
      const d = creer(4, 'manche', {}, `g${g}`);
      expect(d.joueurs.every((j) => j.main.length >= 7)).toBe(true); // 7, plus 2 ou 4 si la première carte fait piocher le premier joueur
      expect(d.defausse[0]).not.toBe('nP4');
      const total = d.joueurs.reduce((s, j) => s + j.main.length, 0) + d.pioche.length + d.defausse.length;
      expect(total).toBe(108);
    }
  });
  it('est déterministe', () => {
    expect(JSON.stringify(creer(4, 'points', {}, 'a'))).toBe(JSON.stringify(creer(4, 'points', {}, 'a')));
    expect(JSON.stringify(creer(4, 'points', {}, 'a'))).not.toBe(JSON.stringify(creer(4, 'points', {}, 'b')));
  });
});

describe('jouabilité', () => {
  it('couleur, chiffre, symbole ou joker', () => {
    const d = scenario(creer(), ['r1'], 'r5');
    expect(jouable(d, 'r9')).toBe(true);   // même couleur
    expect(jouable(d, 'v5')).toBe(true);   // même chiffre
    expect(jouable(d, 'v3')).toBe(false);
    expect(jouable(d, 'nC')).toBe(true);
    expect(jouable(d, 'nP4')).toBe(true);
    d.couleur = 'b'; // un joker vient de changer la couleur
    expect(jouable(d, 'b2')).toBe(true);
    expect(jouable(d, 'r9')).toBe(false);
    d.defausse = ['jS'];
    expect(jouable(d, 'vS')).toBe(true);   // même symbole
  });
  it('refuse de jouer hors de son tour, une carte absente, ou un joker sans couleur', () => {
    const d = scenario(creer(3), ['r9', 'nC'], 'r5');
    const autre = d.joueurs.find((j) => j !== courant(d))!.id;
    expect(validerU(d, autre, { id: 'jouer', valeur: { carte: 'r9' } }).ok).toBe(false);
    expect(validerU(d, courant(d).id, { id: 'jouer', valeur: { carte: 'v1' } }).ok).toBe(false);
    expect(validerU(d, courant(d).id, { id: 'jouer', valeur: { carte: 'nC' } }).ok).toBe(false);
    expect(validerU(d, courant(d).id, { id: 'jouer', valeur: { carte: 'nC', couleur: 'b' } }).ok).toBe(true);
  });
});

describe('cartes d’action', () => {
  it('passe ton tour saute le joueur suivant', () => {
    let d = scenario(creer(4), ['rS', 'r1', 'r2'], 'r5');
    const dep = d.courant;
    d = jouer(d, courant(d).id, 'jouer', { carte: 'rS' }).d;
    expect(d.courant).toBe((dep + 2) % 4);
  });
  it('inversion : change le sens à 3 joueurs, rejoue à 2 joueurs', () => {
    let d = scenario(creer(3), ['rI', 'r1', 'r2'], 'r5');
    const dep = d.courant;
    d = jouer(d, courant(d).id, 'jouer', { carte: 'rI' }).d;
    expect(d.sens).toBe(-1);
    expect(d.courant).toBe((dep + 2) % 3);
    let e = scenario(creer(2), ['rI', 'r1', 'r2'], 'r5');
    const dep2 = e.courant;
    e = jouer(e, courant(e).id, 'jouer', { carte: 'rI' }).d;
    expect(e.courant).toBe(dep2);
  });
  it('+2 sans cumul : le suivant pioche 2 cartes et passe son tour', () => {
    let d = scenario(creer(3), ['rP2', 'r1', 'r2'], 'r5');
    const dep = d.courant;
    const suivantId = d.joueurs[(dep + 1) % 3].id;
    const avant = joueurDe(d, suivantId)!.main.length;
    d = jouer(d, courant(d).id, 'jouer', { carte: 'rP2' }).d;
    expect(joueurDe(d, suivantId)!.main.length).toBe(avant + 2);
    expect(d.courant).toBe((dep + 2) % 3);
    expect(d.aPiocher).toBe(0);
  });
  it('joker +4 : couleur choisie, le suivant pioche 4 cartes', () => {
    let d = scenario(creer(3), ['nP4', 'r1', 'r2'], 'r5');
    const dep = d.courant;
    const suivantId = d.joueurs[(dep + 1) % 3].id;
    const avant = joueurDe(d, suivantId)!.main.length;
    d = jouer(d, courant(d).id, 'jouer', { carte: 'nP4', couleur: 'v' }).d;
    expect(d.couleur).toBe('v');
    expect(joueurDe(d, suivantId)!.main.length).toBe(avant + 4);
  });
});

describe('cumul (option)', () => {
  it('sans l’option, on ne peut pas répondre à un +2 : il est appliqué tout de suite', () => {
    const d = scenario(creer(3), ['rP2', 'r1'], 'r5');
    const r = jouer(d, courant(d).id, 'jouer', { carte: 'rP2' });
    expect(r.d.aPiocher).toBe(0);
  });
  it('avec l’option, +2 sur +2 s’additionnent puis le dernier pioche tout', () => {
    let d = scenario(creer(3, 'manche', { cumul: true }), ['rP2', 'r1', 'r2'], 'r5');
    const ordre = [d.courant, (d.courant + 1) % 3, (d.courant + 2) % 3];
    d = jouer(d, d.joueurs[ordre[0]].id, 'jouer', { carte: 'rP2' }).d;
    expect(d.aPiocher).toBe(2);
    expect(d.courant).toBe(ordre[1]);
    const j1 = d.joueurs[ordre[1]];
    j1.main = ['vP2', 'v3'];
    expect(jouable(d, 'v3')).toBe(false);            // on ne peut que répondre par un +
    expect(jouable(d, 'vP2')).toBe(true);
    d = jouer(d, j1.id, 'jouer', { carte: 'vP2' }).d;
    expect(d.aPiocher).toBe(4);
    const j2 = d.joueurs[ordre[2]];
    const avant = j2.main.length;
    d = jouer(d, j2.id, 'piocher').d;
    expect(j2.main.length + 0).toBe(avant); // (copie : on relit l'état)
    expect(joueurDe(d, j2.id)!.main.length).toBe(avant + 4);
    expect(d.aPiocher).toBe(0);
    expect(d.courant).toBe(ordre[0]);
  });
  it('un +4 répond à un +2 ou à un +4, mais un +2 ne répond pas à un +4', () => {
    const d = scenario(creer(3, 'manche', { cumul: true }), ['r1'], 'rP2');
    d.aPiocher = 2;
    expect(jouable(d, 'nP4')).toBe(true);
    d.defausse = ['nP4']; d.aPiocher = 4;
    expect(jouable(d, 'rP2')).toBe(false);
    expect(jouable(d, 'nP4')).toBe(true);
  });
});

describe('piocher, passer, temps écoulé', () => {
  it('pioche une carte jouable : on peut la jouer (elle seule) ou passer', () => {
    let d = scenario(creer(3), ['v1', 'v2'], 'r5');
    d.pioche.unshift('r7');
    const id = courant(d).id;
    d = jouer(d, id, 'piocher').d;
    expect(d.aPioche).toBe('r7');
    expect(courant(d).id).toBe(id);
    expect(validerU(d, id, { id: 'jouer', valeur: { carte: 'v1' } }).ok).toBe(false);
    expect(validerU(d, id, { id: 'piocher', valeur: {} }).ok).toBe(false);
    expect(validerU(d, id, { id: 'jouer', valeur: { carte: 'r7' } }).ok).toBe(true);
    const e = jouer(d, id, 'passer').d;
    expect(courant(e).id).not.toBe(id);
  });
  it('pioche une carte injouable : le tour passe', () => {
    let d = scenario(creer(3), ['v1', 'v2'], 'r5');
    d.pioche.unshift('b3');
    const id = courant(d).id;
    d = jouer(d, id, 'piocher').d;
    expect(courant(d).id).not.toBe(id);
    expect(joueurDe(d, id)!.main).toContain('b3');
  });
  it('reconstitue la pioche avec la défausse quand elle est vide', () => {
    let d = scenario(creer(3), ['v1'], 'r5');
    d.defausse = ['b1', 'b2', 'b3', 'r5'];
    d.pioche = [];
    const id = courant(d).id;
    const avant = joueurDe(d, id)!.main.length;
    d = jouer(d, id, 'piocher').d;
    expect(joueurDe(d, id)!.main.length).toBe(avant + 1);
    expect(d.defausse).toEqual(['r5']);
  });
  it('le temps écoulé fait piocher le joueur et passer son tour', () => {
    const d = scenario(creer(3), ['v1', 'v2'], 'r5');
    const id = courant(d).id;
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng('t') };
    avancerU(c);
    expect(joueurDe(c.d, id)!.main.length).toBe(3);
    expect(courant(c.d).id).not.toBe(id);
  });
});

describe('annoncer UNO', () => {
  function avantDernier() {
    const d = scenario(creer(3), ['r1', 'r2'], 'r5');
    return d;
  }
  it('sans annonce, le joueur peut être attrapé jusqu’à ce que le suivant joue ; l’attrapeur lui fait piocher 2 cartes', () => {
    let d = avantDernier();
    const id = courant(d).id;
    d = jouer(d, id, 'jouer', { carte: 'r1' }).d;
    expect(d.sansUno).toBe(id);
    const autre = d.joueurs.find((j) => j.id !== id)!.id;
    const r = jouer(d, autre, 'contre', { cible: id });
    expect(r.v.ok).toBe(true);
    expect(joueurDe(r.d, id)!.main.length).toBe(3);
    expect(r.d.sansUno).toBeNull();
  });
  it('annoncer UNO en jouant protège ; le suivant qui joue referme la fenêtre', () => {
    let d = avantDernier();
    const id = courant(d).id;
    d = jouer(d, id, 'jouer', { carte: 'r1', uno: true }).d;
    expect(d.sansUno).toBeNull();
    let e = avantDernier();
    e = jouer(e, courant(e).id, 'jouer', { carte: 'r1' }).d;
    const fautif = e.sansUno!;
    courant(e).main = ['r3', 'v1', 'v2'];
    e = jouer(e, courant(e).id, 'jouer', { carte: 'r3' }).d;
    expect(e.sansUno).toBeNull();
    expect(validerU(e, courant(e).id, { id: 'contre', valeur: { cible: fautif } }).ok).toBe(false);
  });
  it('annoncer UNO juste après avoir joué, avant d’être attrapé, protège aussi', () => {
    let d = avantDernier();
    const id = courant(d).id;
    d = jouer(d, id, 'jouer', { carte: 'r1' }).d;
    expect(d.sansUno).toBe(id);
    d = jouer(d, id, 'uno').d;
    expect(d.sansUno).toBeNull();
  });
  it('sans l’option, rien n’est exigé', () => {
    let d = scenario(creer(3, 'manche', { contreUno: false }), ['r1', 'r2'], 'r5');
    d = jouer(d, courant(d).id, 'jouer', { carte: 'r1' }).d;
    expect(d.sansUno).toBeNull();
  });
});

describe('fin de manche et de partie', () => {
  it('mode manche : le premier sans carte gagne et la partie s’arrête', () => {
    let d = scenario(creer(3), ['r1'], 'r5');
    const id = courant(d).id;
    d = jouer(d, id, 'jouer', { carte: 'r1' }).d;
    expect(d.fin?.vainqueurs).toEqual([id]);
    expect(uno.resultat(d)!.vainqueurs).toEqual([id]);
    expect(uno.attente(d).attendus).toEqual([]);
  });
  it('mode points : marque la somme des cartes restantes, enchaîne une nouvelle manche, s’arrête à l’objectif', () => {
    let d = scenario(creer(3, 'points', { objectif: 100 }), ['r1'], 'r5');
    const id = courant(d).id;
    d.joueurs.filter((j) => j.id !== id)[0].main = ['nP4', 'rS'];      // 50 + 20
    d.joueurs.filter((j) => j.id !== id)[1].main = ['v5', 'b3'];       // 8
    d = jouer(d, id, 'jouer', { carte: 'r1' }).d;
    expect(joueurDe(d, id)!.score).toBe(78);
    expect(d.fin).toBeNull();
    expect(d.entreManches).toBe(true);
    const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng('m2') };
    avancerU(c);
    expect(c.d.manche).toBe(2);
    expect(c.d.entreManches).toBe(false);
    expect(c.d.joueurs.every((j) => j.main.length === 7)).toBe(true);
    // deuxième manche gagnée : dépasse 100
    const e = scenario(c.d, ['r1'], 'r5');
    const gagnant = courant(e);
    e.joueurs.filter((j) => j !== gagnant).forEach((j) => (j.main = ['nC', 'nC']));
    const f = jouer(e, gagnant.id, 'jouer', { carte: 'r1' }).d;
    if (gagnant.id === id) expect(f.fin?.vainqueurs).toEqual([id]);
    else expect(f.joueurs.find((j) => j.id === gagnant.id)!.score).toBe(200);
  });
});

describe('mode adulte caché : gages', () => {
  it('sans l’option, aucun gage n’existe, ni dans l’état ni dans les vues', () => {
    let d = scenario(creer(2, 'manche', { adulte: false }), ['r1'], 'r5');
    d = jouer(d, courant(d).id, 'jouer', { carte: 'r1' }).d;
    expect(d.gage).toBeNull();
    expect(JSON.stringify(uno.vueJoueur(d, 'j0'))).not.toContain('gage":{');
    expect((uno.vueConsole(d).donnees.uno as InfosUno).gage).toBeNull();
  });
  it('avec l’option, le perdant de la manche reçoit un gage, qu’il valide ensuite', () => {
    let d = scenario(creer(2, 'points', { adulte: true }), ['r1'], 'r5');
    const gagnant = courant(d).id;
    const perdant = d.joueurs.find((j) => j.id !== gagnant)!.id;
    d = jouer(d, gagnant, 'jouer', { carte: 'r1' }).d;
    expect(d.gage?.pour).toBe(perdant);
    expect(GAGES.map((g) => g.texte)).toContain(d.gage!.texte);
    const vue = (uno.vueJoueur(d, perdant).donnees as { uno: DonneesUnoJoueur }).uno;
    expect(vue.gage?.texte).toBe(d.gage!.texte);
    expect(validerU(d, gagnant, { id: 'gage_fait', valeur: {} }).ok).toBe(false);
    d = jouer(d, perdant, 'gage_fait').d;
    expect(d.gage).toBeNull();
  });
  it('le perdant peut changer de gage : un autre lui est attribué, personne d’autre ne peut le demander', () => {
    let d = scenario(creer(2, 'points', { adulte: true }), ['r1'], 'r5');
    const gagnant = courant(d).id;
    const perdant = d.joueurs.find((j) => j.id !== gagnant)!.id;
    d = jouer(d, gagnant, 'jouer', { carte: 'r1' }).d;
    const avant = d.gage!.texte;
    expect(validerU(d, gagnant, { id: 'gage_change', valeur: {} }).ok).toBe(false);
    d = jouer(d, perdant, 'gage_change').d;
    expect(d.gage?.pour).toBe(perdant);
    expect(d.gage!.texte).not.toBe(avant);
    expect(d.gagesVus).toHaveLength(2);
  });
  it('même après la fin de la partie, le perdant peut changer de gage ou le valider (le reste est refusé)', () => {
    let d = scenario(creer(2, 'manche', { adulte: true }), ['r1'], 'r5');
    const gagnant = courant(d).id;
    const perdant = d.joueurs.find((j) => j.id !== gagnant)!.id;
    d = jouer(d, gagnant, 'jouer', { carte: 'r1' }).d;
    expect(d.fin).not.toBeNull();
    const avant = d.gage!.texte;
    expect(validerU(d, gagnant, { id: 'gage_change', valeur: {} }).ok).toBe(false);
    expect(validerU(d, perdant, { id: 'piocher', valeur: {} }).ok).toBe(false);
    d = jouer(d, perdant, 'gage_change').d;
    expect(d.gage!.texte).not.toBe(avant);
    d = jouer(d, perdant, 'gage_fait').d;
    expect(d.gage).toBeNull();
  });
  it('les gages tirés ne se répètent pas avant d’avoir tous été vus', () => {
    let d = creer(2, 'points', { adulte: true, objectif: 1000 });
    const vus = new Set<string>();
    for (let i = 0; i < GAGES.length; i++) {
      d = scenario(d, ['r1'], 'r5');
      d.entreManches = false;
      d.fin = null;
      d.joueurs.forEach((j) => (j.score = 0));
      d = jouer(d, courant(d).id, 'jouer', { carte: 'r1' }, `g${i}`).d;
      vus.add(d.gage!.texte);
    }
    expect(vus.size).toBe(GAGES.length);
  });
});

describe('vues : chacun voit ce qu’il doit voir', () => {
  it('le téléphone montre ma main et le nombre de cartes des autres, jamais leurs cartes', () => {
    const d = creer(3);
    const v = uno.vueJoueur(d, 'j0') as VueJoueur;
    const u = (v.donnees as { uno: DonneesUnoJoueur }).uno;
    expect(u.moi.main.map((c) => c.code).sort()).toEqual([...joueurDe(d, 'j0')!.main].sort());
    expect(u.joueurs.map((j) => j.cartes)).toEqual([7, 7, 7]);
    const json = JSON.stringify(v);
    for (const code of joueurDe(d, 'j1')!.main.filter((c) => !joueurDe(d, 'j0')!.main.includes(c))) expect(json).not.toContain(`"code":"${code}"`);
    expect(json).not.toContain('"pioche":[');
  });
  it('seul le joueur dont c’est le tour a des cartes jouables', () => {
    const d = creer(3);
    const jouables = (id: string) => ((uno.vueJoueur(d, id).donnees as { uno: DonneesUnoJoueur }).uno.moi.main.filter((c) => c.jouable).length);
    for (const j of d.joueurs) if (j.id !== courant(d).id) expect(jouables(j.id)).toBe(0);
  });
  it('la console ne contient aucune main', () => {
    const d = creer(3);
    const c = uno.vueConsole(d) as VueConsole;
    const json = JSON.stringify(c);
    for (const j of d.joueurs) for (const code of j.main) expect(json).not.toContain(`"${code}"`.replace(/"/g, '"') + ':');
    expect((c.donnees.uno as InfosUno).joueurs.every((j) => typeof j.cartes === 'number')).toBe(true);
    expect(json).not.toContain('"main"');
  });
});

// ---------------------------------------------------------------- parties complètes entre IA, via le moteur générique

function monde(n: number) {
  const js = joueurs(n, n);
  let stocke: EtatStocke | null = null;
  let horloge = Date.parse('2026-12-14T20:00:00Z');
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
  const mod = obtenirModule('uno');
  await demarrerPartie(m.deps, salon, 'uno', mode, opts);
  await jouerIA(m.deps, salon);
  let ticks = 0;
  while (!mod.resultat(m.stocke.etat) && ticks++ < 4000) {
    if (m.stocke.echeance) m.avancer(Math.max(0, Date.parse(m.stocke.echeance) - m.horloge) + 1);
    await tick(m.deps, salon);
    await jouerIA(m.deps, salon);
  }
  return { d: m.stocke.etat as EtatU, ticks };
}

describe('parties complètes entre IA, via le moteur générique', () => {
  const cas: [number, string, Record<string, unknown>][] = [
    [2, 'manche', {}], [3, 'manche', { cumul: true }], [4, 'points', { objectif: 100 }], [6, 'points', { objectif: 100, cumul: true }], [2, 'points', { objectif: 100, adulte: true }],
  ];
  for (const [nb, mode, opts] of cas) {
    it(`${nb} joueurs, mode ${mode}, ${JSON.stringify(opts)} : va au bout, reproductible, sans carte perdue`, async () => {
      const { d, ticks } = await partieIA(nb, mode, opts, `u-${nb}-${mode}-${JSON.stringify(opts)}`);
      expect(d.fin).not.toBeNull();
      expect(ticks).toBeLessThan(4000);
      const total = d.joueurs.reduce((s, j) => s + j.main.length, 0) + d.pioche.length + d.defausse.length;
      expect(total).toBe(108);
      const bis = await partieIA(nb, mode, opts, `u-${nb}-${mode}-${JSON.stringify(opts)}`);
      expect(JSON.stringify(bis.d)).toBe(JSON.stringify(d));
    }, 120_000);
  }
});

describe('combinaison secrète du mode adulte', () => {
  it('Ctrl + Maj + H, et rien d’autre', async () => {
    const { estCombinaisonAdulte } = await import('@/lib/client/adulte');
    expect(estCombinaisonAdulte({ ctrlKey: true, shiftKey: true, key: 'H' })).toBe(true);
    expect(estCombinaisonAdulte({ ctrlKey: true, shiftKey: true, key: 'h' })).toBe(true);
    expect(estCombinaisonAdulte({ ctrlKey: true, shiftKey: false, key: 'h' })).toBe(false);
    expect(estCombinaisonAdulte({ ctrlKey: false, shiftKey: true, key: 'H' })).toBe(false);
    expect(estCombinaisonAdulte({ ctrlKey: true, shiftKey: true, key: 'j' })).toBe(false);
  });
  it('l’option est déclarée dans le manifeste (le menu la cache), désactivée par défaut', () => {
    const o = uno.manifeste.options.find((x) => x.code === 'adulte')!;
    expect(o).toMatchObject({ type: 'booleen', defaut: false });
    expect(uno.configSchema.parse({}).adulte).toBe(false);
  });
});
