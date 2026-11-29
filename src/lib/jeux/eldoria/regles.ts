/**
 * RÈGLES D'ELDORIA : mise en place, déroulé d'un tour, fenêtres de Réaction (pile), exploration, combat,
 * Fléaux, Hordes, Assaut final et décompte. Les effets de cartes sont dans cartes.ts.
 *
 * Moteur : `flux` fait avancer le jeu tant qu'aucun joueur n'a de décision à prendre :
 *   décisions en attente → effet en cours → file d'effets → fenêtre de Réaction → continuations (`suites`).
 */
import type { ActionJoueur, Attente, Descripteur, Joueur, Rng, Transition, Validation } from '../contract';
import { validerValeur } from '../descripteurs';
import type { Config } from './config';
import {
  CARTES, CRISTAUX, CRISTAL_PAR_ID, FACTIONS, FLEAUX, FLEAU_PAR_ID, LIEUX, LIEUX_ORDINAIRES, OBJECTIFS, OBJECTIF_PAR_ID,
  PALIERS_TOURS, PARTIE_PAR_JOUEURS, deckDe, estDragon,
} from './donnees';
import {
  J, adversaires, aUnPacteAvec, bonusAssaut, defenseProvince, difficulteLieu, garnison, info, joueurActif, log, modsDe, nomCarte, nomLieu,
  nouvelId, porteur, prestigeCristaux, prestigeFinal, prestigePublic, provincesDe, puissanceUnite, relique, totalCristauxConquis,
  uniteParUid, unitesDe,
  type Combat, type Ctx, type Decision, type EtatEL, type Frame, type JoueurEL, type UniteEL,
} from './etat';
import {
  NON, choisi, coutCarte, defausserAuHasard, defausserUnite, gagnerCristal, gagnerEnergie, melangerDefausseSiVide, mettreEnJeu,
  need, nouvelleFrame, peutProposerPacte, perdreCristal, piocher, retirerDeLaMain, retirerDeLaRiviere, completerRiviere, conclurePacte,
} from './actions';
import { CAPACITES_DEF, EFFETS, reactionPossible } from './cartes';

const lecture = (d: EtatEL): Ctx => ({ d, ev: [], rng: null as unknown as Rng });
const mod = (c: Ctx, k: string, j: string, v: number, exp: 'tour' | 'age' | 'proprio' | 'combat', x?: string) => c.d.mods.push({ k, j, v, exp, x, age: c.d.age });
const actes = (tour: number) => (tour <= 15 ? 1 : tour <= 30 ? 2 : tour <= 45 ? 3 : 4);

// ================================================================== Mise en place

