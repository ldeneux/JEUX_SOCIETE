/**
 * RÈGLES DE LA SCOPA (usage familial) — fonctions pures. 40 cartes italiennes, 2 à 4 joueurs (à 4 : par équipes de deux, au choix).
 * 4 cartes sur la table (jamais 3 rois ou plus), 3 cartes à chacun à chaque donne. On joue une carte : s'il y en a une de même valeur sur la table
 * on la prend (obligatoire, jamais une somme à la place) ; sinon on peut prendre une combinaison dont la somme égale la carte ; sinon on pose.
 * Table vidée = SCOPA (1 point), sauf à la toute dernière prise. À la fin, les cartes restantes vont à celui qui a pris en dernier.
 * Points : Cartes (le plus), Deniers (le plus), Settebello (7 de deniers), Primiera (meilleure carte de chaque couleur), + 1 par scopa ; égalité = personne.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { tirerGage, tirerGageCouple } from '../cartes/adulte';
import type { Config } from './config';
import { couleur, nomCarte, optionsCapture, paquetScopa, primiera, priseValide, SETTEBELLO, valeur } from './cartes';
import type { BilanSc, EtatSc, JoueurSc } from './etat';
import { choisirCoup } from './ia';

export interface Ctx { d: EtatSc; ev: Evenement[]; rng: Rng }

export const joueurDe = (d: EtatSc, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const courant = (d: EtatSc) => d.joueurs[d.courant];
export const nomsUnite = (d: EtatSc, u: number) => d.unites[u].membres.map((id) => joueurDe(d, id)!.pseudo).join(' & ');
const ko = (raison: string): Validation => ({ ok: false, raison });
const estObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

function note(c: Ctx, texte: string, narr = false) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 40) c.d.journal.splice(0, c.d.journal.length - 40);
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${texte}` : texte;
}

function donner(c: Ctx) {
  const d = c.d;
  d.donne++;
  for (const j of d.joueurs) j.main = d.pioche.splice(0, 3).sort((a, b) => a - b);
}

function nouvelleManche(c: Ctx) {
  const d = c.d;
  let paquet: number[];
  do { paquet = c.rng.melanger(paquetScopa()); } while (paquet.slice(0, 4).filter((x) => valeur(x) === 10).length >= 3);
  d.table = paquet.splice(0, 4);
  d.pioche = paquet;
  for (const u of d.unites) { u.prises = []; u.scope = 0; }
  d.derniere = null; d.dernier = null; d.bilan = null; d.gage = null;
  d.phase = 'jeu'; d.donne = 0;
  d.courant = (d.donneur + 1) % d.joueurs.length;
  donner(c);
}

export function creerEtatSc(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatSc> {
  const parPlace = [...joueurs].sort((a, b) => a.place - b.place);
  const equipes = parPlace.length === 4 && config.equipes;
  const d: EtatSc = {
    config, mode: mode === 'manche' ? 'manche' : 'partie',
    joueurs: parPlace.map((j, i): JoueurSc => ({ id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, unite: equipes ? i % 2 : i, main: [] })),
    unites: [], table: [], pioche: [], courant: 0, donneur: 0, donne: 0, manche: 1, phase: 'jeu', derniere: null, dernier: null,
    bilan: null, gage: null, gagesVus: [], journal: [], compteur: 0, narr: null, fin: null,
  };
  const nb = equipes ? 2 : parPlace.length;
  d.unites = Array.from({ length: nb }, (_, u) => ({ membres: d.joueurs.filter((j) => j.unite === u).map((j) => j.id), prises: [], scope: 0, points: 0 }));
  const c: Ctx = { d, ev: [], rng };
  nouvelleManche(c);
  note(c, `${courant(d).pseudo} commence.`, true);
  return { etat: d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteSc(d: EtatSc): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.phase === 'entre') return { attendus: d.joueurs.map((j) => j.id), dureeSecondes: 12 };
  return { attendus: [courant(d).id], dureeSecondes: d.config.tempsTour };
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

export function validerSc(d: EtatSc, joueurId: JoueurId, action: ActionJoueur): Validation {
  const gageAction = action.id === 'gage_fait' || action.id === 'gage_change';
  // Après la fin, seuls les gages restent possibles (valider ou changer son gage).
  if (d.fin && !gageAction) return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  if (gageAction) return d.gage?.pour === joueurId ? { ok: true } : ko('Aucun gage pour toi');
  if (d.phase === 'entre') return ko('Manche terminée : la suivante arrive');
  if (courant(d).id !== joueurId) return ko('Ce n’est pas ton tour');
  if (action.id !== 'jouer') return ko('Ordre inconnu');
  const v = action.valeur;
  if (!estObj(v) || !Number.isInteger(v.carte) || !Array.isArray(v.prise) || !v.prise.every((x) => Number.isInteger(x))) return ko('Coup invalide');
  const carte = v.carte as number;
  const prise = v.prise as number[];
  if (!j.main.includes(carte)) return ko('Cette carte n’est pas dans ta main');
  if (priseValide(d.table, carte, prise)) return { ok: true };
  return optionsCapture(d.table, carte).length
    ? ko(prise.length ? 'Prise invalide : une carte de même valeur est à prendre en priorité, sinon une combinaison dont la somme égale ta carte' : 'Tu dois prendre quand c’est possible')
    : ko('Rien à prendre : pose ta carte sur la table');
}

// ------------------------------------------------------------------ Application

/** Index du seul maximum strict (null ignoré), ou -1 en cas d'égalité ou d'absence. */
function seulMax(vals: (number | null)[]): number {
  const bons = vals.filter((x): x is number => x !== null);
  if (!bons.length) return -1;
  const m = Math.max(...bons);
  return bons.filter((x) => x === m).length === 1 ? vals.indexOf(m) : -1;
}

