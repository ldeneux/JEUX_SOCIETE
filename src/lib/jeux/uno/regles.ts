/**
 * RÈGLES DU UNO (usage familial). Fonctions pures sur l'état : pas d'horloge, pas de Math.random (le `rng` vient du moteur).
 * Règles officielles par défaut ; le cumul des +2/+4 et l'obligation d'annoncer UNO sont des options.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { tirerGage, tirerGageCouple } from '../cartes/adulte';
import { COULEURS_UNO, NOM_COULEUR_UNO, couleurCarte, paquetUno, valeurCarte, type CouleurUno } from '../cartes/paquets';
import type { Config } from './config';
import type { EtatU, JoueurU, ModeU } from './etat';

export interface Ctx { d: EtatU; ev: Evenement[]; rng: Rng }

export const joueurDe = (d: EtatU, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const haut = (d: EtatU) => d.defausse[d.defausse.length - 1];
export const courant = (d: EtatU) => d.joueurs[d.courant];
const indexSuivant = (d: EtatU, depuis: number, pas = 1) => (((depuis + d.sens * pas) % d.joueurs.length) + d.joueurs.length) % d.joueurs.length;
export const suivant = (d: EtatU, pas = 1) => d.joueurs[indexSuivant(d, d.courant, pas)];

export function pointsCarte(code: string): number {
  const v = valeurCarte(code);
  if (v === 'C' || v === 'P4') return 50;
  if (v === 'S' || v === 'I' || v === 'P2') return 20;
  return Number(v);
}
export const pointsMain = (j: JoueurU) => j.main.reduce((s, c) => s + pointsCarte(c), 0);

/** Libellé lisible d'une carte, pour le journal. */
export function libelleCarte(code: string): string {
  const v = valeurCarte(code);
  const nom = v === 'S' ? 'passe ton tour' : v === 'I' ? 'inversion' : v === 'P2' ? '+2' : v === 'C' ? 'joker' : v === 'P4' ? 'joker +4' : v;
  const c = couleurCarte(code);
  return c === 'n' ? nom : `${nom} ${NOM_COULEUR_UNO[c]}`;
}

