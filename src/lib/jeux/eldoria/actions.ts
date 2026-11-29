/** Actions élémentaires d'Eldoria, partagées par les règles et les effets de cartes. */
import { CARTES, LIEUX, CRISTAL_PAR_ID, estDragon } from './donnees';
import {
  J, joueurActif, log, info, nomCarte, nouvelId, relique, uniteParUid, aEnJeu, unitesDe, porteur,
  type Ctx, type Frame, type JoueurEL, type UniteEL,
} from './etat';

// ---------------------------------------------------------------- Choix reprenables

export interface SpecNeed { joueur?: string; libelle: string; options: { valeur: string; libelle: string }[]; facultatif?: string; force?: boolean }

/**
 * Demande une valeur à un joueur. Retourne la valeur si elle est déjà connue (ou évidente), sinon enregistre une décision
 * et retourne undefined : le gestionnaire d'effet doit alors rendre `false` et sera rappelé une fois la réponse donnée.
 * Règle : tous les `need` d'un effet précèdent ses mutations (le gestionnaire est rejoué depuis le début).
 */
export function need(c: Ctx, f: Frame, cle: string, spec: SpecNeed): string | null | undefined {
  if (cle in f.ctx) return f.ctx[cle];
  if (spec.options.length === 0) { f.ctx[cle] = null; return null; }
  if (spec.options.length === 1 && !spec.facultatif && !spec.force) { f.ctx[cle] = spec.options[0].valeur; return f.ctx[cle]; }
  c.d.decisions.push({ joueur: spec.joueur ?? f.joueur, frame: f.id, cle, libelle: spec.libelle, options: spec.options, facultatif: spec.facultatif });
  return undefined;
}
export const NON = '__non';

export function nouvelleFrame(d: Ctx['d'], joueur: string, carte: string, ctx: Record<string, any> = {}, uid?: string, fase: 'prep' | 'jeu' = 'jeu'): Frame {
  return { id: ++d.compteur, joueur, carte, uid, fase, ctx };
}
export const choisi = (v: string | null | undefined) => v !== null && v !== undefined && v !== NON;

// ---------------------------------------------------------------- Pioche et défausse

export function melangerDefausseSiVide(c: Ctx, j: JoueurEL) {
  if (j.deck.length === 0 && j.defausse.length) { j.deck = c.rng.melanger(j.defausse); j.defausse = []; }
}
export function piocher(c: Ctx, j: JoueurEL, n = 1) {
  for (let i = 0; i < n; i++) {
    melangerDefausseSiVide(c, j);
    const k = j.deck.shift();
    if (k) j.main.push(k);
  }
}
export function defausserCarteMain(c: Ctx, j: JoueurEL, carteId: string): boolean {
  const i = j.main.indexOf(carteId);
  if (i < 0) return false;
  j.main.splice(i, 1);
  j.defausse.push(carteId);
  return true;
}
export function retirerDeLaMain(j: JoueurEL, carteId: string): boolean {
  const i = j.main.indexOf(carteId);
  if (i < 0) return false;
  j.main.splice(i, 1);
  return true;
}
/** Défausse une carte au hasard dans la main de `j`. */
export function defausserAuHasard(c: Ctx, j: JoueurEL): string | null {
  if (!j.main.length) return null;
  const k = c.rng.tirer(j.main);
  defausserCarteMain(c, j, k);
  return k;
}

export function gagnerEnergie(c: Ctx, j: JoueurEL, n: number) {
  if (j.id === joueurActif(c.d).id) j.energie += n;
  else j.reserve = Math.min(c.d.config.reserveMax, j.reserve + n);
}
export const gagnerReserve = (c: Ctx, j: JoueurEL, n: number) => { j.reserve = Math.min(c.d.config.reserveMax, j.reserve + n); };

// ---------------------------------------------------------------- Unités

export function mettreEnJeu(c: Ctx, j: JoueurEL, carteId: string, epuise = false): UniteEL {
  const u: UniteEL = { uid: nouvelId(c.d, 'u'), carte: carteId, proprio: j.id, ctrl: j.id, epuise, bonus: 0, relique: null, prov: null };
  c.d.unites.push(u);
  return u;
}

/** Retire une Unité du jeu (défausse du propriétaire) en appliquant ses réactions « si défaussé ». */
export function defausserUnite(c: Ctx, u: UniteEL, parQui?: string) {
  const { d } = c;
  const idx = d.unites.findIndex((x) => x.uid === u.uid);
  if (idx < 0) return;
  d.unites.splice(idx, 1);
  const rel = relique(d, u.relique);
  if (rel) rel.sur = null; // la Relique reste en jeu, non équipée
  const proprio = J(d, u.proprio);
  if (u.carte !== 'X01') proprio.defausse.push(u.carte);
  if (d.combat) d.combat.engages = d.combat.engages.filter((x) => x !== u.uid);
  log(c, `${nomCarte(u.carte)} de ${proprio.pseudo} est défaussé.`);
  if (u.carte === 'A01') piocher(c, proprio, 1);
  if (rel?.carte === 'N11') piocher(c, proprio, 1);
  if (u.carte === 'N01' && proprio.usages[`N01:${d.tour}`] === undefined) {
    const i = proprio.defausse.lastIndexOf('N01');
    if (i >= 0) { proprio.defausse.splice(i, 1); proprio.main.push('N01'); proprio.usages[`N01:${d.tour}`] = d.tour; }
  }
  if (u.carte === 'N08') d.file.push(nouvelleFrame(d, proprio.id, 'sys:n08'));
  if (parQui && parQui !== u.ctrl && aEnJeu(d, parQui, 'N04')) J(d, parQui).energie += 1;
}

