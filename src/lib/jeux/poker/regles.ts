/** RÈGLES du Texas Hold'em (sans limite) + variantes adultes « gage » et « strip ». Fonctions pures : tout l'aléa passe par `rng`. */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Validation } from '../contract';
import { GAGES, tirerGage, tirerGageCouple } from '../cartes/adulte';
import { creerPaquetP, meilleureMain } from './cartes';
import type { Config } from './config';
import type { EtatP, GageP, JoueurP, PhaseP, Proposition, VarianteP } from './etat';

export interface Ctx { d: EtatP; ev: Evenement[]; rng: Rng }

/** Vêtements proposés au strip (les premiers de la liste sont attribués selon l'option « vêtements »). */
export const LISTE_VETEMENTS = ['Chaussettes', 'Chaussures', 'Montre / bijoux', 'Ceinture', 'Haut', 'Pantalon / jupe', 'Soutien-gorge / haut léger', 'Sous-vêtement'];
export const SECONDES_ABATTAGE = 9;
export const SECONDES_RACHAT = 120;

const ko = (raison: string): Validation => ({ ok: false, raison });
const estObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
export const joueurDe = (d: EtatP, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const variante = (d: EtatP): VarianteP => (d.config.adulte ? d.config.adulteMode : 'classique');
export const enTour = (d: EtatP) => !d.fin && (['preflop', 'flop', 'turn', 'river'] as PhaseP[]).includes(d.phase);
export const potTotal = (d: EtatP) => d.joueurs.reduce((s, j) => s + j.total, 0);
export const jetonsVetement = (d: EtatP) => d.config.jetonsVetement || Math.round(d.config.jetons / 2);
export const jetonsGage = (d: EtatP) => d.config.jetonsGage || Math.round(d.config.jetons / 5);
export const mainsMax = (d: EtatP) => d.config.mainsMax || (variante(d) === 'gage' ? 20 : 0);
const peutAgir = (j: JoueurP) => !j.couche && !j.tapis && !j.elimine;

function note(c: Ctx, texte: string, narr = false) {
  const d = c.d;
  d.compteur++;
  d.journal.push({ n: d.compteur, texte });
  if (d.journal.length > 40) d.journal.shift();
  if (narr) d.narr = texte;
}

function suivantIdx(d: EtatP, depuis: number, ok: (j: JoueurP) => boolean): number {
  const n = d.joueurs.length;
  for (let i = 1; i <= n; i++) {
    const idx = (((depuis + i) % n) + n) % n;
    if (ok(d.joueurs[idx])) return idx;
  }
  return -1;
}

// ------------------------------------------------------------------ Création

export function creerEtatP(joueurs: Joueur[], mode: string, config: Config, rng: Rng): { etat: EtatP; evenements: Evenement[] } {
  const strip = config.adulte && config.adulteMode === 'strip';
  const d: EtatP = {
    config, mode,
    joueurs: joueurs.map((j) => ({
      id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, jetons: config.jetons, main: [], mise: 0, total: 0,
      couche: true, tapis: false, parle: false, elimine: false, rachat: false, gage: null,
      vetements: strip ? LISTE_VETEMENTS.slice(0, config.vetements) : [],
    })),
    pioche: [], tableau: [], phase: 'preflop', numeroMain: 0, donneur: -1, sb: -1, bb: -1,
    pb: config.petiteBlind, gb: config.petiteBlind * 2, courant: -1, miseMax: 0, relanceMin: 0,
    abattage: null, elimines: [], gagesVus: [], recompense: null, journal: [], compteur: 0, narr: null, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  nouvelleMain(c);
  return { etat: d, evenements: c.ev };
}

// ------------------------------------------------------------------ Une main

function engager(j: JoueurP, x: number) {
  j.jetons -= x; j.mise += x; j.total += x;
  if (j.jetons === 0) j.tapis = true;
}

function nouvelleMain(c: Ctx) {
  const d = c.d;
  d.numeroMain++;
  for (const j of d.joueurs) {
    j.main = []; j.mise = 0; j.total = 0; j.tapis = false; j.parle = false;
    j.couche = j.elimine || j.jetons === 0;
  }
  d.tableau = []; d.abattage = null; d.narr = null;
  d.pioche = creerPaquetP(c.rng);
  const palier = d.config.mainsParPalier > 0 ? Math.floor((d.numeroMain - 1) / d.config.mainsParPalier) : 0;
  d.pb = d.config.petiteBlind * 2 ** Math.min(palier, 6);
  d.gb = d.pb * 2;

  const pret = (j: JoueurP) => !j.elimine && j.jetons > 0;
  const n = d.joueurs.filter(pret).length;
  d.donneur = suivantIdx(d, d.donneur, pret);
  d.sb = n === 2 ? d.donneur : suivantIdx(d, d.donneur, pret);
  d.bb = suivantIdx(d, d.sb, pret);

  // Distribution : deux tours, en commençant à gauche du donneur.
  const ordre: number[] = [];
  let i = d.donneur;
  for (let k = 0; k < n; k++) { i = suivantIdx(d, i, pret); ordre.push(i); }
  for (let tour = 0; tour < 2; tour++) for (const idx of ordre) d.joueurs[idx].main.push(d.pioche.pop()!);

  engager(d.joueurs[d.sb], Math.min(d.pb, d.joueurs[d.sb].jetons));
  engager(d.joueurs[d.bb], Math.min(d.gb, d.joueurs[d.bb].jetons));
  d.miseMax = Math.max(...d.joueurs.map((j) => j.mise));
  d.relanceMin = d.gb;
  d.phase = 'preflop';
  note(c, `Main n°${d.numeroMain} · blinds ${d.pb}/${d.gb} · donneur : ${d.joueurs[d.donneur].pseudo}.`, true);

  const premier = n === 2 ? d.sb : suivantIdx(d, d.bb, pret);
  d.courant = peutAgir(d.joueurs[premier]) ? premier : suivantIdx(d, premier, peutAgir);
  verifierTour(c, d.courant < 0 ? premier : d.courant - 1);
}

/** Après chaque action : qui parle ensuite, ou fin du tour d'enchères. */
function verifierTour(c: Ctx, dernier: number) {
  const d = c.d;
  const enMain = d.joueurs.filter((j) => !j.couche);
  if (enMain.length === 1) return finirSansAbattage(c, enMain[0]);
  const peuvent = enMain.filter((j) => !j.tapis);
  const fini = peuvent.every((j) => j.parle && j.mise === d.miseMax) || (peuvent.length <= 1 && peuvent.every((j) => j.mise >= d.miseMax));
  if (fini) return passerRue(c);
  const prochain = suivantIdx(d, dernier, (j) => peutAgir(j) && (!j.parle || j.mise < d.miseMax));
  if (prochain < 0) return passerRue(c);
  d.courant = prochain;
}

function passerRue(c: Ctx) {
  const d = c.d;
  for (const j of d.joueurs) { j.mise = 0; j.parle = false; }
  d.miseMax = 0; d.relanceMin = d.gb;
  if (d.phase === 'river') return abattre(c);
  const suite: Record<string, [PhaseP, number, string]> = { preflop: ['flop', 3, 'Flop'], flop: ['turn', 1, 'Turn'], turn: ['river', 1, 'River'] };
  const [phase, nb, nom] = suite[d.phase];
  d.phase = phase;
  d.tableau.push(...Array.from({ length: nb }, () => d.pioche.pop()!));
  note(c, `${nom} : ${d.tableau.join(' ')}`);
  if (d.joueurs.filter(peutAgir).length <= 1) return passerRue(c); // tout le monde à tapis : on déroule le tableau
  d.courant = suivantIdx(d, d.donneur, peutAgir);
}

/** Pots principal et annexes d'après les mises totales. */
export function construirePots(d: EtatP): { montant: number; eligibles: JoueurId[] }[] {
  const enMain = d.joueurs.filter((j) => !j.couche);
  const niveaux = [...new Set(enMain.map((j) => j.total))].filter((x) => x > 0).sort((a, b) => a - b);
  const pots: { montant: number; eligibles: JoueurId[] }[] = [];
  let prec = 0;
  niveaux.forEach((niv, i) => {
    const dernier = i === niveaux.length - 1;
    const montant = d.joueurs.reduce((s, j) => s + (dernier ? Math.max(0, j.total - prec) : Math.min(j.total, niv) - Math.min(j.total, prec)), 0);
    if (montant > 0) pots.push({ montant, eligibles: enMain.filter((j) => j.total >= niv).map((j) => j.id) });
    prec = niv;
  });
  return pots;
}

function abattre(c: Ctx) {
  const d = c.d;
  const enMain = d.joueurs.filter((j) => !j.couche);
  const evals = new Map(enMain.map((j) => [j.id, meilleureMain([...j.main, ...d.tableau])]));
  const ordreSieges = (ids: JoueurId[]) => [...ids].sort((a, b) => {
    const pos = (id: JoueurId) => (d.joueurs.findIndex((j) => j.id === id) - d.donneur - 1 + d.joueurs.length * 2) % d.joueurs.length;
    return pos(a) - pos(b);
  });
  const pots = construirePots(d).map((p) => {
    const meilleur = Math.max(...p.eligibles.map((id) => evals.get(id)!.score));
    const gagnants = ordreSieges(p.eligibles.filter((id) => evals.get(id)!.score === meilleur));
    const part = Math.floor(p.montant / gagnants.length);
    let reste = p.montant - part * gagnants.length;
    for (const id of gagnants) { joueurDe(d, id)!.jetons += part + (reste > 0 ? 1 : 0); if (reste > 0) reste--; }
    return { montant: p.montant, gagnants, main: evals.get(gagnants[0])!.nom };
  });
  d.abattage = { pots, reveles: Object.fromEntries(enMain.map((j) => [j.id, [...j.main]])) };
  d.phase = 'abattage'; d.courant = -1;
  for (const p of pots) note(c, `${p.gagnants.map((id) => joueurDe(d, id)!.pseudo).join(' et ')} ${p.gagnants.length > 1 ? 'se partagent' : 'remporte'} ${p.montant} (${p.main}).`, true);
}

function finirSansAbattage(c: Ctx, gagnant: JoueurP) {
  const d = c.d;
  const montant = potTotal(d);
  gagnant.jetons += montant;
  d.abattage = { pots: [{ montant, gagnants: [gagnant.id], main: '' }], reveles: {} };
  d.phase = 'abattage'; d.courant = -1;
  note(c, `${gagnant.pseudo} remporte ${montant} : tous les autres se sont couchés.`, true);
}

// ------------------------------------------------------------------ Entre les mains : élimination, rachat, fin

function eliminer(c: Ctx, j: JoueurP) {
  j.elimine = true; j.couche = true; j.rachat = false; j.gage = null;
  c.d.elimines.push(j.id);
  note(c, `${j.pseudo} est éliminé.`, true);
}

/** Nouveau gage « pour regagner des jetons » (carte du jeu de couple si la liste est chargée, sinon gage intégré). */
function nouveauGage(c: Ctx, pour: JoueurId, genre: GageP['genre']): GageP {
  const p = tirerProposition(c);
  return { pour, texte: p.texte, categorie: p.categorie, code: p.code, image: p.image, genre };
}

function tirerProposition(c: Ctx): Proposition {
  const d = c.d;
  const pool = d.config.gagesCouple;
  if (pool?.length) {
    const t = tirerGageCouple(c.rng, d.gagesVus, pool);
    d.gagesVus = t.vus;
    return { code: t.code, texte: `Carte ${t.code}`, categorie: 'couple' };
  }
  const t = tirerGage(c.rng, d.gagesVus);
  d.gagesVus = t.vus;
  return { texte: t.gage.texte, categorie: t.gage.categorie, image: t.gage.image };
}

function apresMain(c: Ctx) {
  const d = c.d;
  const v = variante(d);
  for (const j of d.joueurs) {
    if (j.elimine || j.jetons > 0) continue;
    if (v === 'strip' && j.vetements.length) { j.rachat = true; note(c, `${j.pseudo} est à sec : il doit vendre un vêtement.`, true); }
    else if (v === 'gage') { j.rachat = true; j.gage = nouveauGage(c, j.id, 'jetons'); note(c, `${j.pseudo} est à sec : une carte gage pour regagner des jetons.`, true); }
    else eliminer(c, j);
  }
  if (d.joueurs.some((j) => j.rachat)) { d.phase = 'rachat'; d.courant = -1; return; }
  continuer(c);
}

function continuer(c: Ctx) {
  const d = c.d;
  const vivants = d.joueurs.filter((j) => !j.elimine);
  const max = mainsMax(d);
  if (vivants.length <= 1 || (max > 0 && d.numeroMain >= max)) return terminer(c);
  nouvelleMain(c);
}

function terminer(c: Ctx) {
  const d = c.d;
  const vivants = d.joueurs.filter((j) => !j.elimine);
  const best = Math.max(...vivants.map((j) => j.jetons));
  const vainqueurs = vivants.filter((j) => j.jetons === best).map((j) => j.id);
  const classement = [
    ...[...vivants].sort((a, b) => b.jetons - a.jetons),
    ...[...d.elimines].reverse().map((id) => joueurDe(d, id)!),
  ].map((j) => ({ id: j.id, pseudo: j.pseudo, jetons: j.jetons }));
  const gagnant = joueurDe(d, vainqueurs[0])!;
  d.fin = {
    vainqueurs,
    titre: vainqueurs.length === 1 ? `${gagnant.pseudo} remporte la partie` : 'Égalité',
    resume: vainqueurs.length === 1 ? `${gagnant.pseudo} termine avec ${best} jetons après ${d.numeroMain} main${d.numeroMain > 1 ? 's' : ''}.` : `${vainqueurs.length} joueurs à égalité avec ${best} jetons.`,
    classement,
  };
  d.phase = 'fin'; d.courant = -1;
  note(c, d.fin.titre + '.', true);
  c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });

  if (d.config.adulte && d.joueurs.length > 1) {
    d.recompense = { gagnant: gagnant.id, propositions: [tirerProposition(c), tirerProposition(c), tirerProposition(c)], choisie: false, cible: null };
    if (gagnant.ia) {
      const autres = d.joueurs.filter((j) => j.id !== gagnant.id);
      const humains = autres.filter((j) => !j.ia);
      choisirRecompense(c, 0, c.rng.tirer(humains.length ? humains : autres).id);
    }
  }
}