function note(c: Ctx, texte: string, narr = false) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 40) c.d.journal.splice(0, c.d.journal.length - 40);
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${texte}` : texte;
}

/** Une carte est-elle jouable maintenant ? (tient compte du cumul en cours) */
export function jouable(d: EtatU, code: string): boolean {
  const v = valeurCarte(code);
  const cc = couleurCarte(code);
  const dessus = haut(d);
  if (d.aPiocher > 0) {
    if (!d.config.cumul) return false;
    return valeurCarte(dessus) === 'P4' ? v === 'P4' : v === 'P2' || v === 'P4';
  }
  return cc === 'n' || cc === d.couleur || v === valeurCarte(dessus);
}

function tirer(c: Ctx, j: JoueurU, n: number): number {
  const d = c.d;
  let pris = 0;
  for (let i = 0; i < n; i++) {
    if (!d.pioche.length) {
      const dessus = d.defausse.pop()!;
      d.pioche = c.rng.melanger(d.defausse);
      d.defausse = [dessus];
      if (!d.pioche.length) break;
    }
    j.main.push(d.pioche.shift()!);
    pris++;
  }
  if (j.main.length > 1) j.unoDit = false;
  return pris;
}

// ------------------------------------------------------------------ Création et manches

function nouvelleManche(c: Ctx) {
  const d = c.d;
  d.pioche = c.rng.melanger(paquetUno());
  d.defausse = [];
  for (const j of d.joueurs) { j.main = []; j.unoDit = false; }
  for (let k = 0; k < d.config.main; k++) for (const j of d.joueurs) j.main.push(d.pioche.shift()!);
  let premiere = d.pioche.shift()!;
  while (premiere === 'nP4') { d.pioche.push(premiere); d.pioche = c.rng.melanger(d.pioche); premiere = d.pioche.shift()!; }
  d.defausse = [premiere];
  d.couleur = couleurCarte(premiere) === 'n' ? COULEURS_UNO[c.rng.entier(4)] : (couleurCarte(premiere) as CouleurUno);
  d.sens = 1;
  d.courant = d.manche % d.joueurs.length;
  d.aPiocher = 0;
  d.aPioche = null;
  d.sansUno = null;
  d.entreManches = false;
  d.gagnantManche = null;
  d.gage = null;
  note(c, `Manche ${d.manche} : ${courant(d).pseudo} commence. Première carte : ${libelleCarte(premiere)}.`, true);
  const v = valeurCarte(premiere);
  if (v === 'S') { note(c, `${courant(d).pseudo} passe son tour.`); d.courant = indexSuivant(d, d.courant); }
  else if (v === 'I') { d.sens = -1; note(c, 'Le sens du jeu est inversé.'); }
  else if (v === 'P2') { tirer(c, courant(d), 2); note(c, `${courant(d).pseudo} pioche 2 cartes et passe son tour.`); d.courant = indexSuivant(d, d.courant); }
}

export function creerEtatU(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatU> {
  const parPlace = [...joueurs].sort((a, b) => a.place - b.place);
  const d: EtatU = {
    config, mode: mode as ModeU,
    joueurs: parPlace.map((j): JoueurU => ({ id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, main: [], unoDit: false, score: 0, manchesGagnees: 0 })),
    pioche: [], defausse: [], couleur: 'r', sens: 1, courant: 0, aPiocher: 0, aPioche: null, sansUno: null, manche: 1,
    entreManches: false, gagnantManche: null, gage: null, gagesVus: [], journal: [], compteur: 0, narr: null, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  nouvelleManche(c);
  return { etat: d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteU(d: EtatU): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.entreManches) return { attendus: d.joueurs.map((j) => j.id), dureeSecondes: 8 };
  return { attendus: [courant(d).id], dureeSecondes: d.config.tempsTour };
}

// ------------------------------------------------------------------ Validation

const ko = (raison: string): Validation => ({ ok: false, raison });
const estObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

export function validerU(d: EtatU, joueurId: JoueurId, action: ActionJoueur): Validation {
  // Après la fin, seuls les gages restent possibles (le perdant doit pouvoir le valider ou en changer).
  if (d.fin && action.id !== 'gage_fait' && action.id !== 'gage_change') return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  const v = action.valeur;
  const monTour = !d.entreManches && courant(d).id === joueurId;
  switch (action.id) {
    case 'jouer': {
      if (!monTour) return ko('Ce n’est pas ton tour');
      if (!estObj(v) || typeof v.carte !== 'string') return ko('Carte invalide');
      if (!j.main.includes(v.carte)) return ko('Cette carte n’est pas dans ta main');
      if (d.aPioche && v.carte !== d.aPioche) return ko('Tu ne peux jouer que la carte que tu viens de piocher');
      if (!jouable(d, v.carte)) return ko(d.aPiocher > 0 ? 'Tu dois répondre par un +2 ou un +4, ou piocher' : 'Cette carte ne va pas sur la défausse');
      if (couleurCarte(v.carte) === 'n' && !COULEURS_UNO.includes(v.couleur as CouleurUno)) return ko('Choisis une couleur');
      return { ok: true };
    }
    case 'piocher':
      if (!monTour) return ko('Ce n’est pas ton tour');
      if (d.aPioche) return ko('Tu as déjà pioché : joue la carte ou passe');
      return { ok: true };
    case 'passer':
      if (!monTour) return ko('Ce n’est pas ton tour');
      return d.aPioche ? { ok: true } : ko('Pioche d’abord');
    case 'uno':
      if (d.entreManches) return ko('Manche terminée');
      if (j.main.length > 2) return ko('Tu as encore trop de cartes pour annoncer UNO');
      return j.unoDit ? ko('Déjà annoncé') : { ok: true };
    case 'contre': {
      if (!estObj(v) || typeof v.cible !== 'string') return ko('Cible invalide');
      if (v.cible === joueurId) return ko('On ne s’attrape pas soi-même');
      return d.sansUno === v.cible ? { ok: true } : ko('Personne à attraper');
    }
    case 'gage_fait':
    case 'gage_change':
      return d.gage && d.gage.pour === joueurId ? { ok: true } : ko('Aucun gage pour toi');
  }
  return ko('Ordre inconnu');
}

// ------------------------------------------------------------------ Application

function passerLaMain(d: EtatU, pas = 1) {
  d.courant = indexSuivant(d, d.courant, pas);
  d.aPioche = null;
}

function finDeManche(c: Ctx, gagnant: JoueurU) {
  const d = c.d;
  const points = d.joueurs.filter((j) => j !== gagnant).reduce((s, j) => s + pointsMain(j), 0);
  gagnant.score += points;
  gagnant.manchesGagnees++;
  d.gagnantManche = gagnant.id;
  note(c, `${gagnant.pseudo} gagne la manche ${d.manche} et marque ${points} point${points > 1 ? 's' : ''}.`, true);
  if (d.config.adulte) {
    const perdant = [...d.joueurs].filter((j) => j !== gagnant).sort((a, b) => pointsMain(b) - pointsMain(a))[0];
    if (perdant) {
      attribuerGage(c, perdant.id);
      note(c, `Gage pour ${perdant.pseudo}.`, true);
    }
  }
  const objectifAtteint = d.mode === 'points' && gagnant.score >= d.config.objectif;
  if (d.mode === 'manche' || objectifAtteint) {
    const scores = [...d.joueurs].map(({ id, pseudo, score, manchesGagnees }) => ({ id, pseudo, score, manchesGagnees })).sort((a, b) => b.score - a.score);
    const vainqueurs = d.mode === 'manche' ? [gagnant.id] : scores.filter((s) => s.score === scores[0].score).map((s) => s.id);
    d.fin = {
      vainqueurs,
      titre: d.mode === 'manche' ? `${gagnant.pseudo} gagne la manche` : `${scores[0].pseudo} remporte la partie`,
      resume: d.mode === 'manche' ? `${gagnant.pseudo} s’est débarrassé de toutes ses cartes.` : `${scores[0].pseudo} atteint ${scores[0].score} points (objectif ${d.config.objectif}).`,
      scores,
    };
    d.entreManches = false;
    note(c, d.fin.titre + '.', true);
    c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });
  } else d.entreManches = true;
}

/** Attribue un nouveau gage à `pour` : une carte du jeu de couple si la liste est chargée, sinon un gage intégré. */
function attribuerGage(c: Ctx, pour: string) {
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

function effetCarte(c: Ctx, j: JoueurU, code: string) {
  const d = c.d;
  const v = valeurCarte(code);
  const n = d.joueurs.length;
  const cible = suivant(d);
  if (v === 'S') { note(c, `${cible.pseudo} passe son tour.`); passerLaMain(d, 2); }
  else if (v === 'I') {
    d.sens = (d.sens === 1 ? -1 : 1);
    note(c, 'Le sens du jeu est inversé.');
    if (n === 2) { d.aPioche = null; } else passerLaMain(d);
  } else if (v === 'P2' || v === 'P4') {
    const k = v === 'P2' ? 2 : 4;
    if (d.config.cumul) { d.aPiocher += k; passerLaMain(d); note(c, d.aPiocher > k ? `${cible.pseudo} doit piocher ${d.aPiocher} cartes ou répondre.` : `${cible.pseudo} doit piocher ${k} cartes ou répondre.`); }
    else { tirer(c, cible, k); note(c, `${cible.pseudo} pioche ${k} cartes et passe son tour.`, true); passerLaMain(d, 2); }
  } else passerLaMain(d);
}

export function appliquerU(c: Ctx, j: JoueurU, action: ActionJoueur): void {
  const d = c.d;
  const v = (action.valeur ?? {}) as Record<string, unknown>;
  d.narr = null;
  const monTour = courant(d).id === j.id;
  // Le joueur suivant agit : la fenêtre pour attraper un oubli de UNO se referme.
  if (monTour && d.sansUno && d.sansUno !== j.id && (action.id === 'jouer' || action.id === 'piocher')) d.sansUno = null;

  switch (action.id) {
    case 'uno':
      j.unoDit = true;
      if (d.sansUno === j.id) d.sansUno = null; // annoncé à temps : plus personne ne peut l'attraper
      note(c, `${j.pseudo} annonce UNO !`, true);
      break;
    case 'contre': {
      const cible = joueurDe(d, v.cible as string)!;
      tirer(c, cible, 2);
      d.sansUno = null;
      note(c, `${j.pseudo} attrape ${cible.pseudo} qui a oublié UNO : 2 cartes de plus !`, true);
      break;
    }
    case 'gage_fait':
      note(c, `${j.pseudo} a accompli son gage.`);
      d.gage = null;
      break;
    case 'gage_change':
      note(c, `${j.pseudo} change de gage.`, true);
      attribuerGage(c, j.id);
      break;
    case 'jouer': {
      const code = v.carte as string;
      j.main.splice(j.main.indexOf(code), 1);
      d.defausse.push(code);
      d.aPioche = null;
      if (v.uno === true) j.unoDit = true;
      const cc = couleurCarte(code);
      d.couleur = cc === 'n' ? (v.couleur as CouleurUno) : cc;
      note(c, `${j.pseudo} joue ${libelleCarte(code)}${cc === 'n' ? ` et choisit ${NOM_COULEUR_UNO[d.couleur]}` : ''}.`);
      if (j.main.length === 0) { finDeManche(c, j); return; }
      if (j.main.length === 1 && !j.unoDit && d.config.contreUno) d.sansUno = j.id;
      effetCarte(c, j, code);
      break;
    }
    case 'piocher': {
      if (d.aPiocher > 0) {
        const n = d.aPiocher;
        tirer(c, j, n);
        d.aPiocher = 0;
        note(c, `${j.pseudo} pioche ${n} cartes.`, true);
        passerLaMain(d);
      } else {
        tirer(c, j, 1);
        const carte = j.main[j.main.length - 1];
        if (carte && jouable(d, carte)) { d.aPioche = carte; note(c, `${j.pseudo} pioche une carte.`); }
        else { note(c, `${j.pseudo} pioche une carte et passe.`); passerLaMain(d); }
      }
      break;
    }
    case 'passer':
      note(c, `${j.pseudo} passe son tour.`);
      passerLaMain(d);
      break;
  }
}

/** Échéance : nouvelle manche après la pause, ou temps de réflexion dépassé (le joueur pioche et passe). */
export function avancerU(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.fin) return;
  if (d.entreManches) { d.manche++; nouvelleManche(c); return; }
  const j = courant(d);
  note(c, `${j.pseudo} a pris trop de temps.`);
  if (d.aPioche) { passerLaMain(d); return; }
  if (d.aPiocher > 0) { const n = d.aPiocher; tirer(c, j, n); d.aPiocher = 0; note(c, `${j.pseudo} pioche ${n} cartes.`); }
  else { tirer(c, j, 1); note(c, `${j.pseudo} pioche une carte.`); }
  passerLaMain(d);
}