function finDeManche(c: Ctx) {
  const d = c.d;
  if (d.table.length && d.derniere !== null) {
    d.unites[d.derniere].prises.push(...d.table);
    note(c, `${nomsUnite(d, d.derniere)} ramasse les dernières cartes de la table.`);
    d.table = [];
  }
  const cartes = d.unites.map((u) => u.prises.length);
  const denari = d.unites.map((u) => u.prises.filter((p) => couleur(p) === 0).length);
  const prims = d.unites.map((u) => primiera(u.prises));
  const gC = seulMax(cartes), gD = seulMax(denari), gP = seulMax(prims);
  const bilan: BilanSc[] = d.unites.map((u, i) => {
    const details: string[] = [];
    if (gC === i) details.push('Cartes');
    if (gD === i) details.push('Deniers');
    const sette = u.prises.includes(SETTEBELLO);
    if (sette) details.push('Settebello');
    if (gP === i) details.push('Primiera');
    if (u.scope) details.push(`${u.scope} scopa${u.scope > 1 ? 's' : ''}`);
    const gagnes = (gC === i ? 1 : 0) + (gD === i ? 1 : 0) + (sette ? 1 : 0) + (gP === i ? 1 : 0) + u.scope;
    u.points += gagnes;
    return { unite: i, noms: nomsUnite(d, i), cartes: cartes[i], denari: denari[i], settebello: sette, primiera: prims[i], scope: u.scope, gagnes, details, total: u.points };
  });
  d.bilan = bilan;
  note(c, `Fin de la manche ${d.manche} : ${bilan.map((b) => `${b.noms} ${b.gagnes}`).join(', ')}.`, true);

  if (d.config.adulte && d.unites.length > 1) {
    const mini = Math.min(...bilan.map((b) => b.gagnes));
    let pires = bilan.filter((b) => b.gagnes === mini);
    const moins = Math.min(...pires.map((b) => b.cartes));
    pires = pires.filter((b) => b.cartes === moins);
    const pire = pires.length === 1 ? pires[0] : c.rng.tirer(pires);
    const cible = c.rng.tirer(d.unites[pire.unite].membres);
    attribuerGage(c, cible);
    note(c, `Gage pour ${joueurDe(d, cible)!.pseudo}.`, true);
  }

  let gagnantes: number[] = [];
  if (d.mode === 'manche') {
    const m = Math.max(...bilan.map((b) => b.gagnes));
    gagnantes = bilan.filter((b) => b.gagnes === m).map((b) => b.unite);
  } else {
    const m = Math.max(...bilan.map((b) => b.total));
    if (m >= d.config.objectif && bilan.filter((b) => b.total === m).length === 1) gagnantes = [bilan.find((b) => b.total === m)!.unite];
  }
  if (gagnantes.length) {
    const noms = gagnantes.map((u) => nomsUnite(d, u)).join(' et ');
    const m = bilan[gagnantes[0]].total;
    d.fin = {
      vainqueurs: gagnantes.flatMap((u) => d.unites[u].membres),
      titre: `${noms} ${gagnantes.length > 1 || d.unites[gagnantes[0]].membres.length > 1 ? 'gagnent' : 'gagne'}`,
      resume: d.mode === 'manche' ? `Meilleur score de la manche : ${m} point${m > 1 ? 's' : ''}.` : `Objectif de ${d.config.objectif} points atteint avec ${m} points.`,
      scores: [...bilan].sort((a, b) => b.total - a.total).map((b) => ({ unite: b.unite, noms: b.noms, total: b.total })),
    };
    note(c, `${d.fin.titre}.`, true);
    c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });
  }
  d.phase = 'entre';
}

