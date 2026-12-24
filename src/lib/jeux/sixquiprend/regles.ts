/**
 * RÈGLES DE « 6 QUI PREND ! » (usage familial) — fonctions pures. 104 cartes, 2 à 10 joueurs, 10 cartes chacun, 4 rangées au départ.
 * Chacun choisit une carte en secret ; toutes sont révélées et posées par ordre croissant : on place sa carte à la suite de la rangée dont la
 * dernière carte est la plus proche en dessous. La 6e carte d'une rangée oblige à ramasser les 5 premières (têtes de bœuf = points). Une carte
 * plus petite que toutes les rangées oblige à en ramasser une au choix. Le plus petit total l'emporte.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { tirerGage, tirerGageCouple } from '../cartes/adulte';
import type { Config } from './config';
import { paquetSix, penalite, rangeeCible, rangeeLaMoinsChere } from './cartes';
import type { BilanSix, EtatSix, JoueurSix } from './etat';
import { choisirCarte } from './ia';

export interface Ctx { d: EtatSix; ev: Evenement[]; rng: Rng }

export const joueurDe = (d: EtatSix, id: JoueurId) => d.joueurs.find((j) => j.id === id);
const ko = (raison: string): Validation => ({ ok: false, raison });
const estObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
export const tetesManche = (j: JoueurSix) => penalite(j.ramasses);

function note(c: Ctx, texte: string, narr = false) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 40) c.d.journal.splice(0, c.d.journal.length - 40);
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${texte}` : texte;
}

function nouvelleManche(c: Ctx) {
  const d = c.d;
  const paquet = c.rng.melanger(paquetSix());
  for (const j of d.joueurs) { j.main = paquet.splice(0, 10).sort((a, b) => a - b); j.choix = null; j.ramasses = []; }
  d.rangees = paquet.splice(0, 4).map((x) => [x]);
  d.phase = 'choix'; d.tour = 1; d.file = []; d.attendRangee = null; d.poses = []; d.dernierTour = []; d.bilan = null; d.gage = null;
}

export function creerEtatSix(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatSix> {
  const d: EtatSix = {
    config, mode: mode === 'manche' ? 'manche' : 'partie',
    joueurs: [...joueurs].sort((a, b) => a.place - b.place).map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, main: [], choix: null, ramasses: [], points: 0 })),
    rangees: [], phase: 'choix', manche: 1, tour: 1, file: [], attendRangee: null, poses: [], dernierTour: [], bilan: null, gage: null, gagesVus: [],
    journal: [], compteur: 0, narr: null, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  nouvelleManche(c);
  note(c, 'Manche 1 : choisissez votre première carte.', true);
  return { etat: d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteSix(d: EtatSix): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.phase === 'entre') return { attendus: d.joueurs.map((j) => j.id), dureeSecondes: 12 };
  if (d.phase === 'rangee') return { attendus: d.attendRangee ? [d.attendRangee] : [], dureeSecondes: d.config.tempsTour };
  return { attendus: d.joueurs.filter((j) => j.choix === null).map((j) => j.id), dureeSecondes: d.config.tempsTour };
}

/** Attribue un gage à `pour` : une carte du jeu de couple si la liste est chargée au démarrage, sinon un gage intégré. */
function attribuerGage(c: Ctx, pour: JoueurId) {
  const d = c.d;
  const pool = d.config.gagesCouple;
  if (pool?.length) {
    const t = tirerGageCouple(c.rng, d.gagesVus, pool);
    d.gagesVus = t.vus;
    d.gage = { pour, texte: `Carte ${t.code}`, categorie: 'couple', code: t.code, manche: d.manche };
  } else {
    const t = tirerGage(c.rng, d.gagesVus);
    d.gagesVus = t.vus;
    d.gage = { pour, texte: t.gage.texte, categorie: t.gage.categorie, image: t.gage.image, manche: d.manche };
  }
}

