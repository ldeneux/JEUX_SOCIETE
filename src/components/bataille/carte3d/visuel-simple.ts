/**
 * Modèles 3D « simplifiés » faits en code (coque lofée + superstructures) : utilisés pour les classes sans GLB
 * et en attendant le chargement d'un GLB. Longueur normalisée à 1 (proue vers +x, flottaison à y = 0, tribord vers +z).
 */
import * as THREE from 'three';
import type { Classe } from '@/lib/jeux/bataille/parametres';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

interface Matieres { gris: THREE.Material; sombre: THREE.Material; pont: THREE.Material; clair: THREE.Material; noir: THREE.Material; acier: THREE.Material; verre: THREE.Material; feu: THREE.Material; rouge: THREE.Material; vert: THREE.Material }
let matieres: Matieres | null = null;
function lesMatieres(): Matieres {
  if (matieres) return matieres;
  const mk = (color: number, rough: number, metal: number, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  matieres = {
    gris: mk(0x9aa7b4, 0.55, 0.35), sombre: mk(0x2b3642, 0.7, 0.3), pont: mk(0x4a5560, 0.8, 0.15, { side: THREE.DoubleSide }), clair: mk(0xd7dee6, 0.5, 0.2),
    noir: mk(0x14181d, 0.6, 0.3), acier: mk(0x6b7785, 0.45, 0.6), verre: mk(0x0b1722, 0.2, 0.6),
    feu: mk(0x111111, 0.5, 0.1, { emissive: 0xfff2c0, emissiveIntensity: 0.4 }),
    rouge: mk(0x111111, 0.5, 0.1, { emissive: 0xff2a2a, emissiveIntensity: 0.4 }),
    vert: mk(0x111111, 0.5, 0.1, { emissive: 0x2aff6a, emissiveIntensity: 0.4 }),
  };
  return matieres;
}
const matCoque = new Map<string, THREE.Material>();
function coque(couleur: string): THREE.Material {
  let m = matCoque.get(couleur);
  if (!m) { m = new THREE.MeshStandardMaterial({ color: new THREE.Color(couleur), roughness: 0.45, metalness: 0.25, side: THREE.DoubleSide }); matCoque.set(couleur, m); }
  return m;
}

const cacheGeo = new Map<string, THREE.BufferGeometry>();
const gBoite = (w: number, h: number, d: number) => { const k = `b${w}|${h}|${d}`; let g = cacheGeo.get(k); if (!g) { g = new THREE.BoxGeometry(w, h, d); cacheGeo.set(k, g); } return g; };
const gCyl = (r: number, h: number) => { const k = `c${r}|${h}`; let g = cacheGeo.get(k); if (!g) { g = new THREE.CylinderGeometry(r, r, h, 12); cacheGeo.set(k, g); } return g; };
const gSph = (r: number) => { const k = `s${r}`; let g = cacheGeo.get(k); if (!g) { g = new THREE.SphereGeometry(r, 16, 10); cacheGeo.set(k, g); } return g; };

interface Options { bowStart?: number; sheer?: number; flare?: number; stern?: number }
function coqueLoftee(len: number, hb: number, profondeur: number, franc: number, o: Options = {}) {
  const N = 30, RING = 11;
  const bowStart = o.bowStart ?? 0.64, sheer = o.sheer ?? 0.45, flare = o.flare ?? 0.25, sternW = o.stern ?? 0.78;
  const pontA = (x: number) => { const u = clamp(x / len + 0.5, 0, 1); return franc * (1 + sheer * Math.pow(u, 3) - 0.12 * (1 - u)); };
  const prof: [number, number][] = [[0, -1], [0.55, -0.82], [0.93, -0.3], [1, 0], [1 + flare * 0.08, 0.55], [1 + flare * 0.12, 1]];
  const pos: number[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    let b = hb, d = profondeur;
    if (u > bowStart) { const k = (u - bowStart) / (1 - bowStart); b = hb * Math.pow(Math.max(0, 1 - Math.pow(k, 2.2)), 0.7); d = profondeur * (1 - 0.6 * k); }
    else if (u < 0.12) { const k = u / 0.12; b = hb * (sternW + (1 - sternW) * k); d = profondeur * (0.75 + 0.25 * k); }
    const x = (u - 0.5) * len, h = pontA(x);
    const pt = (p: [number, number], sg: number): [number, number, number] => [x, p[1] < 0 ? p[1] * d : p[1] * h, sg * b * p[0]];
    const anneau: [number, number, number][] = [];
    for (let j = prof.length - 1; j >= 1; j--) anneau.push(pt(prof[j], -1));
    anneau.push(pt(prof[0], 1));
    for (let j = 1; j < prof.length; j++) anneau.push(pt(prof[j], 1));
    anneau.forEach((p) => pos.push(p[0], p[1], p[2]));
  }
  const idx: number[] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < RING - 1; j++) { const a = i * RING + j, b2 = a + 1, c = (i + 1) * RING + j, d2 = c + 1; idx.push(a, c, b2, b2, c, d2); }
  const cIdx = pos.length / 3;
  pos.push(-len / 2, (-profondeur * 0.75 + pontA(-len / 2)) * 0.5, 0);
  for (let j = 0; j < RING - 1; j++) idx.push(cIdx, j, j + 1);
  idx.push(cIdx, RING - 1, 0);
  const geoCoque = new THREE.BufferGeometry();
  geoCoque.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geoCoque.setIndex(idx);
  geoCoque.computeVertexNormals();
  const dpos: number[] = [], didx: number[] = [];
  for (let i = 0; i <= N; i++) { const a = i * RING * 3, b = (i * RING + RING - 1) * 3; dpos.push(pos[a], pos[a + 1] + 0.002, pos[a + 2], pos[b], pos[b + 1] + 0.002, pos[b + 2]); }
  for (let i = 0; i < N; i++) { const a = i * 2; didx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const geoPont = new THREE.BufferGeometry();
  geoPont.setAttribute('position', new THREE.Float32BufferAttribute(dpos, 3));
  geoPont.setIndex(didx);
  geoPont.computeVertexNormals();
  return { geoCoque, geoPont, pontA };
}

/** Longueur de construction (unités internes) : tout est ramené à 1 à la fin. */
const LONGUEUR_BASE: Record<Classe, number> = { porte_avions: 2.4, sous_marin: 1.7, cuirasse: 2.3, eclaireur: 1.3, soutien: 1.6, destroyer: 1.9, fregate: 1.9, amphibie: 1.9 };

export function creerVisuelSimple(classe: Classe, couleur: string): THREE.Group {
  const S = lesMatieres();
  const racine = new THREE.Group();
  const g = new THREE.Group();
  racine.add(g);
  const len = LONGUEUR_BASE[classe];
  const ajoute = (geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    g.add(m);
    return m;
  };
  const boite = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => ajoute(gBoite(w, h, d), mat, x, y, z, rx, ry, rz);
  const cyl = (r: number, h: number, mat: THREE.Material, x: number, y: number, z: number) => ajoute(gCyl(r, h), mat, x, y, z);
  const sph = (r: number, mat: THREE.Material, x: number, y: number, z: number) => ajoute(gSph(r), mat, x, y, z);
  const feux = (x: number, y: number, zs: number) => { sph(0.013, S.rouge, x, y, -zs); sph(0.013, S.vert, x, y, zs); };
  const canon = (x: number, y: number, k = 1, dir = 1) => {
    cyl(0.065 * k, 0.04 * k, S.gris, x, y + 0.02 * k, 0);
    boite(0.1 * k, 0.034 * k, 0.075 * k, S.acier, x, y + 0.055 * k, 0);
    boite(0.19 * k, 0.014 * k, 0.014 * k, S.sombre, x + dir * 0.12 * k, y + 0.058 * k, 0);
  };
  const hullMat = coque(couleur);

  if (classe === 'sous_marin') {
    const corps = ajoute(gSph(1), hullMat, 0, -0.04, 0);
    corps.scale.set(len / 2, 0.12, 0.125);
    boite(len * 0.55, 0.012, 0.07, S.sombre, -0.05, 0.072, 0);
    boite(0.26, 0.15, 0.065, S.sombre, 0.12, 0.1, 0);
    boite(0.05, 0.01, 0.2, S.acier, 0.17, 0.115, 0);
    cyl(0.006, 0.12, S.acier, 0.17, 0.235, 0);
    cyl(0.006, 0.1, S.acier, 0.08, 0.225, 0);
    boite(0.1, 0.1, 0.012, S.sombre, -len / 2 + 0.09, -0.04, 0);
    boite(0.1, 0.012, 0.1, S.sombre, -len / 2 + 0.09, -0.04, 0);
  } else {
    const o: Record<string, [number, number, number, number, Options]> = {
      porte_avions: [0.31, 0.17, 0.12, 0, { bowStart: 0.7, sheer: 0.25, flare: 0.9 }],
      amphibie: [0.27, 0.15, 0.12, 0, { bowStart: 0.68, sheer: 0.3, flare: 0.4 }],
      cuirasse: [0.25, 0.17, 0.11, 0, { bowStart: 0.66, sheer: 0.4, flare: 0.35 }],
      destroyer: [0.2, 0.15, 0.1, 0, { bowStart: 0.6, sheer: 0.55, flare: 0.4 }],
      fregate: [0.17, 0.13, 0.085, 0, { bowStart: 0.58, sheer: 0.55, flare: 0.4 }],
      eclaireur: [0.12, 0.09, 0.07, 0, { bowStart: 0.55, sheer: 0.6, flare: 0.3 }],
      soutien: [0.2, 0.15, 0.1, 0, { bowStart: 0.72, sheer: 0.3, flare: 0.3 }],
    };
    const [hb, prof, franc, , opt] = o[classe] ?? o.fregate;
    const L = coqueLoftee(len, hb, prof, franc, opt);
    g.add(Object.assign(new THREE.Mesh(L.geoCoque, hullMat), { castShadow: true }));
    g.add(new THREE.Mesh(L.geoPont, S.pont));
    const dk = L.pontA;
    if (classe === 'porte_avions') {
      const haut = dk(0) + 0.075;
      boite(len * 0.98, 0.035, 0.92, S.pont, 0, haut, 0);
      boite(len * 0.9, 0.04, 0.06, S.sombre, 0, haut - 0.03, 0.47);
      boite(len * 0.9, 0.04, 0.06, S.sombre, 0, haut - 0.03, -0.47);
      const iy = haut + 0.0175;
      boite(0.34, 0.26, 0.1, S.gris, len * 0.08, iy + 0.13, 0.36);
      boite(0.2, 0.1, 0.09, S.clair, len * 0.08 - 0.02, iy + 0.31, 0.36);
      cyl(0.012, 0.22, S.acier, len * 0.08 - 0.05, iy + 0.47, 0.36);
      boite(0.01, 0.018, 0.16, S.acier, len * 0.08 - 0.05, iy + 0.54, 0.36);
      feux(len * 0.08 + 0.1, iy + 0.35, 0.405);
      for (let i = 0; i < 6; i++) {
        const px = -len * 0.42 + i * 0.2, pz = (i % 2 ? 1 : -1) * (0.08 + (i % 3) * 0.1), pr = ((i * 0.9) % 0.6) - 0.3;
        boite(0.12, 0.014, 0.022, S.clair, px, iy + 0.01, pz, 0, pr);
        boite(0.035, 0.008, 0.14, S.clair, px + 0.01, iy + 0.008, pz, 0, pr);
      }
    } else if (classe === 'amphibie') {
      const haut = dk(0) + 0.07;
      boite(len * 0.86, 0.03, 0.54, S.pont, -len * 0.03, haut, 0);
      const iy = haut + 0.015;
      boite(0.22, 0.2, 0.09, S.gris, len * 0.12, iy + 0.1, 0.2);
      boite(0.13, 0.07, 0.08, S.clair, len * 0.12 - 0.02, iy + 0.235, 0.2);
      cyl(0.011, 0.18, S.acier, len * 0.12 - 0.03, iy + 0.35, 0.2);
      feux(len * 0.12 + 0.1, iy + 0.2, 0.245);
      boite(0.22, 0.02, 0.3, S.noir, -len * 0.45, dk(-len * 0.45), 0);
      for (let i = 0; i < 3; i++) { const hx = -0.35 + i * 0.32, hz = i === 1 ? -0.12 : 0.06; boite(0.07, 0.03, 0.025, S.clair, hx, iy + 0.03, hz); cyl(0.06, 0.003, S.sombre, hx, iy + 0.052, hz); }
    } else if (classe === 'cuirasse') {
      canon(0.78, dk(0.78), 1.3, 1);
      canon(0.52, dk(0.52) + 0.05, 1.3, 1);
      canon(-0.7, dk(-0.7), 1.2, -1);
      const by = dk(0.05);
      boite(0.28, 0.16, 0.22, S.gris, 0.05, by + 0.08, 0);
      boite(0.18, 0.12, 0.16, S.clair, 0.04, by + 0.22, 0);
      boite(0.1, 0.1, 0.12, S.gris, 0.03, by + 0.33, 0);
      cyl(0.012, 0.3, S.acier, 0, by + 0.5, 0);
      boite(0.012, 0.02, 0.14, S.acier, 0, by + 0.66, 0);
      feux(0.16, by + 0.14, 0.12);
      boite(0.17, 0.14, 0.12, S.gris, -0.25, dk(-0.25) + 0.11, 0, 0, 0, -0.1);
      boite(0.17, 0.14, 0.12, S.gris, -0.46, dk(-0.46) + 0.11, 0, 0, 0, -0.1);
    } else if (classe === 'destroyer') {
      canon(0.62, dk(0.62), 1, 1);
      const by = dk(0.2);
      boite(0.3, 0.1, 0.22, S.gris, 0.2, by + 0.05, 0);
      boite(0.18, 0.07, 0.16, S.clair, 0.18, by + 0.135, 0);
      cyl(0.012, 0.25, S.acier, 0.16, by + 0.3, 0);
      feux(0.22, by + 0.1, 0.115);
      boite(0.15, 0.12, 0.11, S.gris, -0.08, dk(-0.08) + 0.1, 0, 0, 0, -0.12);
      boite(0.15, 0.1, 0.11, S.gris, -0.32, dk(-0.32) + 0.09, 0, 0, 0, -0.12);
      boite(0.28, 0.03, 0.15, S.sombre, -0.55, dk(-0.55) + 0.015, 0);
      boite(0.3, 0.01, 0.2, S.clair, -0.78, dk(-0.78) + 0.005, 0);
      canon(-0.62, dk(-0.62) + 0.04, 0.8, -1);
    } else if (classe === 'eclaireur') {
      canon(0.4, dk(0.4), 0.6, 1);
      const by = dk(0.05);
      boite(0.2, 0.07, 0.13, S.gris, 0.05, by + 0.035, 0);
      sph(0.035, S.clair, 0, by + 0.1, 0);
      cyl(0.008, 0.14, S.acier, 0.08, by + 0.14, 0);
      feux(0.1, by + 0.06, 0.07);
      boite(0.1, 0.06, 0.08, S.gris, -0.22, dk(-0.22) + 0.05, 0, 0, 0, -0.1);
      boite(0.2, 0.008, 0.11, S.clair, -0.5, dk(-0.5) + 0.004, 0);
    } else if (classe === 'soutien') {
      const by = dk(0.5);
      boite(0.26, 0.15, 0.22, S.gris, 0.5, by + 0.075, 0);
      boite(0.18, 0.07, 0.16, S.clair, 0.48, by + 0.185, 0);
      cyl(0.012, 0.22, S.acier, 0.46, by + 0.33, 0);
      sph(0.04, S.clair, 0.42, by + 0.28, 0);
      feux(0.55, by + 0.13, 0.115);
      const cols = [0xc0392b, 0x2e86c1, 0xd4ac0d, 0x229954];
      for (let i = 0; i < 8; i++) boite(0.1, 0.06, 0.07, new THREE.MeshStandardMaterial({ color: cols[i % 4], roughness: 0.7, metalness: 0.2 }), -0.1 - (i % 4) * 0.12, dk(-0.1 - (i % 4) * 0.12) + 0.03, -0.07 + Math.floor(i / 4) * 0.14);
      boite(0.22, 0.01, 0.18, S.clair, -0.68, dk(-0.68) + 0.005, 0);
      boite(0.03, 0.2, 0.03, S.acier, 0.2, dk(0.2) + 0.16, 0);
    } else {
      canon(0.6, dk(0.6), 0.9, 1);
      const by = dk(0.15);
      boite(0.24, 0.09, 0.17, S.gris, 0.15, by + 0.045, 0);
      sph(0.05, S.clair, 0.12, by + 0.12, 0);
      cyl(0.01, 0.2, S.acier, 0.2, by + 0.2, 0);
      feux(0.2, by + 0.09, 0.09);
      boite(0.12, 0.1, 0.09, S.gris, -0.15, dk(-0.15) + 0.085, 0, 0, 0, -0.1);
      boite(0.26, 0.01, 0.17, S.clair, -0.68, dk(-0.68) + 0.005, 0);
    }
  }
  g.scale.setScalar(1 / len);
  return racine;
}