export function renvoyerEnMain(c: Ctx, u: UniteEL) {
  const { d } = c;
  const idx = d.unites.findIndex((x) => x.uid === u.uid);
  if (idx < 0) return;
  d.unites.splice(idx, 1);
  const rel = relique(d, u.relique);
  if (rel) rel.sur = null;
  if (d.combat) d.combat.engages = d.combat.engages.filter((x) => x !== u.uid);
  if (u.carte !== 'X01') J(d, u.proprio).main.push(u.carte);
}

export const peutEtreCiblePar = (d: Ctx['d'], u: UniteEL, reaction: boolean) => !(reaction && u.carte === 'S03');

// ---------------------------------------------------------------- Reliques, cristaux, vols

export function reliqueProtegee(d: Ctx['d'], proprio: string, r: { carte: string }): boolean {
  if (r.carte === 'K11') return true;
  if (aEnJeu(d, proprio, 'K10')) return true;
  return d.unites.some((u) => u.ctrl === proprio && u.carte === 'K04' && u.prov !== null);
}

export function gagnerCristal(c: Ctx, j: JoueurEL, cristal: string) {
  for (const o of c.d.joueurs) o.cristaux = o.cristaux.filter((x) => x !== cristal);
  j.cristaux.push(cristal);
  log(c, `${j.pseudo} s’empare du ${CRISTAL_PAR_ID[cristal].nom} !`, true);
}

/** Un cristal perdu retourne au sommet de la pioche de Lieux, sous la forme de son Lieu à cristal. */
export function perdreCristal(c: Ctx, j: JoueurEL, cristal: string) {
  j.cristaux = j.cristaux.filter((x) => x !== cristal);
  c.d.pocheLieux.unshift(`c_${cristal}`);
  log(c, `${j.pseudo} perd le ${CRISTAL_PAR_ID[cristal].nom}.`, true);
}

export function completerRiviere(c: Ctx) {
  while (c.d.riviere.length < 5 && c.d.pocheLieux.length) c.d.riviere.push(c.d.pocheLieux.shift()!);
}
export function retirerDeLaRiviere(c: Ctx, lieu: string) {
  c.d.riviere = c.d.riviere.filter((x) => x !== lieu);
  completerRiviere(c);
}

// ---------------------------------------------------------------- Pactes

export function conclurePacte(c: Ctx, a: JoueurEL, b: JoueurEL, ages: number, pioche: number) {
  const { d } = c;
  a.pacte = { avec: b.id, fin: d.age + ages - 1 };
  b.pacte = { avec: a.id, fin: d.age + ages - 1 };
  a.stats.pactes++; b.stats.pactes++;
  piocher(c, a, pioche); piocher(c, b, pioche);
  log(c, `Pacte conclu entre ${a.pseudo} et ${b.pseudo} (${ages} Âge${ages > 1 ? 's' : ''}).`, true);
}
export function peutProposerPacte(d: Ctx['d'], a: JoueurEL, b: JoueurEL) {
  const actif = (j: JoueurEL) => j.pacte && j.pacte.fin >= d.age;
  return !actif(a) && !actif(b) && a.pacteAge !== d.age;
}

// ---------------------------------------------------------------- Coûts

export function coutCarte(d: Ctx['d'], j: JoueurEL, carteId: string, reaction = false): number {
  const def = CARTES[carteId];
  let cout = def.cout;
  if (def.type === 'Unité' || def.type === 'Héros') {
    if (j.faction === 'drakhar' && estDragon(carteId)) cout -= 1;
    if (def.type === 'Héros' && j.cristaux.includes('ancetres')) cout -= 1;
  }
  if (def.type === 'Relique' && j.faction === 'karadorn') cout -= 1;
  if (def.type === 'Intrigue') {
    if (j.cristaux.includes('lune')) cout -= 1;
    if (carteId === 'N18') { const p = porteur(d); if (p && p.id !== j.id) cout -= 1; }
    if (['N18', 'K17'].includes(carteId) && d.unites.some((u) => u.carte === 'S08' && u.ctrl !== j.id)) cout += 1;
  }
  cout = Math.max(def.cout === 0 ? 0 : 1, cout);
  if (reaction) {
    for (const m of d.mods) {
      if (m.k === 'reactions') cout += m.v; // Éclipse (tous) / Nuit Éternelle (adversaires du lanceur)
      if (m.k === 'reactions_adv' && m.j !== j.id) cout += m.v;
    }
  }
  return cout;
}

export const nomLieuCarte = (id: string) => LIEUX[id]?.nom ?? id;
export { uniteParUid, unitesDe, info };