// ------------------------------------------------------------------ Validation

export function validerSix(d: EtatSix, joueurId: JoueurId, action: ActionJoueur): Validation {
  const gageAction = action.id === 'gage_fait' || action.id === 'gage_change';
  // Après la fin, seuls les gages restent possibles (valider ou changer son gage).
  if (d.fin && !gageAction) return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  if (gageAction) return d.gage?.pour === joueurId ? { ok: true } : ko('Aucun gage pour toi');
  if (d.phase === 'entre') return ko('Manche terminée : la suivante arrive');
  const v = action.valeur;
  if (action.id === 'jouer') {
    if (d.phase !== 'choix') return ko('Les cartes sont déjà révélées');
    if (j.choix !== null) return ko('Tu as déjà choisi ta carte');
    if (!estObj(v) || !Number.isInteger(v.carte) || !j.main.includes(v.carte as number)) return ko('Cette carte n’est pas dans ta main');
    return { ok: true };
  }
  if (action.id === 'rangee') {
    if (d.phase !== 'rangee' || d.attendRangee !== joueurId) return ko('Tu n’as pas de rangée à ramasser');
    if (!estObj(v) || !Number.isInteger(v.index) || (v.index as number) < 0 || (v.index as number) >= d.rangees.length) return ko('Rangée inconnue');
    return { ok: true };
  }
  return ko('Ordre inconnu');
}

// ------------------------------------------------------------------ Application

function ramasser(c: Ctx, j: JoueurSix, index: number, carte: number, raison: 'sixieme' | 'trop_petite') {
  const d = c.d;
  const rangee = d.rangees[index];
  j.ramasses.push(...rangee);
  d.poses.push({ joueur: j.id, carte, rangee: index, ramasse: [...rangee], raison });
  d.rangees[index] = [carte];
  note(c, `${j.pseudo} ramasse la rangée ${index + 1} (${penalite(rangee)} tête${penalite(rangee) > 1 ? 's' : ''} de bœuf).`, true);
}

/** Pose les cartes révélées, par ordre croissant ; s'arrête quand un joueur doit choisir la rangée à ramasser. */
function poser(c: Ctx) {
  const d = c.d;
  while (d.file.length) {
    const { joueur, carte } = d.file[0];
    const j = joueurDe(d, joueur)!;
    const i = rangeeCible(d.rangees, carte);
    if (i < 0) { d.phase = 'rangee'; d.attendRangee = joueur; note(c, `${j.pseudo} (${carte}) est plus petit que toutes les rangées : il doit en ramasser une.`, true); return; }
    if (d.rangees[i].length >= 5) ramasser(c, j, i, carte, 'sixieme');
    else { d.rangees[i].push(carte); d.poses.push({ joueur, carte, rangee: i, ramasse: [], raison: 'pose' }); }
    d.file.shift();
  }
  finDeTour(c);
}

function revelerEtPoser(c: Ctx) {
  const d = c.d;
  d.file = d.joueurs.map((j) => ({ joueur: j.id, carte: j.choix! })).sort((a, b) => a.carte - b.carte);
  for (const j of d.joueurs) j.main.splice(j.main.indexOf(j.choix!), 1);
  d.poses = []; d.phase = 'rangee'; d.attendRangee = null;
  note(c, `Cartes révélées : ${d.file.map((f) => `${joueurDe(d, f.joueur)!.pseudo} ${f.carte}`).join(', ')}.`);
  poser(c);
}

function finDeTour(c: Ctx) {
  const d = c.d;
  d.dernierTour = d.poses; d.poses = []; d.attendRangee = null;
  for (const j of d.joueurs) j.choix = null;
  if (d.joueurs.every((j) => j.main.length === 0)) return finDeManche(c);
  d.tour++; d.phase = 'choix';
}

