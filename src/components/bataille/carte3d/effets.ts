/** Effets : fumée, feu, éclaboussures et écume (particules calculées de façon analytique), explosions et torpilles. */
import * as THREE from 'three';

const VERT = /* glsl */ `
  attribute float aAge; attribute float aSize; attribute float aSeed;
  uniform float uScale;
  varying float vAge; varying float vSeed;
  void main() {
    vAge = aAge; vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(aSize * uScale / max(-mv.z, 0.1), 160.0);
  }`;
const FUMEE = /* glsl */ `
  uniform float uLight; varying float vAge; varying float vSeed;
  void main() {
    vec2 c = gl_PointCoord - 0.5; float r = length(c) * 2.0;
    float n = fract(sin(dot(gl_PointCoord * 37.0 + vSeed * 13.7, vec2(12.9898, 78.233))) * 43758.5453);
    float soft = 1.0 - smoothstep(0.35, 1.0, r + (n - 0.5) * 0.16);
    float a = soft * smoothstep(0.0, 0.06, vAge) * pow(1.0 - vAge, 1.2) * 0.62;
    vec3 col = mix(vec3(0.05), vec3(0.50, 0.52, 0.55), smoothstep(0.0, 0.55, vAge)) * uLight;
    gl_FragColor = vec4(col, a);
  }`;
const FEU = /* glsl */ `
  uniform float uBoost; varying float vAge; varying float vSeed;
  void main() {
    vec2 c = gl_PointCoord - 0.5; float r = length(c) * 2.0;
    float soft = pow(1.0 - smoothstep(0.0, 1.0, r), 1.6);
    float a = soft * (1.0 - vAge) * smoothstep(0.0, 0.05, vAge);
    vec3 col = mix(vec3(1.0, 0.82, 0.35), vec3(1.0, 0.22, 0.05), vAge) * uBoost;
    gl_FragColor = vec4(col, a);
  }`;
const EAU = /* glsl */ `
  uniform float uLight; varying float vAge; varying float vSeed;
  void main() {
    vec2 c = gl_PointCoord - 0.5; float r = length(c) * 2.0;
    float soft = 1.0 - smoothstep(0.45, 1.0, r);
    float a = soft * smoothstep(0.0, 0.04, vAge) * pow(1.0 - vAge, 0.8) * 0.85;
    gl_FragColor = vec4(vec3(0.9, 0.96, 1.0) * max(uLight, 0.4), a);
  }`;
const ECUME = /* glsl */ `
  uniform float uLight; varying float vAge; varying float vSeed;
  void main() {
    vec2 c = gl_PointCoord - 0.5; float r = length(c) * 2.0;
    float n = fract(sin(dot(gl_PointCoord * 29.0 + vSeed * 7.3, vec2(12.9898, 78.233))) * 43758.5453);
    float soft = 1.0 - smoothstep(0.3, 1.0, r + (n - 0.5) * 0.35);
    float a = soft * smoothstep(0.0, 0.1, vAge) * pow(1.0 - vAge, 1.3) * 0.32;
    gl_FragColor = vec4(vec3(0.92, 0.97, 1.0) * max(uLight, 0.35), a);
  }`;

