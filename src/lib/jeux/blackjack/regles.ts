/**
 * RÈGLES DU BLACKJACK — fonctions pures. La console est le croupier ; chaque joueur joue seul contre lui avec des jetons virtuels.
 * Une main : chacun mise, reçoit 2 cartes face visible ; le croupier en reçoit 2 (une cachée). Chacun tire, reste ou double (une seule carte de plus,
 * mise doublée). Le croupier retourne sa carte et tire jusqu'à 17 (il reste sur tous les 17). Plus proche de 21 sans dépasser gagne : mise × 2 ;
 * Blackjack (as + figure/10 en 2 cartes) : mise × 2,5 (paiement 3 contre 2) ; égalité : mise rendue ; dépassement 21 : mise perdue.
 * Si le croupier a un Blackjack, tout est réglé tout de suite (égalité pour les joueurs qui en ont un aussi). Pas de split ni d'assurance.
 * Mode adulte (option cachée) : le joueur qui perd le plus de jetons sur une main reçoit un gage, comme au Skyjo.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { tirerGage, tirerGageCouple } from '../cartes/adulte';
import { nouveauSabot, total } from './cartes';
import type { Config } from './config';
import type { EtatB, JoueurB } from './etat';
import { miseIA } from './ia';

export interface Ctx { d: EtatB; ev: Evenement[]; rng: Rng }
export const joueurDe = (d: EtatB, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const actifs = (d: EtatB) => d.joueurs.filter((j) => !j.elimine);
export const courant = (d: EtatB) => d.joueurs[d.courant];
const ko = (raison: string): Validation => ({ ok: false, raison });
const arrondi5 = (n: number) => Math.floor(n / 5) * 5;

function note(c: Ctx, texte: string) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 30) c.d.journal.splice(0, c.d.journal.length - 30);
}

function carteSuivante(c: Ctx): number {
  if (c.d.sabot.length < 1) c.d.sabot = nouveauSabot((a) => c.rng.melanger(a));
  return c.d.sabot.pop()!;
}

// ------------------------------------------------------------------ Mise en place

function nouvelleMain(c: Ctx) {
  const d = c.d;
  if (d.sabot.length < 78) { d.sabot = nouveauSabot((a) => c.rng.melanger(a)); note(c, 'Le sabot est mélangé.'); }
  for (const j of d.joueurs) { j.mise = null; j.cartes = []; j.statut = 'attente'; j.gain = null; }
  d.croupier = []; d.revele = false; d.phase = 'mise'; d.recap = null; d.gage = null; d.courant = 0;
  note(c, `Main ${d.main} sur ${d.nbMains} : placez vos mises.`);
}

export function creerEtatB(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatB> {
  const rapide = mode === 'rapide';
  const d: EtatB = {
    config, mode: rapide ? 'rapide' : 'partie',
    joueurs: [...joueurs].sort((a, b) => a.place - b.place).map((j): JoueurB => ({ id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, jetons: config.jetons, mise: null, derniereMise: config.miseMin, cartes: [], statut: 'attente', gain: null, elimine: false })),
    sabot: [], croupier: [], revele: false, phase: 'mise', courant: 0, main: 1, nbMains: rapide ? 5 : config.mains,
    recap: null, gage: null, gagesVus: [], journal: [], compteur: 0, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  nouvelleMain(c);
  return { etat: c.d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteB(d: EtatB): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.phase === 'entre') return { attendus: d.joueurs.map((j) => j.id), dureeSecondes: 12 };
  if (d.phase === 'mise') return { attendus: actifs(d).filter((j) => j.mise === null).map((j) => j.id), dureeSecondes: d.config.tempsMise };
  return { attendus: [courant(d).id], dureeSecondes: d.config.tempsTour };
}

// ------------------------------------------------------------------ Gage (mode adulte)

function attribuerGage(c: Ctx, pour: JoueurId) {
  const d = c.d;
  const pool = d.config.gagesCouple;
  if (pool?.length) {
    const t = tirerGageCouple(c.rng, d.gagesVus, pool);
    d.gagesVus = t.vus;
    d.gage = { pour, texte: `Carte ${t.code}`, categorie: 'couple', code: t.code, main: d.main };
  } else {
    const t = tirerGage(c.rng, d.gagesVus);
    d.gagesVus = t.vus;
    d.gage = { pour, texte: t.gage.texte, categorie: t.gage.categorie, image: t.gage.image, main: d.main };
  }
}

// ------------------------------------------------------------------ Validation

export function validerB(d: EtatB, joueurId: JoueurId, action: ActionJoueur): Validation {
  if (d.fin && action.id !== 'gage_fait' && action.id !== 'gage_change') return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  const gageAction = action.id === 'gage_fait' || action.id === 'gage_change';
  if (gageAction) return d.gage?.pour === joueurId ? { ok: true } : ko('Aucun gage pour toi');
  if (d.phase === 'entre') return ko('Main terminée : la suivante arrive');
  if (j.elimine) return ko('Tu n’as plus assez de jetons pour jouer');
  if (d.phase === 'mise') {
    if (action.id !== 'miser') return ko('Place ta mise');
    if (j.mise !== null) return ko('Tu as déjà misé');
    const v = action.valeur;
    if (typeof v !== 'number' || !Number.isInteger(v)) return ko('Mise invalide');
    if (v < d.config.miseMin) return ko(`Mise minimale : ${d.config.miseMin}`);
    if (v > j.jetons) return ko('Tu n’as pas assez de jetons');
    return v % 5 === 0 ? { ok: true } : ko('La mise doit être un multiple de 5');
  }
  if (courant(d).id !== joueurId) return ko('Ce n’est pas ton tour');
  if (action.id === 'tirer' || action.id === 'rester') return { ok: true };
  if (action.id === 'doubler') {
    if (j.cartes.length !== 2) return ko('On ne double qu’avec ses deux premières cartes');
    return j.jetons >= (j.mise ?? 0) ? { ok: true } : ko('Pas assez de jetons pour doubler');
  }
  return ko('Action inconnue');
}

// ------------------------------------------------------------------ Déroulé

function distribuer(c: Ctx) {
  const d = c.d;
  const joueurs = actifs(d);
  for (let tour = 0; tour < 2; tour++) {
    for (const j of joueurs) j.cartes.push(carteSuivante(c));
    d.croupier.push(carteSuivante(c));
  }
  for (const j of joueurs) j.statut = total(j.cartes).blackjack ? 'blackjack' : 'jeu';
  const bjCroupier = total(d.croupier).blackjack;
  if (bjCroupier) { d.revele = true; note(c, 'Blackjack du croupier !'); resoudre(c); return; }
  premierJoueur(c);
}

function premierJoueur(c: Ctx) {
  const d = c.d;
  d.phase = 'jeu';
  d.courant = d.joueurs.findIndex((j) => j.statut === 'jeu');
  if (d.courant < 0) { d.courant = 0; jouerCroupier(c); }
}

function suivantJoueur(c: Ctx) {
  const d = c.d;
  const i = d.joueurs.findIndex((j, k) => k > d.courant && j.statut === 'jeu');
  if (i < 0) jouerCroupier(c); else d.courant = i;
}

function jouerCroupier(c: Ctx) {
  const d = c.d;
  d.revele = true;
  const enJeu = d.joueurs.some((j) => j.statut === 'rester' || j.statut === 'double');
  if (enJeu) while (total(d.croupier).total < 17) d.croupier.push(carteSuivante(c));
  const t = total(d.croupier);
  note(c, t.bust ? `Le croupier dépasse avec ${t.total}.` : `Le croupier s’arrête à ${t.total}.`);
  resoudre(c);
}

function resoudre(c: Ctx) {
  const d = c.d;
  const cro = total(d.croupier);
  const resumes = actifs(d).filter((j) => j.mise !== null).map((j) => {
    const mise = j.mise!;
    const t = total(j.cartes);
    let retour = 0;
    if (j.statut === 'bust') retour = 0;
    else if (j.statut === 'blackjack') retour = cro.blackjack ? mise : mise + Math.floor(mise * 1.5);
    else if (cro.blackjack) retour = 0;
    else if (cro.bust || t.total > cro.total) retour = mise * 2;
    else if (t.total === cro.total) retour = mise;
    j.jetons += retour;
    const miseDepart = j.statut === 'double' ? mise / 2 : mise;
    j.derniereMise = miseDepart;
    j.gain = retour - mise;
    note(c, `${j.pseudo} ${j.gain > 0 ? `gagne ${j.gain}` : j.gain < 0 ? `perd ${-j.gain}` : 'récupère sa mise'}.`);
    return { id: j.id, pseudo: j.pseudo, mise, gain: j.gain, jetons: j.jetons, cartes: [...j.cartes], total: t.total, statut: j.statut };
  });
  d.recap = { croupier: [...d.croupier], totalCroupier: cro.total, joueurs: resumes };
  d.phase = 'entre';
  for (const j of d.joueurs) if (!j.elimine && j.jetons < d.config.miseMin) { j.elimine = true; note(c, `${j.pseudo} n’a plus assez de jetons.`); }
  if (d.config.adulte) {
    const pire = [...resumes].sort((a, b) => a.gain - b.gain)[0];
    if (pire && pire.gain < 0) { attribuerGage(c, pire.id); note(c, `Gage pour ${pire.pseudo}.`); }
  }
  const reste = actifs(d).length;
  if (d.main >= d.nbMains || reste === 0 || (d.joueurs.length > 1 && reste <= 1)) terminer(c);
}

function terminer(c: Ctx) {
  const d = c.d;
  const scores = [...d.joueurs].sort((a, b) => b.jetons - a.jetons).map((j) => ({ id: j.id, pseudo: j.pseudo, jetons: j.jetons }));
  const solo = d.joueurs.length === 1;
  const mini = solo ? d.config.jetons : -1;
  const gagnants = solo ? d.joueurs.filter((j) => j.jetons >= mini) : d.joueurs.filter((j) => j.jetons === scores[0].jetons);
  const noms = gagnants.map((j) => j.pseudo).join(' & ');
  d.fin = {
    vainqueurs: gagnants.map((j) => j.id),
    titre: solo ? (gagnants.length ? 'Tu bats le croupier !' : 'Le croupier gagne') : gagnants.length > 1 ? `Égalité : ${noms}` : `${noms} gagne !`,
    resume: solo ? `${scores[0].jetons} jetons après ${d.main} mains (départ : ${d.config.jetons}).` : `${noms} termine avec ${scores[0].jetons} jetons après ${d.main} mains.`,
    scores,
  };
  c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });
}

export function appliquerB(c: Ctx, j: JoueurB, action: ActionJoueur): void {
  const d = c.d;
  switch (action.id) {
    case 'gage_fait': note(c, `${j.pseudo} a accompli son gage.`); d.gage = null; return;
    case 'gage_change': note(c, `${j.pseudo} change de gage.`); attribuerGage(c, j.id); return;
    case 'miser': {
      const m = action.valeur as number;
      j.mise = m; j.jetons -= m;
      if (actifs(d).every((x) => x.mise !== null)) distribuer(c);
      return;
    }
    case 'tirer': {
      j.cartes.push(carteSuivante(c));
      const t = total(j.cartes);
      if (t.bust) { j.statut = 'bust'; note(c, `${j.pseudo} dépasse 21 (${t.total}).`); suivantJoueur(c); }
      else if (t.total === 21) { j.statut = 'rester'; suivantJoueur(c); }
      return;
    }
    case 'rester': j.statut = 'rester'; suivantJoueur(c); return;
    case 'doubler': {
      j.jetons -= j.mise ?? 0; j.mise = (j.mise ?? 0) * 2;
      j.cartes.push(carteSuivante(c));
      j.statut = total(j.cartes).bust ? 'bust' : 'double';
      note(c, `${j.pseudo} double sa mise.`);
      suivantJoueur(c);
      return;
    }
  }
}

/** Minuteur expiré : mise (même mise que la dernière main), ou le joueur reste, ou on passe à la main suivante. */
export function avancerB(c: Ctx): void {
  const d = c.d;
  if (d.fin) return;
  if (d.phase === 'entre') { d.main++; nouvelleMain(c); return; }
  if (d.phase === 'mise') {
    for (const j of actifs(d).filter((x) => x.mise === null)) {
      const m = Math.max(d.config.miseMin, Math.min(arrondi5(j.jetons), j.derniereMise));
      note(c, `${j.pseudo} mise ${m} par défaut.`);
      j.mise = m; j.jetons -= m;
    }
    distribuer(c);
    return;
  }
  const j = courant(d);
  note(c, `${j.pseudo} a pris trop de temps : il reste.`);
  appliquerB(c, j, { id: 'rester', valeur: true });
}

export { miseIA };