function choisirRecompense(c: Ctx, index: number, cibleId: JoueurId) {
  const d = c.d;
  const r = d.recompense!;
  const p = r.propositions[index];
  const cible = joueurDe(d, cibleId)!;
  r.choisie = true; r.cible = cibleId;
  const gagnant = joueurDe(d, r.gagnant)!;
  if (!cible.ia) cible.gage = { pour: cibleId, texte: p.texte, categorie: p.categorie, code: p.code, image: p.image, genre: 'recompense' };
  note(c, `${gagnant.pseudo} choisit un gage pour ${cible.pseudo}.`, true);
}

// ------------------------------------------------------------------ Attente

export function attenteP(d: EtatP): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.phase === 'abattage') return { attendus: d.joueurs.filter((j) => !j.elimine).map((j) => j.id), dureeSecondes: SECONDES_ABATTAGE };
  if (d.phase === 'rachat') return { attendus: d.joueurs.filter((j) => j.rachat).map((j) => j.id), dureeSecondes: SECONDES_RACHAT };
  return { attendus: d.courant >= 0 ? [d.joueurs[d.courant].id] : [], dureeSecondes: d.config.tempsTour };
}

// ------------------------------------------------------------------ Validation

export function validerP(d: EtatP, joueurId: JoueurId, a: ActionJoueur): Validation {
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  const v = a.valeur;
  switch (a.id) {
    case 'coucher': case 'suivre': case 'relancer': case 'tapis': {
      if (!enTour(d)) return ko('Pas de tour d’enchères en cours');
      if (d.courant < 0 || d.joueurs[d.courant].id !== joueurId) return ko('Ce n’est pas ton tour');
      if (a.id === 'tapis' && j.jetons <= 0) return ko('Plus de jetons');
      if (a.id === 'relancer') {
        if (!estObj(v) || !Number.isInteger(v.vers)) return ko('Montant invalide');
        const vers = v.vers as number;
        const max = j.mise + j.jetons;
        if (vers <= d.miseMax) return ko('Une relance doit dépasser la mise en cours');
        if (vers > max) return ko('Tu n’as pas assez de jetons');
        if (vers < d.miseMax + d.relanceMin && vers < max) return ko(`Relance minimale : ${d.miseMax + d.relanceMin}`);
      }
      return { ok: true };
    }
    case 'vendre': {
      if (d.phase !== 'rachat' || !j.rachat || variante(d) !== 'strip') return ko('Rien à vendre maintenant');
      return estObj(v) && typeof v.vetement === 'string' && j.vetements.includes(v.vetement) ? { ok: true } : ko('Vêtement inconnu');
    }
    case 'abandonner':
      return d.phase === 'rachat' && j.rachat ? { ok: true } : ko('Rien à abandonner');
    case 'gage_fait':
      return j.gage ? { ok: true } : ko('Aucun gage pour toi');
    case 'gage_change':
      if (!j.gage) return ko('Aucun gage pour toi');
      return j.gage.genre === 'jetons' ? { ok: true } : ko('Ce gage a été choisi par le gagnant');
    case 'recompense_tirer':
      return d.recompense && !d.recompense.choisie && d.recompense.gagnant === joueurId ? { ok: true } : ko('Tu ne choisis pas de gage');
    case 'recompense': {
      const r = d.recompense;
      if (!r || r.choisie || r.gagnant !== joueurId) return ko('Tu ne choisis pas de gage');
      if (!estObj(v) || !Number.isInteger(v.index) || (v.index as number) < 0 || (v.index as number) >= r.propositions.length) return ko('Gage inconnu');
      if (typeof v.cible !== 'string' || v.cible === joueurId || !joueurDe(d, v.cible)) return ko('Cible invalide');
      return { ok: true };
    }
  }
  return ko('Ordre inconnu');
}

