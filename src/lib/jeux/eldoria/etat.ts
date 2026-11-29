/** Types d'état et fonctions de calcul d'Eldoria (puissance, défense, prestige, objectifs). Aucune mutation de flux ici. */
import type { Evenement, JoueurId, Rng } from '../contract';
import type { Config } from './config';
import { CARTES, CRISTAL_PAR_ID, LIEUX, OBJECTIF_PAR_ID, estDragon } from './donnees';

export interface Info { libelle: string; valeur: string }

export interface StatsEL {
  explorations: number; ruines: number; sanctuaires: number; cristauxConquis: number; repaires: number;
  attaquesProv: number; pactes: number; intrigues: number; vols: number; corrompus: number; provincesPerdues: number;
}

export interface JoueurEL {
  id: JoueurId; pseudo: string; place: number; ia?: boolean;
  faction: string;
  deck: string[]; main: string[]; defausse: string[];
  energie: number; reserve: number;
  cristaux: string[];
  objectifsPropo: string[]; objectif: string | null;
  mulligan: boolean;
  pacte: { avec: JoueurId; fin: number } | null;
  pacteAge: number;
  usages: Record<string, number>; // capacité → n° d'Âge de la dernière utilisation
  intrigueCeTour: boolean;
  stats: StatsEL;
  prestigeBonus: number; // Lieux corrompus conquis (immédiat et définitif)
  infos: Info[];
}

export interface UniteEL {
  uid: string; carte: string; proprio: JoueurId; ctrl: JoueurId;
  epuise: boolean; bonus: number; relique: string | null; prov: string | null;
  retourAge?: number; // Corruption : rendue épuisée à son propriétaire après cet Âge
}
export interface ReliqueEL { uid: string; carte: string; proprio: JoueurId; sur: string | null }
export interface PiegeEL { uid: string; carte: string; proprio: JoueurId; lieu: string; revele: boolean }
export interface LieuEtat { proprio: JoueurId | null; corrompu: boolean; protege: JoueurId | null }

/** Modificateur temporaire. exp : 'tour' (fin du tour actif), 'age' (jusqu'à l'Âge suivant), 'proprio' (jusqu'au prochain tour de j), 'combat'. */
export interface Mod { k: string; j: JoueurId; v: number; exp: 'tour' | 'age' | 'proprio' | 'combat'; x?: string; age?: number }

export interface Frame { id: number; joueur: JoueurId; carte: string; uid?: string; fase: 'prep' | 'jeu'; ctx: Record<string, any>; annule?: boolean }
export interface Decision { joueur: JoueurId; frame: number; cle: string; libelle: string; options: { valeur: string; libelle: string }[]; facultatif?: string }
export interface Fenetre { portee: 'carte' | 'engagement' | 'horde'; pile: Frame[]; passes: JoueurId[]; suite: string; cible?: JoueurId }

export interface Combat {
  attaquant: JoueurId; type: 'lieu' | 'province' | 'nihilrax'; cible: string | null; defenseur: JoueurId | null;
  engages: string[]; penalites: Record<string, number>; ignores: string[]; bonusUnite: Record<string, number>;
  reduitDiff: number; reduitDef: number; hordePuiss?: number; hordeProv?: string; reussi?: boolean;
}

export interface EtatEL {
  phase: 'mulligan' | 'objectif' | 'jeu' | 'fin';
  etape: 'action' | 'cible' | 'engagement' | 'defausse';
  tour: number; totalTours: number; cycle: number; cyclesTotal: number; age: number; acte: number;
  premier: number; actif: number;
  ordre: JoueurId[]; joueurs: JoueurEL[];
  compteur: number;
  unites: UniteEL[]; reliques: ReliqueEL[]; pieges: PiegeEL[];
  lieuxEtat: Record<string, LieuEtat>;
  pocheLieux: string[]; riviere: string[];
  cristauxAVenir: string[];
  fleau: Record<number, string[]>; fleauDefausse: Record<number, string[]>; fleauCourant: string | null;
  mods: Mod[];
  assaut: { actif: boolean; puissance: number; contributions: Record<string, number>; repousse: boolean | null };
  resolution: Frame | null; file: Frame[]; decisions: Decision[]; fenetre: Fenetre | null;
  /** Continuations à exécuter quand plus rien n'est en cours (la plus prioritaire en tête). */
  suites: string[];
  /** Effets mis de côté pendant la résolution d'une Horde (ils reprennent ensuite). */
  reprise: Frame[];
  combat: Combat | null;
  brouillon: { cible: string | null; engages: string[]; bonus: Record<string, number> };
  journal: string[]; narration: string;
  vainqueur: { titre: string; vainqueurs: JoueurId[]; detail: string; scores: Record<string, number> } | null;
  mode: string; config: Config;
}

