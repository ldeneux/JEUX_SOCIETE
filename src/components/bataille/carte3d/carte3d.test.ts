import { describe, expect, it, vi } from 'vitest';

// Le rendu WebGL n'existe pas sous Node : on remplace seulement le moteur de rendu, tout le reste (scène, terrain, effets) est réel.
vi.mock('three', async (orig) => {
  const T = await orig<typeof import('three')>();
  class FauxRendu {
    outputColorSpace = ''; toneMapping = 0; toneMappingExposure = 1; shadowMap = { enabled: false, type: 0 }; images = 0; pr = 1;
    constructor(public opts: unknown) {}
    setClearColor() {} setPixelRatio(v: number) { this.pr = v; } getPixelRatio() { return this.pr; } setSize() {} dispose() {}
    render() { this.images++; }
  }
  return { ...T, WebGLRenderer: FauxRendu };
});
vi.mock('./modeles', async (orig) => ({ ...(await orig<typeof import('./modeles')>()), chargerModele: () => Promise.resolve(null) }));

import { obtenirCarte } from '@/lib/jeux/bataille/carte';
import type { NavireVue, TorpilleVue, JoueurVue } from '@/lib/jeux/bataille/vues';
import { creerRelief, champSigne, construireTerrain } from './terrain';
import { BBOX_MEDITERRANEE, versCase } from './geo';
import { Scene3D } from './scene3d';

const carte = obtenirCarte('mediterranee');
const faux = { clientWidth: 900, clientHeight: 500 } as unknown as HTMLCanvasElement;

const navire = (id: string, classe: NavireVue['classe'], x: number, y: number, extra: Partial<NavireVue> = {}): NavireVue =>
  ({ id, joueurId: 'j0', classe, x, y, cap: 0.4, pv: 100, expose: 0, mouv: null, ...extra }) as unknown as NavireVue;
const joueurs = [{ id: 'j0', pseudo: 'A', couleur: 0, allie: false, vivant: true, navires: 1, score: 0 }] as unknown as JoueurVue[];

describe('terrain 3D déduit de la grille', () => {
  it('le champ de relief est > 0 sur toute case de terre et < 0 sur toute case de mer (au centre des cases)', () => {
    const r = creerRelief(carte);
    let faux = 0;
    for (let y = 0; y < carte.rows; y++) for (let x = 0; x < carte.cols; x++) {
      const v = r.valeur(x + 0.5, y + 0.5);
      if (carte.terre[y * carte.cols + x] ? v <= 0 : v >= 0) faux++;
    }
    expect(faux).toBe(0);
  });
  it('les hauteurs sont finies et bornées', () => {
    const r = creerRelief(carte);
    for (let i = 0; i < 400; i++) {
      const h = r.hauteur((i * 37) % carte.cols, (i * 53) % carte.rows);
      expect(Number.isFinite(h)).toBe(true);
      expect(h).toBeGreaterThanOrEqual(-1.1);
      expect(h).toBeLessThanOrEqual(7.5);
    }
  });
  it('champSigne : distance à la côte en cases', () => {
    const s = champSigne(carte);
    expect(s).toHaveLength(carte.cols * carte.rows);
    expect(Math.max(...s)).toBeGreaterThan(3);
    expect(Math.min(...s)).toBeLessThan(-3);
  });
  it('le maillage a les bonnes dimensions et la texture de profondeur couvre la carte', () => {
    const t = construireTerrain(creerRelief(carte), 1);
    expect(t.mesh.geometry.attributes.position.count).toBe((carte.cols + 1) * (carte.rows + 1));
    expect(t.champTexture.image.width).toBe(carte.cols * 2);
    t.dispose();
  });
  it('versCase : les coins de la bbox donnent les coins de la grille', () => {
    expect(versCase(BBOX_MEDITERRANEE, carte, -6, 46)).toEqual({ x: 0, y: 0 });
    const c = versCase(BBOX_MEDITERRANEE, carte, 36, 30);
    expect(c.x).toBeCloseTo(carte.cols); expect(c.y).toBeCloseTo(carte.rows);
  });
});

