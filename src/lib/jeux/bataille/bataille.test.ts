import { describe, expect, it } from 'vitest';
import { creerRng, type Evenement, type Joueur, type VueConsole, type VueJoueur } from '../contract';
import { demarrerPartie, jouerIA, tick, type Depot, type Deps, type EtatStocke } from '../moteur';
import { obtenirModule } from '../registre';
import { cheminTerre, estTerre, ligneLibre, obtenirCarte } from './carte';
import { configSchema } from './config';
import type { EtatBN, NavireBN } from './etat';
import { bataille } from './index';
import { CLASSES, FLOTTE, flotteDe, MAX_NAVIRES_PAR_JOUEUR, PARAMS } from './parametres';
import { allieConnu, appliquerBN, avancerBN, creerEtat, distance, joueurDe, validerBN, visiblesPour } from './regles';
import { vueJoueurBN, type DonneesConsoleBN, type DonneesJoueurBN } from './vues';

// ---------------------------------------------------------------- Aides

const joueurs = (n: number, ia = 0): Joueur[] => Array.from({ length: n }, (_, i) => ({ id: `j${i}`, pseudo: `P${i}`, place: i, ia: i >= n - ia }));
const cfg = (o: Record<string, unknown> = {}) => configSchema.parse(o);
const creer = (n = 4, mode = 'individuel', o: Record<string, unknown> = {}, graine = 'g') =>
  creerEtat(joueurs(n), mode, cfg(o), creerRng(graine)).etat;

/** Avance de `secondes` de temps de jeu (par pas de la config). */
function avancer(d: EtatBN, secondes: number, graine = 'av'): EtatBN {
  let e = d;
  const rng = creerRng(graine);
  for (let t = 0; t < secondes; t += d.config.pasSecondes) {
    const c = { d: structuredClone(e), ev: [] as Evenement[], rng };
    avancerBN(c);
    e = c.d;
  }
  return e;
}
const jouer = (d: EtatBN, joueurId: string, id: string, valeur: unknown, graine = 'ap') => {
  const a = { id, valeur };
  const v = validerBN(d, joueurId, a);
  if (!v.ok) return { d, v };
  const c = { d: structuredClone(d), ev: [] as Evenement[], rng: creerRng(graine) };
  appliquerBN(c, joueurDe(c.d, joueurId)!, a);
  return { d: c.d, v };
};
const nav = (d: EtatBN, joueurId: string, classe: string) => d.navires.find((n) => n.joueurId === joueurId && n.classe === classe)!;

/** Mer ouverte au sud de la Méditerranée centrale (x 72–148, y 56–62 : aucune terre). */
const OX = 80;
const OY = 58;
/** Pose deux flottes en mer ouverte, à 40 cases l'une de l'autre, pour des duels déterministes. */
function duel(mode = 'individuel'): EtatBN {
  const d = creer(2, mode);
  const carte = obtenirCarte(d.config.carte);
  d.navires.forEach((n, i) => { const k = i % 4; n.x = (n.joueurId === 'j0' ? OX : OX + 40) + k * 2; n.y = OY + (k % 2) * 2; });
  for (const n of d.navires) expect(estTerre(carte, n.x, n.y)).toBe(false);
  return d;
}
/** Point de la côte le plus proche à moins de `max` cases du navire (pour les tests de côte). */
function versTerre(d: EtatBN, n: NavireBN, max: number) {
  const carte = obtenirCarte(d.config.carte);
  let meilleur: { x: number; y: number; dist: number } | null = null;
  for (let a = 0; a < 6.283; a += 0.05) for (let r = 2; r <= max; r += 0.5) {
    const x = n.x + Math.cos(a) * r; const y = n.y + Math.sin(a) * r;
    if (estTerre(carte, x, y)) { if (!meilleur || r < meilleur.dist) meilleur = { x, y, dist: r }; break; }
  }
  return meilleur;
}

// ---------------------------------------------------------------- Carte

describe('carte Méditerranée', () => {
  const c = obtenirCarte('mediterranee');
  it('a la bonne taille et la bonne géographie', () => {
    expect([c.cols, c.rows]).toEqual([165, 80]);
    const part = c.terre.reduce((s, v) => s + v, 0) / c.terre.length;
    expect(part).toBeGreaterThan(0.5);
    expect(part).toBeLessThan(0.6);
    expect(estTerre(c, -1, 10)).toBe(true); // hors grille = terre
    expect(estTerre(c, 95, 47)).toBe(false); // mer Ionienne
    expect(cheminTerre(c).startsWith('M')).toBe(true);
  });
  it('les points de départ sont en mer et bien espacés', () => {
    for (const p of c.departs) expect(estTerre(c, p.x, p.y)).toBe(false);
    expect(c.departs.length).toBeGreaterThanOrEqual(6);
    for (let i = 0; i < c.departs.length; i++) for (let k = i + 1; k < c.departs.length; k++) expect(distance(c.departs[i], c.departs[k])).toBeGreaterThan(15);
  });
  it('la ligne de vue est coupée par une côte', () => {
    expect(ligneLibre(c, 95, 47, 100, 47)).toBe(true);
    expect(ligneLibre(c, 95, 47, 95, 5)).toBe(false); // jusqu'en Europe
  });
});

