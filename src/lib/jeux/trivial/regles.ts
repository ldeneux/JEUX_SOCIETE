/**
 * RÈGLES DU QUIZ (usage familial) — fonctions pures.
 * Chacun joue à son tour : une question lue à voix haute, quatre choix. Zéro bonus, zéro malus : une erreur ne retire rien.
 * Dans un thème, `objectif` bonnes réponses le valident ; il faut valider `partsRequises` thèmes pour gagner.
 * La victoire se vérifie à la fin du tour de table, pour que tout le monde ait joué autant de questions.
 * Mode « adapté » : chacun choisit sa tranche d'âge sur son téléphone et reçoit des questions de son âge (sinon les plus proches).
 * Mode « table commune » : les tranches actives de la console servent à tout le monde.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { banqueDe, editionJouable, themesJouables, type QuestionTr } from './banque';
import { ageActif, TRANCHES, type Config, type Tranche, LIBELLE_TRANCHE } from './config';
import type { EtatTr, JoueurTr } from './etat';

export interface Ctx { d: EtatTr; ev: Evenement[]; rng: Rng }

export const joueurDe = (d: EtatTr, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const courant = (d: EtatTr) => d.joueurs[d.courant];
export const LETTRES = ['A', 'B', 'C', 'D'] as const;
/** Garde-fou : au bout de ce nombre de tours, la partie s'arrête et les bonnes réponses départagent. */
export const MAX_TOURS = 25;
const ko = (raison: string): Validation => ({ ok: false, raison });

function note(c: Ctx, texte: string) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 30) c.d.journal.splice(0, c.d.journal.length - 30);
}
const pub = (c: Ctx, type: string, donnees: Record<string, unknown>) => c.ev.push({ type, visibilite: { type: 'public' }, donnees });

// ------------------------------------------------------------------ Choix de la question

const rang = (t: Tranche) => TRANCHES.indexOf(t);

/** Tranches visées pour ce joueur. */
export function cibles(d: EtatTr, j: JoueurTr): Tranche[] {
  if (d.mode === 'adapte') return j.tranches?.length ? j.tranches : [j.tranche ?? 'ADU'];
  const a = TRANCHES.filter((t) => ageActif(d.config, t));
  return a.length ? a : [...TRANCHES];
}
/** Écart minimal (en nombre de tranches) entre la question et les tranches visées. */
export function ecart(q: QuestionTr, visees: Tranche[]): number {
  let m = 99;
  for (const a of q.ages) for (const t of visees) m = Math.min(m, Math.abs(rang(a) - rang(t)));
  return m;
}

export const banqueJoueur = (d: EtatTr, j?: JoueurTr) => banqueDe(j?.edition ?? d.config.edition);
export const partsDe = (d: EtatTr, j: JoueurTr) => j.partsRequises ?? d.partsRequises;
/** Ce joueur a-t-il fait tous ses choix de départ (âge, édition) ? */
export const pret = (d: EtatTr, j: JoueurTr) => j.ia || ((d.mode !== 'adapte' || !!j.tranche) && (!d.config.editionParJoueur || !!j.edition));

function themesPour(d: EtatTr, j: JoueurTr): string[] {
  const tous = themesJouables(banqueJoueur(d, j)).map((t) => t.id);
  const restants = tous.filter((t) => !j.valides.includes(t));
  return restants.length ? restants : tous;
}

function tirerQuestion(c: Ctx, theme: string) {
  const d = c.d;
  const j = courant(d);
  const banque = banqueJoueur(d, j);
  const duTheme = banque.questions.filter((q) => q.theme === theme);
  let pool = duTheme.filter((q) => !d.vus.includes(q.id));
  if (!pool.length) { // toutes posées : on recommence ce thème
    const ids = new Set(duTheme.map((q) => q.id));
    d.vus = d.vus.filter((id) => !ids.has(id));
    pool = duTheme;
  }
  const visees = cibles(d, j);
  const mini = Math.min(...pool.map((q) => ecart(q, visees)));
  const q = c.rng.tirer(pool.filter((x) => ecart(x, visees) === mini));
  d.vus.push(q.id);
  const base = [q.bonne, ...q.faux];
  const expl = ['', ...q.explFaux];
  const ordre = c.rng.melanger([0, 1, 2, 3]);
  d.courante = {
    id: q.id, theme, texte: q.question, choix: ordre.map((i) => base[i]), bonne: ordre.indexOf(0), expl: ordre.map((i) => expl[i]),
    orale: q.orale, detail: q.detail, image: q.image, difficulte: q.difficulte, niveau: q.niveau ?? LIBELLE_TRANCHE[q.ages[0]].split(' · ')[0], ecart: mini, reponse: null, correct: null,
  };
  d.propositions = [];
  d.phase = 'question';
}