// ------------------------------------------------------------------ Application

function rachatsTermines(c: Ctx) {
  if (!c.d.joueurs.some((j) => j.rachat)) continuer(c);
}

export function appliquerP(c: Ctx, j: JoueurP, a: ActionJoueur) {
  const d = c.d;
  const v = (estObj(a.valeur) ? a.valeur : {}) as Record<string, unknown>;
  switch (a.id) {
    case 'coucher':
      j.couche = true; j.parle = true;
      note(c, `${j.pseudo} se couche.`);
      return verifierTour(c, d.courant);
    case 'suivre': {
      const x = Math.min(j.jetons, d.miseMax - j.mise);
      engager(j, x); j.parle = true;
      note(c, x === 0 ? `${j.pseudo} fait parole.` : j.tapis ? `${j.pseudo} suit à tapis (${x}).` : `${j.pseudo} suit ${x}.`);
      return verifierTour(c, d.courant);
    }
    case 'relancer': case 'tapis': {
      const vers = a.id === 'tapis' ? j.mise + j.jetons : (v.vers as number);
      if (vers <= d.miseMax) return appliquerP(c, j, { id: 'suivre', valeur: {} }); // tapis trop court pour relancer : c'est un appel
      engager(j, vers - j.mise);
      const taille = vers - d.miseMax;
      if (taille >= d.relanceMin) d.relanceMin = taille;
      d.miseMax = vers;
      for (const o of d.joueurs) if (o.id !== j.id && peutAgir(o)) o.parle = false;
      j.parle = true;
      note(c, j.tapis ? `${j.pseudo} est à tapis (${vers}) !` : `${j.pseudo} relance à ${vers}.`, j.tapis);
      return verifierTour(c, d.courant);
    }
    case 'vendre': {
      j.vetements.splice(j.vetements.indexOf(v.vetement as string), 1);
      j.jetons += jetonsVetement(d); j.rachat = false;
      note(c, `${j.pseudo} vend : ${v.vetement as string} (+${jetonsVetement(d)} jetons).`, true);
      return rachatsTermines(c);
    }
    case 'abandonner':
      eliminer(c, j);
      return rachatsTermines(c);
    case 'gage_fait':
      if (j.gage?.genre === 'jetons') {
        j.jetons += jetonsGage(d); j.rachat = false; j.gage = null;
        note(c, `${j.pseudo} a accompli son gage : +${jetonsGage(d)} jetons.`, true);
        return rachatsTermines(c);
      }
      note(c, `${j.pseudo} a accompli son gage.`);
      j.gage = null;
      return;
    case 'gage_change':
      j.gage = nouveauGage(c, j.id, 'jetons');
      note(c, `${j.pseudo} change de gage.`, true);
      return;
    case 'recompense_tirer':
      d.recompense!.propositions = [tirerProposition(c), tirerProposition(c), tirerProposition(c)];
      return;
    case 'recompense':
      return choisirRecompense(c, v.index as number, v.cible as string);
  }
}

/** Minuteur expiré ou pause terminée. */
export function avancerP(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.fin) return;
  if (d.phase === 'abattage') return apresMain(c);
  if (d.phase === 'rachat') {
    for (const j of d.joueurs.filter((x) => x.rachat)) {
      if (variante(d) === 'strip' && j.vetements.length) {
        const vet = j.vetements.shift()!;
        j.jetons += jetonsVetement(d); j.rachat = false;
        note(c, `${j.pseudo} n’a pas répondu : vente automatique (${vet}).`, true);
      } else { note(c, `${j.pseudo} n’a pas répondu.`); eliminer(c, j); }
    }
    return continuer(c);
  }
  if (d.courant >= 0) {
    const j = d.joueurs[d.courant];
    appliquerP(c, j, { id: d.miseMax - j.mise === 0 ? 'suivre' : 'coucher', valeur: {} });
  }
}