// ---------------------------------------------------------------- Création

describe('création de la partie', () => {
  it('donne 4 navires par joueur, tous en mer, avec les bons stocks', () => {
    const d = creer(6, 'individuel');
    const carte = obtenirCarte('mediterranee');
    expect(d.navires).toHaveLength(24);
    for (const n of d.navires) {
      expect(estTerre(carte, n.x, n.y)).toBe(false);
      expect(n.pv).toBe(CLASSES[n.classe].pv);
      expect(n.torp).toBe(CLASSES[n.classe].torpilles);
    }
    for (const j of d.joueurs) expect(d.navires.filter((n) => n.joueurId === j.id).map((n) => n.classe).sort()).toEqual([...FLOTTE].sort());
    expect(d.joueurs.every((j) => j.equipe === null)).toBe(true);
  });
  it('forme des équipes de 2 ou 3 en classique, au hasard mais reproductible', () => {
    const a = creer(6, 'classique', { tailleEquipe: 2 });
    const eq = new Map<number, number>();
    a.joueurs.forEach((j) => eq.set(j.equipe!, (eq.get(j.equipe!) ?? 0) + 1));
    expect([...eq.values()]).toEqual([2, 2, 2]);
    const b = creer(6, 'classique', { tailleEquipe: 3 });
    expect(new Set(b.joueurs.map((j) => j.equipe)).size).toBe(2);
    expect(creer(6, 'classique', {}, 'g').joueurs.map((j) => j.equipe)).toEqual(creer(6, 'classique', {}, 'g').joueurs.map((j) => j.equipe));
    expect(creer(6, 'classique', {}, 'autre').joueurs.map((j) => j.equipe)).not.toEqual(creer(6, 'classique', {}, 'g').joueurs.map((j) => j.equipe));
  });
  it('en classique les équipiers démarrent groupés ; en découverte, dispersés', () => {
    const c = creer(4, 'classique');
    const j0 = c.joueurs[0];
    const mate = c.joueurs.find((j) => j !== j0 && j.equipe === j0.equipe)!;
    const foe = c.joueurs.find((j) => j.equipe !== j0.equipe)!;
    const centre = (id: string) => { const ns = c.navires.filter((n) => n.joueurId === id); return { x: ns.reduce((s, n) => s + n.x, 0) / ns.length, y: ns.reduce((s, n) => s + n.y, 0) / ns.length }; };
    expect(distance(centre(j0.id), centre(mate.id))).toBeLessThan(10);
    expect(distance(centre(j0.id), centre(foe.id))).toBeGreaterThan(20);
    const dec = creer(4, 'decouverte');
    const mate2 = dec.joueurs.find((j) => j.id !== 'j0' && j.equipe === dec.joueurs[0].equipe)!;
    expect(distance(centre2(dec, 'j0'), centre2(dec, mate2.id))).toBeGreaterThan(20);
  });
  it('la partie est déterministe : mêmes entrées, même état, bit pour bit', () => {
    const a = avancer(creer(4, 'decouverte'), 30);
    const b = avancer(creer(4, 'decouverte'), 30);
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });
});
function centre2(d: EtatBN, id: string) { const ns = d.navires.filter((n) => n.joueurId === id); return { x: ns.reduce((s, n) => s + n.x, 0) / ns.length, y: ns.reduce((s, n) => s + n.y, 0) / ns.length }; }

// ---------------------------------------------------------------- Ordres

