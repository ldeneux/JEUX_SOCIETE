/**
 * Terrain 3D déduit de la GRILLE de la carte (la grille reste la vérité du jeu : la 3D n'est que de l'habillage).
 * Distance à la côte (grille -> champ signé), relief (distance à la côte + vraies chaînes de montagnes + bruit),
 * profondeur de la mer (plateau continental puis grands fonds), couleurs par altitude et détail procédural.
 * Monde : x = colonne (cases), z = ligne (cases), y = hauteur ; la mer est à y = 0.
 */
import * as THREE from 'three';
import type { Carte } from '@/lib/jeux/bataille/carte';
import { CARTES } from '@/lib/jeux/bataille/carte';
import { BBOX_MEDITERRANEE, CHAINES, versCase, type BBox } from './geo';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const sstep = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- bruit de valeur (déterministe)
function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function bruit(x: number, y: number): number {
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const tx = x - x0, ty = y - y0;
  const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
  const a = hash2(x0, y0), b = hash2(x0 + 1, y0), c = hash2(x0, y0 + 1), d = hash2(x0 + 1, y0 + 1);
  return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
}
export function fbm(x: number, y: number): number {
  return (bruit(x, y) * 0.5 + bruit(x * 2.1 + 5.2, y * 2.1 + 1.3) * 0.3 + bruit(x * 4.3 + 9.1, y * 4.3 + 3.7) * 0.2) - 0.5;
}

// ---------------------------------------------------------------- distance à la côte (transformée de distance exacte)
function dtSq(f: Float64Array, n: number, d: Float64Array, v: Int32Array, z: Float64Array): void {
  let k = 0;
  v[0] = 0; z[0] = -1e30; z[1] = 1e30;
  for (let q = 1; q < n; q++) {
    let s: number;
    for (;;) {
      const p = v[k];
      s = (f[q] + q * q - (f[p] + p * p)) / (2 * q - 2 * p);
      if (s <= z[k]) k--; else break;
    }
    k++; v[k] = q; z[k] = s; z[k + 1] = 1e30;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    const dx = q - v[k];
    d[q] = dx * dx + f[v[k]];
  }
}
/** Distance au carré (en cases) de chaque case à la case la plus proche où `cible[i] = 1`. */
export function distanceCarre(cible: Uint8Array, w: number, h: number): Float64Array {
  const INF = 1e9;
  const n = Math.max(w, h) + 1;
  const f = new Float64Array(n), dd = new Float64Array(n), z = new Float64Array(n + 1), v = new Int32Array(n);
  const out = new Float64Array(w * h);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = cible[y * w + x] ? 0 : INF;
    dtSq(f, h, dd, v, z);
    for (let y = 0; y < h; y++) out[y * w + x] = dd[y];
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = out[y * w + x];
    dtSq(f, w, dd, v, z);
    for (let x = 0; x < w; x++) out[y * w + x] = dd[x];
  }
  return out;
}

/** Champ signé en cases : > 0 sur terre (distance à la mer), < 0 en mer (distance à la terre). Hors grille : terre. */
export function champSigne(carte: Carte): Float32Array {
  const { cols: w, rows: h, terre } = carte;
  const mer = new Uint8Array(w * h);
  for (let i = 0; i < mer.length; i++) mer[i] = terre[i] ? 0 : 1;
  const dMer = distanceCarre(mer, w, h);
  const dTerre = distanceCarre(terre, w, h);
  const s = new Float32Array(w * h);
  for (let i = 0; i < s.length; i++) s[i] = terre[i] ? Math.max(0, Math.sqrt(dMer[i]) - 0.5) : -Math.max(0, Math.sqrt(dTerre[i]) - 0.5);
  return s;
}

// ---------------------------------------------------------------- palette (valeurs d'écran)
const MER_STOPS: [number, number[]][] = [[-5.5, [0.02, 0.11, 0.26]], [-2.2, [0.04, 0.36, 0.56]], [-0.6, [0.09, 0.6, 0.7]], [-0.08, [0.24, 0.74, 0.74]]];
const TERRE_STOPS: [number, number[]][] = [[0.0, [0.89, 0.82, 0.58]], [0.45, [0.55, 0.58, 0.3]], [1.4, [0.43, 0.47, 0.24]], [2.6, [0.55, 0.47, 0.33]], [3.8, [0.66, 0.62, 0.55]], [5.6, [0.86, 0.85, 0.83]]];
const STOPS = [...MER_STOPS, ...TERRE_STOPS];
export function couleurAltitude(v: number, out: number[]): void {
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [va, ca] = STOPS[i], [vb, cb] = STOPS[i + 1];
    if (v <= vb || i === STOPS.length - 2) {
      const t = clamp((v - va) / (vb - va), 0, 1);
      out[0] = ca[0] + (cb[0] - ca[0]) * t; out[1] = ca[1] + (cb[1] - ca[1]) * t; out[2] = ca[2] + (cb[2] - ca[2]) * t;
      return;
    }
  }
}