describe('Scene3D (rendu simulé)', () => {
  it('crée les navires et torpilles, anime, sélectionne, puis nettoie', () => {
    const s = new Scene3D(faux, 'mediterranee', { qualite: 'haute' });
    s.redimensionner(900, 500, 2);
    const classes = ['cuirasse', 'porte_avions', 'destroyer', 'fregate', 'eclaireur', 'soutien', 'amphibie', 'sous_marin'] as const;
    const navs = classes.map((c, i) => navire(`n${i}`, c, 30 + i * 8, 40, i === 3 ? { pv: 20, mouv: { reste: 5 } as never } : {}));
    const tor = [{ id: 't1', x: 60, y: 30, dx: 1, dy: 0, reste: 3 }] as unknown as TorpilleVue[];
    s.maj({ navires: navs, torpilles: tor, joueurs, dt: 0, selection: 'n1', zone: { rayon: 18, mode: 'tir' }, cible: { x: 50, y: 20 }, surbrillance: ['n2'] });
    for (let i = 0; i < 120; i++) s.rendre(i / 60);
    expect(s.diagnostic.navires).toBe(8);
    expect(s.diagnostic.torpilles).toBe(1);
    expect(s.viseeVisible).toBe(true);
    // la torpille disparaît près d'un navire : explosion ; sans navire : éclaboussure ; aucun plantage
    s.maj({ navires: navs.slice(0, 4), torpilles: [], joueurs, dt: 1 });
    for (let i = 120; i < 240; i++) s.rendre(i / 60);
    expect(s.diagnostic.navires).toBe(4);
    expect(s.diagnostic.torpilles).toBe(0);
    s.maj({ navires: [], torpilles: [], joueurs, dt: 1 });
    s.rendre(5);
    expect(s.diagnostic.navires).toBe(0);
    s.dispose();
  });

  it('pick : le centre de l’écran est le centre de la carte, et un navire proche est reconnu', () => {
    const s = new Scene3D(faux, 'mediterranee', { qualite: 'basse' });
    s.redimensionner(900, 500, 1);
    s.maj({ navires: [navire('x', 'fregate', carte.cols / 2, carte.rows / 2)], torpilles: [], joueurs, dt: 0 });
    s.rendre(0);
    const q = s.pick(450, 250);
    expect(Math.abs(q.x - carte.cols / 2)).toBeLessThan(2);
    expect(Math.abs(q.y - carte.rows / 2)).toBeLessThan(2);
    expect(q.navire).toBe('x');
    expect(s.pick(5, 5).navire).toBeNull();
    s.dispose();
  });

  it('caméra : glisser vers la droite recule la cible à gauche, glisser vers le bas la fait avancer vers le nord ; zoom et cadrage bornés', () => {
    const s = new Scene3D(faux, 'mediterranee', { qualite: 'basse' });
    s.redimensionner(900, 500, 1);
    const d0 = s.diagnostic.cible;
    s.deplacerPixels(100, 0);
    expect(s.diagnostic.cible.x).toBeLessThan(d0.x);
    const z0 = s.diagnostic.cible.z;
    s.deplacerPixels(0, 100);
    expect(s.diagnostic.cible.z).toBeLessThan(z0);
    for (let i = 0; i < 30; i++) s.zoomer(0.5);
    expect(s.diagnostic.cible.dist).toBeGreaterThanOrEqual(14);
    for (let i = 0; i < 30; i++) s.zoomer(2);
    expect(s.diagnostic.cible.dist).toBeLessThanOrEqual(260);
    s.cadrer(10, 10, 2);
    expect(s.diagnostic.cible.x).toBe(10);
    s.tout();
    expect(s.diagnostic.cible.x).toBeCloseTo(carte.cols / 2);
    s.dispose();
  });
});