describe('déplacement', () => {
  it('verrouille le navire 10 s et plafonne la distance à allure × 10', () => {
    let d = duel();
    const n = nav(d, 'j0', 'eclaireur');
    const x0 = n.x;
    const r = jouer(d, 'j0', 'deplacer', { navire: n.id, x: n.x + 60, y: n.y });
    expect(r.v.ok).toBe(true);
    d = r.d;
    expect(validerBN(d, 'j0', { id: 'deplacer', valeur: { navire: n.id, x: n.x, y: n.y + 5 } }).ok).toBe(false); // bloqué
    d = avancer(d, 12);
    const apres = d.navires.find((m) => m.id === n.id)!;
    expect(apres.x - x0).toBeCloseTo(CLASSES.eclaireur.allure * 10, 0); // 24 cases, pas 100
    expect(validerBN(d, 'j0', { id: 'deplacer', valeur: { navire: n.id, x: apres.x, y: apres.y + 5 } }).ok).toBe(true); // libéré
  });
  it('permet une allure plus lente que le maximum', () => {
    let d = duel();
    const n = nav(d, 'j0', 'cuirasse');
    d = jouer(d, 'j0', 'deplacer', { navire: n.id, x: n.x + 6, y: n.y }).d;
    d = avancer(d, 12);
    expect(d.navires.find((m) => m.id === n.id)!.x - n.x).toBeCloseTo(6, 0);
  });
  it('s’arrête sur une côte et reste verrouillé', () => {
    let d = duel();
    const n = nav(d, 'j0', 'eclaireur');
    n.x = 80; n.y = 62;
    const cote = versTerre(d, n, 23);
    expect(cote).not.toBeNull();
    const carte = obtenirCarte('mediterranee');
    d = jouer(d, 'j0', 'deplacer', { navire: n.id, x: cote!.x + (cote!.x - n.x) * 0.2, y: cote!.y + (cote!.y - n.y) * 0.2 }).d;
    d = avancer(d, 12);
    const apres = d.navires.find((m) => m.id === n.id)!;
    expect(estTerre(carte, apres.x, apres.y)).toBe(false);
    expect(distance(apres, n)).toBeLessThanOrEqual(cote!.dist + 0.3);
    expect(d.navires.find((m) => m.id === n.id)!.mouv).toBeNull();
  });
  it('refuse un cap bloqué par la côte, un navire qui n’est pas à soi, un point hors carte', () => {
    const d = duel();
    const n = nav(d, 'j0', 'eclaireur');
    expect(validerBN(d, 'j1', { id: 'deplacer', valeur: { navire: n.id, x: 1, y: 1 } }).ok).toBe(false);
    expect(validerBN(d, 'j0', { id: 'deplacer', valeur: { navire: n.id, x: -50, y: 10 } }).ok).toBe(false);
    expect(validerBN(d, 'j0', { id: 'deplacer', valeur: { navire: 'zzz', x: 1, y: 1 } }).ok).toBe(false);
    expect(validerBN(d, 'j0', { id: 'inconnu', valeur: {} }).ok).toBe(false);
    expect(validerBN(d, 'j0', { id: 'deplacer', valeur: { navire: n.id, x: 'a' } }).ok).toBe(false);
  });
});

describe('torpilles', () => {
  function face(distanceCases: number) {
    const d = duel();
    const t = nav(d, 'j0', 'cuirasse');
    const c = nav(d, 'j1', 'cuirasse');
    t.x = OX; t.y = OY; c.x = OX + distanceCases; c.y = OY;
    d.navires.filter((n) => n !== t && n !== c).forEach((n, i) => { n.x = OX + 60 + i; n.y = OY; }); // hors du tir
    return { d, t, c };
  }
  it('touche à courte distance, retire les PV de la classe, verrouille le tireur 30 s et l’expose', () => {
    let { d, t, c } = face(10);
    let touche = 0;
    for (let g = 0; g < 8; g++) {
      const r = jouer(structuredClone(d), 'j0', 'tirer', { navire: t.id, x: c.x, y: c.y }, `g${g}`);
      const e = avancer(r.d, 6);
      if (e.navires.find((n) => n.id === c.id)!.pv < CLASSES.cuirasse.pv) touche++;
    }
    expect(touche).toBeGreaterThanOrEqual(7);
    const r = jouer(d, 'j0', 'tirer', { navire: t.id, x: c.x, y: c.y }, 'g1');
    d = r.d;
    const tt = d.navires.find((n) => n.id === t.id)!;
    expect(tt.torp).toBe(CLASSES.cuirasse.torpilles - 1);
    expect(tt.verrou - d.t).toBeCloseTo(30, 5);
    expect(tt.expose - d.t).toBeCloseTo(10, 5);
    expect(validerBN(d, 'j0', { id: 'tirer', valeur: { navire: t.id, x: c.x, y: c.y } }).ok).toBe(false);
    d = avancer(d, 6);
    expect(d.navires.find((n) => n.id === c.id)!.pv).toBe(CLASSES.cuirasse.pv - CLASSES.cuirasse.degats);
    expect(d.torpilles).toHaveLength(0);
  });
  it('est moins précise à longue distance', () => {
    const taux = (dist: number) => { const { d, t, c } = face(dist); let k = 0; for (let g = 0; g < 40; g++) { const r = jouer(structuredClone(d), 'j0', 'tirer', { navire: t.id, x: c.x, y: c.y }, `t${g}`); if (avancer(r.d, 8).navires.find((n) => n.id === c.id)!.pv < CLASSES.cuirasse.pv) k++; } return k / 40; };
    expect(taux(8)).toBeGreaterThan(taux(30));
  });
  it('s’arrête en fin de portée et ne touche jamais un navire du même joueur', () => {
    const { d, t, c } = face(PARAMS.torpille.portee + 10);
    const r = jouer(d, 'j0', 'tirer', { navire: t.id, x: c.x, y: c.y });
    expect(avancer(r.d, 10).navires.find((n) => n.id === c.id)!.pv).toBe(CLASSES.cuirasse.pv);
    const e2 = duel();
    const a = nav(e2, 'j0', 'cuirasse'); const b = nav(e2, 'j0', 'fregate');
    a.x = OX; a.y = OY; b.x = OX + 6; b.y = OY;
    e2.navires.filter((n) => n.joueurId === 'j1').forEach((n) => { n.x = OX + 70; n.y = OY; });
    const r2 = jouer(e2, 'j0', 'tirer', { navire: a.id, x: OX + 20, y: OY });
    expect(avancer(r2.d, 8).navires.find((n) => n.id === b.id)!.pv).toBe(CLASSES.fregate.pv);
  });
  it('s’écrase sur une côte', () => {
    const d = duel();
    const t = nav(d, 'j0', 'cuirasse');
    t.x = 80; t.y = 62;
    const cote = versTerre(d, t, 25);
    expect(cote).not.toBeNull();
    const r = jouer(d, 'j0', 'tirer', { navire: t.id, x: cote!.x, y: cote!.y });
    expect(r.v.ok).toBe(true);
    expect(r.d.torpilles).toHaveLength(1);
    expect(avancer(r.d, 8).torpilles).toHaveLength(0);
  });
  it('coule un navire, marque ses points et élimine un joueur sans navires', () => {
    let { d, t, c } = face(6);
    const ennemis = d.navires.filter((n) => n.joueurId === 'j1');
    ennemis.forEach((n) => { if (n !== c) n.coule = true; });
    c.pv = 10;
    d = jouer(d, 'j0', 'tirer', { navire: t.id, x: c.x, y: c.y }).d;
    d = avancer(d, 6);
    expect(d.navires.find((n) => n.id === c.id)!.coule).toBe(true);
    expect(joueurDe(d, 'j0')!.score).toBe(CLASSES.cuirasse.points);
    expect(joueurDe(d, 'j1')!.elimine).toBe(true);
    expect(d.vainqueur).not.toBeNull();
    expect(d.vainqueur!.vainqueurs).toEqual(['j0']);
  });
  it('un tir allié coûte des points (équipe classique) mais pas en mode individuel', () => {
    const d = creer(4, 'classique');
    const j0 = d.joueurs[0];
    const mate = d.joueurs.find((j) => j !== j0 && j.equipe === j0.equipe)!;
    const t = nav(d, j0.id, 'cuirasse');
    const v = nav(d, mate.id, 'eclaireur');
    d.navires.forEach((n, i) => { if (n !== t && n !== v) { n.x = OX + 55 + (i % 8) * 2; n.y = OY; } });
    t.x = OX; t.y = OY; v.x = OX + 6; v.y = OY; v.pv = 5;
    const e = avancer(jouer(d, j0.id, 'tirer', { navire: t.id, x: v.x, y: v.y }).d, 6);
    expect(e.navires.find((n) => n.id === v.id)!.coule).toBe(true);
    expect(joueurDe(e, j0.id)!.score).toBe(-CLASSES.eclaireur.points);
  });
});