class Pool {
  readonly pts: THREE.Points;
  private head = 0;
  private readonly pos: Float32Array; private readonly age: Float32Array; private readonly size: Float32Array; private readonly seed: Float32Array;
  private readonly p0: Float32Array; private readonly vel: Float32Array;
  private readonly born: Float32Array; private readonly life: Float32Array; private readonly s0: Float32Array; private readonly grow: Float32Array;
  constructor(private readonly max: number, frag: string, additif: boolean, uniformes: Record<string, THREE.IUniform>, private readonly demiAcc: [number, number, number]) {
    this.pos = new Float32Array(max * 3); this.age = new Float32Array(max).fill(1); this.size = new Float32Array(max); this.seed = new Float32Array(max);
    this.p0 = new Float32Array(max * 3); this.vel = new Float32Array(max * 3);
    this.born = new Float32Array(max); this.life = new Float32Array(max); this.s0 = new Float32Array(max); this.grow = new Float32Array(max);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aAge', new THREE.BufferAttribute(this.age, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(this.seed, 1));
    this.pts = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: uniformes, vertexShader: VERT, fragmentShader: frag, transparent: true, depthWrite: false, blending: additif ? THREE.AdditiveBlending : THREE.NormalBlending }));
    this.pts.frustumCulled = false;
    this.pts.renderOrder = 2;
  }
  emettre(t: number, x: number, y: number, z: number, vx: number, vy: number, vz: number, vie: number, taille: number, croissance: number): void {
    const i = this.head; this.head = (this.head + 1) % this.max;
    this.p0[i * 3] = x; this.p0[i * 3 + 1] = y; this.p0[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.born[i] = t; this.life[i] = vie; this.s0[i] = taille; this.grow[i] = croissance; this.seed[i] = Math.random() * 10;
    (this.pts.geometry.attributes.aSeed as THREE.BufferAttribute).needsUpdate = true;
  }
  maj(t: number): void {
    for (let i = 0; i < this.max; i++) {
      const L = this.life[i];
      if (L <= 0) continue;
      const dt = t - this.born[i], a = dt / L;
      if (a >= 1 || a < 0) { this.life[i] = 0; this.age[i] = 1; this.size[i] = 0; continue; }
      this.pos[i * 3] = this.p0[i * 3] + this.vel[i * 3] * dt + this.demiAcc[0] * dt * dt;
      this.pos[i * 3 + 1] = this.p0[i * 3 + 1] + this.vel[i * 3 + 1] * dt + this.demiAcc[1] * dt * dt;
      this.pos[i * 3 + 2] = this.p0[i * 3 + 2] + this.vel[i * 3 + 2] * dt + this.demiAcc[2] * dt * dt;
      this.age[i] = a; this.size[i] = this.s0[i] * (1 + this.grow[i] * a);
    }
    const g = this.pts.geometry.attributes;
    (g.position as THREE.BufferAttribute).needsUpdate = true; (g.aAge as THREE.BufferAttribute).needsUpdate = true; (g.aSize as THREE.BufferAttribute).needsUpdate = true;
  }
  vider(): void { this.life.fill(0); this.age.fill(1); this.size.fill(0); }
  dispose(): void { this.pts.geometry.dispose(); (this.pts.material as THREE.Material).dispose(); }
}

const rnd = (k: number) => (Math.random() - 0.5) * k;
const geoAnneauExp = new THREE.RingGeometry(0.62, 1, 40).rotateX(-Math.PI / 2);
const geoBoule = new THREE.SphereGeometry(1, 16, 12);

interface Explosion { boule: THREE.Mesh; anneau: THREE.Mesh; t0: number; s: number; eau: boolean }

export class Effets {
  readonly groupe = new THREE.Group();
  private readonly u = { uLight: { value: 1 }, uBoost: { value: 1 }, uScale: { value: 800 } };
  private readonly fumee = new Pool(1200, FUMEE, false, this.u, [0.025, -0.0075, 0.01]);
  private readonly feu = new Pool(400, FEU, true, this.u, [0, 0, 0]);
  private readonly eau = new Pool(500, EAU, false, this.u, [0, -2.25, 0]);
  private readonly ecume = new Pool(1200, ECUME, false, this.u, [0, 0, 0]);
  private explosions: Explosion[] = [];

  constructor() { this.groupe.add(this.fumee.pts, this.feu.pts, this.eau.pts, this.ecume.pts); }

