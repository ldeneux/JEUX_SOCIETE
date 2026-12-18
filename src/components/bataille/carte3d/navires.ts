/** Un navire dans la scène : modèle (simplifié puis GLB), sillage, écume de coque, anneaux d'état et barre de vie. */
import * as THREE from 'three';
import type { Classe } from '@/lib/jeux/bataille/parametres';
import { creerVisuelSimple } from './visuel-simple';
import { teinter, type Proto } from './modeles';

function textureDonnees(w: number, h: number, remplir: (x: number, y: number) => number): THREE.DataTexture {
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; data[i] = data[i + 1] = data[i + 2] = 255; data[i + 3] = Math.max(0, Math.min(255, remplir(x, y) * 255)); }
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
let texSillage: THREE.DataTexture | null = null;
let texEcume: THREE.DataTexture | null = null;
const alea = (x: number, y: number) => { const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return s - Math.floor(s); };
function sillage(): THREE.DataTexture {
  if (texSillage) return texSillage;
  const W = 256, H = 64;
  texSillage = textureDonnees(W, H, (x, y) => {
    const yy = (y / (H - 1)) * 2 - 1, u = x / (W - 1);
    const demi = 0.16 + 0.84 * (1 - u), d = Math.abs(yy) / demi;
    if (d >= 1) return 0;
    let a = Math.pow(1 - d, 1.6) * 0.45;
    a += Math.exp(-Math.pow((d - 0.9) / 0.09, 2)) * 0.7;
    a += Math.exp(-(yy * yy) / 0.004) * 0.6 * u;
    return a * Math.pow(u, 1.15) * (0.8 + 0.2 * alea(x, y));
  });
  return texSillage;
}
function ecume(): THREE.DataTexture {
  if (texEcume) return texEcume;
  const W = 256, H = 128;
  texEcume = textureDonnees(W, H, (x, y) => {
    const dx = (x / (W - 1)) * 2 - 1, dy = (y / (H - 1)) * 2 - 1, r = Math.hypot(dx, dy);
    let a = 0;
    if (r > 0.6 && r < 1) a = r < 0.76 ? (r - 0.6) / 0.16 * 0.55 : r < 0.9 ? 0.55 - (r - 0.76) / 0.14 * 0.35 : 0.2 * (1 - r) / 0.1;
    return a * (0.7 + 0.3 * alea(x, y));
  });
  return texEcume;
}

const geoPlan = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const geoAnneau = new THREE.RingGeometry(0.97, 1, 64).rotateX(-Math.PI / 2);
const geoDisque = new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2);
const matSillage = new THREE.MeshBasicMaterial({ map: null as THREE.Texture | null, transparent: true, opacity: 0.85, depthWrite: false });
const matEcume = new THREE.MeshBasicMaterial({ map: null as THREE.Texture | null, transparent: true, opacity: 0.8, depthWrite: false });
function matAnneau(couleur: number, opacite: number, additif = false): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({ color: couleur, transparent: true, opacity: opacite, depthWrite: false, side: THREE.DoubleSide, blending: additif ? THREE.AdditiveBlending : THREE.NormalBlending });
}
const MAT = { sel: matAnneau(0xf2b84b, 0.95), surb: matAnneau(0x4cd964, 0.9), surbFond: matAnneau(0x4cd964, 0.18), allie: matAnneau(0x6fe3ff, 0.6), expose: matAnneau(0xff5a4d, 0.8, true) };

export interface EtatNavire { selectionne: boolean; surbrillance: boolean; allie: boolean; expose: boolean; pv: number; enMouvement: boolean }

export class NavireObj {
  readonly grp = new THREE.Group();
  readonly classe: Classe;
  radars: THREE.Object3D[] = [];
  tourelle: THREE.Object3D | null = null;
  aimAng = 0;
  aimJusqua = 0;
  glb = false;
  hauteur = 0.16;
  private readonly vis = new THREE.Group();
  private readonly sillageMesh: THREE.Mesh;
  private readonly ecumeMesh: THREE.Mesh;
  private readonly anneaux: Record<'sel' | 'surb' | 'surbFond' | 'allie' | 'expose', THREE.Mesh>;
  private readonly fond: THREE.Sprite;
  private readonly plein: THREE.Sprite;
  private readonly phase = Math.random() * 6.283;
  private couleur: string;