// ---------------------------------------------------------------- Visibilité

describe('visibilité et furtivité', () => {
  it('un navire à l’arrêt est invisible des autres, un navire qui bouge est visible de tous', () => {
    let d = duel();
    const n = nav(d, 'j1', 'cuirasse');
    expect(visiblesPour(d, 'j0').has(n.id)).toBe(false);
    d = jouer(d, 'j1', 'deplacer', { navire: n.id, x: n.x + 5, y: n.y }).d;
    expect(visiblesPour(d, 'j0').has(n.id)).toBe(true);
    d = avancer(d, 9);
    expect(visiblesPour(d, 'j0').has(n.id)).toBe(true);
    d = avancer(d, 3);
    expect(visiblesPour(d, 'j0').has(n.id)).toBe(false);
  });
  it('la vue de proximité révèle un furtif à moins de 6 cases, pas au-delà', () => {
    const d = duel();
    const a = nav(d, 'j0', 'eclaireur');
    const b = nav(d, 'j1', 'fregate');
    a.x = OX; a.y = OY; b.x = OX + 4; b.y = OY;
    expect(visiblesPour(d, 'j0').has(b.id)).toBe(true);
    b.x = OX + 20;
    expect(visiblesPour(d, 'j0').has(b.id)).toBe(false);
  });
  it('le sonar révèle un furtif à 20 cases pendant quelques secondes, au prix d’une exposition', () => {
    let d = duel();
    const s = nav(d, 'j0', 'soutien');
    const e = nav(d, 'j1', 'cuirasse');
    s.x = OX; s.y = OY; e.x = OX + 18; e.y = OY;
    d = jouer(d, 'j0', 'sonar', { navire: s.id }).d;
    expect(visiblesPour(d, 'j0').has(e.id)).toBe(true);
    expect(visiblesPour(d, 'j1').has(s.id)).toBe(true); // le sonar se paie
    expect(validerBN(d, 'j0', { id: 'sonar', valeur: { navire: s.id } }).ok).toBe(false); // recharge
    d = avancer(d, 12);
    expect(visiblesPour(d, 'j0').has(e.id)).toBe(false);
    expect(validerBN(d, 'j0', { id: 'sonar', valeur: { navire: nav(d, 'j0', 'cuirasse').id } }).ok).toBe(false); // seul le Soutien
  });
  it('la console n’affiche jamais un navire furtif', () => {
    let d = duel();
    const c0 = bataille.vueConsole(d).donnees.bn as DonneesConsoleBN;
    expect(c0.navires).toHaveLength(0);
    const n = nav(d, 'j1', 'fregate');
    d = jouer(d, 'j1', 'deplacer', { navire: n.id, x: n.x + 5, y: n.y }).d;
    const c1 = bataille.vueConsole(d).donnees.bn as DonneesConsoleBN;
    expect(c1.navires.map((x) => x.id)).toEqual([n.id]);
    expect(JSON.stringify(c1)).not.toContain('torp"'); // aucun stock privé sur la console
  });
  it('le téléphone ne montre à un joueur ni les stocks ni les verrous des autres', () => {
    let d = duel();
    const n = nav(d, 'j1', 'fregate');
    d = jouer(d, 'j1', 'deplacer', { navire: n.id, x: n.x + 5, y: n.y }).d;
    const v = (bataille.vueJoueur(d, 'j0').donnees as { bn: DonneesJoueurBN }).bn;
    const vu = v.navires.find((x) => x.id === n.id)!;
    expect(vu.torp).toBeUndefined();
    expect(vu.verrou).toBeUndefined();
    expect(vu.pvAbs).toBeUndefined();
    const moi = v.navires.find((x) => x.joueurId === 'j0')!;
    expect(moi.torp).toBeDefined();
  });
});