export interface Ctx { d: EtatEL; ev: Evenement[]; rng: Rng }

// ---------------------------------------------------------------- Accès

export const J = (d: EtatEL, id: JoueurId) => d.joueurs.find((j) => j.id === id)!;
export const joueurActif = (d: EtatEL) => J(d, d.ordre[d.actif]);
export const adversaires = (d: EtatEL, id: JoueurId) => d.joueurs.filter((j) => j.id !== id);
export const unitesDe = (d: EtatEL, id: JoueurId) => d.unites.filter((u) => u.ctrl === id);
export const garnison = (d: EtatEL, prov: string) => d.unites.filter((u) => u.prov === prov);
export const provincesDe = (d: EtatEL, id: JoueurId) => Object.entries(d.lieuxEtat).filter(([, e]) => e.proprio === id).map(([p]) => p);
export const nomCarte = (id: string) => CARTES[id]?.nom ?? id;
export const nomLieu = (id: string) => LIEUX[id]?.nom ?? id;
export const uniteParUid = (d: EtatEL, uid: string) => d.unites.find((u) => u.uid === uid);
export const relique = (d: EtatEL, uid: string | null) => (uid ? d.reliques.find((r) => r.uid === uid) : undefined);
export const aEnJeu = (d: EtatEL, j: JoueurId, carte: string) => d.unites.some((u) => u.ctrl === j && u.carte === carte);
export const nouvelId = (d: EtatEL, prefixe: string) => `${prefixe}${++d.compteur}`;
export const modsDe = (d: EtatEL, k: string) => d.mods.filter((m) => m.k === k);
export const aUnPacteAvec = (d: EtatEL, a: JoueurId, b: JoueurId) => J(d, a).pacte?.avec === b && J(d, a).pacte!.fin >= d.age;

export function log(c: Ctx, texte: string, narrer = false) {
  c.d.journal.push(texte);
  if (c.d.journal.length > 60) c.d.journal.shift();
  if (narrer) c.d.narration = texte;
  c.ev.push({ type: 'journal', visibilite: { type: 'public' }, donnees: { texte } });
}
export function info(c: Ctx, j: JoueurEL, libelle: string, valeur: string) {
  j.infos.push({ libelle, valeur });
  if (j.infos.length > 20) j.infos.shift();
  c.ev.push({ type: 'info', visibilite: { type: 'prive', joueurs: [j.id] }, donnees: { libelle, valeur } });
}

// ---------------------------------------------------------------- Cristaux et Porteur

export const valeurCristal = (d: EtatEL, id: string) => {
  const v = CRISTAL_PAR_ID[id].prestige;
  return d.assaut.repousse === false ? Math.floor(v / 2) : v;
};
export const prestigeCristaux = (d: EtatEL, j: JoueurEL) => j.cristaux.reduce((s, id) => s + valeurCristal(d, id), 0);

/** Porteur : le joueur dont les cristaux valent le plus de prestige (aucun s'il y a égalité ou aucun cristal). */
export function porteur(d: EtatEL): JoueurEL | null {
  const v = d.joueurs.map((j) => ({ j, v: prestigeCristaux(d, j) })).sort((a, b) => b.v - a.v);
  if (!v.length || v[0].v === 0 || (v[1] && v[1].v === v[0].v)) return null;
  return v[0].j;
}

export const totalCristauxConquis = (d: EtatEL) => d.joueurs.reduce((s, j) => s + j.cristaux.length, 0);

// ---------------------------------------------------------------- Puissance

export interface CtxPuiss { engages?: UniteEL[]; typeCible?: 'lieu' | 'province' | 'nihilrax'; cibleId?: string | null; defenseur?: JoueurId | null }

