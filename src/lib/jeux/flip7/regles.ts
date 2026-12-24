/**
 * RÈGLES DE « FLIP 7 » (usage familial) — fonctions pures. 94 cartes, 2 à 8 joueurs.
 * À son tour on PIOCHE une carte ou on S'ARRÊTE (on marque ses points). Un nombre déjà posé devant soi fait « brûler » : on perd toute la manche,
 * sauf Seconde chance. 7 nombres différents = Flip 7 : +15 points et la manche s'arrête. Gel : la cible s'arrête et marque. Flip Three : la cible
 * pioche 3 cartes d'affilée. Premier à l'objectif (200) à la fin d'une manche.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { tirerGage, tirerGageCouple } from '../cartes/adulte';
import { aChance, estAction, estModif, estNombre, nomCarte, nombresDe, paquetFlip7, scoreMain, valeur } from './cartes';
import type { Config } from './config';
import type { BilanF7, Effet, EtatF7, JoueurF7 } from './etat';
import { choisirCible, cibles } from './ia';

export interface Ctx { d: EtatF7; ev: Evenement[]; rng: Rng }
type Contexte = 'hit' | 'donne' | 'trois';

export const joueurDe = (d: EtatF7, id: JoueurId) => d.joueurs.find((j) => j.id === id);
const ko = (raison: string): Validation => ({ ok: false, raison });
const estObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
/** Points provisoires d'un joueur dans la manche en cours (0 s'il a brûlé). */
export const scoreProvisoire = (j: JoueurF7) => (j.etat === 'brule' ? 0 : scoreMain(j.devant));

function note(c: Ctx, texte: string, narr = false) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 40) c.d.journal.splice(0, c.d.journal.length - 40);
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${texte}` : texte;
}

function piocher(c: Ctx): string | null {
  const d = c.d;
  if (!d.pioche.length) {
    if (!d.defausse.length) return null;
    d.pioche = c.rng.melanger(d.defausse); d.defausse = [];
    note(c, 'La défausse est mélangée pour reconstituer la pioche.');
  }
  return d.pioche.pop()!;
}

// ------------------------------------------------------------------ Manche

function nouvelleManche(c: Ctx) {
  const d = c.d;
  for (const j of d.joueurs) { d.defausse.push(...j.devant); j.devant = []; j.etat = 'actif'; j.gele = false; }
  d.effets = []; d.flip7 = null; d.bilan = null; d.gage = null; d.narr = null;
  d.donneIdx = (d.donneur + 1) % d.joueurs.length; d.donneRestant = d.joueurs.length;
  continuerDonne(c);
}

export function creerEtatF7(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatF7> {
  const d: EtatF7 = {
    config, mode: mode === 'manche' ? 'manche' : 'partie',
    joueurs: [...joueurs].sort((a, b) => a.place - b.place).map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, total: 0, devant: [], etat: 'actif', gele: false })),
    pioche: rng.melanger(paquetFlip7()), defausse: [], donneur: 0, courant: 0, phase: 'donne', donneIdx: 0, donneRestant: 0, effets: [], flip7: null,
    manche: 1, bilan: null, gage: null, gagesVus: [], journal: [], compteur: 0, narr: null, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  note(c, 'Manche 1 : chacun reçoit une première carte.', true);
  nouvelleManche(c);
  return { etat: d, evenements: c.ev };
}

// ------------------------------------------------------------------ Cartes

function mettreEffet(c: Ctx, e: Effet, ctx: Contexte, apart: Effet[]) {
  if (ctx === 'trois') apart.push(e); else c.d.effets.push(e);
}

/** Un joueur reçoit une carte. `apart` : cartes action reçues pendant un Flip Three, résolues après les trois cartes. */
function recevoir(c: Ctx, j: JoueurF7, carte: string, ctx: Contexte, apart: Effet[]) {
  const d = c.d;
  if (estNombre(carte)) {
    const v = valeur(carte);
    if (nombresDe(j.devant).includes(v)) {
      if (aChance(j.devant)) {
        j.devant.splice(j.devant.indexOf('Achance'), 1);
        d.defausse.push('Achance', carte);
        note(c, `${j.pseudo} pioche un deuxième ${v}… sauvé par sa Seconde chance !`, true);
      } else {
        j.etat = 'brule';
        d.defausse.push(carte);
        note(c, `${j.pseudo} brûle : un deuxième ${v} ! Il perd toute la manche.`, true);
      }
      return;
    }
    j.devant.push(carte);
    if (new Set(nombresDe(j.devant)).size === 7) { d.flip7 = j.id; note(c, `${j.pseudo} réunit 7 nombres différents : FLIP 7 !`, true); }
    return;
  }
  if (estModif(carte)) { j.devant.push(carte); return; }
  if (carte === 'Achance') {
    if (!aChance(j.devant)) { j.devant.push(carte); return; }
    mettreEffet(c, { type: 'chance', de: j.id, carte }, ctx, apart);
    return;
  }
  mettreEffet(c, { type: carte === 'Agel' ? 'gel' : 'trois', de: j.id, carte }, ctx, apart);
}

function flipTrois(c: Ctx, cible: JoueurF7) {
  const d = c.d;
  const apart: Effet[] = [];
  for (let i = 0; i < 3 && cible.etat === 'actif' && !d.flip7; i++) {
    const carte = piocher(c);
    if (!carte) break;
    note(c, `${cible.pseudo} retourne ${nomCarte(carte)}.`);
    recevoir(c, cible, carte, 'trois', apart);
  }
  if (cible.etat === 'actif' && !d.flip7) d.effets.push(...apart); else d.defausse.push(...apart.map((e) => e.carte));
}

function appliquerEffet(c: Ctx, e: Effet, cible: JoueurF7) {
  const d = c.d;
  const de = joueurDe(d, e.de)!;
  if (e.type === 'gel') {
    cible.etat = 'reste'; cible.gele = true; d.defausse.push(e.carte);
    note(c, `${de.pseudo} gèle ${cible.id === de.id ? 'sa propre main' : cible.pseudo} : ${cible.pseudo} s'arrête et marque ses points.`, true);
  } else if (e.type === 'trois') {
    d.defausse.push(e.carte);
    note(c, `${de.pseudo} donne Flip Three à ${cible.id === de.id ? 'lui-même' : cible.pseudo} : trois cartes d'affilée !`, true);
    flipTrois(c, cible);
  } else {
    cible.devant.push('Achance');
    note(c, `${de.pseudo} donne sa Seconde chance à ${cible.pseudo}.`, true);
  }
}

