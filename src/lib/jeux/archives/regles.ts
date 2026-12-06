/**
 * RÈGLES DE « CLUEDO : LES ARCHIVES DU TEMPS ».
 * Un artefact a disparu : une solution cachée (suspect + artefact + lieu + mobile), le reste des cartes est distribué.
 * Tour : [pouvoir] → déplacement → [hypothèse sur un lieu → réfutation privée] → terminer ou accuser.
 * Fonctions mutantes sur un Ctx (l'état est cloné par index.ts avant chaque appel).
 */
import type { ActionJoueur, Attente, Descripteur, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { imgCarte } from './images';
import { validerValeur } from '../descripteurs';
import type { Config } from './config';
import {
  CARTE_PAR_ID, CARTES, CARTES_PAR_CAT, CATEGORIES, DEPART, LIEUX, NOEUD_PAR_ID, NOEUDS, OBJETS, OBJET_PAR_ID, PERSOS, PERSO_PAR_CODE, PNJS, NB_PNJ_PAR_PARTIE, RELIQUES, distances, pnjDe, type ChoixPnj, type Pnj, type TypeIndice,
  type Categorie,
} from './donnees';

export interface Info { libelle: string; valeur: string }

/** Action PUBLIQUE d'un enquêteur, affichée sur la console (fiche du joueur + zoom). Jamais de secret : pas de carte montrée, pas d'objet trouvé. */
export interface ActionPub {
  type: 'hypothese' | 'ressourcement' | 'autre';
  icone: string;
  texte: string;
  /** Hypothèse : cartes proposées (ids) et réfutation (anonyme : oui / non). */
  hyp?: Solution & { refutee: boolean };
  /** Ressourcement : jours restants avant → après. */
  jours?: [number, number];
}

export interface JoueurAR {
  id: JoueurId;
  pseudo: string;
  place: number;
  ia?: boolean;
  perso: string;
  noeud: string;
  main: string[];
  elimine: boolean;
  /** Cartes que ce joueur SAIT ne pas être dans la solution (sa main, cartes vues, indices). */
  innocentes: string[];
  /** Cartes qu'on lui a montrées : carte → joueur qui la détient. */
  montrees: Record<string, JoueurId>;
  alternatives: { cat: Categorie; a: string; b: string }[];
  vusPNJ: string[];
  /** Les 8 PNJ (sur 17) présents dans la partie de CE joueur : le Gardien d'Atlantide + 7 tirés au hasard, différents pour chacun. */
  pnjActifs?: string[];
  lieuxVisites: string[];
  pouvoirUtilise: boolean;
  infos: Info[];
  /** Résultat du dernier entretien avec un PNJ (affiché au téléphone, effacé au tour suivant). */
  /** Numéro du dernier entretien (sert à n'afficher sa fenêtre de résultat qu'une fois). */
  pnjN?: number;
  pnjDernier?: { n?: number; choix?: string; cout?: number; code: string; nom: string; issue: 'ecoute' | 'succes' | 'echec' | 'depart'; lignes: string[]; confiance: number; incertain: boolean } | null;
  /** Premier tour : camp de base aléatoire, on interroge le PNJ présent ou on quitte le lieu. */
  debut?: boolean;
  /** Hypothèses locales : 2 par lieu ; au-delà, le lieu est bloqué jusqu'à la visite de 2 autres lieux (GDD V3). */
  quotas?: Record<string, number>;
  bloques?: Record<string, string[]>;
  /** (ancien) Consultation suprême d'Atlantide : remplacée par `indicesAtlantide`. */
  supremeUtilise?: boolean;
  /** Indices à 100 % déjà obtenus à l'Atlantide (1 par clé, 4 avec les 3 clés) : on ne les recompte jamais. */
  indicesAtlantide?: number;
  /** Sablier personnel : jours déjà consommés (voyage 1 à 3 jours, jour passé sur place = 1). Au-delà de `toursMax`, accusation obligatoire. */
  jours: number;
  /** Résultat de la dernière fouille, montré tout de suite à CE joueur seul (jamais à la table). */
  fouilleDernier?: { n: number; lieu: string; lourde: boolean; issue: 'objet' | 'indice' | 'piste' | 'rien'; objet?: string; carte?: string; lignes: string[] } | null;
  fouilleN?: number;
  /** Jours encore dépensables CE TOUR (budget de 6 jours par tour, partagé entre trajet et actions). */
  budget?: number;
  /** Ses 3 dernières actions publiques (la plus récente en premier). */
  actions?: ActionPub[];
  /** Camp de base : le site de départ de l'enquêteur. Analyse des pistes et ressourcement s'y font. */
  campId?: string;
  /** Objets en poche : reliques d'accès à l'Atlantide (permanentes) et objets d'échange (usage unique). */
  objets?: string[];
  /** Objets d'échange déjà remis : objet → nom du témoin. */
  troques?: Record<string, string>;
  /** État des fouilles par lieu d'enquête (personnel) : rien, rapide, approfondie. */
  fouilles?: Record<string, 'rapide' | 'approfondie'>;
  /** Pistes brutes (fouilles rapides) à recouper au camp de base : le lieu d'origine de chacune. */
  pistes?: string[];
  /** Témoignages non vérifiés : carte → fiabilité (%) de la meilleure source qui la dit hors solution. Ne grise jamais la carte. */
  doutes?: Record<string, number>;
  /** (ancien) Atlantide débloquée par l'analyse des 3 reliques : l'accès s'ouvre maintenant dès la 1re relique. */
  atlantideDebloquee?: boolean;
  /** Réfutations reçues pour sa dernière hypothèse : une carte par joueur capable de réfuter (liste vide = personne). Affichées en grand sur le téléphone de l'auteur. */
  refut?: { n: number; reponses: { par: string; parPerso: string; carte: string }[] } | null;
}

export type Etape =
  | 'pouvoir' | 'raccourci' | 'detection' | 'deplacement' | 'camp' | 'pnj_dialogue' | 'supreme' | 'hypothese' | 'h_suspect' | 'h_artefact' | 'h_mobile'
  | 'h_suspect_b' | 'h_artefact_b' | 'h_mobile_b'
  | 'fin' | 'a_suspect' | 'a_artefact' | 'a_lieu' | 'a_mobile';

export interface Solution { suspect: string; artefact: string; lieu: string; mobile: string }

export interface Hypothese extends Solution {
  auteur: JoueurId;
  /** Premier joueur à avoir réfuté (null = personne n'a pu réfuter). */
  refutePar: JoueurId | null;
  /** Tous les joueurs qui ont réfuté, dans l'ordre de la table. */
  refutePars?: JoueurId[];
  manche: number;
}

export interface EtatAR {
  /** Une hypothèse a déjà été formulée pendant ce tour : l'accusation est alors impossible jusqu'au tour suivant. */
  hypCeTour?: boolean;
  /** Identifiant de cette enquête (change à chaque nouvelle enquête dans le même salon). */
  partie?: string;
  /** Le sablier est vide : accusation obligatoire pour tout le monde, une dernière fois. */
  /** A-t-on voyagé (ou passé le jour) pendant ce tour ? Sinon un tour manqué coûte 1 jour. */
  aBouge?: boolean;
  /** Rythme des IA : instant (ms) avant lequel aucune IA ne rejoue (voir moteur.jouerIA). */
  iaPretA?: number;
  phase: 'tour' | 'refutation' | 'fin';
  manche: number;
  toursMax: number;
  premier: number; // index du premier joueur : une manche = un tour de table depuis lui
  actif: number; // index dans `ordre`
  ordre: JoueurId[];
  joueurs: JoueurAR[];
  solution: Solution;
  etape: Etape;
  brouillon: Record<string, string>;
  /** Réfutation en attente d'un humain : `file` = les réfutants suivants, qui montreront ensuite une carte à leur tour. */
  refutation: { refuter: JoueurId; options: string[]; file?: JoueurId[] } | null;
  fermes: string[];
  /** Objets encore cachés : lieu d'enquête → objet (révélé par une fouille approfondie). */
  cachettes?: Record<string, string>;
  /** Objets d'échange déjà reçus par chaque témoin : il ne peut pas reprendre le même. */
  pnjObjets?: Record<string, string[]>;
  journal: string[];
  /** Dernière action publique, tous joueurs confondus : c'est elle qu'agrandit le « zoom » de la console. */
  derniere?: { joueur: JoueurId; action: ActionPub } | null;
  narration: string;
  hypotheses: Hypothese[];
  hypCourante: Hypothese | null;
  vainqueur: { titre: string; vainqueurs: JoueurId[]; histoire: string } | null;
  mode: string;
  config: Config;
}

const empreinte = (s: string) => { let h = 5381; for (const ch of s) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return h.toString(36); };

export interface Ctx { d: EtatAR; ev: Evenement[]; rng: Rng; capture?: string[]; /** Dernière carte écartée par un indice (pour l'afficher). */ cible?: string }

// ------------------------------------------------------------------ Helpers

export const joueur = (d: EtatAR, id: JoueurId | null | undefined) => d.joueurs.find((j) => j.id === id);
export const joueurActif = (d: EtatAR) => joueur(d, d.ordre[d.actif])!;
export const nomCarte = (id: string) => CARTE_PAR_ID[id]?.nom ?? id;
const nomNoeud = (id: string) => NOEUD_PAR_ID[id].nom;
/** Portée d'un trajet, en jours : 4 pour tous, 5 pour l'Explorateur. */
const pasDe = (d: EtatAR, p: JoueurAR) => d.config.pas + (p.perso === 'explorateur' ? 1 : 0);
export const porteeDe = pasDe;
const aPouvoirActif = (p: JoueurAR) => (p.perso === 'cartographe' || p.perso === 'agent_temporel') && !p.pouvoirUtilise;
const cartesDeLHypothese = (h: Solution) => [h.suspect, h.artefact, h.lieu, h.mobile];

export function log(c: Ctx, texte: string, narrer = true) {
  c.d.journal.push(texte);
  if (c.d.journal.length > 40) c.d.journal.shift();
  if (narrer) c.d.narration = texte;
  c.ev.push({ type: 'journal', visibilite: { type: 'public' }, donnees: { texte } });
}

/** Dépense `n` jours : ils sortent du sablier personnel ET du budget du tour. */
function depenser(c: Ctx, p: JoueurAR, n: number) {
  p.jours = Math.min(c.d.toursMax, p.jours + n);
  p.budget = Math.max(0, budgetDe(p) - n);
  if (n > 0) c.d.aBouge = true; // un tour sans aucune dépense coûte quand même 1 jour (pas de blocage de la table)
}
/** Après une hypothèse, s'il reste du budget, l'enquêteur peut encore agir (2e hypothèse, fouille, témoin) ; sinon il finit son tour. */
function etapeApresHypothese(d: EtatAR, p: JoueurAR): EtatAR['etape'] {
  return NOEUD_PAR_ID[p.noeud].type === 'lieu' && budgetDe(p) > 0 ? 'hypothese' : 'fin';
}
/** Budget épuisé : plus rien à faire au site que de finir son tour. */
function apresDepense(c: Ctx, p: JoueurAR) {
  if (budgetDe(p) <= 0 && c.d.phase === 'tour' && ['hypothese', 'camp'].includes(c.d.etape) && !estAuCamp(p)) c.d.etape = 'fin';
}

/** Note une action publique (3 dernières par joueur + dernière action de la table, pour la console). */
function noter(c: Ctx, p: JoueurAR, a: ActionPub) {
  p.actions = [a, ...(p.actions ?? [])].slice(0, 3);
  c.d.derniere = { joueur: p.id, action: a };
}

function info(c: Ctx, p: JoueurAR, libelle: string, valeur: string) {
  p.infos.push({ libelle, valeur });
  c.capture?.push(valeur);
  if (p.infos.length > 25) p.infos.shift();
  c.ev.push({ type: 'info', visibilite: { type: 'prive', joueurs: [p.id] }, donnees: { libelle, valeur } });
}

const apprendreInnocente = (p: JoueurAR, id: string) => { if (!p.innocentes.includes(id)) p.innocentes.push(id); };

// ------------------------------------------------------------------ Indices (toujours véridiques)

/** Donne un indice vrai à `p` : « cette carte n'est pas la solution », ou « A ou B » dont l'un est la solution. */
function genererIndice(c: Ctx, p: JoueurAR, source: string, categorie?: Categorie, forcerAlternative = false): boolean {
  const { d, rng } = c;
  const sol = d.solution;
  const solIds = cartesDeLHypothese(sol);
  const inconnues = (cat?: Categorie) => CARTES.filter((k) => !solIds.includes(k.id) && !p.innocentes.includes(k.id) && (!cat || k.cat === cat));

  if ((!categorie || forcerAlternative) && (forcerAlternative || rng.suivant() < 0.4)) {
    const cat = categorie ?? rng.tirer(CATEGORIES).cat;
    const vrai = sol[cat];
    const autres = inconnues(cat);
    if (autres.length) {
      const faux = rng.tirer(autres).id;
      const [a, b] = rng.melanger([vrai, faux]);
      p.alternatives.push({ cat, a, b });
      info(c, p, source, `« ${CATEGORIES.find((x) => x.cat === cat)!.article} est ${nomCarte(a)}, ou bien ${nomCarte(b)}. »`);
      return true;
    }
  }
  const pool = inconnues(categorie);
  if (!pool.length) {
    info(c, p, source, categorie ? 'Rien d’anormal à signaler dans cette catégorie.' : '« Je n’ai plus rien à vous apprendre. »');
    return false;
  }
  const k = rng.tirer(pool);
  apprendreInnocente(p, k.id);
  c.cible = k.id;
  info(c, p, source, `« ${k.nom} n’a rien à voir avec cette affaire. »`);
  return true;
}

// ------------------------------------------------------------------ Création de la partie

export function creerEtat(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatAR> {
  const tries = [...joueurs].sort((a, b) => a.place - b.place);
  const humainsDabord = [...tries.filter((j) => !j.ia), ...tries.filter((j) => j.ia)];
  // Rejouer « avec les mêmes personnages » : ceux imposés par la config, les autres sont tirés au hasard parmi les restants.
  const imposes = new Map<string, string>();
  for (const j of humainsDabord) { const k = config.persos?.[j.id]; if (k && PERSO_PAR_CODE[k]) imposes.set(j.id, k); }
  const pris = new Set(imposes.values());
  const libres = rng.melanger(PERSOS.filter((k) => !pris.has(k.code)));
  const persoDe = new Map(humainsDabord.map((j) => [j.id, imposes.get(j.id) ?? libres.shift()!.code]));

  const solution: Solution = {
    suspect: rng.tirer(CARTES_PAR_CAT.suspect).id,
    artefact: rng.tirer(CARTES_PAR_CAT.artefact).id,
    lieu: rng.tirer(CARTES_PAR_CAT.lieu).id,
    mobile: rng.tirer(CARTES_PAR_CAT.mobile).id,
  };
  const reste = rng.melanger(CARTES.filter((k) => !cartesDeLHypothese(solution).includes(k.id)));
  const depart = rng.entier(tries.length);
  const SECONDAIRES = NOEUDS.filter((n) => n.type === 'secondaire').map((n) => n.id);

  const d: EtatAR = {
    phase: 'tour',
    manche: 1,
    toursMax: mode === 'course' ? Math.min(DUREE_COURSE, config.toursMax) : config.toursMax,
    premier: depart,
    actif: depart,
    ordre: tries.map((j) => j.id),
    joueurs: tries.map((j) => {
      const camp = rng.tirer(SECONDAIRES);
      return {
        id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, perso: persoDe.get(j.id)!, noeud: camp, campId: camp, debut: false, jours: 0, main: [],
        elimine: false, innocentes: [], montrees: {}, alternatives: [], vusPNJ: [], lieuxVisites: [], pouvoirUtilise: false, infos: [],
        objets: [], troques: {}, fouilles: {}, pistes: [], atlantideDebloquee: false,
      };
    }),
    solution,
    etape: 'deplacement',
    brouillon: {},
    refutation: null,
    fermes: [],
    cachettes: {},
    pnjObjets: {},
    journal: [],
    narration: '',
    hypotheses: [],
    hypCourante: null,
    vainqueur: null,
    mode,
    config,
  };
  reste.forEach((k, i) => d.joueurs[(i + depart) % d.joueurs.length].main.push(k.id));
  for (const p of d.joueurs) p.innocentes = [...p.main];
  // Les 8 objets (3 reliques, 5 objets d'échange) sont cachés dans 8 des 16 sites hors Atlantide (lieux d'enquête et sites secondaires), un par site.
  const lieuxEnquete = rng.melanger(NOEUDS.filter((n) => n.id !== 'atlantide').map((n) => n.id));
  rng.melanger(OBJETS.map((o) => o.id)).forEach((objet, i) => { d.cachettes![lieuxEnquete[i]] = objet; });
  completerPnj(d, rng);
  // Mécénat : le Directeur de Banque commence avec un objet d'échange (retiré des cachettes).
  for (const p of d.joueurs) {
    if (p.perso !== 'financier') continue;
    const site = Object.keys(d.cachettes!).find((x) => OBJET_PAR_ID[d.cachettes![x]].cat === 'echange');
    if (site) { (p.objets ??= []).push(d.cachettes![site]); delete d.cachettes![site]; }
  }
  // Identifiant de CETTE enquête (change à chaque nouvelle enquête dans le même salon) : sert à remettre à zéro les carnets et fenêtres déjà vues sur les téléphones.
  d.partie = empreinte(JSON.stringify(solution) + d.joueurs.map((j) => `${j.id}${j.perso}${j.main.join(',')}`).join('|'));

  const c: Ctx = { d, ev: [], rng };
  log(c, 'Un artefact a disparu des Archives du Temps. L’enquête commence.');
  const conservateur = d.joueurs.find((p) => p.perso === 'conservateur');
  if (conservateur) genererIndice(c, conservateur, 'Inventaire', 'artefact');
  const collectionneur = d.joueurs.find((p) => p.perso === 'collectionneur');
  if (collectionneur) genererIndice(c, collectionneur, 'Cabinet de curiosités', 'mobile');
  evenementManche(c);
  debutTour(c);
  return { etat: c.d, evenements: c.ev };
}

// ------------------------------------------------------------------ Déroulé des tours

function debutTour(c: Ctx) {
  const { d } = c;
  const p = joueurActif(d);
  d.brouillon = {};
  d.refutation = null;
  d.hypCourante = null;
  p.pnjDernier = null;
  p.fouilleDernier = null;
  d.aBouge = false;
  d.hypCeTour = false;
  p.budget = BUDGET_TOUR;
  const vide = enFinDeSablier(d, p);
  // Sablier vide : dernière tentative désespérée, quitte ou double (accusation obligatoire, où que l'on soit).
  d.etape = vide ? 'a_suspect' : aPouvoirActif(p) ? 'pouvoir' : 'deplacement';
  log(c, vide
    ? `Le sablier de ${p.pseudo} est vide : dernière tentative, quitte ou double !`
    : `${p.pseudo}, ${PERSO_PAR_CODE[p.perso].nom.toLowerCase()}, mène l’enquête (${joursRestants(d, p)} jours restants, ${BUDGET_TOUR} jours à répartir ce tour).`);
}

function evenementManche(c: Ctx) {
  const { d, rng } = c;
  d.fermes = [];
  if (d.mode !== 'vivantes') return;
  const tirage = rng.suivant();
  if (tirage < 0.4) {
    const libres = LIEUX.filter((l) => !d.joueurs.some((p) => p.noeud === l.id));
    if (libres.length) {
      const l = rng.tirer(libres);
      d.fermes = [l.id];
      log(c, `Faille temporelle : ${l.nom} est inaccessible pendant cette manche.`, false);
    }
  } else if (tirage < 0.7) {
    const solIds = cartesDeLHypothese(d.solution);
    const pool = CARTES.filter((k) => !solIds.includes(k.id));
    const k = rng.tirer(pool);
    for (const p of d.joueurs) apprendreInnocente(p, k.id);
    log(c, `Un témoin des Archives affirme publiquement que ${k.nom} n’est pas impliqué(e).`, false);
  }
}

export function terminer(c: Ctx, gagnant: JoueurAR | null) {
  const { d } = c;
  const s = d.solution;
  const histoire = `${nomCarte(s.suspect)} a dérobé ${nomCarte(s.artefact)} à ${nomCarte(s.lieu)}. Mobile : ${nomCarte(s.mobile)}.`;
  d.phase = 'fin';
  d.refutation = null;
  d.vainqueur = gagnant
    ? { titre: `${gagnant.pseudo} a résolu l’affaire des Archives !`, vainqueurs: [gagnant.id], histoire }
    : { titre: 'Les Archives se referment : l’enquête est classée sans suite.', vainqueurs: [], histoire };
  log(c, `${d.vainqueur.titre} ${histoire}`);
}

/** Les enquêteurs jouent dans l'ordre du temps : celui qui a consommé le moins de jours joue (à égalité, le suivant autour de la table). */
function finTour(c: Ctx) {
  const { d } = c;
  const vivants = d.joueurs.filter((p) => !p.elimine);
  if (!vivants.length) return terminer(c, null);
  // Un tour sans aucune dépense de jours (ou laissé filer) coûte quand même une journée : la table ne reste jamais bloquée.
  const sortant = joueurActif(d);
  if (!d.aBouge && !sortant.elimine) sortant.jours = Math.min(d.toursMax, sortant.jours + 1);
  // Le « jour du monde » est celui du joueur le plus en retard : chaque jour franchi déclenche paliers et failles temporelles.
  const avant = d.manche;
  d.manche = Math.max(avant, Math.min(d.toursMax, 1 + Math.min(...vivants.map((p) => p.jours)))); // le jour du monde ne recule jamais (ressourcement)
  for (let m = avant + 1; m <= d.manche; m++) palierSablier(c, d.toursMax - m + 1);
  if (d.manche > avant) evenementManche(c);
  let meilleur = -1;
  for (let k = 1; k <= d.ordre.length; k++) {
    const idx = (d.actif + k) % d.ordre.length;
    const x = joueur(d, d.ordre[idx])!;
    if (x.elimine) continue;
    if (meilleur < 0 || x.jours < joueur(d, d.ordre[meilleur])!.jours) meilleur = idx;
  }
  d.actif = meilleur;
  debutTour(c);
}

function arriver(c: Ctx, p: JoueurAR, noeudId: string, coutImpose?: number) {
  const { d } = c;
  const n = NOEUD_PAR_ID[noeudId];
  // Un voyage coûte la durée en jours du trajet le plus court (0 à 4, 5 pour l'Explorateur) : rester sur place est gratuit, le reste du budget sert à agir.
  const cout = coutImpose ?? (trajetsDe(d, p).get(noeudId) ?? 0);
  const avant = p.noeud;
  depenser(c, p, cout);
  noter(c, p, { type: 'autre', icone: avant === noeudId ? '📍' : '🧭', texte: avant !== noeudId ? `Trajet → ${n.nom} (${cout} j)` : `Reste à ${n.nom}` });
  if (avant === noeudId) log(c, `${p.pseudo} reste à ${n.nom}.`, false);
  if (avant !== noeudId) {
    log(c, `${p.pseudo} se rend à ${n.nom} (${cout} jour${cout > 1 ? 's' : ''} de voyage).`);
    // Un lieu saturé se rouvre quand on a visité 2 autres lieux.
    for (const [lieu, vus] of Object.entries(p.bloques ?? {})) {
      if (lieu === noeudId) continue;
      if (!vus.includes(noeudId)) vus.push(noeudId);
      if (vus.length >= 2) {
        delete p.bloques![lieu];
        (p.quotas ??= {})[lieu] = 0;
        info(c, p, 'Archives', `${nomNoeud(lieu)} est de nouveau exploitable : tu peux y formuler des hypothèses.`);
      }
    }
  }
  p.noeud = noeudId;
  if (noeudId === p.campId) { d.etape = aAnalyser(p) || pnjDisponible(p, noeudId) || peutSeRessourcer(d, p) ? 'camp' : 'fin'; return; }
  if (n.type === 'secondaire') {
    if (pnjDisponible(p, noeudId)) ouvrirDialogue(c, p, noeudId);
    else {
      const t = pnjPour(p, noeudId);
      if (t) info(c, p, t.nom, '« Je vous ai déjà tout dit. »');
      else info(c, p, nomNoeud(noeudId), 'Aucun témoin ne t’attend ici dans cette enquête.');
      d.etape = 'fin';
    }
    return;
  }
  if (!p.lieuxVisites.includes(noeudId)) {
    p.lieuxVisites.push(noeudId);
    if (p.perso === 'archeologue' && p.lieuxVisites.length <= 3) genererIndice(c, p, 'Fouilles', 'artefact');
  }
  d.etape = 'hypothese';
}

/** Le PNJ du site est-il encore à consulter pour ce joueur ? */
/** Donne à chaque joueur ses 8 PNJ : le Gardien d'Atlantide + 7 tirés au hasard. Sert aussi à mettre à niveau une partie commencée avant cette règle. */
export function completerPnj(d: EtatAR, rng: Ctx['rng']) {
  for (const p of d.joueurs) {
    if (p.pnjActifs) continue;
    p.pnjActifs = ['roi_atlante', ...rng.melanger(PNJS.filter((k) => k.code !== 'roi_atlante')).slice(0, NB_PNJ_PAR_PARTIE - 1).map((k) => k.code)];
  }
}
/** Témoin présent sur ce site POUR CE JOUEUR : seulement si le PNJ fait partie de ses 8 PNJ de la partie. */
export const pnjPour = (p: JoueurAR, noeudId: string): Pnj | undefined => {
  const pnj = pnjDe(noeudId);
  return pnj && (!p.pnjActifs || p.pnjActifs.includes(pnj.code)) ? pnj : undefined;
};
export const pnjDisponible = (p: JoueurAR, noeudId: string) => { const pnj = pnjPour(p, noeudId); return !!pnj && !p.vusPNJ.includes(pnj.code); };

function ouvrirDialogue(c: Ctx, p: JoueurAR, noeudId: string) {
  const pnj = pnjPour(p, noeudId)!;
  log(c, `${p.pseudo} s’entretient avec ${pnj.nom} (${NOEUD_PAR_ID[noeudId].nom}).`);
  c.d.etape = 'pnj_dialogue';
}

/** Chances qu'un PNJ dise vrai selon son niveau de confiance (≈ 70 % en moyenne sur les 17 PNJ ; l'Archiviste est infaillible). */
/** Fiabilité n/5 = n chances sur 5 que l'indice soit vrai (1/5 = 20 %, 5/5 = 100 %). */
export const pVrai = (pnj: Pnj) => Math.min(1, Math.max(0, pnj.confiance / 5));
export const etoiles = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);
export const QUOTA_HYPOTHESES = 2;
/** Jours qu'il reste à ce joueur sur son sablier personnel. */
export const joursRestants = (d: EtatAR, p: JoueurAR) => Math.max(0, d.toursMax - p.jours);
export const enFinDeSablier = (d: EtatAR, p: JoueurAR) => p.jours >= d.toursMax;
/** Atlantide est verrouillée au départ : elle s'ouvre dès la première relique (clé) découverte. */
/** L'Atlantide s'ouvre dès la PREMIÈRE relique (clé) découverte. */
export const accesAtlantide = (p: JoueurAR) => p.noeud === 'atlantide' || nbReliques(p) >= 1;
/** Indices à 100 % que donnent les clés : 1 par clé, et 1 de plus (bonus) avec les 3 clés (1, 2, 4). */
export const indicesAtlantideTotal = (nbCles: number) => (nbCles >= RELIQUES.length ? nbCles + 1 : nbCles);
/** Indices encore disponibles : non cumulable, on ne recompte jamais ceux déjà accordés (indicesAtlantide). */
export const indicesAtlantideDispo = (p: JoueurAR) => Math.max(0, indicesAtlantideTotal(nbReliques(p)) - (p.indicesAtlantide ?? 0));
export const objetsDe = (p: JoueurAR) => p.objets ?? [];
export const nbReliques = (p: JoueurAR) => objetsDe(p).filter((id) => OBJET_PAR_ID[id]?.cat === 'relique').length;
export const estAuCamp = (p: JoueurAR) => !!p.campId && p.noeud === p.campId;
/** Coût en jours d'une fouille approfondie. */
export const coutApprofondie = (_p: JoueurAR) => 2;
/** Budget de jours d'un tour : à répartir entre le trajet et les actions ; on ne peut jamais le dépasser. */
export const BUDGET_TOUR = 6;
export const COUT_FOUILLE_LEGERE = 1;
export const COUT_HYPOTHESE = 3;
/** Accusation : 15 jours du sablier, la seule action hors budget de tour. Avec moins de 15 jours restants (ou le sablier vide), elle reste possible : quitte ou double. */
export const COUT_ACCUSATION = 15;
export const budgetDe = (p: JoueurAR) => p.budget ?? BUDGET_TOUR;
/** Mode « Course contre le temps » : durée du sablier, en jours. */
export const DUREE_COURSE = 40;
/** Ressourcement au camp de base : possible sous 30 jours restants, +5 jours en échange du tour (ni fouille, ni indice). */
export const SEUIL_RESSOURCEMENT = 30;
export const GAIN_RESSOURCEMENT = 5;
/** Le Médecin Naturaliste regagne 8 jours au lieu de 5 (Cure de repos). */
export const gainRessourcement = (p: JoueurAR) => (p.perso === 'medecin_naturaliste' ? 8 : GAIN_RESSOURCEMENT);
export const peutSeRessourcer = (d: EtatAR, p: JoueurAR) => !p.elimine && estAuCamp(p) && p.jours > 0 && joursRestants(d, p) < SEUIL_RESSOURCEMENT;
/** Reste-t-il quelque chose à analyser au camp : des pistes brutes ? */
export const aAnalyser = (p: JoueurAR) => (p.pistes?.length ?? 0) > 0;

/** Paliers du Sablier des Archives, proportionnels à sa durée : 60 / 40 / 20 / 10 jours pour 80 jours (75 % / 50 % / 25 % / 12,5 %). */
/** Jours restants auxquels le sablier change de palier, proportionnels à sa durée : 75 / 50 / 25 / 12,5 % (60 j → 45, 30, 15, 8 · 80 j → 60, 40, 20, 10 · 100 j → 75, 50, 25, 13). */
export const PALIERS_SABLIER: [number, string][] = [
  [0.75, 'Anomalie mineure : les premières failles apparaissent dans la chronologie.'],
  [0.5, 'Instabilité temporelle : le passé vacille.'],
  [0.25, 'Alerte : les Archives se désagrègent.'],
  [0.125, 'Effondrement imminent : le dernier sable s’écoule !'],
];
export const joursDesPaliers = (toursMax: number) => PALIERS_SABLIER.map(([r]) => Math.round(toursMax * r));

function palierSablier(c: Ctx, restants: number) {
  const { d } = c;
  for (const [r, texte] of PALIERS_SABLIER) if (restants === Math.round(d.toursMax * r)) log(c, `⏳ ${restants} jours restants. ${texte}`);
}

/** Nombre de cartes qu'un témoignage de PNJ écarte (3 pour la Linguiste, qui déchiffre les glyphes). */
export const nbEcartees = (p: JoueurAR) => (p.perso === 'linguiste' ? 3 : 2);

/**
 * Témoignage d'un PNJ à un enquêteur humain : il écarte 2 cartes d'une catégorie (« n'ont rien à voir avec cette affaire »).
 * Selon son niveau de confiance il peut se tromper : une des cartes citées est alors la bonne (trompeur).
 * Rien n'est coché automatiquement dans le carnet : le joueur doit recouper (sinon la vérité se lirait à l'auto-coche).
 */
const CAT_DU_TYPE: Partial<Record<TypeIndice, Categorie>> = { Suspects: 'suspect', Artefacts: 'artefact', Mobiles: 'mobile', Lieux: 'lieu', Chronologie: 'lieu' };
export const ICONE_INDICE: Record<TypeIndice, string> = { Fouilles: '⛏️', Artefacts: '🏺', Suspects: '🕵️', Mobiles: '📜', Lieux: '📍', Chronologie: '⏳' };

/** Choix du témoin encore utiles et payables : pas de choix qui n'apprendrait plus rien, ni qui coûte plus de jours qu'il n'en reste. */
/** Coût d'un entretien pour CE joueur : l'Envoyé Diplomatique paie 1 jour de moins (minimum 1). */
export const coutPnjPour = (p: JoueurAR, pnj: Pnj) => Math.max(1, pnj.cout - (p.perso === 'envoye_diplomatique' ? 1 : 0));

export function choixDisponibles(d: EtatAR, p: JoueurAR, pnj: Pnj): { i: number; ch: ChoixPnj }[] {
  const cout = coutPnjPour(p, pnj);
  if (joursRestants(d, p) < cout || budgetDe(p) < cout) return []; // dans la limite du solde du tour
  return pnj.choix.map((ch, i) => ({ i, ch })).filter(({ ch }) => {
    const cat = CAT_DU_TYPE[ch.type];
    if (!cat) return true; // Fouilles : il y a toujours un site sans objet à écarter
    return CARTES.some((k) => k.cat === cat && k.id !== d.solution[cat] && !p.innocentes.includes(k.id));
  });
}
/** Au moins une question de ce témoin est encore utile et payable ce tour-ci. */
export const peutInterroger = (d: EtatAR, p: JoueurAR) => { const k = pnjPour(p, p.noeud); return !!k && choixDisponibles(d, p, k).length > 0; };
/** Objets d'échange que ce joueur peut troquer à ce témoin (il n'accepte jamais deux fois le même objet). */
export const objetsTroquables = (d: EtatAR, p: JoueurAR, pnj: Pnj) =>
  pnj.troc ? objetsDe(p).filter((id) => OBJET_PAR_ID[id]?.cat === 'echange' && !(d.pnjObjets?.[pnj.code] ?? []).includes(id)) : [];

/**
 * Indice d'un témoin sur le type choisi : il ÉCARTE des possibilités (jamais la solution toute faite).
 * Il est vrai avec n chances sur 5 (fiabilité) ; faux, il écarte à tort la vraie carte. `sur` (troc) : 100 % vrai.
 */
function temoignagePnj(c: Ctx, p: JoueurAR, pnj: Pnj, type: TypeIndice, sur = false) {
  const { d, rng } = c;
  const sol = d.solution;
  const vrai = sur || rng.suivant() < pVrai(pnj);
  const source = `${pnj.nom} ${etoiles(pnj.confiance)} · ${type}`;
  const n = nbEcartees(p);
  const liste = (noms: string[]) => (noms.length > 1 ? `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}` : noms[0]);

  if (type === 'Fouilles') {
    // Écarte des sites où RIEN n'est caché (faux : l'un d'eux cache bel et bien un objet).
    const cache = d.cachettes ?? {};
    const vides = NOEUDS.filter((x) => !cache[x.id]);
    const occupes = NOEUDS.filter((x) => cache[x.id]);
    const neufs = vides.filter((x) => p.fouilles?.[x.id] !== 'approfondie');
    const pool = (neufs.length >= n ? neufs : vides).slice();
    const cites = vrai || !occupes.length ? rng.melanger(pool).slice(0, n) : rng.melanger([rng.tirer(occupes), ...rng.melanger(pool).slice(0, n - 1)]);
    info(c, p, source, `« Inutile de creuser à ${liste(cites.map((x) => x.nom))} : rien n’y est caché. »`);
    return;
  }

  const cat = CAT_DU_TYPE[type]!;
  const horsSolution = CARTES.filter((k) => k.cat === cat && k.id !== sol[cat]);
  const inconnues = horsSolution.filter((k) => !p.innocentes.includes(k.id));
  const pool = (inconnues.length >= n ? inconnues : horsSolution).slice();
  const cites = vrai ? rng.melanger(pool).slice(0, n) : rng.melanger([CARTE_PAR_ID[sol[cat]], ...rng.melanger(horsSolution).slice(0, n - 1)]);
  for (const k of cites) (p.doutes ??= {})[k.id] = Math.max(p.doutes[k.id] ?? 0, Math.round(pVrai(pnj) * 100));
  if (type === 'Chronologie') {
    // Même élimination d'un lieu, dite par l'époque : « tel lieu (telle époque) n'a rien à voir ».
    const datés = cites.map((k) => `${k.nom} (${NOEUD_PAR_ID[k.id]?.epoque ?? 'époque inconnue'})`);
    info(c, p, source, `« Les chronologies sont formelles : ${liste(datés)} ${cites.length > 1 ? 'n’ont' : 'n’a'} rien à voir avec cette affaire. »`);
    return;
  }
  const noms = cites.map((k) => k.nom);
  info(c, p, source, `« ${liste(noms)} ${noms.length > 1 ? 'n’ont' : 'n’a'} rien à voir avec cette affaire. »`);
}

/** Fouille sur place. Rapide (1 jour) : une piste brute à recouper au camp. Approfondie (2 jours) : un indice confirmé, ou l'objet caché ici. */
/**
 * Fouille légère (1 jour, discrète : rien n'est affiché à la table) ou lourde (2 jours, bruyante : la table apprend seulement le TYPE de résultat,
 * jamais l'objet ni l'élément innocenté).
 */
function fouiller(c: Ctx, p: JoueurAR, approfondie: boolean) {
  const { d } = c;
  const n = NOEUD_PAR_ID[p.noeud];
  depenser(c, p, approfondie ? coutApprofondie(p) : COUT_FOUILLE_LEGERE);
  (p.fouilles ??= {})[p.noeud] = approfondie ? 'approfondie' : 'rapide';
  c.capture = []; c.cible = undefined; // on retient ce que la fouille révèle pour l'afficher tout de suite au joueur
  const memo = (issue: 'objet' | 'indice' | 'piste' | 'rien', objet?: string) => {
    p.fouilleN = (p.fouilleN ?? 0) + 1;
    p.fouilleDernier = { n: p.fouilleN, lieu: n.nom, lourde: approfondie, issue, objet, carte: issue === 'indice' ? c.cible : undefined, lignes: c.capture ?? [] };
    c.capture = undefined; c.cible = undefined;
  };
  if (!approfondie) {
    (p.pistes ??= []).push(p.noeud);
    info(c, p, 'Fouille légère', `Piste brute relevée à ${n.nom} : à recouper au camp de base.`);
    memo('piste');
    log(c, `${p.pseudo} fouille discrètement ${n.nom}.`, false);
    apresDepense(c, p);
    return;
  }
  let resultat: 'artefact' | 'indice' | 'rien' = 'rien';
  let trouve: string | undefined;
  const objet = d.cachettes?.[p.noeud];
  if (objet && OBJET_PAR_ID[objet].cat === 'relique') {
    // Une relique reste sur place : chaque enquêteur peut la découvrir à son tour (sinon l'Atlantide ne s'ouvrirait jamais pour les suivants).
    if (!objetsDe(p).includes(objet)) {
      (p.objets ??= []).push(objet);
      info(c, p, 'Fouille lourde', `Tu découvres une relique : ${OBJET_PAR_ID[objet].nom} ! Elle reste sur place : tu en gardes la trace, pas l’objet.`);
      resultat = 'artefact'; trouve = objet;
    } else resultat = genererIndice(c, p, `Fouille lourde · ${n.nom}`) ? 'indice' : 'rien';
  } else if (objet) {
    delete d.cachettes![p.noeud];
    (p.objets ??= []).push(objet);
    info(c, p, 'Fouille lourde', `Tu découvres un objet : ${OBJET_PAR_ID[objet].nom} !`);
    resultat = 'artefact'; trouve = objet;
  } else resultat = genererIndice(c, p, `Fouille lourde · ${n.nom}`) ? 'indice' : 'rien';
  memo(resultat === 'artefact' ? 'objet' : resultat, trouve);
  // Signal générique à la table (le résultat exact reste secret).
  const signal = resultat === 'artefact' ? 'a permis de découvrir… un artefact' : resultat === 'indice' ? 'a permis de découvrir… un indice qui innocente' : 'a été réalisée sans succès';
  noter(c, p, { type: 'autre', icone: '🔨', texte: `Fouille lourde · ${n.nom} : ${signal}` });
  log(c, `La fouille lourde de ${p.pseudo} à ${n.nom} ${signal}.`);
  apresDepense(c, p);
}

/** Ressourcement : +5 jours de sablier, mais le tour est passé (pas de fouille, pas d'indice). Possible tant qu'il reste moins de 30 jours. */
function seRessourcer(c: Ctx, p: JoueurAR) {
  const { d } = c;
  const avant = joursRestants(d, p);
  p.jours = Math.max(0, p.jours - gainRessourcement(p));
  d.aBouge = true; // le tour est « utilisé » : pas de jour perdu en plus
  noter(c, p, { type: 'ressourcement', icone: '⛺', texte: `Ressourcement au camp (+${gainRessourcement(p)} j)`, jours: [avant, joursRestants(d, p)] });
  log(c, `${p.pseudo} se ressource au camp de base : ${avant} → ${joursRestants(d, p)} jours, mais il passe son tour.`);
  finTour(c);
}

/** Analyse au camp de base (1 jour) : les pistes brutes deviennent des indices confirmés. */
function analyser(c: Ctx, p: JoueurAR) {
  const { d } = c;
  noter(c, p, { type: 'autre', icone: '📜', texte: 'Analyse des pistes · camp de base' });
  depenser(c, p, 1);
  for (const lieu of p.pistes ?? []) {
    genererIndice(c, p, `Analyse · ${nomNoeud(lieu)}`);
    if (p.perso === 'cryptographe') genererIndice(c, p, `Décryptage · ${nomNoeud(lieu)}`); // Décryptage : 2 indices par piste
  }
  p.pistes = [];
  log(c, `${p.pseudo} analyse ses pistes au camp de base.`, false);
}

/** Entretien avec le PNJ du site : écouter (1 témoignage), le presser (2 témoignages, mais n/5 de chances qu'il coopère) ou partir. */
/** `valeur` : 'partir' | `choix:${i}` | `choix:${i}:${objet}` (troc : l'objet est perdu, l'indice est sûr à 100 %). L'entretien coûte `pnj.cout` jours. */
function entretien(c: Ctx, p: JoueurAR, noeudId: string, valeur: string) {
  const { d } = c;
  const pnj = pnjPour(p, noeudId)!;
  p.pnjN = (p.pnjN ?? 0) + 1;
  const base = { n: p.pnjN, code: pnj.code, nom: pnj.nom, confiance: pnj.confiance, incertain: !p.ia };
  if (valeur === 'partir') {
    p.pnjDernier = { ...base, issue: 'depart', lignes: [] };
    log(c, `${p.pseudo} salue ${pnj.nom} et poursuit son chemin.`, false);
    return;
  }
  const [, i, objet] = valeur.split(':');
  const choix = pnj.choix[Number(i)];
  depenser(c, p, coutPnjPour(p, pnj)); // l'entretien prend du temps
  p.vusPNJ.push(pnj.code);
  const troc = !!objet;
  if (troc) {
    p.objets = objetsDe(p).filter((x) => x !== objet);
    (p.troques ??= {})[objet] = pnj.nom;
    ((d.pnjObjets ??= {})[pnj.code] ??= []).push(objet);
  }
  c.capture = [];
  const nb = p.perso === 'historienne' ? 2 : 1;
  for (let k = 0; k < nb; k++) {
    // Les IA reçoivent toujours des éliminations vraies ; les humains, des témoignages vrais n fois sur 5 (sauf troc : 100 %).
    if (p.ia) {
      const cat = CAT_DU_TYPE[choix.type] ?? c.rng.tirer(CATEGORIES).cat;
      for (let m = 0; m < nbEcartees(p); m++) genererIndice(c, p, `${pnj.nom} · ${choix.type}`, cat);
    } else temoignagePnj(c, p, pnj, choix.type, troc);
  }
  noter(c, p, { type: 'autre', icone: troc ? '🤝' : '💬', texte: troc ? 'Troc avec objet d’échange' : 'Témoignage PNJ recueilli' });
  p.pnjDernier = { ...base, incertain: !p.ia && !troc, issue: troc ? 'succes' : 'ecoute', lignes: c.capture, choix: choix.label, cout: coutPnjPour(p, pnj) };
  c.capture = undefined;
  log(c, troc ? `${p.pseudo} troque un objet avec ${pnj.nom} contre une information sûre.` : `${p.pseudo} repart avec des informations de ${pnj.nom}.`, troc);
}

// ------------------------------------------------------------------ Hypothèse et réfutation

function lancerHypothese(c: Ctx, p: JoueurAR) {
  const { d } = c;
  const h: Hypothese = {
    auteur: p.id, suspect: d.brouillon.suspect, artefact: d.brouillon.artefact, mobile: d.brouillon.mobile,
    lieu: p.noeud, refutePar: null, manche: d.manche,
  };
  depenser(c, p, COUT_HYPOTHESE);
  d.hypCeTour = true;
  d.hypotheses.push(h);
  d.hypCourante = h;
  const q = ((p.quotas ??= {})[p.noeud] = (p.quotas[p.noeud] ?? 0) + 1);
  if (q >= QUOTA_HYPOTHESES) {
    (p.bloques ??= {})[p.noeud] = [];
    info(c, p, 'Archives', `Quota de ${QUOTA_HYPOTHESES} hypothèses atteint à ${nomNoeud(p.noeud)} : visite 2 autres lieux pour le rouvrir.`);
  }
  d.brouillon = {};
  log(c, `${p.pseudo} : « Je pense que c’est ${nomCarte(h.suspect)}, avec ${nomCarte(h.artefact)}, à ${nomCarte(h.lieu)}. Mobile : ${nomCarte(h.mobile).toLowerCase()}. »`);

  // Tous les joueurs capables de réfuter montrent une carte, l'un après l'autre dans l'ordre de la table.
  const cartes = cartesDeLHypothese(h);
  const n = d.ordre.length;
  const debut = d.ordre.indexOf(p.id);
  const refuteurs: JoueurId[] = [];
  for (let k = 1; k < n; k++) {
    const q = joueur(d, d.ordre[(debut + k) % n])!;
    if (q.main.some((id) => cartes.includes(id))) refuteurs.push(q.id);
  }
  p.refut = { n: d.hypotheses.length, reponses: [] };
  noter(c, p, { type: 'hypothese', icone: '🔭', texte: 'Hypothèse formulée', hyp: { suspect: h.suspect, artefact: h.artefact, lieu: h.lieu, mobile: h.mobile, refutee: refuteurs.length > 0 } });
  if (!refuteurs.length) {
    log(c, 'Personne ne peut réfuter cette hypothèse !');
    d.etape = etapeApresHypothese(d, p);
    return;
  }
  h.refutePar = refuteurs[0];
  h.refutePars = [...refuteurs];
  log(c, `${refuteurs.map((id) => joueur(d, id)!.pseudo).join(', ')} ${refuteurs.length > 1 ? 'sont' : 'est'} en mesure de réfuter.`, false);
  suiteRefutation(c, refuteurs);
}

/**
 * Fait réfuter les joueurs de `file`, dans l'ordre. Chacun montre une carte à l'auteur :
 * de préférence une qu'il lui a DÉJÀ montrée (elle ne lui apprend rien de plus) ; sinon, s'il n'a qu'une carte possible, elle part toute seule ;
 * sinon le joueur choisit (la partie attend sa réponse, puis reprend avec le suivant).
 */
function suiteRefutation(c: Ctx, file: JoueurId[]) {
  const { d } = c;
  const h = d.hypCourante!;
  const auteur = joueur(d, h.auteur)!;
  const cartes = cartesDeLHypothese(h);
  const reste = [...file];
  while (reste.length) {
    const q = joueur(d, reste.shift()!)!;
    const options = q.main.filter((id) => cartes.includes(id));
    if (!options.length) continue;
    const dejaVues = options.filter((id) => auteur.montrees[id] === q.id);
    // Un humain choisit lui-même (les cartes déjà montrées sont signalées) ; une IA montre d'office une carte déjà vue.
    if ((q.ia && dejaVues.length) || options.length === 1) {
      montrerCarte(c, q, dejaVues.length ? c.rng.tirer(dejaVues) : options[0]);
      continue;
    }
    d.phase = 'refutation';
    d.refutation = { refuter: q.id, options, file: reste };
    return;
  }
  d.phase = 'tour';
  d.refutation = null;
  d.etape = etapeApresHypothese(d, auteur);
}

/** Enregistre la carte montrée par `q` à l'auteur de l'hypothèse (sans toucher au déroulé). */
function montrerCarte(c: Ctx, q: JoueurAR, carteId: string) {
  const { d } = c;
  const h = d.hypCourante!;
  const auteur = joueur(d, h.auteur)!;
  auteur.montrees[carteId] = q.id;
  apprendreInnocente(auteur, carteId);
  info(c, auteur, 'Réfutation', `${q.pseudo} vous montre : ${nomCarte(carteId)}.`);
  (auteur.refut ??= { n: d.hypotheses.length, reponses: [] }).reponses.push({ par: q.pseudo, parPerso: q.perso, carte: carteId });
  if (auteur.perso === 'alchimiste') genererIndice(c, auteur, 'Distillation', CARTE_PAR_ID[carteId].cat);
  log(c, `${q.pseudo} réfute l’hypothèse en montrant une carte à ${auteur.pseudo}.`, false);
}

/** Un joueur (ou le minuteur) a choisi la carte à montrer : on l'enregistre puis on passe au réfutant suivant. */
function montrer(c: Ctx, q: JoueurAR, carteId: string) {
  const file = c.d.refutation?.file ?? [];
  montrerCarte(c, q, carteId);
  suiteRefutation(c, file);
}

/** Annule un « rester » qui n'a rien donné : on revient au tout premier menu du tour (rien n'a été dépensé). */
function retourDeplacement(c: Ctx, p: JoueurAR) {
  if (p.actions?.[0]?.texte.startsWith('Reste à')) p.actions.shift();
  c.d.etape = aPouvoirActif(p) ? 'pouvoir' : 'deplacement';
}

function accuser(c: Ctx, p: JoueurAR) {
  const { d } = c;
  const b = d.brouillon;
  const s = d.solution;
  const juste = b.suspect === s.suspect && b.artefact === s.artefact && b.lieu === s.lieu && b.mobile === s.mobile;
  log(c, `${p.pseudo} porte son accusation : ${nomCarte(b.suspect)}, ${nomCarte(b.artefact)}, ${nomCarte(b.lieu)}, ${nomCarte(b.mobile).toLowerCase()}.`);
  d.brouillon = {};
  // L'accusation coûte 15 jours ; sans eux, c'est un quitte ou double : juste = victoire, faux = éliminé comme d'habitude.
  p.jours = Math.min(d.toursMax, p.jours + COUT_ACCUSATION);
  if (juste) return terminer(c, p);
  noter(c, p, { type: 'autre', icone: '⚖️', texte: 'Accusation erronée : écarté(e)' });
  p.elimine = true;
  log(c, `${p.pseudo} s’est trompé(e) et quitte l’enquête. Ses cartes serviront encore à réfuter.`);
  finTour(c);
}

// ------------------------------------------------------------------ Descripteurs (ce que le téléphone propose)

/** Cartes proposables : on masque celles que le joueur sait déjà hors de la solution (sa main, cartes montrées, éliminations certaines). */
function optionsCartes(cat: Categorie, j?: JoueurAR) {
  const toutes = CARTES_PAR_CAT[cat];
  const utiles = j ? toutes.filter((k) => !j.innocentes.includes(k.id)) : toutes;
  // Même pourcentage d'innocence que dans le carnet : seulement quand un témoignage non vérifié en donne un.
  return (utiles.length ? utiles : toutes).map((k) => ({
    valeur: k.id, libelle: k.nom, image: imgCarte(k.cat, k.id),
    ...(j?.doutes?.[k.id] && j.doutes[k.id] < 100 ? { badge: `🛡 ${j.doutes[k.id]} % innocent` } : {}),
  }));
}

/** « Brouiller la piste » : dès qu'on connaît une carte innocente, on peut la proposer à la place de sa vraie piste pour ne pas se trahir (surtout quand il n'en reste qu'une). */
const connuesInnocentes = (cat: Categorie, j: JoueurAR) => CARTES_PAR_CAT[cat].filter((k) => j.innocentes.includes(k.id) || j.main.includes(k.id));
const brouilleDispo = (cat: Categorie, j: JoueurAR) => connuesInnocentes(cat, j).length > 0;
const OPTION_BROUILLER = { valeur: '__brouiller', libelle: '🌫️ Brouiller la piste…', badge: 'cartes déjà innocentées' };
/** Les cartes d'une catégorie que ce joueur sait innocentes (pour brouiller). */
const optionsInnocentes = (cat: Categorie, j: JoueurAR) => [
  ...connuesInnocentes(cat, j).map((k) => ({ valeur: k.id, libelle: k.nom, image: imgCarte(k.cat, k.id), badge: '100 % innocent' })),
  { valeur: '__retour', libelle: '↩️ Retour à mon choix' },
];

/** Sites que ce joueur ne peut pas traverser ni rejoindre ce tour-ci : sites fermés par une faille, et Atlantide tant qu'elle lui est fermée. */
export const sitesBloques = (d: EtatAR, p: JoueurAR) => (accesAtlantide(p) ? d.fermes : [...d.fermes, 'atlantide']);

/** Durée (en jours) du trajet le plus court vers chaque monument atteignable, sites bloqués exclus. */
export const trajetsDe = (d: EtatAR, p: JoueurAR) => distances(p.noeud, sitesBloques(d, p));

/**
 * Où ce joueur peut-il aller ce tour-ci ? Seulement ce qui est à 1 à 4 jours de trajet (5 pour l'Explorateur), plus rester sur place.
 * Voie de secours : si rien d'autre n'est à portée (ex. site fermé par une faille), on propose les sites
 * les plus proches pour ne jamais rester prisonnier d'un lieu.
 */
export function destinations(d: EtatAR, p: JoueurAR) {
  const dist = trajetsDe(d, p);
  const pas = pasDe(d, p);
  const tous = NOEUDS.filter((n) => dist.has(n.id)).map((n) => ({ n, dist: dist.get(n.id)! }));
  let ok = tous.filter((x) => x.dist <= pas);
  if (!ok.some((x) => x.dist > 0)) {
    const autres = tous.filter((x) => x.dist > 0);
    const mini = Math.min(...autres.map((x) => x.dist));
    ok = [...ok, ...autres.filter((x) => x.dist === mini)];
  }
  return ok.sort((a, b) => a.dist - b.dist || a.n.nom.localeCompare(b.n.nom, 'fr'));
}

/** Raccourci temporel du Cartographe : n'importe quel site, sauf les sites fermés et Atlantide tant qu'elle est bloquée. */
export const destinationsRaccourci = (d: EtatAR, p: JoueurAR) => NOEUDS.filter((n) => n.id !== p.noeud && !sitesBloques(d, p).includes(n.id));

/** Fouilles possibles ici : rapide (+1 jour) et approfondie (+2 jours), une fois chacune par site. Tous les sites se fouillent, secondaires compris. */
/** Fouilles proposées : seulement celles dont le coût tient dans le budget du tour ET dans le sablier. */
/** Rien n'a encore été dépensé ce tour : on peut revenir au choix du déplacement (utile après « Rester où je suis » quand il n'y a plus rien à faire ici). */
const retourPossible = (d: EtatAR, j: JoueurAR) => !d.aBouge && !d.hypCeTour && budgetDe(j) === BUDGET_TOUR && !j.pnjDernier && !j.fouilleDernier;
const OPTION_RETOUR_DEP = { valeur: '__retour_dep', libelle: '↩️ Revenir au choix du déplacement' };
function optionsFouille(d: EtatAR, j: JoueurAR) {
  const peut = (cout: number) => budgetDe(j) >= cout && joursRestants(d, j) >= cout;
  return [
    ...(!j.fouilles?.[j.noeud] && peut(COUT_FOUILLE_LEGERE) ? [{ valeur: 'fouille_rapide', libelle: `🔎 Fouille légère (${COUT_FOUILLE_LEGERE} jour, discrète) : une piste brute à recouper au camp` }] : []),
    ...(j.fouilles?.[j.noeud] !== 'approfondie' && peut(coutApprofondie(j)) ? [{ valeur: 'fouille_approfondie', libelle: `🔦 Fouille lourde (${coutApprofondie(j)} jours, visible de tous) : un indice confirmé ou un objet` }] : []),
  ];
}

const optionAccuser = (d: EtatAR, j: JoueurAR) => ({
  valeur: 'accuser',
  libelle: joursRestants(d, j) >= COUT_ACCUSATION
    ? `⚖️ Accuser maintenant, d’où que tu sois (coûte ${COUT_ACCUSATION} jours, une seule chance)`
    : `⚠️ Accusation désespérée (moins de ${COUT_ACCUSATION} jours) : quitte ou double`,
});

export function descripteursAR(d: EtatAR, j: JoueurAR): Descripteur[] {
  if (d.phase === 'fin') return [];
  if (d.phase === 'refutation') {
    if (d.refutation?.refuter !== j.id) return [];
    const auteur = joueur(d, d.hypCourante!.auteur)!;
    const dejaVue = (id: string) => auteur.montrees[id] === j.id;
    return [{
      id: 'montrer', type: 'choix',
      libelle: `Plusieurs de tes cartes réfutent cette hypothèse : laquelle montres-tu à ${auteur.pseudo} en secret ? Astuce : une carte déjà montrée à ${auteur.pseudo} ne lui apprend rien de plus.`,
      options: [...d.refutation.options].sort((a, b) => Number(dejaVue(b)) - Number(dejaVue(a)))
        .map((id) => ({ valeur: id, libelle: nomCarte(id), image: imgCarte(CARTE_PAR_ID[id].cat, id), ...(dejaVue(id) ? { badge: `👁 Déjà montrée à ${auteur.pseudo}` } : {}) })),
    }];
  }
  if (joueurActif(d).id !== j.id || j.elimine) return [];

  switch (d.etape) {
    case 'pouvoir':
      return [{
        id: 'pouvoir', type: 'choix', libelle: 'Veux-tu utiliser ton pouvoir ?',
        options: [{ valeur: 'non', libelle: 'Continuer sans pouvoir' }, { valeur: 'oui', libelle: PERSO_PAR_CODE[j.perso].actif ?? 'Utiliser mon pouvoir' }],
      }];
    case 'raccourci':
      return [{
        id: 'dest', type: 'choix', libelle: 'Où le raccourci temporel te mène-t-il ?',
        options: destinationsRaccourci(d, j).map((n) => ({ valeur: n.id, libelle: `${n.nom} (${n.type === 'lieu' ? 'enquête' : pnjPour(j, n.id) ? 'témoin' : 'sans témoin'}) · 1 jour` })),
      }];
    case 'detection':
      return [{ id: 'categorie', type: 'choix', libelle: 'Quelle catégorie sonder ?', options: CATEGORIES.map((x) => ({ valeur: x.cat, libelle: x.titre })) }];
    case 'deplacement':
      return [{
        id: 'dest', type: 'choix', libelle: `Où vas-tu ? (trajets de 0 à ${pasDe(d, j)} jours · ⏳ ${budgetDe(j)}/${BUDGET_TOUR} jours à dépenser ce tour)`,
        options: destinations(d, j).map(({ n, dist }) => ({
          valeur: n.id,
          libelle: `${dist === 0 ? 'Rester à ' : ''}${n.nom} · ${n.type === 'lieu' ? 'enquête' : !pnjPour(j, n.id) ? 'sans témoin' : j.vusPNJ.includes(n.pnj!) ? 'témoin déjà consulté' : 'témoin'} · ${dist} jour${dist > 1 ? 's' : ''}`,
        })),
      }];
    case 'hypothese':
      return [{
        id: 'hypothese', type: 'choix',
        libelle: `Tu es à ${nomNoeud(j.noeud)} (${j.fouilles?.[j.noeud] === 'approfondie' ? 'fouillé à fond' : j.fouilles?.[j.noeud] === 'rapide' ? 'fouille légère faite' : 'non fouillé'}) · ⏳ ${budgetDe(j)}/${BUDGET_TOUR} jours à dépenser ce tour. ${j.bloques?.[j.noeud] ? 'Quota d’hypothèses épuisé ici : visite 2 autres lieux pour le rouvrir.' : `Une hypothèse ? (${j.quotas?.[j.noeud] ?? 0}/${QUOTA_HYPOTHESES} ici)`}`,
        options: [
          ...optionsFouille(d, j),
          // Une seule hypothèse par tour (et 2 par lieu).
          ...(j.bloques?.[j.noeud] || d.hypCeTour || budgetDe(j) < COUT_HYPOTHESE ? [] : [{ valeur: 'oui', libelle: `Formuler une hypothèse ici (${COUT_HYPOTHESE} jours)` }]),
          ...(j.noeud === 'atlantide' && indicesAtlantideDispo(j) > 0 ? [{ valeur: 'supreme', libelle: `🔱 Consulter l’Atlantide : 1 indice à 100 % au choix (${indicesAtlantideDispo(j)} disponible${indicesAtlantideDispo(j) > 1 ? 's' : ''}, grâce à tes ${nbReliques(j)} clé${nbReliques(j) > 1 ? 's' : ''})` }] : []),
          ...(pnjDisponible(j, j.noeud) && peutInterroger(d, j) ? [{ valeur: 'pnj', libelle: `Interroger ${pnjPour(j, j.noeud)!.nom} (${pnjPour(j, j.noeud)!.cout} jour${pnjPour(j, j.noeud)!.cout > 1 ? 's' : ''})` }] : []),
          ...(d.hypCeTour ? [] : [optionAccuser(d, j)]),
          ...(retourPossible(d, j) ? [OPTION_RETOUR_DEP] : []),
          { valeur: 'non', libelle: 'Terminer sans autre action' },
        ],
      }];
    case 'h_suspect': return [{ id: 'suspect', type: 'choix', libelle: 'Qui soupçonnes-tu ?', options: [...optionsCartes('suspect', j), ...(brouilleDispo('suspect', j) ? [OPTION_BROUILLER] : [])] }];
    case 'h_artefact': return [{ id: 'artefact', type: 'choix', libelle: 'Quel artefact a été dérobé ?', options: [...optionsCartes('artefact', j), ...(brouilleDispo('artefact', j) ? [OPTION_BROUILLER] : [])] }];
    case 'h_mobile': return [{ id: 'mobile', type: 'choix', libelle: 'Pour quel mobile ?', options: [...optionsCartes('mobile', j), ...(brouilleDispo('mobile', j) ? [OPTION_BROUILLER] : [])] }];
    case 'h_suspect_b': return [{ id: 'suspect_b', type: 'choix', libelle: '🌫️ Brouiller la piste : quel suspect DÉJÀ INNOCENTÉ proposes-tu à la place ? Les autres ne sauront pas que tu le sais.', options: optionsInnocentes('suspect', j) }];
    case 'h_artefact_b': return [{ id: 'artefact_b', type: 'choix', libelle: '🌫️ Brouiller la piste : quel artefact DÉJÀ INNOCENTÉ proposes-tu à la place ?', options: optionsInnocentes('artefact', j) }];
    case 'h_mobile_b': return [{ id: 'mobile_b', type: 'choix', libelle: '🌫️ Brouiller la piste : quel mobile DÉJÀ INNOCENTÉ proposes-tu à la place ?', options: optionsInnocentes('mobile', j) }];
    case 'supreme':
      return [{ id: 'supreme', type: 'choix', libelle: `🔱 Oracle de l’Atlantide : quelle catégorie veux-tu éliminer avec certitude ? (${indicesAtlantideDispo(j)} indice${indicesAtlantideDispo(j) > 1 ? 's' : ''} disponible${indicesAtlantideDispo(j) > 1 ? 's' : ''})`, options: CATEGORIES.map((x) => ({ valeur: x.cat, libelle: x.titre })) }];
    case 'pnj_dialogue': {
      const pnj = pnjPour(j, j.noeud)!;
      const troquables = objetsTroquables(d, j, pnj);
      const pct = Math.round(pVrai(pnj) * 100);
      return [{
        id: 'pnj', type: 'choix', libelle: `${pnj.nom} : « ${pnj.parole} »`,
        options: [
          ...choixDisponibles(d, j, pnj).flatMap(({ i, ch }) => [
            { valeur: `choix:${i}`, libelle: `${ICONE_INDICE[ch.type]} ${ch.label} · ${ch.type} · ${pnj.cout} j · ${pct} % de chances qu’il dise vrai` },
            ...troquables.map((id) => ({ valeur: `choix:${i}:${id}`, libelle: `🎁 ${ch.label} contre « ${OBJET_PAR_ID[id].nom} » (perdu) · réponse sûre à 100 %` })),
          ]),
          { valeur: 'partir', libelle: j.debut ? '↩️ Quitter le lieu sans l’interroger' : '↩️ Le remercier et poursuivre' },
        ],
      }];
    }
    case 'camp': {
      const pnj = pnjPour(j, j.noeud);
      const nbPistes = j.pistes?.length ?? 0;
      return [{
        id: 'camp', type: 'choix',
        libelle: `Camp de base · ${nomNoeud(j.noeud)}. ${nbPistes} piste${nbPistes > 1 ? 's' : ''} brute${nbPistes > 1 ? 's' : ''} à recouper.`,
        options: [
          ...(peutSeRessourcer(d, j) ? [{ valeur: 'ressourcer', libelle: `⛺ Me ressourcer : +${gainRessourcement(j)} jours (${joursRestants(d, j)} → ${Math.min(d.toursMax, joursRestants(d, j) + gainRessourcement(j))}), mais je passe mon tour : ni fouille, ni indice` }] : []),
          ...(aAnalyser(j) && joursRestants(d, j) >= 1 && budgetDe(j) >= 1 ? [{ valeur: 'analyser', libelle: `🧪 Analyser et recouper (1 jour)${nbPistes ? ` : ${nbPistes} piste${nbPistes > 1 ? 's' : ''} → indices confirmés` : ''}` }] : []),
          ...(pnj && pnjDisponible(j, j.noeud) ? [{ valeur: 'pnj', libelle: `Interroger ${pnj.nom}` }] : []),
          ...optionsFouille(d, j),
          ...(retourPossible(d, j) ? [OPTION_RETOUR_DEP] : []),
          { valeur: 'quitter', libelle: 'Quitter le camp' },
        ],
      }];
    }
    case 'fin':
      return [{
        id: 'fin', type: 'choix', libelle: 'Que fais-tu pour finir ton tour ?',
        options: [
          ...optionsFouille(d, j),
          ...(pnjDisponible(j, j.noeud) && peutInterroger(d, j) && !estAuCamp(j) ? [{ valeur: 'pnj', libelle: `Interroger ${pnjPour(j, j.noeud)!.nom}` }] : []),
          { valeur: 'terminer', libelle: `Terminer mon tour${budgetDe(j) > 0 ? ` (il te reste ${budgetDe(j)} jour${budgetDe(j) > 1 ? 's' : ''} non dépensé${budgetDe(j) > 1 ? 's' : ''})` : ''}` },
          ...(j.perso === 'horloger' && !j.pouvoirUtilise ? [{ valeur: 'rejouer', libelle: 'Remontage : me déplacer à nouveau (1 fois)' }] : []),
          // L'accusation se fait de n'importe quel lieu, mais pas dans le même tour qu'une hypothèse.
          ...(d.hypCeTour ? [] : [optionAccuser(d, j)]),
          ...(retourPossible(d, j) ? [OPTION_RETOUR_DEP] : []),
        ],
      }];
    case 'a_suspect':
      return [{ id: 'a_suspect', type: 'choix', libelle: 'Accusation : qui est le coupable ?', options: [...(enFinDeSablier(d, j) ? [] : [{ valeur: '__annuler', libelle: '← Finalement, non' }]), ...optionsCartes('suspect', j)] }];
    case 'a_artefact': return [{ id: 'a_artefact', type: 'choix', libelle: 'Accusation : quel artefact ?', options: optionsCartes('artefact', j) }];
    case 'a_lieu': return [{ id: 'a_lieu', type: 'choix', libelle: 'Accusation : dans quel lieu ?', options: optionsCartes('lieu', j) }];
    case 'a_mobile': return [{ id: 'a_mobile', type: 'choix', libelle: 'Accusation : quel mobile ?', options: optionsCartes('mobile', j) }];
  }
}

export function attenteAR(d: EtatAR): Attente {
  if (d.phase === 'fin') return { attendus: [], dureeSecondes: null };
  if (d.phase === 'refutation') return { attendus: [d.refutation!.refuter], dureeSecondes: d.config.dureeReponseSecondes };
  return { attendus: [d.ordre[d.actif]], dureeSecondes: d.config.dureeTourSecondes };
}

export function validerAR(d: EtatAR, joueurId: JoueurId, a: ActionJoueur): Validation {
  const j = joueur(d, joueurId);
  if (!j) return { ok: false, raison: 'Joueur inconnu' };
  const desc = descripteursAR(d, j).find((x) => x.id === a.id);
  if (!desc) return { ok: false, raison: 'Action indisponible' };
  return validerValeur(desc, a.valeur);
}

// ------------------------------------------------------------------ Application des actions

/**
 * Quand il n'y a plus rien d'autre à faire que « terminer », on ne demande plus rien au joueur :
 * menu d'hypothèse sans autre choix → on passe à la fin de tour ; fin de tour sans autre choix que « terminer mon tour » → le tour se ferme tout seul.
 */
function simplifierEtape(c: Ctx) {
  const { d } = c;
  for (let i = 0; i < 3; i++) {
    if (d.phase !== 'tour') return;
    const p = joueurActif(d);
    if (p.elimine) return;
    const desc = descripteursAR(d, p)[0];
    const valeurs = desc && desc.type === 'choix' ? desc.options.map((o) => o.valeur) : [];
    if (!valeurs.length) return;
    if (d.etape === 'hypothese' && valeurs.every((v) => v === 'non')) { d.etape = 'fin'; continue; }
    if (d.etape === 'camp' && valeurs.every((v) => v === 'quitter')) { d.etape = 'fin'; continue; }
    if (d.etape === 'fin' && valeurs.every((v) => v === 'terminer')) { finTour(c); }
    return;
  }
}

export function appliquerAR(c: Ctx, p: JoueurAR, a: ActionJoueur) {
  appliquerBrut(c, p, a);
  simplifierEtape(c);
}

function appliquerBrut(c: Ctx, p: JoueurAR, a: ActionJoueur) {
  const { d } = c;
  const v = a.valeur as string;

  if (d.phase === 'refutation') return montrer(c, p, v);

  switch (d.etape) {
    case 'pouvoir':
      if (v === 'oui') d.etape = p.perso === 'cartographe' ? 'raccourci' : 'detection';
      else d.etape = 'deplacement';
      return;
    case 'raccourci':
      p.pouvoirUtilise = true;
      log(c, `${p.pseudo} ouvre un raccourci temporel.`);
      return arriver(c, p, v, 1);
    case 'detection':
      p.pouvoirUtilise = true;
      genererIndice(c, p, 'Détection d’anomalie', v as Categorie);
      d.etape = 'deplacement';
      return;
    case 'deplacement':
      return arriver(c, p, v);
    case 'hypothese':
      if (v === '__retour_dep') return retourDeplacement(c, p);
      if (v === 'fouille_rapide') return fouiller(c, p, false);
      if (v === 'fouille_approfondie') return fouiller(c, p, true);
      if (v === 'pnj') return ouvrirDialogue(c, p, p.noeud);
      if (v === 'supreme') { d.etape = 'supreme'; return; }
      if (v === 'accuser') { d.brouillon = {}; d.etape = 'a_suspect'; return; }
      d.etape = v === 'oui' ? 'h_suspect' : 'fin';
      return;
    case 'supreme':
      if (indicesAtlantideDispo(p) <= 0) { d.etape = 'hypothese'; return; }
      p.indicesAtlantide = (p.indicesAtlantide ?? 0) + 1;
      noter(c, p, { type: 'autre', icone: '🔱', texte: 'Consultation de l’Atlantide' });
      log(c, `${p.pseudo} consulte les oracles d’Atlantide.`);
      genererIndice(c, p, 'Oracle de l’Atlantide', v as Categorie);
      d.etape = 'hypothese'; // il peut en utiliser un autre s'il lui en reste
      return;
    case 'pnj_dialogue':
      entretien(c, p, p.noeud, v);
      if (p.debut) { p.debut = false; d.etape = 'deplacement'; } else d.etape = estAuCamp(p) ? 'camp' : NOEUD_PAR_ID[p.noeud].type === 'lieu' && budgetDe(p) > 0 ? 'hypothese' : 'fin';
      return;
    case 'camp':
      if (v === '__retour_dep') return retourDeplacement(c, p);
      if (v === 'fouille_rapide' || v === 'fouille_approfondie') return fouiller(c, p, v === 'fouille_approfondie');
      if (v === 'ressourcer') return seRessourcer(c, p);
      if (v === 'analyser') return analyser(c, p);
      if (v === 'pnj') return ouvrirDialogue(c, p, p.noeud);
      d.etape = 'fin';
      return;
    case 'h_suspect': if (v === '__brouiller') { d.etape = 'h_suspect_b'; return; } d.brouillon.suspect = v; d.etape = 'h_artefact'; return;
    case 'h_artefact': if (v === '__brouiller') { d.etape = 'h_artefact_b'; return; } d.brouillon.artefact = v; d.etape = 'h_mobile'; return;
    case 'h_mobile': if (v === '__brouiller') { d.etape = 'h_mobile_b'; return; } d.brouillon.mobile = v; return lancerHypothese(c, p);
    case 'h_suspect_b': if (v === '__retour') { d.etape = 'h_suspect'; return; } d.brouillon.suspect = v; d.etape = 'h_artefact'; return;
    case 'h_artefact_b': if (v === '__retour') { d.etape = 'h_artefact'; return; } d.brouillon.artefact = v; d.etape = 'h_mobile'; return;
    case 'h_mobile_b': if (v === '__retour') { d.etape = 'h_mobile'; return; } d.brouillon.mobile = v; return lancerHypothese(c, p);
    case 'fin':
      if (v === '__retour_dep') return retourDeplacement(c, p);
      if (v === 'fouille_rapide' || v === 'fouille_approfondie') return fouiller(c, p, v === 'fouille_approfondie');
      if (v === 'pnj') return ouvrirDialogue(c, p, p.noeud);
      if (v === 'terminer') return finTour(c);
      if (v === 'rejouer') {
        p.pouvoirUtilise = true;
        log(c, `${p.pseudo} remonte le temps et repart en enquête.`);
        d.etape = 'deplacement';
        return;
      }
      d.brouillon = {};
      d.etape = 'a_suspect';
      return;
    case 'a_suspect':
      if (v === '__annuler') { d.etape = 'fin'; return; }
      d.brouillon.suspect = v; d.etape = 'a_artefact'; return;
    case 'a_artefact': d.brouillon.artefact = v; d.etape = 'a_lieu'; return;
    case 'a_lieu': d.brouillon.lieu = v; d.etape = 'a_mobile'; return;
    case 'a_mobile': d.brouillon.mobile = v; return accuser(c, p);
  }
}

/** Minuteur expiré : la réfutation choisit au hasard ; un tour inachevé est simplement terminé. */
export function avancerAR(c: Ctx) {
  const { d } = c;
  if (d.phase === 'fin') return;
  if (d.phase === 'refutation') {
    const r = d.refutation!;
    const auteur = joueur(d, d.hypCourante!.auteur)!;
    const dejaVues = r.options.filter((id) => auteur.montrees[id] === r.refuter); // montrer une carte déjà vue ne révèle rien de plus
    montrer(c, joueur(d, r.refuter)!, c.rng.tirer(dejaVues.length ? dejaVues : r.options));
    simplifierEtape(c);
    return;
  }
  const p = joueurActif(d);
  if (enFinDeSablier(d, p)) {
    p.elimine = true;
    log(c, `${p.pseudo} n’a pas osé accuser : son enquête est classée.`);
    return finTour(c);
  }
  noter(c, p, { type: 'autre', icone: '⏸', texte: 'Tour passé sans action' });
  log(c, `${p.pseudo} a laissé filer le temps.`, false);
  d.brouillon = {};
  finTour(c);
}