  majEchelle(hauteurPx: number, fov: number): void { this.u.uScale.value = hauteurPx / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2)); }

  fumeeNavire(t: number, x: number, y: number, z: number, taille: number, vie: number): void { this.fumee.emettre(t, x + rnd(0.3), y, z + rnd(0.3), rnd(0.12), 0.38 + Math.random() * 0.2, rnd(0.12), vie * (0.8 + Math.random() * 0.4), taille, 3.2); }
  feuNavire(t: number, x: number, y: number, z: number, taille: number): void { this.feu.emettre(t, x + rnd(0.4), y, z + rnd(0.4), rnd(0.1), 0.5 + Math.random() * 0.35, rnd(0.1), 0.55 + Math.random() * 0.35, taille, -0.4); }
  ecumeSillage(t: number, x: number, z: number, taille: number): void { this.ecume.emettre(t, x + rnd(taille * 0.3), 0.06, z + rnd(taille * 0.3), rnd(0.08), 0, rnd(0.08), 4 + Math.random() * 1.5, taille * 0.5, 1.8); }
  bulle(t: number, x: number, z: number): void { this.ecume.emettre(t, x + rnd(0.2), 0.05, z + rnd(0.2), 0, 0, 0, 2.2 + Math.random(), 0.5, 1.2); }
  jetEtrave(t: number, x: number, z: number, taille: number): void { this.eau.emettre(t, x + rnd(0.2), 0.1, z + rnd(0.2), rnd(0.2), 0.8 + Math.random() * 0.6, rnd(0.2), 0.5 + Math.random() * 0.3, taille, 0.4); }

  /** Éclaboussure d'une torpille qui tombe à l'eau (tir manqué). */
  eclaboussure(t: number, x: number, z: number, echelle: number): void {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * 6.283, sp = Math.random() * 0.5 * echelle, haut = i < 8;
      this.eau.emettre(t, x + Math.cos(a) * 0.1, 0.1, z + Math.sin(a) * 0.1, Math.cos(a) * sp * (haut ? 0.25 : 1), (haut ? 3 : 1.6) * (0.75 + Math.random() * 0.5) * (0.7 + 0.3 * echelle), Math.sin(a) * sp * (haut ? 0.25 : 1), 0.9 + Math.random() * 0.7, (haut ? 0.34 : 0.2) * echelle * 1.6, 0.5);
    }
    this.anneauExp(t, x, z, echelle * 1.4, 0xe6f6ff, true);
  }
  /** Explosion sur un navire touché. */
  explosion(t: number, x: number, z: number, echelle: number): void {
    for (let i = 0; i < 6; i++) this.fumee.emettre(t, x + rnd(0.8), 0.5, z + rnd(0.8), rnd(0.2), 0.4 + Math.random() * 0.2, rnd(0.2), 3.5 + Math.random(), 0.9 * echelle, 3.2);
    for (let i = 0; i < 8; i++) this.feu.emettre(t, x + rnd(0.6), 0.4, z + rnd(0.6), rnd(0.3), 0.5 + Math.random() * 0.4, rnd(0.3), 0.6 + Math.random() * 0.4, 0.9 * echelle, -0.4);
    this.anneauExp(t, x, z, echelle * 1.5, 0xffb347, false);
  }
  private anneauExp(t: number, x: number, z: number, s: number, couleur: number, eau: boolean): void {
    const boule = new THREE.Mesh(geoBoule, new THREE.MeshBasicMaterial({ color: couleur, transparent: true, opacity: eau ? 0 : 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
    boule.position.set(x, 0.6, z);
    const anneau = new THREE.Mesh(geoAnneauExp, new THREE.MeshBasicMaterial({ color: couleur, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    anneau.position.set(x, 0.1, z);
    this.groupe.add(boule, anneau);
    this.explosions.push({ boule, anneau, t0: t, s, eau });
  }

  maj(t: number): void {
    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const e = this.explosions[i];
      const k = (t - e.t0) / 0.8;
      if (k >= 1) { this.groupe.remove(e.boule, e.anneau); (e.boule.material as THREE.Material).dispose(); (e.anneau.material as THREE.Material).dispose(); this.explosions.splice(i, 1); continue; }
      e.boule.scale.setScalar(e.s * (0.3 + k * 1.6));
      (e.boule.material as THREE.MeshBasicMaterial).opacity = e.eau ? 0 : 0.9 * Math.pow(1 - k, 1.4);
      e.anneau.scale.setScalar(e.s * (0.5 + k * 3.8));
      (e.anneau.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - k);
    }
    this.fumee.maj(t); this.feu.maj(t); this.eau.maj(t); this.ecume.maj(t);
  }
  vider(): void {
    [this.fumee, this.feu, this.eau, this.ecume].forEach((p) => p.vider());
    for (const e of this.explosions) { this.groupe.remove(e.boule, e.anneau); (e.boule.material as THREE.Material).dispose(); (e.anneau.material as THREE.Material).dispose(); }
    this.explosions = [];
  }
  dispose(): void { this.vider(); [this.fumee, this.feu, this.eau, this.ecume].forEach((p) => p.dispose()); }
}