// ---------------------------------------------------------------- Réparation, ravitaillement

describe('réparation', () => {
  it('rend 1 % par seconde, expose le navire, et s’interrompt si on est touché', () => {
    let d = duel();
    const n = nav(d, 'j0', 'cuirasse');
    n.pv = 100;
    d = jouer(d, 'j0', 'reparer', { navire: n.id }).d;
    expect(visiblesPour(d, 'j1').has(n.id)).toBe(true);
    d = avancer(d, 30);
    const apres = d.navires.find((m) => m.id === n.id)!;
    expect(apres.pv).toBeCloseTo(100 + 30 * 0.01 * 185, 0);
    expect(visiblesPour(d, 'j1').has(n.id)).toBe(true);
    expect(validerBN(d, 'j0', { id: 'deplacer', valeur: { navire: n.id, x: n.x + 5, y: n.y } }).ok).toBe(false);
    expect(validerBN(d, 'j0', { id: 'arreter', valeur: { navire: n.id } }).ok).toBe(true);
    // un coup interrompt
    const t = nav(d, 'j1', 'cuirasse');
    t.x = apres.x + 8; t.y = apres.y;
    d.navires.filter((x) => x.joueurId === 'j0' && x.id !== n.id).forEach((x) => { x.x = OX + 50; x.y = OY; }); // pas de bouclier sur la trajectoire
    d.navires.filter((x) => x.joueurId === 'j1' && x !== t).forEach((x) => { x.x = OX + 60; x.y = OY; });
    d = jouer(d, 'j1', 'tirer', { navire: t.id, x: apres.x, y: apres.y }).d;
    d = avancer(d, 6);
    expect(d.navires.find((m) => m.id === n.id)!.act).toBeNull();
  });
  it('refuse de réparer un navire en pleine forme', () => {
    const d = duel();
    expect(validerBN(d, 'j0', { id: 'reparer', valeur: { navire: nav(d, 'j0', 'cuirasse').id } }).ok).toBe(false);
  });
});

describe('ravitaillement', () => {
  function pair() {
    const d = duel();
    const s = nav(d, 'j0', 'soutien');
    const k = nav(d, 'j0', 'cuirasse');
    s.x = OX; s.y = OY; k.x = OX + 3; k.y = OY; k.torp = 0;
    d.navires.filter((n) => n.joueurId === 'j1').forEach((n) => { n.x = OX + 60; n.y = OY; });
    return { d, s, k };
  }
  it('recharge la moitié du stock après 5 s d’immobilité, maximum 2 fois par navire', () => {
    let { d, s, k } = pair();
    for (let i = 0; i < 2; i++) {
      d = jouer(d, 'j0', 'ravitailler', { navire: s.id, cible: k.id }).d;
      expect(d.navires.find((n) => n.id === k.id)!.act?.type).toBe('recoit');
      d = avancer(d, 6);
      expect(d.navires.find((n) => n.id === k.id)!.torp).toBe(2);
      d.navires.find((n) => n.id === k.id)!.torp = 0;
    }
    expect(validerBN(d, 'j0', { id: 'ravitailler', valeur: { navire: s.id, cible: k.id } }).ok).toBe(false);
  });
  it('exige la distance, la classe Soutien et que la cible soit un allié connu', () => {
    const { d, s, k } = pair();
    k.x = OX + 10;
    expect(validerBN(d, 'j0', { id: 'ravitailler', valeur: { navire: s.id, cible: k.id } }).ok).toBe(false);
    expect(validerBN(d, 'j0', { id: 'ravitailler', valeur: { navire: k.id, cible: s.id } }).ok).toBe(false);
    const e = nav(d, 'j1', 'cuirasse'); e.x = OX + 2; e.y = OY; e.torp = 0;
    expect(validerBN(d, 'j0', { id: 'ravitailler', valeur: { navire: s.id, cible: e.id } }).ok).toBe(false);
  });
  it('est interrompu si l’un des deux navires bouge', () => {
    let { d, s, k } = pair();
    d = jouer(d, 'j0', 'ravitailler', { navire: s.id, cible: k.id }).d;
    d = avancer(d, 3);
    d = jouer(d, 'j0', 'arreter', { navire: k.id }).d;
    expect(d.navires.find((n) => n.id === s.id)!.act).toBeNull();
    d = avancer(d, 6);
    expect(d.navires.find((n) => n.id === k.id)!.torp).toBe(0);
  });
});

