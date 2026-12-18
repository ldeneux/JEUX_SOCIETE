/**
 * Modèles 3D (GLB) des navires : chargement, normalisation et couleurs d'équipe.
 * Chaque prototype est normalisé : longueur 1 (proue vers +x), tribord vers +z, flottaison à y = 0, centré.
 * L'échelle réelle (en cases) est appliquée par le groupe du navire. Ajouter un navire = une entrée dans `MODELES_GLB`.
 * Fichiers : `public/bataille/modeles/*.glb` (Draco + WebP, noms de pièces conservés) ; décodeur : `public/bataille/draco/`.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Classe } from '@/lib/jeux/bataille/parametres';

export interface ModeleDef {
  /** Fichiers essayés dans l'ordre : version optimisée (Draco + WebP) puis version non compressée de repli. */
  urls: string[];
  /** Côté de la proue dans le fichier d'origine. */
  proue: '+x' | '-x' | '+z' | '-z';
  /** Hauteur de la ligne de flottaison dans le fichier d'origine (unités du modèle). */
  flottaison: number;
  /** Matériaux de la couleur d'équipe : remplacement (mix = 1) ou simple teinte. */
  equipe?: { materiau: string; mix: number }[];
  /** Pièces qui tournent en continu (radars). */
  radars?: RegExp;
  /** Pièces d'une tourelle orientable : la première donne l'axe de rotation. */
  tourelle?: string[];
  /** Matériaux lumineux (feux de navigation) et force d'émission. */
  feux?: RegExp;
  /** Pièces à ne pas afficher (cales d'exposition…). */
  masquer?: RegExp;
}

export const MODELES_GLB: Partial<Record<Classe, ModeleDef>> = {
  porte_avions: {
    urls: ['/bataille/modeles/porte_avions.glb', '/bataille/modeles/normal/porte_avions.glb'], proue: '-z', flottaison: 0,
    equipe: [{ materiau: 'M_Team_Color', mix: 1 }], radars: /^Radar_Rotating/, feux: /^M_Light_/, masquer: /cradle/i,
  },
  destroyer: {
    urls: ['/bataille/modeles/destroyer.glb', '/bataille/modeles/normal/destroyer.glb'], proue: '+x', flottaison: 8.1,
    equipe: [{ materiau: 'haze_gray_steel', mix: 0.2 }], tourelle: ['turret_base', 'turret_barrel', 'turret_barrel_shroud'], masquer: /cradle/i,
  },
  soutien: {
    urls: ['/bataille/modeles/soutien.glb', '/bataille/modeles/normal/soutien.glb'], proue: '+x', flottaison: 8.4,
    equipe: [{ materiau: 'Hull_HazeGray', mix: 0.2 }], masquer: /cradle/i,
  },
};

export interface Proto extends THREE.Group {
  userData: { classe: Classe; largeur: number; hauteur: number };
}

let chargeur: GLTFLoader | null = null;
function obtenirChargeur(): GLTFLoader {
  if (chargeur) return chargeur;
  const l = new GLTFLoader();
  const d = new DRACOLoader();
  d.setDecoderPath('/bataille/draco/');
  l.setDRACOLoader(d);
  chargeur = l;
  return l;
}

/** Les couleurs glTF sont linéaires ; la vue 3D travaille en « couleurs d'écran » (sortie sans conversion) : on convertit. */
function corrigerMateriau(m: THREE.Material): void {
  if (m.userData.corrige) return;
  m.userData.corrige = true;
  const std = m as THREE.MeshStandardMaterial;
  if (std.color) std.color.convertLinearToSRGB();
  if (std.emissive) std.emissive.convertLinearToSRGB();
  for (const k of ['map', 'emissiveMap'] as const) {
    const t = std[k];
    if (t) { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; }
  }
  m.needsUpdate = true;
}

function aAncetre(o: THREE.Object3D, pred: (p: THREE.Object3D) => boolean): boolean {
  for (let p: THREE.Object3D | null = o; p; p = p.parent) if (pred(p)) return true;
  return false;
}

/** Fusionne les maillages fixes par matériau (beaucoup moins d'appels de rendu), sans toucher aux pièces animées. */
export function fusionnerFixes(racine: THREE.Object3D, anime: (o: THREE.Object3D) => boolean): void {
  racine.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(racine.matrixWorld).invert();
  const groupes = new Map<THREE.Material, THREE.Mesh[]>();
  racine.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || !m.geometry || Array.isArray(m.material) || anime(o)) return;
    const l = groupes.get(m.material) ?? [];
    l.push(m);
    groupes.set(m.material, l);
  });
  const retirer: THREE.Object3D[] = [];
  groupes.forEach((meshes, mat) => {
    const avecUv = meshes.every((m) => !!m.geometry.attributes.uv);
    const geos: THREE.BufferGeometry[] = [];
    for (const m of meshes) {
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
      if (!g.attributes.normal) g.computeVertexNormals();
      for (const nom of Object.keys(g.attributes)) if (nom !== 'position' && nom !== 'normal' && !(avecUv && nom === 'uv')) g.deleteAttribute(nom);
      geos.push(g);
      retirer.push(m);
    }
    const fusion = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!fusion) return;
    fusion.computeBoundingSphere();
    const mesh = new THREE.Mesh(fusion, mat);
    mesh.name = `fusion_${(mat as THREE.Material).name || 'mat'}`;
    mesh.castShadow = true;
    racine.add(mesh);
  });
  retirer.forEach((o) => o.parent?.remove(o));
}

