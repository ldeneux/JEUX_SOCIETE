/**
 * Scène 3D de la Bataille navale : même contrat de données que la carte 2D (navires, torpilles, joueurs, dt…).
 * La grille du jeu reste la vérité ; la 3D n'est qu'un habillage (terrain, mer, navires GLB, effets, noms).
 * Monde : x = colonne, z = ligne (en cases), y = hauteur, mer à y = 0.
 */
import * as THREE from 'three';
import { obtenirCarte, CARTES, type Carte } from '@/lib/jeux/bataille/carte';
import { COULEURS, type Classe } from '@/lib/jeux/bataille/parametres';
import type { JoueurVue, NavireVue, TorpilleVue } from '@/lib/jeux/bataille/vues';
import { LONGUEUR } from '../silhouettes';
import { posNavire, posTorpille } from '../horloge';
import { creerRelief, construireTerrain, type Relief, type Terrain } from './terrain';
import { creerCielEtEau, type CielEau } from './eau';
import { Effets } from './effets';
import { NavireObj } from './navires';
import { chargerModele, MODELES_GLB } from './modeles';
import { BBOX_MEDITERRANEE, MERS, VILLES, versCase } from './geo';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export interface OptionsScene {
  qualite: 'haute' | 'basse';
  /** Conteneur des noms de villes et de mers (facultatif). */
  etiquettes?: HTMLElement | null;
  classes?: { ville: string; villeMajeure: string; mer: string };
}

export interface EtatScene {
  navires: NavireVue[];
  torpilles: TorpilleVue[];
  joueurs: JoueurVue[];
  /** Secondes depuis la dernière diffusion. */
  dt: number;
  selection?: string | null;
  zone?: { rayon: number; mode: 'bouge' | 'tir' } | null;
  cible?: { x: number; y: number } | null;
  surbrillance?: string[];
}

interface Etiquette { el: HTMLElement; x: number; z: number; type: 'ville' | 'majeure' | 'mer' }
interface Chrono { fumee: number; feu: number; ecume: number; jet: number }
interface Torp { groupe: THREE.Group; x: number; z: number; bulles: number }

export class Scene3D {
  readonly carte: Carte;
  readonly relief: Relief;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(40, 2, 0.5, 1500);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly terrain: Terrain;
  private readonly cielEau: CielEau;
  private readonly effets = new Effets();
  private readonly soleil: THREE.DirectionalLight;
  private readonly ombres: boolean;
  private readonly navires = new Map<string, NavireObj>();
  private readonly chronos = new Map<string, Chrono>();
  private readonly torps = new Map<string, Torp>();
  private readonly groupeNavires = new THREE.Group();
  private readonly zoneAnneau: THREE.Mesh;
  private readonly zoneDisque: THREE.Mesh;
  private readonly visee: THREE.Line;
  private readonly marqueur: THREE.Group;
  private etiquettes: Etiquette[] = [];
  private etat: EtatScene = { navires: [], torpilles: [], joueurs: [], dt: 0 };
  private tEtat = 0;
  private tPrecedent = 0;
  private raf = 0;
  private largeur = 800;
  private hauteurPx = 400;
  private marqueurOk = false;
  // caméra orbitale
  private cx: number; private cz: number; private dist = 120; private yaw = 0; private pitch = (54 * Math.PI) / 180;
  private distTout = 120;
  /** Mode « télé » (console) : la caméra dérive lentement autour de la carte. */
  cinema = false;