// ---------------------------------------------------------------- Règles de partie

describe('obligation de bouger, points et fin', () => {
  it('retire 1 point toutes les 60 s sans déplacement, et pas à qui bouge régulièrement', () => {
    let d = duel();
    d = avancer(d, 63);
    expect(joueurDe(d, 'j0')!.score).toBe(-1);
    expect(joueurDe(d, 'j1')!.score).toBe(-1);
    const n = nav(d, 'j0', 'eclaireur');
    for (let i = 0; i < 3; i++) {
      const cur = d.navires.find((m) => m.id === n.id)!;
      d = jouer(d, 'j0', 'deplacer', { navire: n.id, x: cur.x + (i % 2 ? -8 : 8), y: cur.y }).d;
      d = avancer(d, 40);
    }
    expect(joueurDe(d, 'j0')!.score).toBe(-1); // aucune nouvelle pénalité
    expect(joueurDe(d, 'j1')!.score).toBeLessThanOrEqual(-3);
  });
  it('se termine après la durée choisie, au plus de points, départage par navires puis PV', () => {
    let d = creer(2, 'individuel', { dureeMinutes: 3 });
    d.joueurs[0].score = 5; d.joueurs[1].score = 2;
    d.joueurs.forEach((j) => (j.dernierMouv = 1e9));
    d = avancer(d, 181);
    expect(d.vainqueur?.vainqueurs).toEqual(['j0']);
    const e = creer(2, 'individuel', { dureeMinutes: 3 });
    e.joueurs.forEach((j) => (j.dernierMouv = 1e9));
    e.navires.find((n) => n.joueurId === 'j1')!.pv -= 20;
    expect(avancer(e, 181).vainqueur?.vainqueurs).toEqual(['j0']);
    const f = creer(2, 'individuel', { dureeMinutes: 3 });
    f.joueurs.forEach((j) => (j.dernierMouv = 1e9));
    expect(avancer(f, 181).vainqueur?.vainqueurs.sort()).toEqual(['j0', 'j1']); // égalité parfaite
  });
  it('additionne les points par équipe', () => {
    let d = creer(4, 'classique', { dureeMinutes: 3 });
    d.joueurs.forEach((j) => (j.dernierMouv = 1e9));
    const a = d.joueurs[0];
    const mate = d.joueurs.find((j) => j !== a && j.equipe === a.equipe)!;
    a.score = 3; mate.score = 2;
    d.joueurs.filter((j) => j.equipe !== a.equipe).forEach((j) => (j.score = 1));
    d = avancer(d, 181);
    expect(d.vainqueur!.vainqueurs.sort()).toEqual([a.id, mate.id].sort());
  });
  it('n’accepte plus aucun ordre une fois la partie finie', () => {
    let d = creer(2, 'individuel', { dureeMinutes: 3 });
    d.joueurs.forEach((j) => (j.dernierMouv = 1e9));
    d = avancer(d, 181);
    expect(validerBN(d, 'j0', { id: 'deplacer', valeur: { navire: nav(d, 'j0', 'eclaireur').id, x: 1, y: 1 } }).ok).toBe(false);
    expect(bataille.attente(d).attendus).toEqual([]);
    expect(bataille.resultat(d)).not.toBeNull();
  });
});

// ---------------------------------------------------------------- Mode découverte

