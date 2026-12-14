/**
 * RÈGLES DE « BATAILLE NAVALE : À LA CONQUÊTE DES ARCHIPELS » — fonctions pures sur l'état.
 * Le temps est un TEMPS DE JEU stocké dans l'état et avancé par `avancerBN` (jamais d'horloge murale, jamais de Math.random).
 * Les ordres s'appliquent à l'instant `d.t` du dernier pas ; les trajectoires sont rectilignes et connues d'avance
 * pendant les verrous, ce qui permet aux téléphones d'animer le mouvement entre deux diffusions.
 */
import { z } from 'zod';
import type { ActionJoueur, Attente, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { estTerre, ligneLibre, obtenirCarte, trouverMer, type Carte } from './carte';
import type { Config } from './config';
import type { Ctx, EtatBN, JoueurBN, ModeBN, NavireBN, VainqueurBN } from './etat';
import { CLASSES, flotteDe, PARAMS } from './parametres';

// ------------------------------------------------------------------ Accès et utilitaires

export const joueurDe = (d: EtatBN, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const navireDe = (d: EtatBN, id: string) => d.navires.find((n) => n.id === id);
export const naviresVivants = (d: EtatBN, joueurId: JoueurId) => d.navires.filter((n) => n.joueurId === joueurId && !n.coule);
export const distance = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);
const arrondir = (v: number) => Math.round(v * 1000) / 1000;
export const carteDe = (d: EtatBN): Carte => obtenirCarte(d.config.carte);
export const pvMax = (n: NavireBN) => CLASSES[n.classe].pv;
export const portee = (n: NavireBN) => CLASSES[n.classe].allure * PARAMS.verrouDeplacement;

/** Direction en toutes lettres (le nord est en haut de la carte). */
export function cardinal(dx: number, dy: number): string {
  const noms = ['l’est', 'le nord-est', 'le nord', 'le nord-ouest', 'l’ouest', 'le sud-ouest', 'le sud', 'le sud-est'];
  const a = Math.atan2(-dy, dx);
  return noms[(Math.round(a / (Math.PI / 4)) + 8) % 8];
}

const cleDe = (j: JoueurBN) => (j.equipe !== null ? `e${j.equipe}` : j.id);

/** Deux joueurs sont-ils alliés ET le savent-ils ? (le joueur lui-même compte comme allié) */
export function allieConnu(d: EtatBN, a: JoueurId, b: JoueurId): boolean {
  if (a === b) return true;
  if (d.mode === 'individuel') return false;
  const ja = joueurDe(d, a);
  const jb = joueurDe(d, b);
  if (!ja || !jb || ja.equipe === null || ja.equipe !== jb.equipe) return false;
  if (d.mode === 'classique' || d.vainqueur) return true;
  return d.reconnus.includes([a, b].sort().join('|'));
}

function note(c: Ctx, texte: string, narr = false, evenement = false) {
  c.d.journal.push({ t: arrondir(c.d.t), texte, ...(narr ? { narr: true } : {}) });
  if (c.d.journal.length > 40) c.d.journal.splice(0, c.d.journal.length - 40);
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${texte}` : texte;
  if (evenement) c.ev.push({ type: 'journal', visibilite: { type: 'public' }, donnees: { texte } });
}

// ------------------------------------------------------------------ Visibilité (calculée côté serveur uniquement)

/**
 * Ids des navires que ce joueur a le droit de voir :
 *  - les siens et ceux de ses alliés connus ;
 *  - tout navire démasqué (il a bougé, tiré, réparé ou ravitaillé depuis moins de 10 s) ;
 *  - les furtifs proches d'un de ses navires (vue de proximité, coupée par les côtes) ou dans son sonar.
 * Partie terminée : tout est visible.
 */
export function visiblesPour(d: EtatBN, joueurId: JoueurId): Set<string> {
  const vus = new Set<string>();
  const carte = carteDe(d);
  const miens = naviresVivants(d, joueurId);
  for (const n of d.navires) {
    if (n.coule) continue;
    if (d.vainqueur || allieConnu(d, joueurId, n.joueurId) || d.t < n.expose) { vus.add(n.id); continue; }
    for (const m of miens) {
      const dist = distance(m, n);
      const sonar = d.t < m.sonarJusqu && dist <= PARAMS.sonar.rayon;
      const proche = dist <= PARAMS.vueProximite && (!d.config.ligneDeVue || ligneLibre(carte, m.x, m.y, n.x, n.y));
      if (sonar || proche) { vus.add(n.id); break; }
    }
  }
  return vus;
}

// ------------------------------------------------------------------ Création de la partie

export function creerEtat(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatBN> {
  const carte = obtenirCarte(config.carte);
  const m = mode as ModeBN;
  const parPlace = [...joueurs].sort((a, b) => a.place - b.place);
  const ordre = rng.melanger(parPlace);

  // Équipes : tirées au hasard au démarrage. Un nombre impair donne une équipe plus petite (la console complète avec des IA).
  const equipeDe: Record<string, number | null> = {};
  if (m === 'individuel') parPlace.forEach((j) => (equipeDe[j.id] = null));
  else {
    const nbEq = Math.min(parPlace.length, Math.max(2, Math.round(parPlace.length / config.tailleEquipe)));
    ordre.forEach((j, i) => (equipeDe[j.id] = i % nbEq));
  }

  const d: EtatBN = {
    mode: m, config, t: 0, navires: [], torpilles: [], journal: [], narr: null, reconnus: [], proxim: {}, compteur: 0, vainqueur: null,
    joueurs: parPlace.map((j, i): JoueurBN => ({
      id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, equipe: equipeDe[j.id], couleur: i % 6,
      score: 0, dernierMouv: 0, elimine: false, iaPret: j.ia ? 2 + Math.floor(rng.suivant() * 40) / 10 : 0,
    })),
  };

  // Départs : classique = une zone par équipe (équipiers groupés) ; sinon une zone par joueur (équipes secrètes en découverte).
  const zones = rng.melanger(carte.departs);
  const groupes: JoueurBN[][] = [];
  if (m === 'classique') {
    const nb = Math.max(...Object.values(equipeDe).map((e) => e ?? 0)) + 1;
    for (let e = 0; e < nb; e++) groupes.push(d.joueurs.filter((j) => j.equipe === e));
  } else d.joueurs.forEach((j) => groupes.push([j]));

  groupes.forEach((groupe, gi) => {
    const zone = zones[gi % zones.length];
    let k = 0;
    for (const j of groupe) {
      for (const classe of flotteDe(config)) {
        const angle = k * 2.4 + rng.suivant() * 0.4;
        const rayon = k === 0 ? 0 : 2 + 1.5 * Math.sqrt(k);
        const p = trouverMer(carte, zone.x + Math.cos(angle) * rayon, zone.y + Math.sin(angle) * rayon);
        d.navires.push({
          id: `n${d.compteur++}`, joueurId: j.id, classe, x: arrondir(p.x), y: arrondir(p.y), cap: arrondir(rng.suivant() * 6.283),
          pv: CLASSES[classe].pv, torp: CLASSES[classe].torpilles, verrou: 0, expose: 0, mouv: null, act: null,
          sonarPret: 0, sonarJusqu: 0, ravRecus: 0, coule: false,
        });
        k++;
      }
    }
  });

  const c: Ctx = { d, ev: [], rng };
  note(c, `La bataille commence en ${carte.nom}. ${d.joueurs.length} flottes, ${Math.round(config.dureeMinutes)} minutes.`, true, true);
  return { etat: d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteBN(d: EtatBN): Attente {
  return {
    attendus: d.vainqueur ? [] : d.joueurs.filter((j) => !j.elimine).map((j) => j.id),
    // Le serveur simule `pasSecondes` de temps de jeu à chaque échéance. Personne n'est « bloquant » : les ordres arrivent à tout moment.
    dureeSecondes: d.config.pasSecondes,
  };
}

// ------------------------------------------------------------------ Validation

const ref = z.object({ navire: z.string() });
const point = ref.extend({ x: z.number(), y: z.number() });
const SCHEMAS: Record<string, z.ZodType<any>> = {
  deplacer: point,
  tirer: point,
  sonar: ref,
  reparer: ref,
  arreter: ref,
  ravitailler: ref.extend({ cible: z.string() }),
};
export const ACTIONS_BN = Object.keys(SCHEMAS);

export function validerBN(d: EtatBN, joueurId: JoueurId, action: ActionJoueur): Validation {
  const ko = (raison: string): Validation => ({ ok: false, raison });
  if (d.vainqueur) return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  if (j.elimine) return ko('Tu es éliminé');
  const schema = SCHEMAS[action.id];
  if (!schema) return ko('Ordre inconnu');
  const p = schema.safeParse(action.valeur);
  if (!p.success) return ko('Ordre invalide');
  const v = p.data;
  const n = navireDe(d, v.navire);
  if (!n || n.joueurId !== joueurId || n.coule) return ko('Ce navire n’est pas à toi');
  const carte = carteDe(d);
  const attente = Math.ceil(n.verrou - d.t);
  const pret = d.t >= n.verrou;

  switch (action.id) {
    case 'deplacer': {
      if (!pret) return ko(`Navire bloqué encore ${attente} s`);
      if (n.act) return ko('Arrête d’abord l’opération en cours');
      const dist = Math.hypot(v.x - n.x, v.y - n.y);
      if (dist < 1) return ko('Choisis un point plus éloigné');
      if (v.x < 0 || v.y < 0 || v.x > carte.cols || v.y > carte.rows) return ko('Hors de la carte');
      if (estTerre(carte, n.x + ((v.x - n.x) / dist) * 1.2, n.y + ((v.y - n.y) / dist) * 1.2)) return ko('La côte bloque ce cap');
      return { ok: true };
    }
    case 'tirer':
      if (!pret) return ko(`Navire bloqué encore ${attente} s`);
      if (n.act) return ko('Arrête d’abord l’opération en cours');
      if (n.torp < 1) return ko('Plus de torpilles');
      if (Math.hypot(v.x - n.x, v.y - n.y) < 1) return ko('Cible trop proche');
      return { ok: true };
    case 'sonar':
      if (n.classe !== 'soutien') return ko('Seul le Soutien a un sonar');
      if (d.t < n.sonarPret) return ko(`Sonar en recharge (${Math.ceil(n.sonarPret - d.t)} s)`);
      return { ok: true };
    case 'reparer':
      if (!pret) return ko(`Navire bloqué encore ${attente} s`);
      if (n.act) return ko('Opération déjà en cours');
      if (n.pv >= pvMax(n)) return ko('Navire en pleine forme');
      return { ok: true };
    case 'arreter':
      return n.act ? { ok: true } : ko('Rien à arrêter');
    case 'ravitailler': {
      if (n.classe !== 'soutien') return ko('Seul le Soutien ravitaille');
      if (!pret || n.act) return ko('Soutien indisponible');
      const cible = navireDe(d, v.cible);
      if (!cible || cible.coule || cible.id === n.id) return ko('Cible invalide');
      if (!allieConnu(d, joueurId, cible.joueurId)) return ko('Tu ne peux ravitailler que tes alliés connus');
      if (distance(n, cible) > PARAMS.ravitaillement.distance) return ko('Trop loin : approche-toi à 4 cases');
      if (d.t < cible.verrou || cible.act || cible.mouv) return ko('La cible doit être à l’arrêt et disponible');
      if (cible.torp >= CLASSES[cible.classe].torpilles) return ko('Stock déjà plein');
      if (cible.ravRecus >= PARAMS.ravitaillement.maxParNavire) return ko('Ce navire a déjà reçu 2 ravitaillements');
      return { ok: true };
    }
  }
  return ko('Ordre inconnu');
}

// ------------------------------------------------------------------ Application d'un ordre

function exposer(n: NavireBN, jusqu: number) {
  n.expose = Math.max(n.expose, jusqu);
}

/** Annule une réparation ou un ravitaillement (et libère le partenaire). */
function annulerAction(d: EtatBN, n: NavireBN) {
  const a = n.act;
  n.act = null;
  if (a?.type === 'ravitailler') {
    const p = navireDe(d, a.cible);
    if (p?.act?.type === 'recoit' && p.act.source === n.id) p.act = null;
  } else if (a?.type === 'recoit') {
    const p = navireDe(d, a.source);
    if (p?.act?.type === 'ravitailler' && p.act.cible === n.id) p.act = null;
  }
}

export function appliquerBN(c: Ctx, j: JoueurBN, action: ActionJoueur): void {
  const d = c.d;
  const v = action.valeur as any;
  const n = navireDe(d, v.navire)!;
  switch (action.id) {
    case 'deplacer': {
      let dx = v.x - n.x;
      let dy = v.y - n.y;
      const dist = Math.hypot(dx, dy);
      const max = portee(n);
      if (dist > max) { dx *= max / dist; dy *= max / dist; }
      // Cap + allure : le navire parcourt exactement la distance choisie en 10 s.
      n.mouv = { vx: arrondir(dx / PARAMS.verrouDeplacement), vy: arrondir(dy / PARAMS.verrouDeplacement), fin: arrondir(d.t + PARAMS.verrouDeplacement) };
      n.cap = arrondir(Math.atan2(dy, dx));
      n.verrou = n.mouv.fin;
      exposer(n, n.mouv.fin);
      j.dernierMouv = d.t;
      break;
    }
    case 'tirer': {
      const dist = Math.hypot(v.x - n.x, v.y - n.y);
      // L'imprécision grandit avec la distance (tirage du serveur, déterministe).
      const a = Math.atan2(v.y - n.y, v.x - n.x) + (c.rng.suivant() - 0.5) * PARAMS.torpille.erreurParCase * dist;
      const dx = Math.cos(a);
      const dy = Math.sin(a);
      const depart = CLASSES[n.classe].rayon + 0.3;
      d.torpilles.push({
        id: `t${d.compteur++}`, navire: n.id, joueurId: n.joueurId, x: arrondir(n.x + dx * depart), y: arrondir(n.y + dy * depart),
        dx: arrondir(dx), dy: arrondir(dy), restant: PARAMS.torpille.portee, degats: CLASSES[n.classe].degats,
      });
      n.torp--;
      n.cap = arrondir(a);
      n.verrou = arrondir(d.t + PARAMS.verrouTir);
      exposer(n, d.t + PARAMS.exposition);
      note(c, `Une torpille de ${j.pseudo} part vers ${cardinal(dx, dy)}.`, true);
      break;
    }
    case 'sonar':
      n.sonarPret = arrondir(d.t + PARAMS.sonar.recharge);
      n.sonarJusqu = arrondir(d.t + PARAMS.sonar.duree);
      exposer(n, d.t + PARAMS.exposition);
      note(c, `${j.pseudo} lance un sonar.`);
      break;
    case 'reparer':
      n.act = { type: 'reparer' };
      exposer(n, d.t + 1);
      break;
    case 'arreter':
      annulerAction(d, n);
      break;
    case 'ravitailler': {
      const cible = navireDe(d, v.cible)!;
      n.act = { type: 'ravitailler', cible: cible.id, debut: d.t };
      cible.act = { type: 'recoit', source: n.id, debut: d.t };
      exposer(n, d.t + 1);
      exposer(cible, d.t + 1);
      break;
    }
  }
  if (j.ia) j.iaPret = arrondir(d.t + 1.5 + c.rng.suivant() * 2.5);
}

// ------------------------------------------------------------------ Simulation

function couler(c: Ctx, victime: NavireBN, tireurId: JoueurId) {
  const d = c.d;
  const def = CLASSES[victime.classe];
  victime.coule = true;
  victime.pv = 0;
  victime.mouv = null;
  annulerAction(d, victime);
  const tireur = joueurDe(d, tireurId)!;
  const proprio = joueurDe(d, victime.joueurId)!;
  const allie = d.mode !== 'individuel' && tireur.equipe !== null && tireur.equipe === proprio.equipe;
  if (allie) tireur.score -= def.points;
  else tireur.score += def.points;
  const suffixe = d.mode === 'classique' ? (allie ? ' (tir allié !)' : ` (+${def.points})`) : '';
  note(c, `${tireur.pseudo} coule ${def.un} de ${proprio.pseudo}${suffixe}.`, true, true);
  if (d.navires.every((n) => n.joueurId !== proprio.id || n.coule)) {
    proprio.elimine = true;
    note(c, `${proprio.pseudo} n’a plus aucun navire : éliminé.`, true, true);
  }
}

function avancerPas(c: Ctx, h: number) {
  const d = c.d;
  const carte = carteDe(d);
  d.t = arrondir(d.t + h);

  // 1. Déplacements : trajectoire rectiligne, arrêt sur une côte.
  for (const n of d.navires) {
    if (n.coule || !n.mouv) continue;
    if (d.t >= n.mouv.fin) { n.mouv = null; continue; }
    const nx = n.x + n.mouv.vx * h;
    const ny = n.y + n.mouv.vy * h;
    if (estTerre(carte, nx, ny)) n.mouv = null;
    else { n.x = arrondir(nx); n.y = arrondir(ny); }
  }

  // 2. Réparations et ravitaillements.
  for (const n of d.navires) {
    if (n.coule || !n.act) continue;
    if (n.act.type === 'reparer') {
      n.pv = Math.min(pvMax(n), n.pv + pvMax(n) * PARAMS.reparation.partParSeconde * h);
      exposer(n, d.t + 1);
      if (n.pv >= pvMax(n)) n.act = null;
    } else if (n.act.type === 'ravitailler') {
      const cible = navireDe(d, n.act.cible);
      const ok = cible && !cible.coule && distance(n, cible) <= PARAMS.ravitaillement.distance && !n.mouv && !cible.mouv && cible.act?.type === 'recoit';
      if (!ok) { annulerAction(d, n); continue; }
      exposer(n, d.t + 1);
      exposer(cible, d.t + 1);
      if (d.t - n.act.debut >= PARAMS.ravitaillement.duree) {
        const max = CLASSES[cible.classe].torpilles;
        cible.torp = Math.min(max, cible.torp + Math.ceil(max * PARAMS.ravitaillement.partDuStock));
        cible.ravRecus++;
        const donneur = joueurDe(d, n.joueurId)!;
        annulerAction(d, n);
        note(c, `${donneur.pseudo} ravitaille un navire.`);
        // Ravitailler un allié inconnu le révèle (mode découverte).
        if (d.mode === 'decouverte' && cible.joueurId !== n.joueurId) reconnaitre(c, n.joueurId, cible.joueurId);
      }
    }
  }

  // 3. Torpilles.
  for (const q of d.torpilles) {
    const pas = PARAMS.torpille.vitesse * h;
    q.x = arrondir(q.x + q.dx * pas);
    q.y = arrondir(q.y + q.dy * pas);
    q.restant = arrondir(q.restant - pas);
    let fin = q.restant <= 0 || estTerre(carte, q.x, q.y);
    if (!fin) {
      for (const n of d.navires) {
        if (n.coule || n.joueurId === q.joueurId || distance(n, q) > CLASSES[n.classe].rayon) continue;
        n.pv -= q.degats;
        exposer(n, d.t + PARAMS.expositionTouche);
        if (n.act) annulerAction(d, n); // un coup interrompt réparation et ravitaillement
        if (n.pv <= 0) couler(c, n, q.joueurId);
        fin = true;
        break;
      }
    }
    if (fin) q.restant = -1;
  }
  d.torpilles = d.torpilles.filter((q) => q.restant >= 0);

  // 4. Mode découverte : deux alliés qui restent proches se reconnaissent.
  if (d.mode === 'decouverte') reconnaissances(c, h);

  // 5. Obligation de bouger au moins un navire toutes les 60 s.
  for (const j of d.joueurs) {
    if (j.elimine || d.t - j.dernierMouv < PARAMS.obligationBouger) continue;
    j.dernierMouv = d.t;
    j.score -= PARAMS.penaliteInactivite;
    note(c, `${j.pseudo} n’a bougé aucun navire depuis ${PARAMS.obligationBouger} s (−${PARAMS.penaliteInactivite}).`);
  }
}

function reconnaitre(c: Ctx, a: JoueurId, b: JoueurId) {
  const cle = [a, b].sort().join('|');
  if (c.d.reconnus.includes(cle)) return;
  c.d.reconnus.push(cle);
  c.ev.push({ type: 'reconnaissance', visibilite: { type: 'prive', joueurs: [a, b] }, donnees: { cle } });
}

function reconnaissances(c: Ctx, h: number) {
  const d = c.d;
  const vivants = d.navires.filter((n) => !n.coule);
  for (let i = 0; i < vivants.length; i++) {
    for (let k = i + 1; k < vivants.length; k++) {
      const a = vivants[i];
      const b = vivants[k];
      if (a.joueurId === b.joueurId) continue;
      const ja = joueurDe(d, a.joueurId)!;
      const jb = joueurDe(d, b.joueurId)!;
      if (ja.equipe === null || ja.equipe !== jb.equipe) continue;
      if (d.reconnus.includes([a.joueurId, b.joueurId].sort().join('|'))) continue;
      const cle = `${a.id}|${b.id}`;
      if (distance(a, b) > PARAMS.reconnaissance.distance) { delete d.proxim[cle]; continue; }
      d.proxim[cle] = arrondir((d.proxim[cle] ?? 0) + h);
      if (d.proxim[cle] >= PARAMS.reconnaissance.duree) reconnaitre(c, a.joueurId, b.joueurId);
    }
  }
}

// ------------------------------------------------------------------ Fin de partie

function conclure(c: Ctx) {
  const d = c.d;
  const fin = d.t >= d.config.dureeMinutes * 60;
  const debout = new Set(d.joueurs.filter((j) => !j.elimine).map(cleDe));
  if (!fin && debout.size > 1) return;

  const cles = [...new Set(d.joueurs.map(cleDe))];
  const lignes = cles.map((cle) => {
    const membres = d.joueurs.filter((j) => cleDe(j) === cle);
    const navires = d.navires.filter((n) => !n.coule && membres.some((m) => m.id === n.joueurId));
    return {
      cle,
      nom: d.mode === 'individuel' ? membres[0].pseudo : `Équipe ${membres.map((m) => m.pseudo).join(' & ')}`,
      points: membres.reduce((s, m) => s + m.score, 0),
      navires: navires.length,
      pv: Math.round(navires.reduce((s, n) => s + n.pv, 0)),
    };
  });
  lignes.sort((a, b) => b.points - a.points || b.navires - a.navires || b.pv - a.pv);
  const tete = lignes[0];
  const ex = lignes.filter((l) => l.points === tete.points && l.navires === tete.navires && l.pv === tete.pv);
  const gagnantes = ex.map((l) => l.cle);
  const vainqueur: VainqueurBN = {
    cles: gagnantes,
    vainqueurs: d.joueurs.filter((j) => gagnantes.includes(cleDe(j))).map((j) => j.id),
    titre: ex.length > 1 ? 'Égalité parfaite' : `${tete.nom} l’emporte`,
    histoire: lignes.map((l) => `${l.nom} : ${l.points} point(s), ${l.navires} navire(s)`).join(' · '),
    scores: lignes,
  };
  d.vainqueur = vainqueur;
  d.torpilles = [];
  note(c, `Fin de la bataille. ${vainqueur.titre}.`, true, true);
}

/** Fait avancer la simulation de `pasSecondes` de temps de jeu, par sous-pas de 0,1 s. Idempotent par construction (état -> état). */
export function avancerBN(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.vainqueur) return;
  const n = Math.max(1, Math.round(d.config.pasSecondes / PARAMS.sousPas));
  for (let i = 0; i < n && !d.vainqueur; i++) {
    avancerPas(c, PARAMS.sousPas);
    conclure(c);
  }
}