/** Résout les cartes action en attente. S'arrête (phase « cible ») quand le détenteur doit choisir parmi plusieurs cibles. */
function traiterEffets(c: Ctx) {
  const d = c.d;
  while (d.effets.length) {
    const e = d.effets[0];
    if (d.flip7) { d.defausse.push(...d.effets.map((x) => x.carte)); d.effets = []; break; }
    const detenteur = joueurDe(d, e.de)!;
    const liste = detenteur.etat === 'actif' ? cibles(d, e) : [];
    if (!liste.length) { d.defausse.push(e.carte); d.effets.shift(); continue; } // personne à qui la donner : elle est défaussée
    if (liste.length === 1) { d.effets.shift(); appliquerEffet(c, e, liste[0]); continue; }
    d.phase = 'cible';
    return;
  }
  suiteApresEffets(c);
}

function suiteApresEffets(c: Ctx) {
  const d = c.d;
  if (d.flip7) return finDeManche(c);
  if (d.donneRestant > 0) return continuerDonne(c);
  avancerTour(c);
}

function continuerDonne(c: Ctx) {
  const d = c.d;
  d.phase = 'donne';
  while (d.donneRestant > 0) {
    const j = d.joueurs[d.donneIdx];
    d.donneIdx = (d.donneIdx + 1) % d.joueurs.length;
    d.donneRestant--;
    const carte = piocher(c);
    if (!carte) continue;
    recevoir(c, j, carte, 'donne', []);
    if (d.effets.length || d.flip7) return traiterEffets(c);
  }
  d.courant = d.donneur;
  avancerTour(c);
}

/** Joueur suivant encore en jeu ; s'il n'y en a plus, la manche est terminée. */
function avancerTour(c: Ctx) {
  const d = c.d;
  const n = d.joueurs.length;
  for (let k = 1; k <= n; k++) {
    const i = (d.courant + k) % n;
    if (d.joueurs[i].etat === 'actif') { d.courant = i; d.phase = 'tour'; return; }
  }
  finDeManche(c);
}

// ------------------------------------------------------------------ Fin de manche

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

function finDeManche(c: Ctx) {
  const d = c.d;
  d.effets = [];
  const bilan: BilanF7[] = d.joueurs.map((j) => {
    const manche = scoreProvisoire(j);
    j.total += manche;
    return { joueur: j.id, pseudo: j.pseudo, manche, total: j.total, brule: j.etat === 'brule', flip7: d.flip7 === j.id };
  });
  d.bilan = bilan;
  note(c, `Fin de la manche ${d.manche} : ${bilan.map((b) => `${b.pseudo} ${b.brule ? 'brûlé' : `+${b.manche}`}`).join(', ')}.`, true);

  if (d.config.adulte && d.joueurs.length > 1) {
    const mini = Math.min(...bilan.map((b) => b.manche));
    const pires = bilan.filter((b) => b.manche === mini);
    const cible = pires.length === 1 ? pires[0] : c.rng.tirer(pires);
    attribuerGage(c, cible.joueur);
    note(c, `Gage pour ${cible.pseudo}.`, true);
  }

  const valeurs = d.mode === 'manche' ? bilan.map((b) => b.manche) : bilan.map((b) => b.total);
  const maxi = Math.max(...valeurs);
  const vainqueurs = bilan.filter((_, i) => valeurs[i] === maxi).map((b) => b.joueur);
  // Partie à points : on continue tant que personne n'a atteint l'objectif, et en cas d'égalité en tête.
  const termine = d.mode === 'manche' || (maxi >= d.config.objectif && vainqueurs.length === 1);
  if (termine) {
    const noms = vainqueurs.map((id) => joueurDe(d, id)!.pseudo).join(' et ');
    d.fin = {
      vainqueurs,
      titre: vainqueurs.length > 1 ? `${noms} gagnent` : `${noms} gagne`,
      resume: d.mode === 'manche' ? `Meilleur score de la manche : ${maxi} points.` : `${maxi} points : l’objectif de ${d.config.objectif} est atteint.`,
      scores: [...bilan].sort((a, b) => (d.mode === 'manche' ? b.manche - a.manche : b.total - a.total)).map((b) => ({ joueur: b.joueur, pseudo: b.pseudo, total: d.mode === 'manche' ? b.manche : b.total })),
    };
    note(c, `${d.fin.titre}.`, true);
    c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });
  }
  d.phase = 'entre';
}