// ---------------------------------------------------------------- relief
export interface Relief {
  carte: Carte;
  /** Valeur du champ de relief en (x, z) : > 0 terre (0,08 à 5,5), < 0 mer (-0,05 à -5,4). */
  valeur(x: number, z: number): number;
  /** Hauteur géométrique (unités du monde) en (x, z). */
  hauteur(x: number, z: number): number;
  /** Vrai si (x, z) est sur terre. */
  estTerre(x: number, z: number): boolean;
}

interface ChaineCases { pts: [number, number][]; amp: number; hw: number; minx: number; maxx: number; minz: number; maxz: number }

function distSegment(px: number, pz: number, x1: number, z1: number, x2: number, z2: number): number {
  const dx = x2 - x1, dz = z2 - z1;
  const l2 = dx * dx + dz * dz;
  const t = l2 === 0 ? 0 : clamp(((px - x1) * dx + (pz - z1) * dz) / l2, 0, 1);
  return Math.hypot(px - (x1 + t * dx), pz - (z1 + t * dz));
}

export function creerRelief(carte: Carte, bbox: BBox = (CARTES[carte.id]?.bbox ?? BBOX_MEDITERRANEE)): Relief {
  const { cols, rows } = carte;
  const sdf = champSigne(carte);
  const echelle = ((bbox.lon1 - bbox.lon0) / cols + (bbox.lat1 - bbox.lat0) / rows) / 2; // degrés par case
  const chaines: ChaineCases[] = CHAINES.map((c) => {
    const pts = c.pts.map(([lo, la]) => { const p = versCase(bbox, carte, lo, la); return [p.x, p.y] as [number, number]; });
    const hw = Math.max(0.6, c.hw / echelle);
    const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
    return { pts, amp: c.amp, hw, minx: Math.min(...xs) - 3.2 * hw, maxx: Math.max(...xs) + 3.2 * hw, minz: Math.min(...zs) - 3.2 * hw, maxz: Math.max(...zs) + 3.2 * hw };
  });

  const sdfEn = (x: number, z: number): number => {
    if (x < 0 || z < 0 || x > cols || z > rows) return 1.5; // hors grille = terre (comme `estTerre`)
    const gx = clamp(x - 0.5, 0, cols - 1.001), gz = clamp(z - 0.5, 0, rows - 1.001);
    const x0 = Math.floor(gx), z0 = Math.floor(gz), tx = gx - x0, tz = gz - z0;
    const a = sdf[z0 * cols + x0], b = sdf[z0 * cols + x0 + 1], c = sdf[(z0 + 1) * cols + x0], d = sdf[(z0 + 1) * cols + x0 + 1];
    return (a + (b - a) * tx) * (1 - tz) + (c + (d - c) * tx) * tz;
  };

  const valeur = (x: number, z: number): number => {
    const s = sdfEn(x, z);
    const nn = fbm(x * 0.11, z * 0.11);
    if (s >= 0) {
      let v = 0.08 + 1.4 * (1 - Math.exp(-s / 5));
      let m = 0;
      for (const c of chaines) {
        if (x < c.minx || x > c.maxx || z < c.minz || z > c.maxz) continue;
        let dmin = 1e9;
        for (let i = 0; i < c.pts.length - 1; i++) dmin = Math.min(dmin, distSegment(x, z, c.pts[i][0], c.pts[i][1], c.pts[i + 1][0], c.pts[i + 1][1]));
        if (c.pts.length === 1) dmin = Math.hypot(x - c.pts[0][0], z - c.pts[0][1]);
        const q = dmin / c.hw;
        m += c.amp * Math.exp(-q * q);
      }
      v += m * sstep(0, 0.8, s);
      v += nn * 0.45 * Math.min(1, s / 3);
      return clamp(v, 0.03, 5.5);
    }
    const off = -s;
    let prof = 0.07 + 0.55 * Math.pow(Math.min(off / 1.0, 1), 0.85) + 4.6 * sstep(1.0, 5.5, off);
    prof += nn * 0.35 * Math.min(1, off / 2);
    return -clamp(prof, 0.05, 5.4);
  };
  const hauteur = (x: number, z: number): number => {
    const v = valeur(x, z);
    return v > 0 ? Math.min(v * 1.35, 7.5) : Math.max(v * 0.12, -1.1);
  };
  const estTerre = (x: number, z: number): boolean => sdfEn(x, z) >= 0;
  return { carte, valeur, hauteur, estTerre };
}

