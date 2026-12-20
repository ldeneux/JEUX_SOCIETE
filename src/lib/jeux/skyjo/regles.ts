/**
 * RÈGLES DU SKYJO (usage familial) — fonctions pures. Règles officielles : grille de 12 cartes (3 lignes × 4 colonnes), 150 cartes de −2 à 12,
 * 3 cartes identiques visibles dans une colonne la retirent, la manche s'arrête quand une grille est entièrement visible (dernier tour pour les autres),
 * le joueur qui l'a déclenchée voit son score doublé s'il n'a pas strictement le plus petit, la partie s'arrête à 100 points.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { tirerGage, tirerGageCouple } from '../cartes/adulte';
import type { Config } from './config';
import type { CaseS, EtatS, JoueurS, ResumeS } from './etat';

export interface Ctx { d: EtatS; ev: Evenement[]; rng: Rng }

/** 150 cartes : −2 ×5, −1 ×10, 0 ×15, puis 1 à 12 ×10. */
export function paquetSkyjo(): number[] {
  const p: number[] = [];
  const ajouter = (v: number, n: number) => { for (let i = 0; i < n; i++) p.push(v); };
  ajouter(-2, 5); ajouter(-1, 10); ajouter(0, 15);
  for (let v = 1; v <= 12; v++) ajouter(v, 10);
  return p;
}