  constructor(classe: Classe, couleur: string) {
    this.classe = classe;
    this.couleur = couleur;
    matSillage.map = sillage(); matEcume.map = ecume();
    this.grp.add(this.vis);
    this.vis.add(creerVisuelSimple(classe, couleur));

    this.sillageMesh = new THREE.Mesh(geoPlan, matSillage);
    this.sillageMesh.scale.set(2.3, 1, 0.9);
    this.sillageMesh.position.set(-1.6, 0.012, 0);
    this.grp.add(this.sillageMesh);
    this.ecumeMesh = new THREE.Mesh(geoPlan, matEcume);
    this.ecumeMesh.scale.set(1.12, 1, 0.42);
    this.ecumeMesh.position.y = 0.01;
    this.grp.add(this.ecumeMesh);

    const mk = (geo: THREE.BufferGeometry, mat: THREE.Material, rayon: number, y: number) => {
      const m = new THREE.Mesh(geo, mat);
      m.scale.set(rayon, 1, rayon);
      m.position.y = y;
      m.visible = false;
      this.grp.add(m);
      return m;
    };
    this.anneaux = {
      sel: mk(geoAnneau, MAT.sel, 0.78, 0.02), surb: mk(geoAnneau, MAT.surb, 0.85, 0.02), surbFond: mk(geoDisque, MAT.surbFond, 0.85, 0.018),
      allie: mk(geoAnneau, MAT.allie, 0.72, 0.016), expose: mk(geoAnneau, MAT.expose, 0.8, 0.022),
    };

    const spr = (couleur: number, opacite: number) => new THREE.Sprite(new THREE.SpriteMaterial({ color: couleur, transparent: true, opacity: opacite, depthTest: false }));
    this.fond = spr(0x000000, 0.65);
    this.plein = spr(0x4cd964, 1);
    this.fond.renderOrder = 20; this.plein.renderOrder = 21;
    this.fond.scale.set(0.9, 0.06, 1); this.plein.scale.set(0.9, 0.06, 1);
    this.fond.center.set(0, 0.5); this.plein.center.set(0, 0.5);
    this.fond.position.set(-0.45, 0.34, 0); this.plein.position.set(-0.45, 0.34, 0);
    this.grp.add(this.fond, this.plein);
  }

  /** Remplace le modèle simplifié par le GLB (copie du prototype, couleur d'équipe appliquée). */
  appliquerModele(proto: Proto): void {
    if (this.glb) return;
    this.glb = true;
    const inst = proto.clone(true);
    teinter(inst, this.classe, this.couleur);
    while (this.vis.children.length) this.vis.remove(this.vis.children[0]);
    this.vis.add(inst);
    this.radars = [];
    inst.traverse((o) => { if (o.userData.radar) this.radars.push(o); });
    this.tourelle = inst.getObjectByName('turretPivot') ?? null;
    const { largeur, hauteur } = proto.userData;
    this.hauteur = hauteur;
    this.sillageMesh.scale.set(2.3, 1, Math.max(0.5, largeur * 2.6));
    this.ecumeMesh.scale.set(1.12, 1, Math.max(0.3, largeur * 1.9));
    this.fond.position.y = this.plein.position.y = hauteur + 0.08;
    for (const a of Object.values(this.anneaux)) a.scale.z = a.scale.x;
  }

  majEtat(e: EtatNavire): void {
    this.anneaux.sel.visible = e.selectionne;
    this.anneaux.surb.visible = this.anneaux.surbFond.visible = e.surbrillance;
    this.anneaux.allie.visible = e.allie;
    this.anneaux.expose.visible = e.expose;
    this.sillageMesh.visible = e.enMouvement;
    this.plein.scale.x = Math.max(0.001, (0.9 * e.pv) / 100);
    (this.plein.material as THREE.SpriteMaterial).color.set(e.pv > 50 ? 0x4cd964 : e.pv > 25 ? 0xffcc00 : 0xff3b30);
  }

  /** Position, cap et petit roulis ; `temps` en secondes, `dtImage` durée de l'image. */
  placer(x: number, z: number, cap: number, echelle: number, temps: number, dtImage: number): void {
    const g = this.grp;
    g.position.set(x, Math.sin(temps * 1.15 + this.phase) * 0.012 * echelle * 0.5, z);
    g.rotation.order = 'YXZ';
    g.rotation.set(Math.sin(temps * 0.85 + this.phase * 1.7) * 0.03, -cap, Math.sin(temps * 1.3 + this.phase) * 0.022);
    g.scale.setScalar(echelle);
    for (const r of this.radars) r.rotation.y += dtImage * 1.4;
    if (this.tourelle) {
      let cible = 0;
      if (this.aimJusqua > temps) { const a = this.aimAng - cap; cible = -Math.atan2(Math.sin(a), Math.cos(a)); }
      let diff = cible - this.tourelle.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      this.tourelle.rotation.y += Math.max(-dtImage * 1.8, Math.min(dtImage * 1.8, diff));
    }
  }

  /** Visée : la tourelle suit le dernier tir pendant quelques secondes. */
  viser(angle: number, temps: number): void { this.aimAng = angle; this.aimJusqua = temps + 4; }

  dispose(): void {
    this.fond.material.dispose();
    this.plein.material.dispose();
  }
}