// ---------------------------------------------------------------- texture de détail (sans canvas : utilisable aussi côté tests)
export function creerTextureDetail(): THREE.DataTexture {
  const S = 128;
  const data = new Uint8Array(S * S * 4);
  const tuile = (x: number, y: number, g: number, graine: number) => {
    const fx = (x / S) * g, fy = (y / S) * g;
    const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const h = (i: number, j: number) => hash2((((i % g) + g) % g) + graine, (((j % g) + g) % g) + graine * 1.7);
    const a = h(x0, y0), b = h(x0 + 1, y0), c = h(x0, y0 + 1), d = h(x0 + 1, y0 + 1);
    return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
  };
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const fin = tuile(x, y, 16, 1) * 0.55 + tuile(x, y, 32, 2) * 0.3 + tuile(x, y, 64, 3) * 0.15;
      const tache = tuile(x, y, 4, 4) * 0.6 + tuile(x, y, 8, 5) * 0.4;
      const fissure = 1 - Math.abs(2 * tuile(x, y, 8, 6) - 1);
      const i = (y * S + x) * 4;
      data[i] = Math.min(255, fin * 255 * 1.1); data[i + 1] = tache * 255; data[i + 2] = fissure * 255; data[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

// ---------------------------------------------------------------- maillage
export interface Terrain {
  mesh: THREE.Mesh;
  /** Texture de profondeur pour le shader d'eau : R = octet haut, G = octet bas du champ (16 bits). */
  champTexture: THREE.DataTexture;
  dispose(): void;
}

export function construireTerrain(relief: Relief, sousEchantillonnage: number): Terrain {
  const { cols, rows } = relief.carte;
  const segX = Math.round(cols * sousEchantillonnage), segZ = Math.round(rows * sousEchantillonnage);
  const geo = new THREE.PlaneGeometry(cols, rows, segX, segZ);
  geo.rotateX(-Math.PI / 2);
  geo.translate(cols / 2, 0, rows / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const couleurs = new Float32Array(pos.count * 3);
  const c = [0, 0, 0];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const v = relief.valeur(x, z);
    pos.setY(i, v > 0 ? Math.min(v * 1.35, 7.5) : Math.max(v * 0.12, -1.1));
    couleurAltitude(v, c);
    couleurs[i * 3] = c[0]; couleurs[i * 3 + 1] = c[1]; couleurs[i * 3 + 2] = c[2];
  }
  geo.setAttribute('color', new THREE.BufferAttribute(couleurs, 3));
  geo.computeVertexNormals();

  const detail = creerTextureDetail();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.05 });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uDetail = { value: detail };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;\nvarying vec3 vWN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvWN = normalize(mat3(modelMatrix) * objectNormal);');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uDetail;\nvarying vec3 vWP;\nvarying vec3 vWN;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec3 dn = texture2D(uDetail, vWP.xz * 0.09).rgb;
          vec3 dn2 = texture2D(uDetail, vWP.xz * 0.027 + 0.37).rgb;
          float land = smoothstep(-0.02, 0.08, vWP.y);
          float slope = 1.0 - clamp(vWN.y, 0.0, 1.0);
          float lum = 0.78 + 0.44 * (0.55 * dn.r + 0.45 * dn2.g);
          diffuseColor.rgb *= mix(1.0, lum, land);
          float rockMix = smoothstep(0.22, 0.5, slope + (dn.b - 0.5) * 0.18) * land;
          vec3 rockCol = vec3(0.34, 0.31, 0.28) * (0.7 + 0.6 * dn.r);
          diffuseColor.rgb = mix(diffuseColor.rgb, rockCol, rockMix * 0.85);
          diffuseColor.rgb *= mix(1.0, 0.88 + 0.24 * dn2.g, (1.0 - land) * 0.7);
        }`);
  };
  mat.customProgramCacheKey = () => 'bn-terrain-v1';
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;

  // texture de profondeur (2 texels par case)
  const W = cols * 2, H = rows * 2;
  const buf = new Uint8Array(W * H * 4);
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const v = relief.valeur(((i + 0.5) / W) * cols, ((j + 0.5) / H) * rows);
      const q = Math.round(clamp((v + 8) / 16, 0, 1) * 65535);
      const k = (j * W + i) * 4;
      buf[k] = q >> 8; buf[k + 1] = q & 255; buf[k + 2] = 0; buf[k + 3] = 255;
    }
  }
  const champTexture = new THREE.DataTexture(buf, W, H, THREE.RGBAFormat);
  champTexture.magFilter = champTexture.minFilter = THREE.LinearFilter;
  champTexture.generateMipmaps = false;
  champTexture.needsUpdate = true;

  return { mesh, champTexture, dispose: () => { geo.dispose(); mat.dispose(); detail.dispose(); champTexture.dispose(); } };
}