export const joueurDe = (d: EtatS, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const courant = (d: EtatS) => d.joueurs[d.courant];
export const dessus = (d: EtatS) => d.defausse[d.defausse.length - 1];
export const COLONNES = 4;
export const LIGNES = 3;

export const revelees = (j: JoueurS) => j.grille.filter((c): c is CaseS => !!c && c.revele).length;
export const cachees = (j: JoueurS) => j.grille.filter((c) => c && !c.revele).length;
export const sommeVisible = (j: JoueurS) => j.grille.reduce((s, c) => s + (c && c.revele ? c.v : 0), 0);
export const sommeTotale = (j: JoueurS) => j.grille.reduce((s, c) => s + (c ? c.v : 0), 0);
/** Cases de départ déjà retournées pendant la phase de départ (les colonnes retirées ne comptent pas). */
const departFini = (j: JoueurS) => revelees(j) >= 2;

function note(c: Ctx, texte: string, narr = false) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 40) c.d.journal.splice(0, c.d.journal.length - 40);
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${texte}` : texte;
}

function tirerPioche(c: Ctx): number {
  const d = c.d;
  if (!d.pioche.length) {
    const haut = d.defausse.pop()!;
    d.pioche = c.rng.melanger(d.defausse);
    d.defausse = [haut];
  }
  return d.pioche.shift()!;
}

function nouvelleManche(c: Ctx) {
  const d = c.d;
  d.pioche = c.rng.melanger(paquetSkyjo());
  d.defausse = [];
  for (const j of d.joueurs) { j.grille = Array.from({ length: COLONNES * LIGNES }, () => ({ v: d.pioche.shift()!, revele: false })); j.scoreManche = null; }
  d.defausse.push(d.pioche.shift()!);
  d.phase = 'depart';
  d.tenue = null; d.aReveler = false; d.declencheur = null; d.restants = []; d.recap = null; d.gage = null;
  d.courant = 0;
  note(c, `Manche ${d.manche} : retournez chacun deux cartes de votre grille.`, true);
}

export function creerEtatS(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatS> {
  const parPlace = [...joueurs].sort((a, b) => a.place - b.place);
  const d: EtatS = {
    config, mode: mode === 'manche' ? 'manche' : 'partie',
    joueurs: parPlace.map((j): JoueurS => ({ id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, grille: [], total: 0, scoreManche: null })),
    pioche: [], defausse: [], phase: 'depart', courant: 0, tenue: null, aReveler: false, declencheur: null, restants: [], manche: 1,
    recap: null, gage: null, gagesVus: [], journal: [], compteur: 0, narr: null, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  nouvelleManche(c);
  return { etat: d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteS(d: EtatS): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.phase === 'depart') return { attendus: d.joueurs.filter((j) => !departFini(j)).map((j) => j.id), dureeSecondes: Math.min(40, d.config.tempsTour) };
  if (d.phase === 'entre') return { attendus: d.joueurs.map((j) => j.id), dureeSecondes: 10 };
  return { attendus: [courant(d).id], dureeSecondes: d.config.tempsTour };
}

// ------------------------------------------------------------------ Validation

const ko = (raison: string): Validation => ({ ok: false, raison });
const estObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const caseValide = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < COLONNES * LIGNES;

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

export function validerS(d: EtatS, joueurId: JoueurId, action: ActionJoueur): Validation {
  // Après la fin, seuls les gages restent possibles (valider ou changer son gage).
  if (d.fin && action.id !== 'gage_fait' && action.id !== 'gage_change') return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  const v = action.valeur;
  const gageAction = action.id === 'gage_fait' || action.id === 'gage_change';
  if (d.phase === 'entre') return gageAction && d.gage?.pour === joueurId ? { ok: true } : ko('Manche terminée : la suivante arrive');
  if (gageAction) return d.gage?.pour === joueurId ? { ok: true } : ko('Aucun gage pour toi');
  if (d.phase === 'depart') {
    if (action.id !== 'reveler') return ko('Retourne d’abord deux cartes');
    if (departFini(j)) return ko('Tu as déjà retourné tes deux cartes');
    if (!estObj(v) || !caseValide(v.case)) return ko('Case invalide');
    const cs = j.grille[v.case as number];
    return cs && !cs.revele ? { ok: true } : ko('Cette carte est déjà retournée');
  }
  if (courant(d).id !== joueurId) return ko('Ce n’est pas ton tour');
  switch (action.id) {
    case 'piocher':
    case 'prendre':
      if (d.tenue || d.aReveler) return ko('Tu as déjà pioché');
      return { ok: true };
    case 'poser': {
      if (!d.tenue) return ko('Pioche d’abord');
      if (!estObj(v) || !caseValide(v.case)) return ko('Case invalide');
      return j.grille[v.case as number] ? { ok: true } : ko('Cette colonne a été retirée');
    }
    case 'defausser':
      return d.tenue?.source === 'pioche' ? { ok: true } : ko(d.tenue ? 'Une carte prise dans la défausse doit être posée' : 'Pioche d’abord');
    case 'reveler': {
      if (!d.aReveler) return ko('Défausse d’abord la carte piochée');
      if (!estObj(v) || !caseValide(v.case)) return ko('Case invalide');
      const cs = j.grille[v.case as number];
      return cs && !cs.revele ? { ok: true } : ko('Choisis une carte face cachée');
    }
  }
  return ko('Ordre inconnu');
}

// ------------------------------------------------------------------ Application

function retirerColonnes(c: Ctx, j: JoueurS) {
  for (let col = 0; col < COLONNES; col++) {
    const trio = j.grille.slice(col * LIGNES, col * LIGNES + LIGNES);
    if (trio.every((x) => x && x.revele && x.v === trio[0]!.v)) {
      for (const x of trio) c.d.defausse.push(x!.v);
      for (let i = 0; i < LIGNES; i++) j.grille[col * LIGNES + i] = null;
      note(c, `${j.pseudo} retire une colonne de trois ${trio[0]!.v} !`, true);
    }
  }
}

function finDeManche(c: Ctx) {
  const d = c.d;
  for (const j of d.joueurs) for (const x of j.grille) if (x) x.revele = true;
  const scores = d.joueurs.map((j) => sommeTotale(j));
  const decl = d.declencheur ? d.joueurs.findIndex((j) => j.id === d.declencheur) : -1;
  const recap: ResumeS[] = d.joueurs.map((j, i): ResumeS => {
    let s = scores[i];
    let doubleDe = false;
    if (i === decl && s > 0 && scores.some((o, k) => k !== i && o <= s)) { s *= 2; doubleDe = true; }
    j.scoreManche = s;
    j.total += s;
    return { id: j.id, pseudo: j.pseudo, total: j.total, scoreManche: s, doubleDe };
  });
  d.recap = recap;
  note(c, `Fin de la manche ${d.manche} : ${recap.map((r) => `${r.pseudo} ${r.scoreManche}${r.doubleDe ? ' (doublé !)' : ''}`).join(', ')}.`, true);
  if (d.config.adulte) {
    const pire = [...d.joueurs].sort((a, b) => (b.scoreManche ?? 0) - (a.scoreManche ?? 0))[0];
    attribuerGage(c, pire.id);
    note(c, `Gage pour ${pire.pseudo}.`, true);
  }
  const fini = d.mode === 'manche' || d.joueurs.some((j) => j.total >= d.config.objectif);
  if (fini) {
    const cle = (j: JoueurS) => (d.mode === 'manche' ? (j.scoreManche ?? 0) : j.total);
    const mini = Math.min(...d.joueurs.map(cle));
    const vainqueurs = d.joueurs.filter((j) => cle(j) === mini).map((j) => j.id);
    const noms = d.joueurs.filter((j) => vainqueurs.includes(j.id)).map((j) => j.pseudo).join(' et ');
    d.fin = {
      vainqueurs,
      titre: `${noms} ${vainqueurs.length > 1 ? 'gagnent' : 'gagne'}`,
      resume: d.mode === 'manche' ? `Le plus petit score de la manche : ${mini}.` : `Un joueur a atteint ${d.config.objectif} points : le plus petit total l’emporte (${mini}).`,
      scores: [...recap].sort((a, b) => a.total - b.total),
    };
    note(c, `${d.fin.titre}.`, true);
    c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });
  }
  d.phase = 'entre';
  d.tenue = null; d.aReveler = false;
}

/** Termine le tour du joueur courant : colonnes, fin de manche éventuelle, joueur suivant. */
function finDeTour(c: Ctx, j: JoueurS) {
  const d = c.d;
  retirerColonnes(c, j);
  d.tenue = null; d.aReveler = false;
  if (!d.declencheur && cachees(j) === 0) {
    d.declencheur = j.id;
    d.restants = d.joueurs.filter((x) => x.id !== j.id).map((x) => x.id);
    note(c, `${j.pseudo} a retourné toute sa grille : dernier tour pour les autres !`, true);
  } else if (d.declencheur) d.restants = d.restants.filter((id) => id !== j.id);
  if (d.declencheur && d.restants.length === 0) { finDeManche(c); return; }
  d.courant = (d.courant + 1) % d.joueurs.length;
  // un joueur qui a déjà joué son dernier tour est sauté (cas de 2 joueurs)
  if (d.declencheur && courant(d).id === d.declencheur) d.courant = (d.courant + 1) % d.joueurs.length;
}

export function appliquerS(c: Ctx, j: JoueurS, action: ActionJoueur): void {
  const d = c.d;
  const v = (action.valeur ?? {}) as Record<string, unknown>;
  d.narr = null;
  switch (action.id) {
    case 'gage_fait':
      note(c, `${j.pseudo} a accompli son gage.`);
      d.gage = null;
      return;
    case 'gage_change':
      note(c, `${j.pseudo} change de gage.`, true);
      attribuerGage(c, j.id);
      return;
    case 'reveler': {
      const cs = j.grille[v.case as number]!;
      cs.revele = true;
      if (d.phase === 'depart') {
        note(c, `${j.pseudo} retourne un ${cs.v}.`);
        if (d.joueurs.every(departFini)) {
          // le premier à jouer est celui qui a la plus grosse somme visible
          let meilleur = 0;
          d.joueurs.forEach((x, i) => { if (sommeVisible(x) > sommeVisible(d.joueurs[meilleur])) meilleur = i; });
          d.courant = meilleur;
          d.phase = 'tour';
          note(c, `${courant(d).pseudo} commence (plus grosse somme : ${sommeVisible(courant(d))}).`, true);
        }
      } else {
        note(c, `${j.pseudo} retourne un ${cs.v}.`);
        finDeTour(c, j);
      }
      return;
    }
    case 'piocher': {
      const val = tirerPioche(c);
      d.tenue = { valeur: val, source: 'pioche' };
      note(c, `${j.pseudo} pioche un ${val}.`);
      return;
    }
    case 'prendre': {
      const val = d.defausse.pop()!;
      d.tenue = { valeur: val, source: 'defausse' };
      note(c, `${j.pseudo} prend le ${val} de la défausse.`);
      return;
    }
    case 'poser': {
      const i = v.case as number;
      const ancien = j.grille[i]!;
      d.defausse.push(ancien.v);
      j.grille[i] = { v: d.tenue!.valeur, revele: true };
      note(c, `${j.pseudo} pose un ${d.tenue!.valeur} et défausse un ${ancien.v}.`);
      finDeTour(c, j);
      return;
    }
    case 'defausser':
      d.defausse.push(d.tenue!.valeur);
      note(c, `${j.pseudo} défausse son ${d.tenue!.valeur}.`);
      d.tenue = null;
      d.aReveler = true;
      return;
  }
}

/** Échéance : pause entre manches, départ non terminé, ou tour dépassé (coup prudent automatique). */
export function avancerS(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.fin) return;
  if (d.phase === 'entre') { d.manche++; nouvelleManche(c); return; }
  if (d.phase === 'depart') {
    for (const j of d.joueurs) {
      while (!departFini(j)) { const i = j.grille.findIndex((x) => x && !x.revele); j.grille[i]!.revele = true; }
    }
    let meilleur = 0;
    d.joueurs.forEach((x, i) => { if (sommeVisible(x) > sommeVisible(d.joueurs[meilleur])) meilleur = i; });
    d.courant = meilleur; d.phase = 'tour';
    note(c, `${courant(d).pseudo} commence.`, true);
    return;
  }
  const j = courant(d);
  note(c, `${j.pseudo} a pris trop de temps.`);
  if (d.aReveler) { const i = j.grille.findIndex((x) => x && !x.revele); j.grille[i]!.revele = true; finDeTour(c, j); return; }
  if (!d.tenue) { d.tenue = { valeur: tirerPioche(c), source: 'pioche' }; }
  if (d.tenue.source === 'pioche') {
    d.defausse.push(d.tenue.valeur); d.tenue = null;
    const i = j.grille.findIndex((x) => x && !x.revele);
    if (i >= 0) j.grille[i]!.revele = true;
    finDeTour(c, j);
  } else {
    const i = j.grille.findIndex((x) => x && !x.revele);
    const k = i >= 0 ? i : j.grille.findIndex((x) => !!x);
    appliquerS(c, j, { id: 'poser', valeur: { case: k } });
  }
}