  constructor(canvas: HTMLCanvasElement, carteId: string, private readonly opts: OptionsScene) {
    THREE.ColorManagement.enabled = false; // pipeline « couleurs d'écran » (palette réglée à l'œil)
    this.carte = obtenirCarte(carteId);
    this.relief = creerRelief(this.carte);
    this.ombres = opts.qualite === 'haute';

    const r = new THREE.WebGLRenderer({ canvas, antialias: opts.qualite === 'haute', powerPreference: 'high-performance' });
    r.outputColorSpace = THREE.LinearSRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1;
    r.setClearColor(0x0a1824, 1);
    if (this.ombres) { r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; }
    this.renderer = r;

    // éclairage : les intensités sont multipliées par π par rapport aux anciens réglages (lumières physiques de three récent)
    this.scene.add(new THREE.HemisphereLight(0xd8eeff, 0x2f4036, 0.95 * Math.PI));
    this.soleil = new THREE.DirectionalLight(0xfff2d9, 1.15 * Math.PI);
    this.soleil.position.set(-62, 55, -56).add(new THREE.Vector3(this.carte.cols / 2, 0, this.carte.rows / 2));
    this.soleil.target.position.set(this.carte.cols / 2, 0, this.carte.rows / 2);
    this.scene.add(this.soleil, this.soleil.target);
    if (this.ombres) {
      this.soleil.castShadow = true;
      this.soleil.shadow.mapSize.set(2048, 2048);
      this.soleil.shadow.camera.near = 10; this.soleil.shadow.camera.far = 400;
      this.soleil.shadow.bias = -0.0004; this.soleil.shadow.normalBias = 0.03;
    }

    this.terrain = construireTerrain(this.relief, opts.qualite === 'haute' ? 3 : 2);
    this.scene.add(this.terrain.mesh);
    this.cielEau = creerCielEtEau(this.carte.cols, this.carte.rows, this.terrain.champTexture);
    this.scene.add(this.cielEau.ciel, this.cielEau.eau);
    this.scene.fog = this.cielEau.brouillard;
    this.scene.background = null;
    if (this.ombres) {
      const catcher = new THREE.Mesh(new THREE.PlaneGeometry(this.carte.cols + 60, this.carte.rows + 60).rotateX(-Math.PI / 2).translate(this.carte.cols / 2, 0.03, this.carte.rows / 2), new THREE.ShadowMaterial({ opacity: 0.35, transparent: true, depthWrite: false }));
      catcher.receiveShadow = true;
      catcher.renderOrder = -0.5;
      this.scene.add(catcher);
    }
    this.scene.add(this.groupeNavires, this.effets.groupe);

    // marques de jeu : portée, visée, cible
    const matZone = new THREE.MeshBasicMaterial({ color: 0x6fe3ff, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
    this.zoneAnneau = new THREE.Mesh(new THREE.RingGeometry(0.985, 1, 96).rotateX(-Math.PI / 2), matZone);
    this.zoneDisque = new THREE.Mesh(new THREE.CircleGeometry(1, 96).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x6fe3ff, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide }));
    this.zoneAnneau.position.y = this.zoneDisque.position.y = 0.08;
    this.zoneAnneau.visible = this.zoneDisque.visible = false;
    this.visee = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0xff6b5e, transparent: true, opacity: 0.9 }));
    this.visee.visible = false;
    this.marqueur = new THREE.Group();
    this.marqueur.add(new THREE.Mesh(new THREE.RingGeometry(0.7, 1, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff6b5e, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide })));
    this.marqueur.add(new THREE.Mesh(new THREE.CircleGeometry(0.22, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff6b5e, depthWrite: false, side: THREE.DoubleSide })));
    this.marqueur.visible = false;
    this.marqueur.position.y = 0.1;
    this.scene.add(this.zoneAnneau, this.zoneDisque, this.visee, this.marqueur);

    this.cx = this.carte.cols / 2;
    this.cz = this.carte.rows / 2;
    this.construireEtiquettes(carteId);
    this.redimensionner(canvas.clientWidth || 800, canvas.clientHeight || 400, 1);
    this.tout();
    // modèles GLB : chargés une fois ; les navires déjà affichés passent du modèle simplifié au GLB
    for (const c of Object.keys(MODELES_GLB) as Classe[]) {
      void chargerModele(c).then((proto) => { if (proto) this.navires.forEach((n) => { if (n.classe === c) n.appliquerModele(proto); }); });
    }
  }

  // ---------------------------------------------------------------- données
  maj(e: EtatScene): void {
    this.etat = e;
    this.tEtat = performance.now() / 1000;
  }

  // ---------------------------------------------------------------- caméra
  private echelleNavires(): number { return clamp(this.dist / 70, 0.9, 3); }
  private appliquerCamera(): void {
    const cp = Math.cos(this.pitch);
    this.camera.position.set(this.cx + Math.sin(this.yaw) * cp * this.dist, Math.sin(this.pitch) * this.dist, this.cz + Math.cos(this.yaw) * cp * this.dist);
    this.camera.lookAt(this.cx, 0, this.cz);
  }
  redimensionner(w: number, h: number, dpr: number): void {
    this.largeur = Math.max(1, w); this.hauteurPx = Math.max(1, h);
    this.renderer.setPixelRatio(Math.min(dpr, this.opts.qualite === 'haute' ? 2 : 1.5));
    this.renderer.setSize(this.largeur, this.hauteurPx, false);
    this.camera.aspect = this.largeur / this.hauteurPx;
    this.camera.updateProjectionMatrix();
    const tanF = Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2);
    this.distTout = clamp(Math.max((this.carte.cols * 0.56) / (tanF * this.camera.aspect), (this.carte.rows * 0.7) / (tanF * Math.sin(this.pitch) + 0.001)), 30, 260);
  }
  tout(): void { this.cx = this.carte.cols / 2; this.cz = this.carte.rows / 2; this.dist = this.distTout; this.yaw = 0; }
  zoomer(k: number): void { this.dist = clamp(this.dist * k, 14, 260); }
  tourner(da: number): void { this.yaw += da; }
  incliner(dp: number): void { this.pitch = clamp(this.pitch + dp, (28 * Math.PI) / 180, (88 * Math.PI) / 180); }
  /** Bascule entre vue inclinée et vue de dessus. */
  basculerInclinaison(): void { this.pitch = this.pitch > (75 * Math.PI) / 180 ? (54 * Math.PI) / 180 : (88 * Math.PI) / 180; }
  cadrer(x: number, y: number, zoom: number): void { this.cx = clamp(x, 0, this.carte.cols); this.cz = clamp(y, 0, this.carte.rows); this.dist = clamp(this.distTout / Math.max(0.5, zoom), 14, 260); }
  /** Glisser le contenu de (dx, dy) pixels : la cible de la caméra se déplace à l'opposé (sol : droite = (cos, -sin), avant = (-sin, -cos)). */
  deplacerPixels(dx: number, dy: number): void {
    const u = (2 * this.dist * Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2)) / this.hauteurPx;
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    const k = 1 / Math.max(0.35, Math.sin(this.pitch));
    this.cx = clamp(this.cx - cy * dx * u - sy * dy * u * k, -10, this.carte.cols + 10);
    this.cz = clamp(this.cz + sy * dx * u - cy * dy * u * k, -10, this.carte.rows + 10);
  }

  /** Point de la carte (en cases) sous un pixel du canevas, et navire le plus proche s'il est assez près. */
  pick(px: number, py: number): { x: number; y: number; navire: string | null } {
    const ndc = new THREE.Vector2((px / this.largeur) * 2 - 1, -(py / this.hauteurPx) * 2 + 1);
    this.appliquerCamera();
    this.camera.updateMatrixWorld(true);
    const rc = new THREE.Raycaster();
    rc.setFromCamera(ndc, this.camera);
    const plan = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const p = new THREE.Vector3();
    // Rayon qui ne touche pas la mer (ciel) : on vise le centre de la vue, sans navire.
    if (!rc.ray.intersectPlane(plan, p)) return { x: clamp(this.cx, 0, this.carte.cols), y: clamp(this.cz, 0, this.carte.rows), navire: null };
    const x = clamp(p.x, 0, this.carte.cols), y = clamp(p.z, 0, this.carte.rows);
    const seuil = Math.max(2.4, LONGUEUR.fregate * this.echelleNavires() * 0.55);
    let meilleur: string | null = null, md = seuil;
    const dtEff = this.dtEffectif(performance.now() / 1000);
    for (const n of this.etat.navires) {
      const q = posNavire(n, dtEff);
      const d = Math.hypot(q.x - p.x, q.y - p.z); // distance au point réel (non ramené à la carte)
      if (d < md) { md = d; meilleur = n.id; }
    }
    return { x, y, navire: meilleur };
  }

  // ---------------------------------------------------------------- noms
  private construireEtiquettes(carteId: string): void {
    const hote = this.opts.etiquettes;
    if (!hote || typeof document === 'undefined') return;
    const bbox = CARTES[carteId]?.bbox ?? BBOX_MEDITERRANEE;
    if (carteId !== 'mediterranee') return;
    const cl = this.opts.classes;
    const ajout = (nom: string, lon: number, lat: number, type: Etiquette['type']) => {
      const p = versCase(bbox, this.carte, lon, lat);
      if (p.x < 0 || p.y < 0 || p.x > this.carte.cols || p.y > this.carte.rows) return;
      const el = document.createElement('div');
      el.className = type === 'mer' ? (cl?.mer ?? '') : type === 'majeure' ? (cl?.villeMajeure ?? '') : (cl?.ville ?? '');
      el.textContent = nom;
      el.style.display = 'none';
      hote.appendChild(el);
      this.etiquettes.push({ el, x: p.x, z: p.y, type });
    };
    for (const [nom, lon, lat, maj] of VILLES) ajout(nom, lon, lat, maj ? 'majeure' : 'ville');
    for (const [nom, lon, lat] of MERS) ajout(nom, lon, lat, 'mer');
  }
  private majEtiquettes(): void {
    const v = new THREE.Vector3();
    for (const e of this.etiquettes) {
      const y = e.type === 'mer' ? 0.2 : Math.max(0.4, this.relief.hauteur(e.x, e.z)) + 0.9;
      v.set(e.x, y, e.z);
      const d = this.camera.position.distanceTo(v);
      v.project(this.camera);
      let vis = v.z > -1 && v.z < 1 && Math.abs(v.x) < 1.04 && Math.abs(v.y) < 1.04;
      let op = 1;
      if (e.type === 'mer') { if (d < 40 || d > 320) vis = false; op = clamp((d - 40) / 25, 0, 1) * 0.9; }
      else { const lim = e.type === 'majeure' ? 190 : 85; if (d > lim) vis = false; op = clamp((lim - d) / 25, 0, 1); }
      e.el.style.display = vis ? 'block' : 'none';
      if (vis) {
        e.el.style.opacity = op.toFixed(2);
        e.el.style.transform = `translate(${((v.x * 0.5 + 0.5) * this.largeur).toFixed(1)}px,${((-v.y * 0.5 + 0.5) * this.hauteurPx).toFixed(1)}px) translate(-50%,-120%)`;
      }
    }
  }

  // ---------------------------------------------------------------- boucle
  demarrer(): void {
    if (this.raf) return;
    const boucle = (ms: number) => { this.raf = requestAnimationFrame(boucle); this.rendre(ms / 1000); };
    this.raf = requestAnimationFrame(boucle);
  }
  arreter(): void { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }

  private dtEffectif(t: number): number { return Math.min(15, this.etat.dt + Math.max(0, t - this.tEtat)); }

  /** Dessine une image (appelée par `demarrer`, ou directement dans les tests). */
  rendre(t: number): void {
    const dtImage = this.tPrecedent ? clamp(t - this.tPrecedent, 0, 0.1) : 0.016;
    this.tPrecedent = t;
    const dtEff = this.dtEffectif(performance.now() / 1000);
    if (this.cinema) this.yaw = Math.sin(t * 0.05) * 0.3;
    this.appliquerCamera();
    this.majNavires(t, dtImage, dtEff);
    this.majTorpilles(t, dtImage, dtEff);
    this.majMarques(dtEff, t);
    this.effets.majEchelle(this.hauteurPx * this.renderer.getPixelRatio(), this.camera.fov);
    this.effets.maj(t);
    this.cielEau.maj(t, this.camera);
    if (this.ombres) {
      const ext = clamp(this.dist * 0.75, 22, 120);
      const c = this.soleil.shadow.camera;
      c.left = -ext; c.right = ext; c.top = ext; c.bottom = -ext; c.updateProjectionMatrix();
      this.soleil.target.position.set(this.cx, 0, this.cz);
      this.soleil.position.set(this.cx - 62, 55, this.cz - 56);
      this.soleil.target.updateMatrixWorld();
    }
    this.majEtiquettes();
    this.renderer.render(this.scene, this.camera);
  }

  private couleurDe(joueurId: string): string {
    const j = this.etat.joueurs.find((q) => q.id === joueurId);
    return COULEURS[(j?.couleur ?? 0) % COULEURS.length];
  }

  private majNavires(t: number, dtImage: number, dtEff: number): void {
    const f = this.echelleNavires();
    const vus = new Set<string>();
    for (const n of this.etat.navires) {
      vus.add(n.id);
      let o = this.navires.get(n.id);
      if (!o) {
        o = new NavireObj(n.classe, this.couleurDe(n.joueurId));
        this.navires.set(n.id, o);
        this.chronos.set(n.id, { fumee: 0, feu: 0, ecume: 0, jet: 0 });
        this.groupeNavires.add(o.grp);
        void chargerModele(n.classe).then((proto) => { if (proto) o?.appliquerModele(proto); });
      }
      const p = posNavire(n, dtEff);
      const enMouvement = !!n.mouv && n.mouv.reste - dtEff > 0;
      const j = this.etat.joueurs.find((q) => q.id === n.joueurId);
      const L = LONGUEUR[n.classe] * f;
      o.placer(p.x, p.y, n.cap, L, t, dtImage);
      o.majEtat({
        selectionne: this.etat.selection === n.id, surbrillance: !!this.etat.surbrillance?.includes(n.id),
        allie: !!j?.allie, expose: n.expose - dtEff > 0, pv: n.pv, enMouvement,
      });
      const ch = this.chronos.get(n.id)!;
      const ax = Math.cos(n.cap), az = Math.sin(n.cap);
      if (enMouvement) {
        ch.ecume += dtImage * 14; ch.jet += dtImage * 5;
        while (ch.ecume >= 1) { ch.ecume -= 1; this.effets.ecumeSillage(t, p.x - ax * L * 0.45, p.y - az * L * 0.45, L * 0.18); }
        while (ch.jet >= 1) { ch.jet -= 1; this.effets.jetEtrave(t, p.x + ax * L * 0.48, p.y + az * L * 0.48, L * 0.05); }
      }
      if (n.pv < 55) {
        const k = (55 - n.pv) / 55;
        ch.fumee += dtImage * (2 + 10 * k);
        while (ch.fumee >= 1) { ch.fumee -= 1; this.effets.fumeeNavire(t, p.x - ax * L * 0.2, L * 0.22 + 0.2, p.y - az * L * 0.2, L * 0.12 * (0.8 + k * 0.7), 5 + 4 * k); }
        if (n.pv < 30) { ch.feu += dtImage * (5 + 8 * ((30 - n.pv) / 30)); while (ch.feu >= 1) { ch.feu -= 1; this.effets.feuNavire(t, p.x - ax * L * 0.2, L * 0.15 + 0.2, p.y - az * L * 0.2, L * 0.1); } }
      }
    }
    this.navires.forEach((o, id) => {
      if (vus.has(id)) return;
      this.groupeNavires.remove(o.grp);
      o.dispose();
      this.navires.delete(id);
      this.chronos.delete(id);
    });
  }

  private majTorpilles(t: number, dtImage: number, dtEff: number): void {
    const vues = new Set<string>();
    for (const q of this.etat.torpilles) {
      vues.add(q.id);
      let o = this.torps.get(q.id);
      if (!o) {
        const g = new THREE.Group();
        const corps = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.5, 8).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe9a8 }));
        const lueur = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xffd36b, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
        lueur.scale.set(2.2, 2.2, 1);
        g.add(corps, lueur);
        g.rotation.y = -Math.atan2(q.dy, q.dx);
        this.groupeNavires.add(g);
        o = { groupe: g, x: q.x, z: q.y, bulles: 0 };
        this.torps.set(q.id, o);
        // la tourelle du tireur le plus proche vise la torpille
        let proche: NavireObj | null = null, md = 4.5;
        for (const n of this.etat.navires) { const d = Math.hypot(n.x - q.x, n.y - q.y); const no = this.navires.get(n.id); if (no && d < md) { md = d; proche = no; } }
        proche?.viser(Math.atan2(q.dy, q.dx), t);
      }
      const p = posTorpille(q, dtEff);
      o.groupe.position.set(p.x, 0.35, p.y);
      o.x = p.x; o.z = p.y;
      o.bulles += dtImage * 16;
      while (o.bulles >= 1) { o.bulles -= 1; this.effets.bulle(t, p.x, p.y); }
    }
    this.torps.forEach((o, id) => {
      if (vues.has(id)) return;
      let touche = false;
      for (const n of this.etat.navires) { const q = posNavire(n, dtEff); if (Math.hypot(q.x - o.x, q.y - o.z) < 2.8) { touche = true; break; } }
      if (touche) this.effets.explosion(t, o.x, o.z, 1.2); else this.effets.eclaboussure(t, o.x, o.z, 1.1);
      this.groupeNavires.remove(o.groupe);
      o.groupe.traverse((c) => { const m = c as THREE.Mesh; if (m.geometry) m.geometry.dispose(); const mat = m.material as THREE.Material | undefined; if (mat) mat.dispose(); });
      this.torps.delete(id);
    });
  }

  private majMarques(dtEff: number, t: number): void {
    const e = this.etat;
    const sel = e.selection ? e.navires.find((n) => n.id === e.selection) : undefined;
    if (sel && e.zone) {
      const p = posNavire(sel, dtEff);
      const col = e.zone.mode === 'tir' ? 0xff6b5e : 0x6fe3ff;
      (this.zoneAnneau.material as THREE.MeshBasicMaterial).color.setHex(col);
      (this.zoneDisque.material as THREE.MeshBasicMaterial).color.setHex(col);
      this.zoneAnneau.position.set(p.x, 0.08, p.y); this.zoneDisque.position.set(p.x, 0.07, p.y);
      this.zoneAnneau.scale.set(e.zone.rayon, 1, e.zone.rayon); this.zoneDisque.scale.set(e.zone.rayon, 1, e.zone.rayon);
      this.zoneAnneau.visible = this.zoneDisque.visible = true;
    } else this.zoneAnneau.visible = this.zoneDisque.visible = false;
    if (sel && e.cible) {
      const p = posNavire(sel, dtEff);
      const pos = this.visee.geometry.attributes.position as THREE.BufferAttribute;
      pos.setXYZ(0, p.x, 0.3, p.y); pos.setXYZ(1, e.cible.x, 0.3, e.cible.y); pos.needsUpdate = true;
      this.visee.visible = true;
      this.marqueur.position.set(e.cible.x, 0.1, e.cible.y);
      this.marqueur.scale.setScalar(1.1 + 0.15 * Math.sin(t * 5));
      this.marqueur.visible = true;
    } else { this.visee.visible = false; this.marqueur.visible = false; }
    this.marqueurOk = this.marqueur.visible;
  }

  /** État interne exposé pour les tests. */
  get diagnostic(): { navires: number; torpilles: number; cible: { x: number; z: number; dist: number } } {
    return { navires: this.navires.size, torpilles: this.torps.size, cible: { x: this.cx, z: this.cz, dist: this.dist } };
  }

  /** Vrai si la marque de visée est affichée (utile aux tests). */
  get viseeVisible(): boolean { return this.marqueurOk; }

  dispose(): void {
    this.arreter();
    this.navires.forEach((n) => n.dispose());
    this.navires.clear();
    this.effets.dispose();
    this.terrain.dispose();
    this.cielEau.dispose();
    this.etiquettes.forEach((e) => e.el.remove());
    this.etiquettes = [];
    this.renderer.dispose();
  }
}

