/**
 * RÈGLES DES 5 ROIS (rami à 5 couleurs) — fonctions pures. 11 manches : la manche m distribue m + 2 cartes et la valeur m + 2 est « sauvage »
 * (avec les jokers). À son tour : on prend la carte du dessus de la défausse ou de la pioche, puis on défausse une carte. Quand on peut ranger
 * TOUTE sa main en brelans et suites, on se couche : les autres jouent un dernier tour, puis chacun compte les points des cartes non rangées
 * (3 à 10 = leur valeur, valet 11, dame 12, roi 13, valeur sauvage 20, joker 50). Le plus petit total après la dernière manche gagne.
 * Le rangement des cartes est calculé automatiquement (le meilleur possible) : personne n'a de combinaison à poser à la main.
 * Mode adulte (option cachée) : le perdant de chaque manche (le plus de points) reçoit un gage, comme au Skyjo.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { tirerGage, tirerGageCouple } from '../cartes/adulte';
import { analyser, libelleValeur, carte as lireCarte, NB_CARTES, NOM_COULEUR } from './cartes';
import type { Config } from './config';
import type { EtatC, JoueurC } from './etat';
import { meilleureDefausse, sauvageDe } from './ia';

export interface Ctx { d: EtatC; ev: Evenement[]; rng: Rng }

export const joueurDe = (d: EtatC, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const courant = (d: EtatC) => d.joueurs[d.courant];
const ko = (raison: string): Validation => ({ ok: false, raison });
export const nomCarte = (c: number): string => { const k = lireCarte(c); return k.s < 0 ? 'joker' : `${libelleValeur(k.r)} ${NOM_COULEUR[k.s].toLowerCase()}`; };

function note(c: Ctx, texte: string, _narr = false) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 30) c.d.journal.splice(0, c.d.journal.length - 30);
}

// ------------------------------------------------------------------ Mise en place

function nouvelleManche(c: Ctx) {
  const d = c.d, n = d.manche + 2;
  d.pioche = c.rng.melanger(Array.from({ length: NB_CARTES }, (_, i) => i));
  for (const j of d.joueurs) { j.main = d.pioche.splice(0, n); j.scoreManche = null; }
  d.defausse = [d.pioche.pop()!];
  d.courant = (d.donneur + 1) % d.joueurs.length;
  d.phase = 'piocher'; d.derniere = null; d.sorti = null; d.restants = []; d.recap = null; d.gage = null;
  note(c, `Manche ${d.manche} sur ${d.nbManches} : ${n} cartes, les ${libelleValeur(sauvageDe(d.manche))} sont des jokers. ${courant(d).pseudo} commence.`);
}

export function creerEtatC(joueurs: Joueur[], mode: string, config: Config, rng: Rng): Transition<EtatC> {
  const courte = mode === 'courte';
  const d: EtatC = {
    config, mode: courte ? 'courte' : 'partie',
    joueurs: [...joueurs].sort((a, b) => a.place - b.place).map((j): JoueurC => ({ id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, main: [], total: 0, scoreManche: null })),
    pioche: [], defausse: [], phase: 'piocher', courant: 0, donneur: 0, manche: 1, nbManches: courte ? 6 : 11,
    derniere: null, sorti: null, restants: [], recap: null, gage: null, gagesVus: [], journal: [], compteur: 0, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  nouvelleManche(c);
  return { etat: c.d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteC(d: EtatC): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.phase === 'entre') return { attendus: d.joueurs.map((j) => j.id), dureeSecondes: 15 };
  return { attendus: [courant(d).id], dureeSecondes: d.config.tempsTour };
}

// ------------------------------------------------------------------ Gage (mode adulte, comme au Skyjo)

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

export function validerC(d: EtatC, joueurId: JoueurId, action: ActionJoueur): Validation {
  // Après la fin, seuls les gages restent possibles (valider ou changer son gage).
  if (d.fin && action.id !== 'gage_fait' && action.id !== 'gage_change') return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  const gageAction = action.id === 'gage_fait' || action.id === 'gage_change';
  if (d.phase === 'entre') return gageAction && d.gage?.pour === joueurId ? { ok: true } : ko('Manche terminée : la suivante arrive');
  if (gageAction) return d.gage?.pour === joueurId ? { ok: true } : ko('Aucun gage pour toi');
  if (courant(d).id !== joueurId) return ko('Ce n’est pas ton tour');
  const v = action.valeur;
  if (d.phase === 'piocher') {
    if (action.id !== 'piocher') return ko('Prends une carte : pioche ou défausse');
    if (v !== 'pioche' && v !== 'defausse') return ko('Choisis la pioche ou la défausse');
    return v === 'defausse' && !d.defausse.length ? ko('La défausse est vide') : { ok: true };
  }
  if (action.id !== 'defausser' && action.id !== 'sortir') return ko('Défausse une carte');
  const carte = typeof v === 'object' && v !== null ? (v as { carte?: unknown }).carte : undefined;
  if (typeof carte !== 'number' || !j.main.includes(carte)) return ko('Cette carte n’est pas dans ta main');
  if (d.derniere?.source === 'defausse' && d.derniere.carte === carte) return ko('Tu ne peux pas rejeter la carte que tu viens de prendre dans la défausse');
  if (action.id === 'sortir') {
    if (d.sorti) return ko('Quelqu’un s’est déjà couché');
    if (analyser(j.main.filter((x) => x !== carte), sauvageDe(d.manche)).penalite !== 0) return ko('Ta main n’est pas entièrement rangée en brelans et suites');
  }
  return { ok: true };
}

// ------------------------------------------------------------------ Application

function tirerPioche(c: Ctx): number {
  const d = c.d;
  if (!d.pioche.length) { const dessus = d.defausse.pop()!; d.pioche = c.rng.melanger(d.defausse); d.defausse = [dessus]; }
  return d.pioche.pop()!;
}

function finDeManche(c: Ctx) {
  const d = c.d, sauvage = sauvageDe(d.manche);
  d.recap = d.joueurs.map((j) => {
    const a = analyser(j.main, sauvage);
    const sorti = j.id === d.sorti;
    const s = sorti ? 0 : a.penalite;
    j.scoreManche = s; j.total += s;
    return { id: j.id, pseudo: j.pseudo, total: j.total, scoreManche: s, sorti, main: [...j.main], groupes: a.groupes, restantes: a.restantes };
  });
  note(c, `Fin de la manche ${d.manche} : ${d.recap.map((r) => `${r.pseudo} ${r.scoreManche}`).join(', ')}.`, true);
  d.phase = 'entre'; d.derniere = null;
  if (d.config.adulte) {
    const pire = [...d.joueurs].sort((a, b) => (b.scoreManche ?? 0) - (a.scoreManche ?? 0))[0];
    if ((pire.scoreManche ?? 0) > 0) { attribuerGage(c, pire.id); note(c, `Gage pour ${pire.pseudo}.`, true); }
  }
  if (d.manche >= d.nbManches) {
    const mini = Math.min(...d.joueurs.map((j) => j.total));
    const gagnants = d.joueurs.filter((j) => j.total === mini);
    const noms = gagnants.map((j) => j.pseudo).join(' & ');
    d.fin = {
      vainqueurs: gagnants.map((j) => j.id),
      titre: gagnants.length > 1 ? `Égalité : ${noms}` : `${noms} gagne !`,
      resume: `${noms} : ${mini} point${mini > 1 ? 's' : ''} au total sur ${d.nbManches} manches.`,
      scores: d.recap,
    };
    c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });
  }
}

function finDeTour(c: Ctx) {
  const d = c.d;
  d.derniere = null;
  if (d.sorti) {
    d.restants = d.restants.filter((id) => id !== courant(d).id);
    if (!d.restants.length) { finDeManche(c); return; }
    d.courant = d.joueurs.findIndex((x) => x.id === d.restants[0]);
  } else d.courant = (d.courant + 1) % d.joueurs.length;
  d.phase = 'piocher';
}

function defausser(c: Ctx, j: JoueurC, carte: number, sortir: boolean) {
  const d = c.d;
  j.main.splice(j.main.indexOf(carte), 1);
  d.defausse.push(carte);
  if (!sortir) { note(c, `${j.pseudo} défausse un ${nomCarte(carte)}.`); finDeTour(c); return; }
  d.sorti = j.id; d.derniere = null;
  const ordre = d.joueurs.map((x) => x.id);
  const i = ordre.indexOf(j.id);
  d.restants = [...ordre.slice(i + 1), ...ordre.slice(0, i)];
  d.courant = d.joueurs.findIndex((x) => x.id === d.restants[0]);
  d.phase = 'piocher';
  note(c, `${j.pseudo} se couche ! Les autres jouent un dernier tour.`, true);
}

export function appliquerC(c: Ctx, j: JoueurC, action: ActionJoueur): void {
  const d = c.d;
  switch (action.id) {
    case 'gage_fait': note(c, `${j.pseudo} a accompli son gage.`); d.gage = null; return;
    case 'gage_change': note(c, `${j.pseudo} change de gage.`, true); attribuerGage(c, j.id); return;
    case 'piocher': {
      const source = action.valeur as 'pioche' | 'defausse';
      const carte = source === 'defausse' ? d.defausse.pop()! : tirerPioche(c);
      j.main.push(carte);
      d.derniere = { carte, source };
      d.phase = 'defausser';
      note(c, source === 'defausse' ? `${j.pseudo} prend le ${nomCarte(carte)} dans la défausse.` : `${j.pseudo} pioche.`);
      return;
    }
    case 'defausser': defausser(c, j, (action.valeur as { carte: number }).carte, false); return;
    case 'sortir': defausser(c, j, (action.valeur as { carte: number }).carte, true); return;
  }
}

/** Minuteur expiré : on pioche dans la pioche, puis on défausse la carte la moins utile (en se couchant si c'est possible). */
export function avancerC(c: Ctx): void {
  const d = c.d;
  if (d.fin) return;
  if (d.phase === 'entre') { d.manche++; d.donneur = (d.donneur + 1) % d.joueurs.length; nouvelleManche(c); return; }
  const j = courant(d);
  note(c, `${j.pseudo} a pris trop de temps.`);
  if (d.phase === 'piocher') appliquerC(c, j, { id: 'piocher', valeur: 'pioche' });
  const m = meilleureDefausse(d, j);
  appliquerC(c, j, { id: m.sortir ? 'sortir' : 'defausser', valeur: { carte: m.carte } });
}