function finDeManche(c: Ctx) {
  const d = c.d;
  const bilan: BilanSix[] = d.joueurs.map((j) => { const m = tetesManche(j); j.points += m; return { joueur: j.id, pseudo: j.pseudo, manche: m, total: j.points }; });
  d.bilan = bilan;
  note(c, `Fin de la manche ${d.manche} : ${bilan.map((b) => `${b.pseudo} +${b.manche}`).join(', ')}.`, true);

  if (d.config.adulte && d.joueurs.length > 1) {
    const pire = Math.max(...bilan.map((b) => b.manche));
    const pires = bilan.filter((b) => b.manche === pire);
    const cible = pires.length === 1 ? pires[0] : c.rng.tirer(pires);
    attribuerGage(c, cible.joueur);
    note(c, `Gage pour ${cible.pseudo}.`, true);
  }

  const total = d.mode === 'manche' ? bilan.map((b) => b.manche) : bilan.map((b) => b.total);
  const termine = d.mode === 'manche' || Math.max(...bilan.map((b) => b.total)) >= d.config.objectif;
  if (termine) {
    const mini = Math.min(...total);
    const vainqueurs = bilan.filter((_, i) => total[i] === mini).map((b) => b.joueur);
    const noms = vainqueurs.map((id) => joueurDe(d, id)!.pseudo).join(' et ');
    d.fin = {
      vainqueurs,
      titre: vainqueurs.length > 1 ? `${noms} gagnent` : `${noms} gagne`,
      resume: d.mode === 'manche' ? `Le moins de têtes de bœuf : ${mini}.` : `${mini} tête${mini > 1 ? 's' : ''} de bœuf au total, quand l’objectif de ${d.config.objectif} est atteint.`,
      scores: [...bilan].sort((a, b) => (d.mode === 'manche' ? a.manche - b.manche : a.total - b.total)).map((b) => ({ joueur: b.joueur, pseudo: b.pseudo, total: d.mode === 'manche' ? b.manche : b.total })),
    };
    note(c, `${d.fin.titre}.`, true);
    c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });
  }
  d.phase = 'entre';
}

export function appliquerSix(c: Ctx, j: JoueurSix, action: ActionJoueur): void {
  const d = c.d;
  const v = (estObj(action.valeur) ? action.valeur : {}) as Record<string, unknown>;
  switch (action.id) {
    case 'jouer':
      j.choix = v.carte as number;
      if (d.joueurs.every((x) => x.choix !== null)) revelerEtPoser(c);
      return;
    case 'rangee': {
      const carte = d.file[0].carte;
      ramasser(c, j, v.index as number, carte, 'trop_petite');
      d.file.shift();
      d.phase = 'rangee'; d.attendRangee = null;
      poser(c);
      return;
    }
    case 'gage_fait':
      note(c, `${j.pseudo} a accompli son gage.`);
      d.gage = null;
      return;
    case 'gage_change':
      note(c, `${j.pseudo} change de gage.`, true);
      attribuerGage(c, j.id);
      return;
  }
}

/** Minuteur expiré (cartes prudentes pour les retardataires, rangée la moins chère) ou fin de la pause entre deux manches. */
export function avancerSix(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.fin) return;
  if (d.phase === 'entre') { d.manche++; nouvelleManche(c); note(c, `Manche ${d.manche} : choisissez votre première carte.`, true); return; }
  if (d.phase === 'rangee') {
    const j = joueurDe(d, d.attendRangee!)!;
    note(c, `${j.pseudo} a pris trop de temps.`);
    appliquerSix(c, j, { id: 'rangee', valeur: { index: rangeeLaMoinsChere(d.rangees) } });
    return;
  }
  for (const j of d.joueurs.filter((x) => x.choix === null)) {
    note(c, `${j.pseudo} a pris trop de temps : une carte prudente est jouée.`);
    j.choix = choisirCarte(j.main, d.rangees, d.joueurs.length, c.rng);
  }
  revelerEtPoser(c);
}