export function creerEtat(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatEL> {
  const tries = [...joueurs].sort((a, b) => a.place - b.place);
  const n = tries.length;
  const humainsDabord = [...tries.filter((j) => !j.ia), ...tries.filter((j) => j.ia)];
  const factions = rng.melanger(FACTIONS);
  const factionDe = new Map(humainsDabord.map((j, i) => [j.id, factions[i].id]));
  const objectifs = rng.melanger(OBJECTIFS.map((o) => o.id));
  const premier = rng.entier(n);
  const partie = PARTIE_PAR_JOUEURS[n];

  const joueursEL: JoueurEL[] = tries.map((j, i) => {
    const faction = factionDe.get(j.id)!;
    const deck = rng.melanger(deckDe(faction));
    const main = deck.splice(0, 5);
    return {
      id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, faction, deck, main, defausse: [], energie: 0,
      reserve: config.compensationStart && i !== premier ? 1 : 0,
      cristaux: [], objectifsPropo: objectifs.slice(i * 3, i * 3 + 3), objectif: null, mulligan: false, pacte: null, pacteAge: 0,
      usages: {}, intrigueCeTour: false, prestigeBonus: 0, infos: [],
      stats: { explorations: 0, ruines: 0, sanctuaires: 0, cristauxConquis: 0, repaires: 0, attaquesProv: 0, pactes: 0, intrigues: 0, vols: 0, corrompus: 0, provincesPerdues: 0 },
    };
  });

  const fleau: Record<number, string[]> = {};
  for (const a of [1, 2, 3]) fleau[a] = rng.melanger(FLEAUX.filter((f) => f.acte === a).map((f) => f.id));

  const d: EtatEL = {
    phase: 'mulligan', etape: 'action',
    tour: 1, totalTours: partie.cycles * n, cycle: 1, cyclesTotal: partie.cycles, age: 1, acte: 1,
    premier, actif: premier, ordre: tries.map((j) => j.id), joueurs: joueursEL, compteur: 0,
    unites: [], reliques: [], pieges: [],
    lieuxEtat: Object.fromEntries(Object.keys(LIEUX).map((id) => [id, { proprio: null, corrompu: false, protege: null }])),
    pocheLieux: rng.melanger(LIEUX_ORDINAIRES.map((l) => l.id)), riviere: [],
    cristauxAVenir: [], fleau, fleauDefausse: { 1: [], 2: [], 3: [] }, fleauCourant: null,
    mods: [], assaut: { actif: false, puissance: 0, contributions: {}, repousse: null },
    resolution: null, file: [], decisions: [], fenetre: null, suites: [], reprise: [], combat: null,
    brouillon: { cible: null, engages: [], bonus: {} },
    journal: [], narration: '', vainqueur: null, mode, config,
  };
  const c: Ctx = { d, ev: [], rng };
  introduirePalier(c, 1);
  completerRiviere(c);
  log(c, 'Les cristaux d’Aetherion sont dispersés. Ravensburg n’existe pas ici : seul Eldoria compte.', true);
  return { etat: d, evenements: c.ev };
}

/** Les cristaux d'un palier entrent mélangés dans les 8 premières cartes du deck de Lieux. */
function introduirePalier(c: Ctx, palier: number) {
  const { d } = c;
  const ids = CRISTAUX.filter((x) => x.palier === palier).map((x) => `c_${x.id}`);
  const tete = d.pocheLieux.splice(0, 8);
  tete.push(...ids);
  d.pocheLieux.unshift(...c.rng.melanger(tete));
}

// ================================================================== Flux

export function flux(c: Ctx) {
  const { d } = c;
  for (let garde = 0; garde < 3000; garde++) {
    if (d.phase === 'fin') return;
    if (d.decisions.length) return;
    if (d.resolution) { if (!executer(c, d.resolution)) return; d.resolution = null; continue; }
    if (d.file.length) { const f = d.file.shift()!; if (f.annule) defausserCarteJouee(c, f); else d.resolution = f; continue; }
    if (d.fenetre) { if (!avancerFenetre(c)) return; continue; }
    const s = d.suites.shift();
    if (!s) return;
    continuer(c, s);
  }
  throw new Error('Eldoria : boucle de flux infinie');
}

/** Une carte d'Événement, d'Intrigue ou de Réaction retourne à la défausse de son joueur une fois résolue ou annulée. */
function defausserCarteJouee(c: Ctx, f: Frame) {
  const def = CARTES[f.carte];
  if (def && ['Réaction', 'Intrigue', 'Événement'].includes(def.type)) J(c.d, f.joueur).defausse.push(f.carte);
}

function executer(c: Ctx, f: Frame): boolean {
  const { d } = c;
  const h = EFFETS[f.carte];
  if (!h) return true;
  if (!h(c, f, f.fase === 'prep')) return false;
  if (f.fase === 'prep') {
    f.fase = 'jeu';
    if (d.fenetre) { d.fenetre.pile.push(f); d.fenetre.passes = []; }
  } else defausserCarteJouee(c, f);
  return true;
}

function repondreDecision(c: Ctx, valeur: string) {
  const { d } = c;
  const dec = d.decisions.shift()!;
  if (d.resolution && d.resolution.id === dec.frame) d.resolution.ctx[dec.cle] = valeur;
}

function continuer(c: Ctx, s: string) {
  const { d } = c;
  switch (s) {
    case 'debut_tour': return debutTour(c);
    case 'convergence': return convergence(c);
    case 'fenetre_engagement':
      if (d.assaut.actif) { d.suites.unshift('combat'); return; }
      d.fenetre = { portee: 'engagement', pile: [], passes: [], suite: 'combat' };
      return;
    case 'combat': return resoudreCombat(c);
    case 'apres_combat': return apresCombat(c);
    case 'fin_tour': return finTourEtape(c);
    case 'horde_resolu': return resoudreHorde(c);
  }
}

// ================================================================== Fenêtres de Réaction (pile)

function peutReagir(c: Ctx, id: string): boolean {
  const { d } = c;
  const j = J(d, id);
  const maReserve = d.fenetre!.portee === 'horde' || id !== joueurActif(d).id;
  const dispo = maReserve ? j.reserve : j.energie;
  return j.main.some((k) => CARTES[k].type === 'Réaction' && coutCarte(d, j, k, true) <= dispo && reactionPossible(c, id, k));
}
export function attendusFenetre(d: EtatEL): string[] {
  const w = d.fenetre!;
  const c = lecture(d);
  return d.ordre.filter((id) => !w.passes.includes(id) && peutReagir(c, id));
}
function avancerFenetre(c: Ctx): boolean {
  if (attendusFenetre(c.d).length) return false;
  const { d } = c;
  const w = d.fenetre!;
  d.fenetre = null;
  d.file.push(...[...w.pile].reverse()); // la dernière carte jouée se résout la première (les annulées sont défaussées au passage)
  if (w.suite) d.suites.unshift(w.suite);
  return true;
}
function jouerReaction(c: Ctx, j: JoueurEL, carteId: string) {
  const { d } = c;
  const cout = coutCarte(d, j, carteId, true);
  if (d.fenetre!.portee === 'horde' || j.id !== joueurActif(d).id) j.reserve -= cout; else j.energie -= cout;
  retirerDeLaMain(j, carteId);
  log(c, `${j.pseudo} joue ${nomCarte(carteId)} en réaction.`, true);
  d.file.push(nouvelleFrame(d, j.id, carteId, {}, undefined, 'prep'));
}

// ================================================================== Déroulé d'un tour

function debutTour(c: Ctx) {
  const { d } = c;
  for (const pal of [2, 3, 4]) if (d.tour === PALIERS_TOURS[pal]) { introduirePalier(c, pal); log(c, `Nouveaux cristaux dans la pioche de Lieux (palier ${pal}).`); }
  if (d.cycle === d.cyclesTotal && !d.assaut.actif) {
    d.assaut.actif = true;
    d.assaut.puissance = 8 + 2 * totalCristauxConquis(d);
    log(c, `Cycle d’assaut : Nihilrax attaque avec une Puissance de ${d.assaut.puissance}.`, true);
  }
  d.suites = ['convergence'];
  if ((d.cycle - 1) % 3 === 0 && d.actif === d.premier) debutAge(c);
}

function debutAge(c: Ctx) {
  const { d } = c;
  d.mods = d.mods.filter((m) => !(m.exp === 'age' && (m.age ?? 0) < d.age));
  for (const j of d.joueurs) if (j.pacte && j.pacte.fin < d.age) j.pacte = null;
  for (const u of d.unites) if (u.retourAge !== undefined && u.retourAge < d.age) { u.ctrl = u.proprio; u.epuise = true; u.prov = null; u.retourAge = undefined; }
  log(c, `Début de l’Âge ${d.age}.`, true);

  const frames: Frame[] = [];
  const acte = actes(d.tour);
  if (acte <= 3) {
    if (!d.fleau[acte].length && d.fleauDefausse[acte].length) { d.fleau[acte] = c.rng.melanger(d.fleauDefausse[acte]); d.fleauDefausse[acte] = []; }
    const id = d.fleau[acte].shift();
    if (id) { d.fleauDefausse[acte].push(id); d.fleauCourant = id; frames.push(nouvelleFrame(d, d.ordre[d.premier], 'sys:fleau', { id })); }
  } else d.fleauCourant = null;

  for (let k = 0; k < d.ordre.length; k++) {
    const j = J(d, d.ordre[(d.premier + k) % d.ordre.length]);
    for (const u of d.unites.filter((x) => x.ctrl === j.id)) if (EFFETS[`age:${u.carte}`]) frames.push(nouvelleFrame(d, j.id, `age:${u.carte}`, {}, u.uid));
    for (const r of d.reliques.filter((x) => x.proprio === j.id)) if (EFFETS[`age:${r.carte}`]) frames.push(nouvelleFrame(d, j.id, `age:${r.carte}`, {}, r.uid));
    for (const cr of j.cristaux) if (EFFETS[`age:cristal:${cr}`]) frames.push(nouvelleFrame(d, j.id, `age:cristal:${cr}`));
  }
  d.file.push(...frames);
}

function convergence(c: Ctx) {
  const { d } = c;
  const p = joueurActif(d);
  for (const id of Object.keys(d.lieuxEtat)) if (d.lieuxEtat[id].protege === p.id) d.lieuxEtat[id].protege = null;
  d.mods = d.mods.filter((m) => !(m.exp === 'proprio' && m.j === p.id));
  for (const u of unitesDe(d, p.id)) u.epuise = false;
  p.energie = Math.min(2 + d.cycle, 8) + p.reserve;
  p.reserve = 0;
  p.intrigueCeTour = false;
  for (const u of unitesDe(d, p.id).filter((x) => x.carte === 'A10')) { void u; p.energie += Math.floor(provincesDe(d, p.id).length / 3); }
  if (p.cristaux.includes('roi')) p.energie += 1;
  piocher(c, p, 1);
  d.etape = 'action';
  d.brouillon = { cible: null, engages: [], bonus: {} };
  log(c, `Tour ${d.tour} : ${p.pseudo} (${FACTIONS.find((f) => f.id === p.faction)!.nom}) — ${p.energie} énergie.`, true);
}

function finTourEtape(c: Ctx) {
  const { d } = c;
  const p = joueurActif(d);
  if (p.main.length > 7) { d.etape = 'defausse'; return; }
  p.reserve = Math.min(d.config.reserveMax, p.energie);
  p.energie = 0;
  d.mods = d.mods.filter((m) => m.exp !== 'tour' && m.exp !== 'combat');
  d.combat = null;
  d.brouillon = { cible: null, engages: [], bonus: {} };
  d.tour += 1;
  d.actif = (d.actif + 1) % d.ordre.length;
  if (d.actif === d.premier) d.cycle += 1;
  d.age = Math.ceil(d.cycle / 3);
  d.acte = actes(d.tour);
  if (d.tour > d.totalTours) return terminerPartie(c);
  d.suites.unshift('debut_tour');
}

// ================================================================== Fléaux (Nihilrax) et Hordes

function lancerHorde(c: Ctx, puiss: number, prov: string) {
  const { d } = c;
  const proprio = d.lieuxEtat[prov].proprio!;
  d.combat = { attaquant: '__nihilrax', type: 'province', cible: prov, defenseur: proprio, engages: [], penalites: {}, ignores: [], bonusUnite: {}, reduitDiff: 0, reduitDef: 0, hordePuiss: puiss, hordeProv: prov };
  for (const u of unitesDe(d, proprio).filter((x) => x.carte === 'S06' && x.prov === null)) u.prov = prov;
  log(c, `Une Horde (Puissance ${puiss}) déferle sur ${nomLieu(prov)} !`, true);
  d.reprise.push(...d.file.splice(0));
  d.fenetre = { portee: 'horde', pile: [], passes: [], suite: 'horde_resolu', cible: proprio };
}

function resoudreHorde(c: Ctx) {
  const { d } = c;
  const cb = d.combat!;
  const prov = cb.hordeProv!;
  const proprio = J(d, cb.defenseur!);
  const defense = defenseProvince(d, prov, cb);
  if (defense >= cb.hordePuiss!) {
    log(c, `${nomLieu(prov)} repousse la Horde (${defense} contre ${cb.hordePuiss}).`, true);
    if (modsDe(d, 'contre').some((m) => m.j === proprio.id)) { piocher(c, proprio, 1); gagnerEnergie(c, proprio, 1); }
  } else {
    log(c, `${nomLieu(prov)} tombe aux mains de la Horde (${defense} contre ${cb.hordePuiss}).`, true);
    d.lieuxEtat[prov].proprio = null;
    d.riviere.push(prov);
    for (const u of garnison(d, prov)) { u.prov = null; u.epuise = true; }
    proprio.stats.provincesPerdues++;
  }
  d.mods = d.mods.filter((m) => m.exp !== 'combat');
  d.combat = null;
  d.file.unshift(...d.reprise);
  d.reprise = [];
}

EFFETS['sys:fleau'] = (c, f) => {
  const { d } = c;
  const id = f.ctx.id as string;
  const fl = FLEAU_PAR_ID[id];
  if (!('annonce' in f.ctx)) { f.ctx.annonce = true; log(c, `Fléau — ${fl.nom} : ${fl.texte}`, true); }
  switch (id) {
    case 'F01': mod(c, 'diff_lieux', '', 1, 'age'); return true;
    case 'F02': for (const j of d.joueurs) defausserAuHasard(c, j); return true;
    case 'F03': for (const j of d.joueurs) j.reserve = Math.max(0, j.reserve - 1); return true;
    case 'F04': {
      const max = Math.max(0, ...d.joueurs.map((j) => provincesDe(d, j.id).length));
      if (max === 0) return true;
      const cible = c.rng.tirer(d.joueurs.filter((j) => provincesDe(d, j.id).length === max));
      lancerHorde(c, 4, c.rng.tirer(provincesDe(d, cible.id)));
      return true;
    }
    case 'F05': {
      const l = d.riviere.filter((x) => !d.lieuxEtat[x].corrompu);
      if (l.length) { const x = c.rng.tirer(l); d.lieuxEtat[x].corrompu = true; log(c, `${nomLieu(x)} est corrompu (+3 Difficulté).`, true); }
      return true;
    }
    case 'F06': {
      const choix: (string | null | undefined)[] = [];
      for (let i = 0; i < d.ordre.length; i++) {
        const j = J(d, d.ordre[i]);
        const libres = d.reliques.filter((r) => r.proprio === j.id && !r.sur);
        const options = libres.map((r) => ({ valeur: r.uid, libelle: `Défausser ${nomCarte(r.carte)}` }));
        if (j.reserve >= 2) options.push({ valeur: 'payer', libelle: 'Payer 2 énergie' });
        choix.push(need(c, f, `p${i}`, { joueur: j.id, libelle: 'Pillards de l’Ombre : défausser une Relique non équipée ou payer 2 énergie', options }));
        if (choix[i] === undefined) return false;
      }
      d.ordre.forEach((id, i) => {
        const j = J(d, id);
        const v = choix[i];
        if (!v) return;
        if (v === 'payer') j.reserve -= 2;
        else { const r = relique(d, v); if (r) { d.reliques = d.reliques.filter((x) => x.uid !== r.uid); j.defausse.push(r.carte); } }
      });
      return true;
    }
    case 'F07': {
      const p = porteur(d);
      if (!p) { log(c, 'Le Dévoreur ne trouve aucun Porteur.'); return true; }
      const defense = unitesDe(d, p.id).filter((u) => !u.epuise).reduce((s, u) => s + puissanceUnite(d, u, 'defense'), 0);
      if (defense >= 7) { log(c, `${p.pseudo} protège son cristal (${defense} contre 7).`, true); return true; }
      const cr = need(c, f, 'cristal', { joueur: p.id, libelle: 'Le Dévoreur t’arrache un cristal : lequel perds-tu ?', options: p.cristaux.map((x) => ({ valeur: x, libelle: CRISTAL_PAR_ID[x].nom })), force: true });
      if (cr === undefined) return false;
      if (cr) perdreCristal(c, p, cr);
      return true;
    }
    case 'F08': mod(c, 'reactions', '', 1, 'age'); for (const p of d.pieges) p.revele = true; return true;
    case 'F09': {
      const provs = d.joueurs.flatMap((j) => provincesDe(d, j.id));
      if (!provs.length) return true;
      const min = Math.min(...provs.map((p) => defenseProvince(d, p)));
      lancerHorde(c, 6, c.rng.tirer(provs.filter((p) => defenseProvince(d, p) === min)));
      return true;
    }
  }
  return true;
};

// ================================================================== Exploration, engagement, combat

export function ciblesExploration(d: EtatEL, j: JoueurEL): { valeur: string; libelle: string }[] {
  const c = lecture(d);
  if (d.assaut.actif) return [{ valeur: 'nihilrax', libelle: `Nihilrax (Puissance ${d.assaut.puissance})` }];
  const out: { valeur: string; libelle: string }[] = [];
  for (const id of d.riviere) {
    const e = d.lieuxEtat[id];
    if (e.protege && e.protege !== j.id) continue;
    const l = LIEUX[id];
    if (l.cristal) {
      const cr = l.cristal;
      if (cr === 'lune' && d.age % 2 !== 0) continue;
      if (cr === 'soleil' && j.intrigueCeTour) continue;
      if (cr === 'secrets' && !j.intrigueCeTour) continue;
      if (cr === 'roi' && provincesDe(d, j.id).length < 3) continue;
      if (cr === 'origine' && totalCristauxConquis(d) < 5) continue;
      if (cr === 'ancetres' && !unitesDe(d, j.id).some((u) => CARTES[u.carte].type === 'Héros' && !u.epuise && u.prov === null)) continue;
    }
    out.push({ valeur: `lieu:${id}`, libelle: `${nomLieu(id)} — ${l.type}${e.corrompu ? ' corrompu' : ''}, Difficulté ${difficulteLieu(d, id, j.id)}` });
  }
  for (const o of adversaires(d, j.id)) {
    if (aUnPacteAvec(d, j.id, o.id) || aUnPacteAvec(d, o.id, j.id)) continue;
    for (const p of provincesDe(d, o.id)) {
      if (d.lieuxEtat[p].protege && d.lieuxEtat[p].protege !== j.id) continue;
      out.push({ valeur: `prov:${p}`, libelle: `Attaquer ${nomLieu(p)} (${o.pseudo}) — Défense ${defenseProvince(d, p)}` });
    }
  }
  void c;
  return out;
}

const engageables = (d: EtatEL, j: JoueurEL) => unitesDe(d, j.id).filter((u) => !u.epuise && u.prov === null);

function confirmerEngagement(c: Ctx, j: JoueurEL) {
  const { d } = c;
  const b = d.brouillon;
  const [genre, id] = b.cible === 'nihilrax' ? ['nihilrax', null] : (b.cible as string).split(':');
  const type = genre === 'prov' ? 'province' : genre === 'lieu' ? 'lieu' : 'nihilrax';
  const engages = b.engages.map((uid) => uniteParUid(d, uid)!).filter(Boolean);
  d.combat = {
    attaquant: j.id, type, cible: id, defenseur: type === 'province' ? d.lieuxEtat[id!].proprio : null, engages: [...b.engages],
    penalites: {}, ignores: [], bonusUnite: { ...b.bonus }, reduitDiff: 0, reduitDef: 0,
  };
  const cible = type === 'nihilrax' ? 'Nihilrax' : nomLieu(id!);
  if (type === 'province') for (const u of unitesDe(d, d.combat.defenseur!).filter((x) => x.carte === 'S06' && x.prov === null)) { u.prov = id; log(c, 'Un Loup Spectral rejoint la garnison.'); }
  log(c, `${j.pseudo} engage ${engages.map((u) => nomCarte(u.carte)).join(', ')} vers ${cible}.`, true);
  for (const u of engages) if (EFFETS[`engage:${u.carte}`]) d.file.push(nouvelleFrame(d, j.id, `engage:${u.carte}`, {}, u.uid));
  d.file.push(nouvelleFrame(d, j.id, 'sys:pieges'));
  d.suites.unshift('fenetre_engagement');
  d.brouillon = { cible: null, engages: [], bonus: {} };
  d.etape = 'action';
}

EFFETS['sys:pieges'] = (c) => {
  const { d } = c;
  const cb = d.combat;
  if (!cb || cb.type === 'nihilrax') return true;
  const att = J(d, cb.attaquant);
  if (att.cristaux.includes('mers')) return true; // « Vos Unités ignorent les Pièges adverses »
  const pieges = d.pieges.filter((p) => p.lieu === cb.cible && p.proprio !== cb.attaquant);
  const sensibles = () => cb.engages.map((uid) => uniteParUid(d, uid)).filter((u): u is UniteEL => !!u && u.carte !== 'D05' && !cb.ignores.includes(u.uid));
  for (const p of pieges) {
    const s = sensibles();
    switch (p.carte) {
      case 'A15': for (const u of s) cb.penalites[u.uid] = (cb.penalites[u.uid] ?? 0) + 2; break;
      case 'D14': for (const u of s) cb.penalites[u.uid] = (cb.penalites[u.uid] ?? 0) + 3; break;
      case 'S14': if (s[0]) { s[0].epuise = true; cb.ignores.push(s[0].uid); } break;
      case 'N14': { const u = s.find((x) => CARTES[x.carte].cout <= 3); if (u) defausserUnite(c, u, p.proprio); break; }
      case 'K14': break; // se déclenche en cas d'échec
    }
    if (s.length || p.carte === 'K14') { p.revele = true; log(c, `Piège déclenché : ${nomCarte(p.carte)}.`); }
  }
  return true;
};

function resoudreCombat(c: Ctx) {
  const { d } = c;
  const cb = d.combat!;
  const att = J(d, cb.attaquant);
  const engages = cb.engages.map((uid) => uniteParUid(d, uid)).filter((u): u is UniteEL => !!u);
  const x = { engages, typeCible: cb.type, cibleId: cb.cible, defenseur: cb.defenseur };
  const P = engages.filter((u) => !cb.ignores.includes(u.uid))
    .reduce((s, u) => s + Math.max(0, puissanceUnite(d, u, 'attaque', x) + (cb.bonusUnite[u.uid] ?? 0) - (cb.penalites[u.uid] ?? 0)), 0);
  d.suites.unshift('apres_combat');

  if (cb.type === 'nihilrax') {
    d.assaut.contributions[att.id] = (d.assaut.contributions[att.id] ?? 0) + P;
    for (const u of engages) u.epuise = true;
    log(c, `${att.pseudo} frappe Nihilrax avec une Puissance de ${P}.`, true);
    return;
  }
  const archers = cb.type === 'province' ? garnison(d, cb.cible!).filter((u) => u.carte === 'A03').length : 0;
  const Pnet = Math.max(0, P - archers);
  const seuil = cb.type === 'lieu' ? difficulteLieu(d, cb.cible!, att.id, cb) : defenseProvince(d, cb.cible!, cb);
  const reussi = engages.length > 0 && (cb.type === 'lieu' ? P >= seuil : Pnet > seuil);
  cb.reussi = reussi;
  log(c, `${att.pseudo} contre ${nomLieu(cb.cible!)} : Puissance ${Pnet} contre ${seuil} — ${reussi ? 'RÉUSSITE' : 'échec'}.`, true);
  if (reussi) appliquerSucces(c, engages); else appliquerEchec(c, engages);
}

function appliquerEchec(c: Ctx, engages: UniteEL[]) {
  const { d } = c;
  const cb = d.combat!;
  const def = cb.defenseur ? J(d, cb.defenseur) : null;
  if (cb.type === 'province' && def) {
    const k14 = d.pieges.find((p) => p.carte === 'K14' && p.lieu === cb.cible && p.proprio === def.id && !J(d, cb.attaquant).cristaux.includes('mers'));
    if (k14) {
      const vivants = engages.filter((u) => d.unites.includes(u));
      const fort = [...vivants].sort((a, b) => puissanceUnite(d, b, 'attaque') - puissanceUnite(d, a, 'attaque'))[0];
      if (fort) { defausserUnite(c, fort, def.id); k14.revele = true; }
    }
    if (modsDe(d, 'contre').some((m) => m.j === def.id)) { piocher(c, def, 1); gagnerEnergie(c, def, 1); }
  }
  const restants = engages.filter((u) => d.unites.includes(u));
  const candidats = restants.filter((u) => u.carte !== 'K06'); // Golem de Pierre : jamais défaussé par un échec
  if (candidats.length) {
    const faible = [...candidats].sort((a, b) => puissanceUnite(d, a, 'attaque') - puissanceUnite(d, b, 'attaque'))[0];
    defausserUnite(c, faible, def?.id);
  }
  for (const u of engages) if (d.unites.includes(u)) u.epuise = true;
}

function appliquerSucces(c: Ctx, engages: UniteEL[]) {
  const { d } = c;
  const cb = d.combat!;
  const att = J(d, cb.attaquant);
  const cible = cb.cible!;
  const adv = adversaires(d, att.id);

  for (const u of engages) {
    if (u.carte === 'A07') piocher(c, att, 1);
    if (u.carte === 'D08' && adv.length) defausserAuHasard(c, c.rng.tirer(adv));
    if (u.carte === 'N02') { const v = adv.filter((j) => j.reserve > 0); if (v.length) { c.rng.tirer(v).reserve -= 1; att.energie += 1; att.stats.vols++; } }
  }

  if (cb.type === 'province') {
    const def = J(d, cb.defenseur!);
    if (modsDe(d, 'pillage').some((m) => m.j === att.id) && def.main.length) {
      const k = c.rng.tirer(def.main); def.main.splice(def.main.indexOf(k), 1); att.main.push(k); att.stats.vols++;
    }
    for (const u of garnison(d, cible)) { u.prov = null; u.epuise = true; }
    d.lieuxEtat[cible].proprio = att.id;
    for (const u of engages) if (d.unites.includes(u)) u.prov = cible;
    att.stats.attaquesProv++;
    def.stats.provincesPerdues++;
    return;
  }

  const l = LIEUX[cible];
  att.stats.explorations++;
  retirerDeLaRiviere(c, cible);
  if (d.lieuxEtat[cible].corrompu) { att.prestigeBonus += 1; att.stats.corrompus++; d.lieuxEtat[cible].corrompu = false; log(c, `${att.pseudo} purifie un Lieu corrompu (+1 prestige).`); }
  let exhaust = true;
  switch (l.type) {
    case 'province':
      d.lieuxEtat[cible].proprio = att.id;
      for (const u of engages) if (d.unites.includes(u)) u.prov = cible;
      exhaust = false;
      break;
    case 'sanctuaire':
      piocher(c, att, 2); att.stats.sanctuaires++;
      if (att.faction === 'sylvaris') piocher(c, att, 1);
      break;
    case 'ruine':
      att.stats.ruines++;
      d.file.push(nouvelleFrame(d, att.id, 'sys:ruine'));
      if (att.faction === 'sylvaris') piocher(c, att, 1);
      break;
    case 'repaire': mettreEnJeu(c, att, 'X01'); att.stats.repaires++; break;
    case 'cristal':
      gagnerCristal(c, att, l.cristal!); att.stats.cristauxConquis++;
      exhaust = true;
      break;
  }
  if (exhaust) for (const u of engages) if (d.unites.includes(u)) u.epuise = true;
  if (engages.some((u) => u.carte === 'S10')) d.file.push(nouvelleFrame(d, att.id, 'sys:s10'));
}

EFFETS['sys:ruine'] = (c, f) => {
  const me = J(c.d, f.joueur);
  const rel = [...new Set(me.deck.filter((id) => CARTES[id].type === 'Relique'))];
  if (!rel.length) { piocher(c, me, 1); return true; }
  const v = need(c, f, 'rel', { libelle: 'Ruine : quelle Relique de votre deck prendre en main ?', options: rel.map((id) => ({ valeur: id, libelle: nomCarte(id) })) });
  if (v === undefined) return false;
  if (v) { me.deck.splice(me.deck.indexOf(v), 1); me.main.push(v); }
  return true;
};
EFFETS['sys:s10'] = (c, f) => {
  const me = J(c.d, f.joueur);
  const v = need(c, f, 'carte', { libelle: 'Esprit de la Forêt-Mère : quelle carte récupérer dans la défausse ?', options: [...new Set(me.defausse)].map((id) => ({ valeur: id, libelle: nomCarte(id) })), facultatif: NON });
  if (v === undefined) return false;
  if (choisi(v)) { me.defausse.splice(me.defausse.indexOf(v!), 1); me.main.push(v!); }
  return true;
};

function apresCombat(c: Ctx) {
  const { d } = c;
  const cb = d.combat;
  if (cb) for (const uid of cb.engages) { const u = uniteParUid(d, uid); if (u?.carte === 'D04') u.epuise = true; }
  d.mods = d.mods.filter((m) => m.exp !== 'combat');
  d.combat = null;
  d.suites.unshift('fin_tour');
}

// ================================================================== Pactes et capacités

EFFETS['sys:pacte'] = (c, f) => {
  const { d } = c; const me = J(d, f.joueur); const t = J(d, f.ctx.cible);
  const rep = need(c, f, 'accepte', { joueur: t.id, libelle: `${me.pseudo} propose un Pacte d’un Âge. Accepter ?`, options: [{ valeur: 'oui', libelle: 'Accepter' }, { valeur: 'non', libelle: 'Refuser' }], force: true });
  if (rep === undefined) return false;
  me.pacteAge = d.age;
  if (rep === 'oui') conclurePacte(c, me, t, 1, 1); else log(c, `${t.pseudo} refuse le Pacte de ${me.pseudo}.`);
  return true;
};

EFFETS['cap:sacrifice'] = (c, f) => {
  const { d } = c;
  const cibles = d.brouillon.engages.filter((u) => u !== f.uid).map((uid) => uniteParUid(d, uid)!).filter(Boolean);
  const v = need(c, f, 'unite', { libelle: 'Quelle Unité engagée gagne +3 Puissance ?', options: cibles.map((u) => ({ valeur: u.uid, libelle: nomCarte(u.carte) })), force: true });
  if (v === undefined) return false;
  const forge = uniteParUid(d, f.uid!);
  if (v && forge) { d.brouillon.bonus[v] = (d.brouillon.bonus[v] ?? 0) + 3; d.brouillon.engages = d.brouillon.engages.filter((x) => x !== forge.uid); defausserUnite(c, forge); }
  return true;
};
EFFETS['cap:tempetes'] = (c, f) => {
  const { d } = c;
  const v = need(c, f, 'unite', { libelle: 'Cristal des Tempêtes : quelle Unité engagée gagne +3 Puissance ?', options: d.brouillon.engages.map((uid) => ({ valeur: uid, libelle: nomCarte(uniteParUid(d, uid)!.carte) })), force: true });
  if (v === undefined) return false;
  if (v) d.brouillon.bonus[v] = (d.brouillon.bonus[v] ?? 0) + 3;
  return true;
};

// ================================================================== Fin de partie

function terminerPartie(c: Ctx) {
  const { d } = c;
  if (d.assaut.actif) {
    const total = Object.values(d.assaut.contributions).reduce((s, v) => s + v, 0);
    d.assaut.repousse = total >= d.assaut.puissance;
    log(c, d.assaut.repousse
      ? `Nihilrax est repoussé (${total} contre ${d.assaut.puissance}) !`
      : `Nihilrax triomphe (${total} contre ${d.assaut.puissance}) : les cristaux perdent la moitié de leur prestige.`, true);
  }
  const scores: Record<string, number> = {};
  for (const j of d.joueurs) scores[j.id] = prestigeFinal(d, j);
  const max = Math.max(...Object.values(scores));
  let ex = d.joueurs.filter((j) => scores[j.id] === max);
  if (ex.length > 1 && ex.some((j) => j.cristaux.includes('origine'))) ex = ex.filter((j) => j.cristaux.includes('origine'));
  if (ex.length > 1) { const m = Math.max(...ex.map((j) => prestigeCristaux(d, j))); ex = ex.filter((j) => prestigeCristaux(d, j) === m); }
  if (ex.length > 1) { const m = Math.max(...ex.map((j) => provincesDe(d, j.id).length)); ex = ex.filter((j) => provincesDe(d, j.id).length === m); }
  const epilogues: Record<string, string> = {
    'Conquête': 'Un royaume unifié sous une seule couronne.', 'Exploration': 'La carte du monde est enfin complète.',
    'Collection': 'Les fragments reforgent Aetherion.', 'Dragons': 'Les dragons anciens reviennent.',
    'Diplomatie': 'L’ombre derrière le trône.', 'Intrigue': 'L’ombre derrière le trône.', 'Défense du monde': 'Gardien des vivants.',
  };
  const cat = ex[0]?.objectif ? OBJECTIF_PAR_ID[ex[0].objectif].cat : '';
  d.vainqueur = {
    titre: ex.length === 1 ? `${ex[0].pseudo} devient le Gardien d’Eldoria !` : `Victoire partagée : ${ex.map((j) => j.pseudo).join(', ')}`,
    vainqueurs: ex.map((j) => j.id),
    detail: `${epilogues[cat] ?? ''} ${d.assaut.repousse ? 'Nihilrax a été repoussé.' : 'Nihilrax a dévoré une part des cristaux.'}`.trim(),
    scores,
  };
  d.phase = 'fin';
  log(c, d.vainqueur.titre, true);
}

// ================================================================== Actions du joueur actif

const peutJouer = (d: EtatEL, j: JoueurEL, k: string): boolean => {
  const def = CARTES[k];
  if (def.type === 'Réaction') return false;
  if (coutCarte(d, j, k) > j.energie) return false;
  if (def.type === 'Relique') return unitesDe(d, j.id).some((u) => !u.relique);
  if (def.type === 'Piège') return ['A15', 'K14'].includes(k) ? provincesDe(d, j.id).length > 0 : d.riviere.length + provincesDe(d, j.id).length > 0;
  return true;
};

export function optionsAction(d: EtatEL, j: JoueurEL): { valeur: string; libelle: string }[] {
  const o: { valeur: string; libelle: string }[] = [];
  for (const k of [...new Set(j.main)]) if (peutJouer(d, j, k)) o.push({ valeur: `jouer:${k}`, libelle: `Jouer ${nomCarte(k)} (${coutCarte(d, j, k)} ⚡)` });
  for (const p of provincesDe(d, j.id)) if (garnison(d, p).length) o.push({ valeur: `rappeler:${p}`, libelle: `Rappeler la garnison de ${nomLieu(p)} (gratuit)` });
  if (!j.pacte || j.pacte.fin < d.age) {
    for (const a of adversaires(d, j.id)) if (peutProposerPacte(d, j, a)) o.push({ valeur: `pacte:${a.id}`, libelle: `Proposer un Pacte à ${a.pseudo}` });
  } else if (j.energie >= 2) o.push({ valeur: 'rompre', libelle: 'Rompre mon Pacte (2 ⚡)' });
  const c = lecture(d);
  for (const cap of CAPACITES_DEF) if (j.usages[cap.id] !== d.age && cap.dispo(c, j)) o.push({ valeur: `cap:${cap.id}`, libelle: cap.libelle });
  if (engageables(d, j).length && ciblesExploration(d, j).length) o.push({ valeur: 'explorer', libelle: d.assaut.actif ? 'Affronter Nihilrax' : 'Explorer ou attaquer' });
  o.push({ valeur: 'finir', libelle: 'Terminer mon tour' });
  return o;
}

function optionsEngagement(d: EtatEL, j: JoueurEL): { valeur: string; libelle: string }[] {
  const b = d.brouillon;
  const o: { valeur: string; libelle: string }[] = [];
  const x = { typeCible: (b.cible === 'nihilrax' ? 'nihilrax' : b.cible!.startsWith('prov') ? 'province' : 'lieu') as 'lieu' | 'province' | 'nihilrax', cibleId: b.cible?.split(':')[1] ?? null };
  const engages = b.engages.map((uid) => uniteParUid(d, uid)!).filter(Boolean);
  for (const u of engageables(d, j)) {
    if (b.engages.includes(u.uid)) o.push({ valeur: `retirer:${u.uid}`, libelle: `✓ ${nomCarte(u.carte)} — retirer` });
    else o.push({ valeur: `eng:${u.uid}`, libelle: `Engager ${nomCarte(u.carte)} (P ${puissanceUnite(d, u, 'attaque', { ...x, engages: [...engages, u] })})` });
  }
  const total = engages.reduce((s, u) => s + puissanceUnite(d, u, 'attaque', { ...x, engages }) + (b.bonus[u.uid] ?? 0), 0);
  const lieu = x.cibleId && x.typeCible === 'lieu' ? LIEUX[x.cibleId] : null;
  const heroOk = lieu?.cristal !== 'ancetres' || engages.some((u) => CARTES[u.carte].type === 'Héros');
  if (engages.length && heroOk) o.push({ valeur: 'fin', libelle: `⚔ Lancer l’attaque (${engages.length} unité${engages.length > 1 ? 's' : ''}, Puissance ${total})` });
  if (engages.length) {
    for (const u of unitesDe(d, j.id).filter((y) => y.carte === 'D06' && y.prov === null)) o.push({ valeur: `sac:${u.uid}`, libelle: 'Sacrifier le Forgeron de Flamme (+3 à une unité engagée)' });
    if (j.cristaux.includes('tempetes') && j.usages.tempetes !== d.age) o.push({ valeur: 'tempetes', libelle: 'Cristal des Tempêtes : +3 à une unité engagée' });
  }
  o.push({ valeur: 'retour', libelle: '← Changer de cible' });
  return o;
}

export function descripteursEL(d: EtatEL, j: JoueurEL): Descripteur[] {
  if (d.phase === 'fin') return [];
  const dec = d.decisions[0];
  if (dec) {
    if (dec.joueur !== j.id) return [];
    const options = [...dec.options];
    if (dec.facultatif && !options.some((o) => o.valeur === dec.facultatif)) options.push({ valeur: dec.facultatif, libelle: 'Ne rien faire' });
    return [{ id: 'decision', type: 'choix', libelle: dec.libelle, options }];
  }
  if (d.fenetre) {
    if (!attendusFenetre(d).includes(j.id)) return [];
    const c = lecture(d);
    const dispo = d.fenetre.portee === 'horde' || j.id !== joueurActif(d).id ? j.reserve : j.energie;
    const options = [...new Set(j.main)].filter((k) => CARTES[k].type === 'Réaction' && coutCarte(d, j, k, true) <= dispo && reactionPossible(c, j.id, k))
      .map((k) => ({ valeur: `r:${k}`, libelle: `${nomCarte(k)} (${coutCarte(d, j, k, true)} ⚡) — ${CARTES[k].texte}` }));
    return [{ id: 'reaction', type: 'choix', libelle: 'Fenêtre de Réaction : jouer une Réaction ?', options: [...options, { valeur: 'passer', libelle: 'Passer' }] }];
  }
  if (d.phase === 'mulligan') {
    if (j.mulligan) return [];
    return [{ id: 'mulligan', type: 'choix', libelle: 'Garder ta main de départ ? (un mulligan gratuit)', options: [{ valeur: 'garder', libelle: 'Garder' }, { valeur: 'changer', libelle: 'Remélanger et repiocher 5' }] }];
  }
  if (d.phase === 'objectif') {
    if (j.objectif) return [];
    return [{ id: 'objectif', type: 'choix', libelle: 'Choisis ton objectif secret (les autres sont écartés)', options: j.objectifsPropo.map((id) => ({ valeur: id, libelle: `${OBJECTIF_PAR_ID[id].nom} — ${OBJECTIF_PAR_ID[id].accompli}` })) }];
  }
  if (joueurActif(d).id !== j.id || d.suites.length || d.file.length || d.resolution) return [];
  switch (d.etape) {
    case 'action': return [{ id: 'action', type: 'choix', libelle: `Ton tour — ${j.energie} énergie`, options: optionsAction(d, j) }];
    case 'cible': return [{ id: 'cible', type: 'choix', libelle: 'Quelle cible ?', options: [...ciblesExploration(d, j), { valeur: 'retour', libelle: '← Retour' }] }];
    case 'engagement': return [{ id: 'engager', type: 'choix', libelle: 'Quelles unités engager ?', options: optionsEngagement(d, j) }];
    case 'defausse': return [{ id: 'defausse', type: 'choix', libelle: `Défausse jusqu’à 7 cartes (${j.main.length} en main)`, options: [...new Set(j.main)].map((k) => ({ valeur: `def:${k}`, libelle: nomCarte(k) })) }];
  }
  return [];
}

export function attenteEL(d: EtatEL): Attente {
  if (d.phase === 'fin') return { attendus: [], dureeSecondes: null };
  if (d.decisions.length) return { attendus: [d.decisions[0].joueur], dureeSecondes: d.config.dureeChoixSecondes };
  if (d.fenetre) return { attendus: attendusFenetre(d), dureeSecondes: d.config.dureeReactionSecondes };
  if (d.phase === 'mulligan') return { attendus: d.joueurs.filter((j) => !j.mulligan).map((j) => j.id), dureeSecondes: 60 };
  if (d.phase === 'objectif') return { attendus: d.joueurs.filter((j) => !j.objectif).map((j) => j.id), dureeSecondes: 60 };
  return { attendus: [joueurActif(d).id], dureeSecondes: d.config.dureeTourSecondes };
}

export function validerEL(d: EtatEL, joueurId: string, a: ActionJoueur): Validation {
  const j = d.joueurs.find((x) => x.id === joueurId);
  if (!j) return { ok: false, raison: 'Joueur inconnu' };
  const desc = descripteursEL(d, j).find((x) => x.id === a.id);
  if (!desc) return { ok: false, raison: 'Action indisponible' };
  return validerValeur(desc, a.valeur);
}

export function appliquerEL(c: Ctx, j: JoueurEL, a: ActionJoueur) {
  const { d } = c;
  const v = a.valeur as string;
  switch (a.id) {
    case 'decision': repondreDecision(c, v); break;
    case 'reaction':
      if (v === 'passer') d.fenetre!.passes.push(j.id); else jouerReaction(c, j, v.slice(2));
      break;
    case 'mulligan':
      if (v === 'changer') { j.deck = c.rng.melanger([...j.deck, ...j.main]); j.main = j.deck.splice(0, 5); }
      j.mulligan = true;
      if (d.joueurs.every((x) => x.mulligan)) d.phase = 'objectif';
      break;
    case 'objectif':
      j.objectif = v;
      if (d.joueurs.every((x) => x.objectif)) { d.phase = 'jeu'; d.suites.push('debut_tour'); }
      break;
    case 'action': actionPrincipale(c, j, v); break;
    case 'cible':
      if (v === 'retour') d.etape = 'action';
      else { d.brouillon = { cible: v, engages: [], bonus: {} }; d.etape = 'engagement'; }
      break;
    case 'engager': actionEngagement(c, j, v); break;
    case 'defausse': {
      const k = v.slice(4);
      const i = j.main.indexOf(k);
      if (i >= 0) { j.main.splice(i, 1); j.defausse.push(k); }
      if (j.main.length <= 7) d.suites.unshift('fin_tour');
      break;
    }
  }
  flux(c);
}

function actionPrincipale(c: Ctx, j: JoueurEL, v: string) {
  const { d } = c;
  const [cmd, arg] = [v.split(':')[0], v.split(':').slice(1).join(':')];
  switch (cmd) {
    case 'jouer': {
      const k = arg;
      j.energie -= coutCarte(d, j, k);
      retirerDeLaMain(j, k);
      const def = CARTES[k];
      log(c, `${j.pseudo} joue ${def.nom}.`, true);
      if (def.type === 'Unité' || def.type === 'Héros') mettreEnJeu(c, j, k);
      else if (def.type === 'Relique') d.file.push(nouvelleFrame(d, j.id, 'sys:relique', { carte: k }));
      else if (def.type === 'Piège') d.file.push(nouvelleFrame(d, j.id, 'sys:piege', { carte: k }));
      else {
        if (def.type === 'Intrigue') { j.stats.intrigues++; j.intrigueCeTour = true; }
        d.fenetre = { portee: 'carte', pile: [], passes: [], suite: '' };
        d.file.push(nouvelleFrame(d, j.id, k, {}, undefined, 'prep'));
      }
      break;
    }
    case 'rappeler': for (const u of garnison(d, arg)) u.prov = null; break;
    case 'pacte': d.file.push(nouvelleFrame(d, j.id, 'sys:pacte', { cible: arg })); break;
    case 'rompre': {
      j.energie -= 2;
      const o = j.pacte ? J(d, j.pacte.avec) : null;
      j.pacte = null; if (o) o.pacte = null;
      log(c, `${j.pseudo} rompt son Pacte.`, true);
      break;
    }
    case 'cap': j.usages[arg] = d.age; d.file.push(nouvelleFrame(d, j.id, `cap:${arg}`)); break;
    case 'explorer': d.etape = 'cible'; break;
    case 'finir': d.suites.unshift('fin_tour'); break;
  }
}

function actionEngagement(c: Ctx, j: JoueurEL, v: string) {
  const { d } = c;
  const b = d.brouillon;
  const [cmd, arg] = [v.split(':')[0], v.split(':')[1]];
  switch (cmd) {
    case 'eng': b.engages.push(arg); break;
    case 'retirer': b.engages = b.engages.filter((x) => x !== arg); break;
    case 'retour': d.brouillon = { cible: null, engages: [], bonus: {} }; d.etape = 'cible'; break;
    case 'sac': d.file.push(nouvelleFrame(d, j.id, 'cap:sacrifice', {}, arg)); break;
    case 'tempetes': j.usages.tempetes = d.age; d.file.push(nouvelleFrame(d, j.id, 'cap:tempetes')); break;
    case 'fin': confirmerEngagement(c, j); break;
  }
}

/** Minuteur expiré : on prend la décision la plus prudente. */
export function avancerEL(c: Ctx) {
  const { d } = c;
  if (d.phase === 'fin') return;
  if (d.decisions.length) {
    const dec: Decision = d.decisions[0];
    repondreDecision(c, dec.facultatif ?? dec.options[0].valeur);
  } else if (d.fenetre) {
    for (const id of attendusFenetre(d)) d.fenetre.passes.push(id);
  } else if (d.phase === 'mulligan') {
    for (const j of d.joueurs) j.mulligan = true;
    d.phase = 'objectif';
  } else if (d.phase === 'objectif') {
    for (const j of d.joueurs) if (!j.objectif) j.objectif = j.objectifsPropo[0];
    d.phase = 'jeu'; d.suites.push('debut_tour');
  } else if (d.etape === 'defausse') {
    const j = joueurActif(d);
    while (j.main.length > 7) { const k = j.main.pop()!; j.defausse.push(k); }
    d.suites.unshift('fin_tour');
  } else {
    d.brouillon = { cible: null, engages: [], bonus: {} };
    d.etape = 'action';
    d.suites.unshift('fin_tour');
  }
  flux(c);
}

export function demarrerEL(c: Ctx) { flux(c); }

export { prestigePublic, bonusAssaut, nouvelId, info, melangerDefausseSiVide, estDragon };