function debutTour(c: Ctx) {
  const d = c.d;
  const themes = themesPour(d, courant(d));
  if (themes.length > 1) {
    d.propositions = c.rng.melanger(themes).slice(0, 6);
    d.phase = 'theme';
  } else {
    tirerQuestion(c, themes[0]);
  }
}

function demarrer(c: Ctx) {
  c.d.courant = 0;
  c.d.tour = 1;
  for (const j of c.d.joueurs) j.partsRequises = Math.max(1, Math.min(c.d.config.parts, themesJouables(banqueJoueur(c.d, j)).length));
  note(c, `${courant(c.d).pseudo} ouvre la partie.`);
  debutTour(c);
}

export function creerEtatTr(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatTr> {
  const parPlace = [...joueurs].sort((a, b) => a.place - b.place);
  const nbThemes = themesJouables(banqueDe(config.edition)).length;
  const d: EtatTr = {
    config, mode: mode === 'commun' ? 'commun' : 'adapte',
    joueurs: parPlace.map((j): JoueurTr => ({
      id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia,
      tranche: j.ia ? rng.tirer<Tranche>(['PREADO', 'ADO', 'ADU']) : null, bonnes: 0, posees: 0, parTheme: {}, valides: [],
    })),
    courant: 0, tour: 1, phase: 'question', propositions: [], courante: null, vus: [],
    partsRequises: Math.max(1, Math.min(config.parts, nbThemes)), nbThemes, journal: [], compteur: 0, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  if (d.joueurs.some((j) => !pret(d, j))) { d.phase = 'age'; note(c, 'Chacun fait ses choix sur son téléphone.'); }
  else demarrer(c);
  return { etat: c.d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteTr(d: EtatTr): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  switch (d.phase) {
    case 'age': return { attendus: d.joueurs.filter((j) => !pret(d, j)).map((j) => j.id), dureeSecondes: 60 };
    case 'theme': return { attendus: [courant(d).id], dureeSecondes: 20 };
    case 'question': return { attendus: [courant(d).id], dureeSecondes: d.config.tempsTour };
    case 'revelation': return { attendus: [courant(d).id], dureeSecondes: d.config.tempsRevelation };
  }
}

// ------------------------------------------------------------------ Validation

export function validerTr(d: EtatTr, joueurId: JoueurId, action: ActionJoueur): Validation {
  if (d.fin) return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  const v = action.valeur;
  // Badges de tranches : modifiables à tout moment, même hors de son tour
  if (action.id === 'tranches') {
    if (d.mode !== 'adapte' || !j.tranche) return ko('Choisis d’abord ta tranche d’âge');
    if (typeof v !== 'string' || !(TRANCHES as readonly string[]).includes(v)) return ko('Tranche d’âge inconnue');
    const actives = cibles(d, j);
    return actives.length === 1 && actives[0] === v ? ko('Garde au moins une tranche') : { ok: true };
  }
  if (d.phase === 'age') {
    if (action.id === 'edition') return d.config.editionParJoueur && typeof v === 'string' && editionJouable(v) ? { ok: true } : ko('Édition indisponible');
    if (action.id !== 'age' || d.mode !== 'adapte') return ko('Choisis ta tranche d’âge');
    return typeof v === 'string' && (TRANCHES as readonly string[]).includes(v) ? { ok: true } : ko('Tranche d’âge inconnue');
  }
  if (courant(d).id !== joueurId) return ko('Ce n’est pas ton tour');
  if (d.phase === 'theme') {
    if (action.id !== 'theme') return ko('Choisis un thème');
    return typeof v === 'string' && d.propositions.includes(v) ? { ok: true } : ko('Thème non proposé');
  }
  if (d.phase === 'question') {
    if (action.id !== 'repondre') return ko('Réponds à la question');
    return typeof v === 'string' && (LETTRES as readonly string[]).includes(v) ? { ok: true } : ko('Réponse inconnue');
  }
  return action.id === 'suite' ? { ok: true } : ko('Passe à la question suivante');
}

// ------------------------------------------------------------------ Application

function repondre(c: Ctx, j: JoueurTr, idx: number | null) {
  const q = c.d.courante!;
  q.reponse = idx;
  q.correct = idx !== null && idx === q.bonne;
  j.posees++;
  const nomTheme = banqueJoueur(c.d, j).themes.find((t) => t.id === q.theme)?.nom ?? q.theme;
  if (q.correct) {
    j.bonnes++;
    j.parTheme[q.theme] = (j.parTheme[q.theme] ?? 0) + 1;
    note(c, `${j.pseudo} répond juste (${nomTheme}).`);
    if (j.parTheme[q.theme] >= c.d.config.objectif && !j.valides.includes(q.theme)) {
      j.valides.push(q.theme);
      note(c, `${j.pseudo} valide le thème ${nomTheme} !`);
      pub(c, 'theme_valide', { joueur: j.id, theme: q.theme });
    }
  } else {
    note(c, idx === null ? `${j.pseudo} n’a pas répondu à temps.` : `${j.pseudo} se trompe (${nomTheme}).`);
  }
  pub(c, 'reponse', { joueur: j.id, theme: q.theme, correct: q.correct });
  c.d.phase = 'revelation';
}

function verifierFin(c: Ctx) {
  const d = c.d;
  const finalistes = d.joueurs.filter((j) => j.valides.length >= partsDe(d, j));
  if (!finalistes.length && d.tour <= MAX_TOURS) return;
  const pool = finalistes.length ? finalistes : d.joueurs;
  const cle = (j: JoueurTr) => j.valides.length * 1000 + j.bonnes;
  const meilleur = Math.max(...pool.map(cle));
  const vainqueurs = pool.filter((j) => cle(j) === meilleur);
  const noms = vainqueurs.map((j) => j.pseudo).join(' & ');
  const top = vainqueurs[0];
  d.fin = {
    titre: d.joueurs.length === 1 ? `Bravo ${noms} !` : vainqueurs.length > 1 ? `Égalité : ${noms}` : `${noms} gagne !`,
    resume: `${noms} : ${top.valides.length} thème${top.valides.length > 1 ? 's' : ''} validé${top.valides.length > 1 ? 's' : ''}, ${top.bonnes} bonne${top.bonnes > 1 ? 's' : ''} réponse${top.bonnes > 1 ? 's' : ''} sur ${top.posees}.`,
    vainqueurs: vainqueurs.map((j) => j.id),
    scores: [...d.joueurs].sort((a, b) => cle(b) - cle(a)).map((j) => ({ id: j.id, pseudo: j.pseudo, bonnes: j.bonnes, posees: j.posees, valides: j.valides.length })),
  };
  pub(c, 'fin', { titre: d.fin.titre });
}

function suivant(c: Ctx) {
  const d = c.d;
  d.courante = null;
  d.courant = (d.courant + 1) % d.joueurs.length;
  if (d.courant === 0) {
    d.tour++;
    verifierFin(c);
    if (d.fin) return;
  }
  debutTour(c);
}

export function appliquerTr(c: Ctx, j: JoueurTr, action: ActionJoueur) {
  const v = action.valeur as string;
  if (action.id === 'tranches') {
    const actives = cibles(c.d, j);
    const t = v as Tranche;
    j.tranches = actives.includes(t) ? actives.filter((x) => x !== t) : [...actives, t];
  } else if (action.id === 'age') {
    j.tranche = v as Tranche;
    j.tranches = undefined;
    if (c.d.joueurs.every((x) => pret(c.d, x))) demarrer(c);
  } else if (action.id === 'edition') {
    j.edition = v;
    if (c.d.joueurs.every((x) => pret(c.d, x))) demarrer(c);
  } else if (action.id === 'theme') tirerQuestion(c, v);
  else if (action.id === 'repondre') repondre(c, j, LETTRES.indexOf(v as (typeof LETTRES)[number]));
  else if (action.id === 'suite') suivant(c);
}

/** Minuteur expiré (ou phase sans attente) : on joue le coup « neutre » sans pénalité. */
export function avancerTr(c: Ctx) {
  const d = c.d;
  if (d.fin) return;
  if (d.phase === 'age') {
    for (const j of d.joueurs) if (d.mode === 'adapte' && !j.tranche) j.tranche = 'ADU';
    demarrer(c);
  } else if (d.phase === 'theme') tirerQuestion(c, c.rng.tirer(d.propositions));
  else if (d.phase === 'question') repondre(c, courant(d), null);
  else suivant(c);
}