// ------------------------------------------------------------------ Attente

export function attenteF7(d: EtatF7): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.phase === 'entre') return { attendus: d.joueurs.map((j) => j.id), dureeSecondes: 12 };
  if (d.phase === 'cible') return { attendus: d.effets[0] ? [d.effets[0].de] : [], dureeSecondes: d.config.tempsTour };
  return { attendus: [d.joueurs[d.courant].id], dureeSecondes: d.config.tempsTour };
}

// ------------------------------------------------------------------ Validation

export function validerF7(d: EtatF7, joueurId: JoueurId, action: ActionJoueur): Validation {
  const gageAction = action.id === 'gage_fait' || action.id === 'gage_change';
  // Après la fin, seuls les gages restent possibles (valider ou changer son gage).
  if (d.fin && !gageAction) return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  if (gageAction) return d.gage?.pour === joueurId ? { ok: true } : ko('Aucun gage pour toi');
  if (d.phase === 'entre') return ko('Manche terminée : la suivante arrive');
  if (action.id === 'cible') {
    const e = d.effets[0];
    if (d.phase !== 'cible' || !e || e.de !== joueurId) return ko('Tu n’as pas de carte à donner');
    const v = action.valeur;
    if (!estObj(v) || typeof v.joueur !== 'string' || !cibles(d, e).some((x) => x.id === v.joueur)) return ko('Cible impossible');
    return { ok: true };
  }
  if (action.id === 'piocher' || action.id === 'rester') {
    if (d.phase !== 'tour') return ko('Attends : une carte est en cours de résolution');
    if (d.joueurs[d.courant].id !== joueurId) return ko('Ce n’est pas ton tour');
    return j.etat === 'actif' ? { ok: true } : ko('Tu n’es plus en jeu');
  }
  return ko('Ordre inconnu');
}

// ------------------------------------------------------------------ Application

export function appliquerF7(c: Ctx, j: JoueurF7, action: ActionJoueur): void {
  const d = c.d;
  switch (action.id) {
    case 'piocher': {
      const carte = piocher(c);
      if (!carte) { note(c, 'Plus aucune carte à piocher.'); return avancerTour(c); }
      note(c, `${j.pseudo} pioche : ${nomCarte(carte)}.`);
      d.phase = 'tour';
      recevoir(c, j, carte, 'hit', []);
      return d.flip7 ? finDeManche(c) : traiterEffets(c);
    }
    case 'rester':
      j.etat = 'reste';
      note(c, `${j.pseudo} s'arrête avec ${scoreMain(j.devant)} point${scoreMain(j.devant) > 1 ? 's' : ''}.`, true);
      return suiteApresEffets(c);
    case 'cible': {
      const e = d.effets.shift()!;
      const cible = joueurDe(d, (action.valeur as { joueur: string }).joueur)!;
      d.phase = 'tour';
      appliquerEffet(c, e, cible);
      return d.flip7 ? finDeManche(c) : traiterEffets(c);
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

/** Minuteur expiré (coup prudent) ou fin de la pause entre deux manches. */
export function avancerF7(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.fin) return;
  if (d.phase === 'entre') { d.manche++; d.donneur = (d.donneur + 1) % d.joueurs.length; note(c, `Manche ${d.manche} : chacun reçoit une première carte.`, true); return nouvelleManche(c); }
  if (d.phase === 'cible') {
    const e = d.effets[0];
    const de = joueurDe(d, e.de)!;
    note(c, `${de.pseudo} a pris trop de temps.`);
    return appliquerF7(c, de, { id: 'cible', valeur: { joueur: choisirCible(d, e, c.rng) } });
  }
  const j = d.joueurs[d.courant];
  note(c, `${j.pseudo} a pris trop de temps.`);
  appliquerF7(c, j, { id: nombresDe(j.devant).length ? 'rester' : 'piocher', valeur: {} });
}