describe('mode découverte', () => {
  it('cache les équipes à tous (téléphones et console) tant qu’on ne s’est pas reconnu', () => {
    const d = creer(4, 'decouverte');
    for (const j of d.joueurs) {
      const v = (bataille.vueJoueur(d, j.id).donnees as { bn: DonneesJoueurBN }).bn;
      for (const o of v.joueurs) if (o.id !== j.id) expect(o.equipe).toBeNull();
      expect(v.joueurs.filter((o) => o.allie)).toHaveLength(0);
    }
    const c = (bataille.vueConsole(d).donnees as { bn: DonneesConsoleBN }).bn;
    expect(c.joueurs.every((o) => o.equipe === null)).toBe(true);
  });
  it('révèle l’allié à celui qui reste à moins de 8 cases pendant 5 s, et à lui seul', () => {
    let d = creer(4, 'decouverte');
    const a = d.joueurs[0];
    const mate = d.joueurs.find((j) => j !== a && j.equipe === a.equipe)!;
    const autre = d.joueurs.find((j) => j.equipe !== a.equipe)!;
    const na = nav(d, a.id, 'fregate'); const nm = nav(d, mate.id, 'fregate');
    na.x = OX; na.y = OY; nm.x = OX + 5; nm.y = OY;
    d.joueurs.forEach((j) => (j.dernierMouv = 1e9));
    expect(allieConnu(d, a.id, mate.id)).toBe(false);
    d = avancer(d, 3);
    expect(allieConnu(d, a.id, mate.id)).toBe(false); // pas encore 5 s
    d = avancer(d, 6);
    expect(allieConnu(d, a.id, mate.id)).toBe(true);
    expect(allieConnu(d, a.id, autre.id)).toBe(false);
    const v = (bataille.vueJoueur(d, a.id).donnees as { bn: DonneesJoueurBN }).bn;
    expect(v.joueurs.find((o) => o.id === mate.id)!.allie).toBe(true);
    expect(bataille.vueJoueur(d, a.id).secrets[0]?.valeur).toContain(mate.pseudo);
    const vAutre = (bataille.vueJoueur(d, autre.id).donnees as { bn: DonneesJoueurBN }).bn;
    expect(vAutre.joueurs.some((o) => o.allie)).toBe(false);
    const c = (bataille.vueConsole(d).donnees as { bn: DonneesConsoleBN }).bn;
    expect(c.joueurs.every((o) => o.equipe === null)).toBe(true);
  });
  it('dévoile les équipes à la fin de la partie', () => {
    let d = creer(4, 'decouverte', { dureeMinutes: 3 });
    d.joueurs.forEach((j) => (j.dernierMouv = 1e9));
    d = avancer(d, 181);
    const c = (bataille.vueConsole(d).donnees as { bn: DonneesConsoleBN }).bn;
    expect(c.joueurs.every((o) => o.equipe !== null)).toBe(true);
  });
});

// ---------------------------------------------------------------- Parties complètes avec IA, via le moteur générique

function monde(n: number, nbIA: number) {
  const js = joueurs(n, nbIA);
  let stocke: EtatStocke | null = null;
  const vues = new Map<string, VueJoueur>();
  let cons: VueConsole | null = null;
  let horloge = Date.parse('2026-12-08T20:00:00Z');
  const journal: Evenement[] = [];
  let ecritures = 0;
  const depot: Depot = {
    charger: async () => (stocke ? structuredClone(stocke) : null),
    creer: async (_s, s) => { stocke = { ...s, version: 0 }; },
    sauver: async (_s, v, etat, echeance) => {
      if (!stocke || stocke.version !== v) return false;
      stocke = { ...stocke, etat: structuredClone(etat), echeance, version: v + 1 };
      ecritures++;
      return true;
    },
    joueurs: async () => js,
    joueurDeUser: async (_s, u) => (u.startsWith('u-') ? u.slice(2) : null),
    journaliser: async (_s, _v, e) => void journal.push(...e),
  };
  const deps: Deps = { depot, maintenant: () => horloge, diffuseur: { console: async (_s, d) => void (cons = d.vue), joueur: async (_s, id, d) => void vues.set(id, d.vue) } };
  return { js, deps, vues, journal, get stocke() { return stocke!; }, get cons() { return cons!; }, get ecritures() { return ecritures; }, avancer: (ms: number) => (horloge += ms), get horloge() { return horloge; } };
}

async function partieIA(nb: number, mode: string, opts: Record<string, unknown>, salon: string) {
  const m = monde(nb, nb);
  const mod = obtenirModule('bataille');
  await demarrerPartie(m.deps, salon, 'bataille', mode, opts);
  await jouerIA(m.deps, salon);
  let ticks = 0;
  while (!mod.resultat(m.stocke.etat) && ticks++ < 2000) {
    // Contrôle de fuite à chaque pas : aucune vue n'expose un champ privé d'un autre joueur, la console ne montre aucun furtif.
    const d = m.stocke.etat as EtatBN;
    const cons = (m.cons.donnees as { bn: DonneesConsoleBN }).bn;
    for (const nv of cons.navires) expect(d.t < d.navires.find((n) => n.id === nv.id)!.expose || !!d.vainqueur).toBe(true);
    if (mode === 'decouverte' && !d.vainqueur) for (const j of d.joueurs) {
      const v = (m.vues.get(j.id)!.donnees as { bn: DonneesJoueurBN }).bn;
      for (const o of v.joueurs) if (o.id !== j.id && !o.allie) expect(o.equipe).toBeNull();
    }
    m.avancer(Math.max(0, Date.parse(m.stocke.echeance!) - m.horloge) + 1);
    expect(await tick(m.deps, salon)).toBe(true);
    await jouerIA(m.deps, salon);
  }
  return { m, d: m.stocke.etat as EtatBN, ticks };
}