export function construireProto(classe: Classe, def: ModeleDef, scene3: THREE.Object3D): Proto {
  const holder = new THREE.Group() as Proto;
  const inner = new THREE.Group();
  inner.add(scene3);
  holder.add(inner);
  const aEnlever: THREE.Object3D[] = [];
  scene3.traverse((o) => { if (def.masquer && def.masquer.test(o.name || '')) aEnlever.push(o); });
  aEnlever.forEach((o) => o.parent?.remove(o));

  inner.rotation.y = { '+x': 0, '-x': Math.PI, '+z': Math.PI / 2, '-z': -Math.PI / 2 }[def.proue];
  holder.updateMatrixWorld(true);
  const boite = new THREE.Box3().setFromObject(inner);
  const taille = new THREE.Vector3();
  const centre = new THREE.Vector3();
  boite.getSize(taille);
  const s = 1 / taille.x;
  inner.scale.setScalar(s);
  holder.updateMatrixWorld(true);
  boite.setFromObject(inner);
  boite.getCenter(centre);
  inner.position.set(-centre.x, -def.flottaison * s, -centre.z);
  holder.updateMatrixWorld(true);
  boite.setFromObject(inner);
  boite.getSize(taille);

  if (def.tourelle) {
    const pieces = def.tourelle.map((n) => scene3.getObjectByName(n)).filter((o): o is THREE.Object3D => !!o);
    if (pieces.length) {
      const c = new THREE.Box3().setFromObject(pieces[0]).getCenter(new THREE.Vector3());
      const pivot = new THREE.Group();
      pivot.name = 'turretPivot';
      pivot.position.copy(c);
      holder.add(pivot);
      holder.updateMatrixWorld(true);
      pieces.forEach((p) => pivot.attach(p));
    }
  }
  scene3.traverse((o) => { if (def.radars && def.radars.test(o.name || '')) o.userData.radar = true; });
  fusionnerFixes(holder, (o) => aAncetre(o, (p) => p.name === 'turretPivot' || !!p.userData.radar));

  const vus = new Set<THREE.Material>();
  holder.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    m.castShadow = true;
    const mat = m.material as THREE.Material;
    if (!mat || vus.has(mat)) return;
    vus.add(mat);
    corrigerMateriau(mat);
    if (def.feux && def.feux.test(mat.name || '')) mat.userData.feu = true;
  });
  holder.userData = { classe, largeur: taille.z, hauteur: taille.y };
  return holder;
}

const cache = new Map<Classe, Promise<Proto | null>>();
/** Charge (une seule fois) le prototype d'une classe ; `null` si pas de modèle ou fichier indisponible (on garde alors le modèle procédural). */
export function chargerModele(classe: Classe): Promise<Proto | null> {
  const def = MODELES_GLB[classe];
  if (!def) return Promise.resolve(null);
  const connu = cache.get(classe);
  if (connu) return connu;
  const essai = async (i: number): Promise<Proto | null> => {
    if (i >= def.urls.length) { console.warn(`Modèle 3D indisponible (${classe}) : modèle simplifié conservé`); return null; }
    try {
      const gltf = await obtenirChargeur().loadAsync(def.urls[i]);
      return construireProto(classe, def, gltf.scene);
    } catch (e) {
      console.warn(`Échec de chargement : ${def.urls[i]}`, e);
      return essai(i + 1);
    }
  };
  const p = essai(0);
  cache.set(classe, p);
  return p;
}

const teintes = new Map<string, THREE.Material>();
/** Applique la couleur de l'équipe à une copie du prototype. */
export function teinter(instance: THREE.Object3D, classe: Classe, couleur: string): void {
  const def = MODELES_GLB[classe];
  if (!def?.equipe) return;
  const cible = new THREE.Color(couleur);
  instance.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const mat = m.material as THREE.MeshStandardMaterial;
    const r = def.equipe!.find((e) => e.materiau === mat.name);
    if (!r) return;
    const cle = `${classe}|${mat.uuid}|${couleur}`;
    let t = teintes.get(cle);
    if (!t) {
      const c = mat.clone();
      c.color.lerp(cible, r.mix);
      teintes.set(cle, c);
      t = c;
    }
    m.material = t;
  });
}