function bonusRelique(d: EtatEL, u: UniteEL, mode: 'attaque' | 'defense'): number {
  const r = relique(d, u.relique);
  if (!r) return 0;
  let p = 0;
  switch (r.carte) {
    case 'A11': case 'N11': p = 2; break;
    case 'D11': p = 2 + (estDragon(u.carte) ? 1 : 0); break;
    case 'S11': case 'K11': p = mode === 'defense' ? 2 : 0; break;
  }
  if (J(d, u.ctrl).cristaux.includes('forge')) p += 1;
  return p;
}

export function puissanceUnite(d: EtatEL, u: UniteEL, mode: 'attaque' | 'defense', x: CtxPuiss = {}): number {
  const def = CARTES[u.carte];
  const jr = J(d, u.ctrl);
  let p = (def.puiss ?? 0) + u.bonus + bonusRelique(d, u, mode);
  const attaque = mode === 'attaque';
  switch (u.carte) {
    case 'A02': case 'S02': if (!attaque) p += 1; break;
    case 'A06': if (provincesDe(d, u.ctrl).length >= 3) p += 1; break;
    case 'K02': if (!attaque) p += 1; break;
    case 'D01': if (attaque && x.typeCible === 'province') p += 2; break;
    case 'D02': if (attaque && x.typeCible === 'province') p += 1; break;
    case 'S07': if (attaque && x.typeCible === 'lieu' && x.cibleId && LIEUX[x.cibleId].type === 'cristal') p += 2; break;
    case 'K03': {
      const cibleDragon = attaque && ((x.typeCible === 'lieu' && x.cibleId && LIEUX[x.cibleId].type === 'repaire') || (x.typeCible === 'province' && x.cibleId && garnison(d, x.cibleId).some((g) => estDragon(g.carte))));
      if (cibleDragon) p += 3;
      break;
    }
    case 'K09': if (u.relique) p += 3; break;
  }
  if (attaque && x.engages) {
    if (x.engages.some((e) => e.carte === 'A09' && e.uid !== u.uid && e.ctrl === u.ctrl)) p += 1;
    if (x.engages.some((e) => e.carte === 'D09' && e.uid !== u.uid && e.ctrl === u.ctrl)) p += 1;
  }
  if (!attaque && u.prov) {
    if (garnison(d, u.prov).some((g) => g.carte === 'A08' && g.uid !== u.uid)) p += 1;
    if (jr.faction === 'aurelia') p += 1;
  }
  if (!attaque && d.reliques.some((r) => r.carte === 'A12' && r.proprio === u.ctrl)) p += 1;
  if (jr.cristaux.includes('dragon') && estDragon(u.carte)) p += 2;
  for (const m of d.mods) {
    if (m.k === 'croisade' && m.j === u.ctrl) p += m.v;
    if (m.k === 'marque' && m.j === u.ctrl && attaque && x.typeCible === 'province' && x.defenseur === m.x) p += m.v;
  }
  return Math.max(0, p);
}

export function defenseProvince(d: EtatEL, prov: string, combat?: Combat | null): number {
  const garn = garnison(d, prov);
  const proprio = d.lieuxEtat[prov].proprio!;
  if (!garn.length) return LIEUX[prov].diff;
  let total = garn.reduce((s, u) => s + puissanceUnite(d, u, 'defense'), 0);
  for (const u of garn) if (['A05', 'S05', 'K05'].includes(u.carte)) total += 2;
  if (aEnJeu(d, proprio, 'K10')) total += 2;
  if (J(d, proprio).cristaux.includes('soleil')) total += 2;
  for (const m of d.mods) {
    if ((m.k === 'garnison' || m.k === 'eveil') && m.j === proprio) total += m.v;
    if (m.k === 'pluie' && m.j !== proprio) total -= m.v;
    if (m.k === 'def_bonus' && m.j === proprio) total += m.v;
  }
  if (combat) total -= combat.reduitDef;
  return Math.max(0, total);
}

export function difficulteLieu(d: EtatEL, id: string, par?: JoueurId | null, combat?: Combat | null): number {
  let diff = LIEUX[id].diff;
  if (LIEUX[id].cristal === 'dragon' && par && J(d, par).cristaux.length >= 0 && unitesDe(d, par).some((u) => estDragon(u.carte))) diff = 6;
  if (d.lieuxEtat[id]?.corrompu) diff += 3;
  for (const m of d.mods) if (m.k === 'diff_lieux') diff += m.v;
  if (combat) diff -= combat.reduitDiff;
  return Math.max(0, diff);
}