function suite(c: Ctx) {
  const d = c.d;
  if (d.joueurs.every((j) => j.main.length === 0)) {
    if (d.pioche.length) {
      donner(c);
      d.courant = (d.donneur + 1) % d.joueurs.length;
      note(c, `Nouvelle donne : 3 cartes chacun (${d.pioche.length} dans la pioche).`);
    } else finDeManche(c);
    return;
  }
  d.courant = (d.courant + 1) % d.joueurs.length;
}

export function appliquerSc(c: Ctx, j: JoueurSc, action: ActionJoueur): void {
  const d = c.d;
  switch (action.id) {
    case 'jouer': {
      const v = action.valeur as { carte: number; prise: number[] };
      j.main.splice(j.main.indexOf(v.carte), 1);
      const u = d.unites[j.unite];
      const dernierCoup = !d.pioche.length && d.joueurs.every((x) => x.main.length === 0);
      if (v.prise.length) {
        d.table = d.table.filter((t) => !v.prise.includes(t));
        u.prises.push(v.carte, ...v.prise);
        d.derniere = j.unite;
        const scopa = d.table.length === 0 && !dernierCoup;
        if (scopa) u.scope++;
        d.dernier = { joueur: j.id, carte: v.carte, prise: [...v.prise], scopa };
        note(c, `${j.pseudo} prend ${v.prise.map(nomCarte).join(' + ')} avec ${nomCarte(v.carte)}${scopa ? ' : SCOPA !' : '.'}`, true);
      } else {
        d.table.push(v.carte);
        d.dernier = { joueur: j.id, carte: v.carte, prise: [], scopa: false };
        note(c, `${j.pseudo} pose ${nomCarte(v.carte)}.`);
      }
      suite(c);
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

/** Minuteur expiré (coup automatique prudent) ou fin de la pause entre deux manches. */
export function avancerSc(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.fin) return;
  if (d.phase === 'entre') { d.manche++; d.donneur = (d.donneur + 1) % d.joueurs.length; nouvelleManche(c); note(c, `Manche ${d.manche} : ${courant(d).pseudo} commence.`, true); return; }
  const j = courant(d);
  note(c, `${j.pseudo} a pris trop de temps.`);
  const dernier = !d.pioche.length && d.joueurs.every((x) => x.main.length <= 1);
  const coup = choisirCoup(j.main, d.table, dernier, c.rng);
  appliquerSc(c, j, { id: 'jouer', valeur: { carte: coup.carte, prise: coup.prise } });
}