describe('parties complètes joueuses par des IA, via le moteur générique', () => {
  const cas: [number, string][] = [[2, 'individuel'], [4, 'classique'], [6, 'classique'], [5, 'decouverte'], [6, 'individuel']];
  for (const [nb, mode] of cas) {
    it(`${nb} joueurs, mode ${mode} : va au bout, déterministe, sans fuite`, async () => {
      const { d, ticks, m } = await partieIA(nb, mode, { dureeMinutes: 5, pasSecondes: 3 }, `s-${nb}-${mode}`);
      expect(d.vainqueur).not.toBeNull();
      expect(ticks).toBeLessThan(2000);
      expect(m.journal.length).toBeGreaterThan(1);
      // Tous les joueurs ont bougé au moins une fois : l'IA ne se fait pas pénaliser pour inactivité
      expect(d.journal.filter((l) => l.texte.includes('n’a bougé aucun navire')).length).toBeLessThanOrEqual(2);
      const bis = await partieIA(nb, mode, { dureeMinutes: 5, pasSecondes: 3 }, `s-${nb}-${mode}`);
      expect(JSON.stringify(bis.d)).toBe(JSON.stringify(d));
    }, 120_000);
  }
  it('à la création du salon, les options de la console sont validées et complétées', () => {
    expect(bataille.configSchema.parse({})).toMatchObject({ carte: 'mediterranee', dureeMinutes: 15, pasSecondes: 3, tailleEquipe: 2 });
    expect(() => bataille.configSchema.parse({ dureeMinutes: 1 })).toThrow();
    expect(bataille.manifeste.modes.map((x) => x.code)).toEqual(['classique', 'individuel', 'decouverte']);
  });
});

// ---------------------------------------------------------------- Composition de la flotte

describe('composition de la flotte', () => {
  it('sans réglage, la flotte est la flotte standard (même ordre)', () => {
    expect(flotteDe(cfg())).toEqual(FLOTTE);
    expect(flotteDe()).toEqual(FLOTTE);
  });
  it('un navire principal (cuirassé ou porte-avions) puis les légers, dans un ordre stable', () => {
    const f = flotteDe(cfg({ flottePrincipale: 'porte_avions', nbDestroyers: 2, nbSousMarins: 1, nbFregates: 0, nbEclaireurs: 2, nbSoutiens: 1 }));
    expect(f).toEqual(['porte_avions', 'destroyer', 'destroyer', 'sous_marin', 'eclaireur', 'eclaireur', 'soutien']);
  });
  it(`ne dépasse jamais ${MAX_NAVIRES_PAR_JOUEUR} navires et garde toujours le principal`, () => {
    const f = flotteDe(cfg({ nbDestroyers: 3, nbFregates: 3, nbAmphibies: 3, nbSousMarins: 3, nbEclaireurs: 3, nbSoutiens: 3 }));
    expect(f).toHaveLength(MAX_NAVIRES_PAR_JOUEUR);
    expect(f[0]).toBe('cuirasse');
  });
  it('refuse les effectifs hors limites', () => {
    expect(() => cfg({ nbFregates: 4 })).toThrow();
    expect(() => cfg({ nbSoutiens: -1 })).toThrow();
    expect(() => cfg({ flottePrincipale: 'frégate' })).toThrow();
  });
  it('crée la composition choisie pour chaque joueur, avec les bons stocks', () => {
    const o = { flottePrincipale: 'porte_avions', nbDestroyers: 2, nbSousMarins: 1, nbFregates: 0, nbEclaireurs: 0, nbSoutiens: 1 };
    const d = creer(4, 'individuel', o);
    const attendu = flotteDe(cfg(o)).sort();
    expect(d.navires).toHaveLength(4 * attendu.length);
    for (const j of d.joueurs) expect(d.navires.filter((n) => n.joueurId === j.id).map((n) => n.classe).sort()).toEqual(attendu);
    for (const n of d.navires) { expect(n.pv).toBe(CLASSES[n.classe].pv); expect(n.torp).toBe(CLASSES[n.classe].torpilles); }
  });
  it('la vue joueur transmet la composition de départ', () => {
    const d = creer(2, 'individuel', { nbDestroyers: 1 });
    const bn = (vueJoueurBN(d, 'j0').donnees as unknown as { bn: DonneesJoueurBN }).bn;
    expect(bn.flotte).toEqual(flotteDe(d.config));
  });
  it('le Soutien reste le seul à avoir sonar et ravitaillement, même avec plusieurs soutiens', () => {
    const d = creer(2, 'individuel', { nbSoutiens: 2, nbDestroyers: 1 });
    const mes = d.navires.filter((n) => n.joueurId === 'j0');
    expect(mes.filter((n) => n.classe === 'soutien')).toHaveLength(2);
    const dest = mes.find((n) => n.classe === 'destroyer')!;
    expect(validerBN(d, 'j0', { id: 'sonar', valeur: { navire: dest.id } }).ok).toBe(false);
  });
});