// ---------------------------------------------------------------- Prestige et objectifs

export const reliquesEnJeu = (d: EtatEL, id: JoueurId) => d.reliques.filter((r) => r.proprio === id).length;
export const dragonsEnJeu = (d: EtatEL, id: JoueurId) => unitesDe(d, id).filter((u) => estDragon(u.carte)).length;

/** Progression secrète de l'objectif : 6 (accompli), 3 (à moitié) ou 0. */
export function evaluerObjectif(d: EtatEL, j: JoueurEL): 0 | 3 | 6 {
  if (!j.objectif) return 0;
  const s = j.stats;
  const provs = provincesDe(d, j.id);
  const pal = (accompli: boolean, moitie: boolean): 0 | 3 | 6 => (accompli ? 6 : moitie ? 3 : 0);
  const classement = Object.entries(d.assaut.contributions).sort((a, b) => b[1] - a[1]);
  switch (j.objectif) {
    case 'O01': return pal(provs.length >= 6, provs.length >= 3);
    case 'O02': return pal(j.cristaux.includes('roi'), false);
    case 'O03': {
      const forts = provs.filter((p) => garnison(d, p).reduce((s, u) => s + puissanceUnite(d, u, 'defense'), 0) >= 5).length;
      return pal(forts >= 3, forts >= 2);
    }
    case 'O04': return pal(s.attaquesProv >= 4, s.attaquesProv >= 2);
    case 'O05': return pal(s.provincesPerdues === 0 && provs.length >= 2, s.provincesPerdues === 1);
    case 'O06': return pal(s.explorations >= 8, s.explorations >= 4);
    case 'O07': return pal(s.ruines >= 3, s.ruines >= 2);
    case 'O08': return pal(s.sanctuaires >= 3, s.sanctuaires >= 2);
    case 'O09': return pal(s.cristauxConquis >= 3, s.cristauxConquis >= 2);
    case 'O10': { const v = prestigeCristaux(d, j); return pal(v >= 6, v >= 3); }
    case 'O11': { const n = reliquesEnJeu(d, j.id); return pal(n >= 3, n >= 2); }
    case 'O12': return pal(j.cristaux.length >= 3, j.cristaux.length >= 2);
    case 'O13': { const n = unitesDe(d, j.id).length; return pal(n >= 6, n >= 4); }
    case 'O14': { const n = dragonsEnJeu(d, j.id); return pal(n >= 2, n >= 1); }
    case 'O15': return pal(s.repaires >= 2, s.repaires >= 1);
    case 'O16': return pal(s.pactes >= 3, s.pactes >= 2);
    case 'O17': return pal(s.intrigues >= 6, s.intrigues >= 3);
    case 'O18': return pal(s.vols >= 4, s.vols >= 2);
    case 'O19': return pal(s.corrompus >= 2, s.corrompus >= 1);
    case 'O20': return pal(classement[0]?.[0] === j.id && classement[0][1] > 0, classement[1]?.[0] === j.id && classement[1][1] > 0);
  }
  return 0;
}

/** Prestige affiché pendant la partie : exclut l'objectif secret et l'Assaut final. */
export function prestigePublic(d: EtatEL, j: JoueurEL): number {
  return provincesDe(d, j.id).length + reliquesEnJeu(d, j.id) + prestigeCristaux(d, j)
    + 3 * Math.min(2, dragonsEnJeu(d, j.id)) + j.prestigeBonus;
}

export function bonusAssaut(d: EtatEL, j: JoueurEL): number {
  if (d.assaut.repousse !== true) return 0;
  const cl = Object.entries(d.assaut.contributions).sort((a, b) => b[1] - a[1]);
  if (cl[0]?.[0] === j.id && cl[0][1] > 0) return 3;
  if (cl[1]?.[0] === j.id && cl[1][1] > 0) return 1;
  return 0;
}

export const prestigeFinal = (d: EtatEL, j: JoueurEL) => prestigePublic(d, j) + evaluerObjectif(d, j) + bonusAssaut(d, j);
export const nomObjectif = (id: string | null) => (id ? OBJECTIF_PAR_ID[id].nom : '—');
