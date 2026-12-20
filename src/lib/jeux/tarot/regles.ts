/**
 * RÈGLES DU TAROT FRANÇAIS (3, 4 ou 5 joueurs) — fonctions pures, usage familial.
 * Enchères (prise, garde, garde sans, garde contre), appel du roi à 5, chien et écart, jeu des plis avec obligation de fournir, de couper et de monter,
 * Excuse, poignées, petit au bout, chelem non annoncé, décompte des bouts. Non géré : le chelem annoncé.
 */
import type { ActionJoueur, Attente, Evenement, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';
import { tirerGage, tirerGageCouple } from '../cartes/adulte';
import { COULEURS, NOM_COULEUR, comparerAffichage, couleurDe, estAtout, estBout, estExcuse, estRoi, forceAtout, libelleCarte, ordreRang, paquetTarot, pointsCarte, type Couleur } from './cartes';
import type { Config } from './config';
import { MULT_CONTRAT, NOM_CONTRAT, type BilanDonne, type EtatT, type JoueurT, type PoigneeT } from './etat';

export interface Ctx { d: EtatT; ev: Evenement[]; rng: Rng }

export const joueurDe = (d: EtatT, id: JoueurId) => d.joueurs.find((j) => j.id === id);
export const courant = (d: EtatT) => d.joueurs[d.courant];
export const nbCartes = (n: number) => (n === 3 ? 24 : n === 4 ? 18 : 15);
export const tailleChien = (n: number) => (n === 5 ? 3 : 6);
/** Nombre d'atouts à partir duquel on peut annoncer une poignée simple, double, triple. */
export const SEUILS_POIGNEE: Record<number, [number, number, number]> = { 3: [13, 15, 18], 4: [10, 13, 15], 5: [8, 10, 13] };
export const BOUTS_REQUIS = [112, 102, 82, 72] as const; // en demi-points : 56, 51, 41, 36
const BONUS_POIGNEE = { simple: 20, double: 30, triple: 40 } as const;

function note(c: Ctx, texte: string, narr = false) {
  c.d.compteur++;
  c.d.journal.push({ n: c.d.compteur, texte });
  if (c.d.journal.length > 50) c.d.journal.splice(0, c.d.journal.length - 50);
  if (narr) c.d.narr = c.d.narr ? `${c.d.narr} ${texte}` : texte;
}

const total = (cartes: string[]) => cartes.reduce((s, x) => s + pointsCarte(x), 0);

// ------------------------------------------------------------------ Légalité des coups

/** Plus fort atout déjà posé dans le pli (0 s'il n'y en a pas). */
export const plusHautAtout = (pli: EtatT['pli']) => pli.cartes.reduce((m, x) => (estAtout(x.carte) ? Math.max(m, forceAtout(x.carte)) : m), 0);

/** Cartes que `main` a le droit de jouer sur ce pli : fournir, sinon couper, monter à l'atout ; l'Excuse se joue toujours. */
export function jouables(main: string[], pli: EtatT['pli']): string[] {
  if (!pli.cartes.length || pli.couleur === null) return [...main];
  const excuse = main.filter(estExcuse);
  const sansX = main.filter((x) => !estExcuse(x));
  const atouts = sansX.filter(estAtout);
  const monter = (): string[] => {
    const haut = plusHautAtout(pli);
    const sup = atouts.filter((a) => forceAtout(a) > haut);
    return sup.length ? sup : atouts;
  };
  if (pli.couleur === 't') return atouts.length ? [...monter(), ...excuse] : [...main];
  const meme = sansX.filter((x) => couleurDe(x) === pli.couleur);
  if (meme.length) return [...meme, ...excuse];
  if (atouts.length) return [...monter(), ...excuse];
  return [...main];
}

/** Gagnant d'un pli complet : le plus gros atout, sinon la plus haute carte de la couleur demandée. L'Excuse ne gagne jamais. */
export function gagnantDuPli(pli: EtatT['pli']): JoueurId {
  const reelles = pli.cartes.filter((x) => !estExcuse(x.carte));
  if (!reelles.length) return pli.cartes[0].joueur;
  const atouts = reelles.filter((x) => estAtout(x.carte));
  if (atouts.length) return atouts.reduce((a, b) => (forceAtout(b.carte) > forceAtout(a.carte) ? b : a)).joueur;
  const couleur = pli.couleur ?? couleurDe(reelles[0].carte); // l'Excuse menée : la première vraie carte donne la couleur
  return reelles.filter((x) => couleurDe(x.carte) === couleur).reduce((a, b) => (ordreRang(b.carte) > ordreRang(a.carte) ? b : a)).joueur;
}

// ------------------------------------------------------------------ Donnes

function nouvelleDonne(c: Ctx) {
  const d = c.d;
  const n = d.joueurs.length;
  const jeu = c.rng.melanger(paquetTarot());
  d.chien = jeu.splice(0, tailleChien(n));
  for (const j of d.joueurs) j.main = jeu.splice(0, nbCartes(n)).sort(comparerAffichage);
  d.donneur = (d.donneur + 1) % n;
  d.premier = (d.donneur + 1) % n;
  d.courant = d.premier;
  d.phase = 'encheres';
  d.chienVisible = false;
  d.encheres = []; d.contrat = 0; d.preneur = null; d.roiAppele = null; d.partenaire = null; d.partenaireConnu = false;
  d.ecart = []; d.ecartAtouts = []; d.ecartPour = 'preneur';
  d.piles = Object.fromEntries(d.joueurs.map((j) => [j.id, []])); d.victoires = Object.fromEntries(d.joueurs.map((j) => [j.id, 0]));
  d.pli = { cartes: [], couleur: null }; d.dernierPli = null;
  d.numeroPli = 1; d.nbPlis = nbCartes(n);
  d.excuses = []; d.petit = null; d.poignees = []; d.aJoue = []; d.bilan = null; d.gage = null;
  note(c, `Donne ${d.donne}/${d.config.donnes} : ${d.joueurs[d.donneur].pseudo} distribue, ${courant(d).pseudo} parle en premier.`, true);
}

export function creerEtatT(joueurs: Joueur[], _mode: string, config: Config, rng: Rng): Transition<EtatT> {
  const parPlace = [...joueurs].sort((a, b) => a.place - b.place);
  const d: EtatT = {
    config,
    joueurs: parPlace.map((j): JoueurT => ({ id: j.id, pseudo: j.pseudo, place: j.place, ia: !!j.ia, main: [], total: 0, scoreDonne: null })),
    phase: 'encheres', donne: 1, donneur: -1, premier: 0, courant: 0, chien: [], chienVisible: false, encheres: [], contrat: 0, preneur: null, roiAppele: null,
    partenaire: null, partenaireConnu: false, ecartAtouts: [], ecart: [], ecartPour: 'preneur', victoires: {}, piles: {}, pli: { cartes: [], couleur: null }, dernierPli: null,
    numeroPli: 1, nbPlis: 0, excuses: [], petit: null, poignees: [], aJoue: [], bilan: null, gage: null, gagesVus: [], journal: [], compteur: 0, narr: null, fin: null,
  };
  const c: Ctx = { d, ev: [], rng };
  nouvelleDonne(c);
  return { etat: d, evenements: c.ev };
}

// ------------------------------------------------------------------ Attente

export function attenteT(d: EtatT): Attente {
  if (d.fin) return { attendus: [], dureeSecondes: null };
  if (d.phase === 'entre') return { attendus: d.joueurs.map((j) => j.id), dureeSecondes: 12 };
  return { attendus: [courant(d).id], dureeSecondes: d.config.tempsTour };
}

// ------------------------------------------------------------------ Validation

const ko = (raison: string): Validation => ({ ok: false, raison });
const estObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

/** Cartes qu'on peut écarter : ni roi, ni bout ; les atouts seulement si l'on ne peut pas faire autrement. */
export function ecartPossible(main: string[], k: number): { libres: string[]; atoutsPermis: string[]; obligatoires: string[] } {
  const libres = main.filter((x) => !estAtout(x) && !estExcuse(x) && !estRoi(x));
  if (libres.length >= k) return { libres, atoutsPermis: [], obligatoires: [] };
  return { libres, atoutsPermis: main.filter((x) => estAtout(x) && !estBout(x)), obligatoires: libres };
}

/** Attribue un gage à `pour` : une carte du jeu de couple si la liste est chargée au démarrage, sinon un gage intégré. */
function attribuerGage(c: Ctx, pour: JoueurId) {
  const d = c.d;
  const pool = d.config.gagesCouple;
  if (pool?.length) {
    const t = tirerGageCouple(c.rng, d.gagesVus, pool);
    d.gagesVus = t.vus;
    d.gage = { pour, texte: `Carte ${t.code}`, categorie: 'couple', code: t.code, donne: d.donne };
  } else {
    const t = tirerGage(c.rng, d.gagesVus);
    d.gagesVus = t.vus;
    d.gage = { pour, texte: t.gage.texte, categorie: t.gage.categorie, image: t.gage.image, donne: d.donne };
  }
}

export function validerT(d: EtatT, joueurId: JoueurId, action: ActionJoueur): Validation {
  // Après la fin, seuls les gages restent possibles (valider ou changer son gage).
  if (d.fin && action.id !== 'gage_fait' && action.id !== 'gage_change') return ko('La partie est terminée');
  const j = joueurDe(d, joueurId);
  if (!j) return ko('Joueur inconnu');
  const v = action.valeur;
  if (action.id === 'gage_fait' || action.id === 'gage_change') return d.gage?.pour === joueurId ? { ok: true } : ko('Aucun gage pour toi');
  if (d.phase === 'entre') return ko('Donne terminée : la suivante arrive');
  if (courant(d).id !== joueurId) return ko('Ce n’est pas ton tour');
  switch (action.id) {
    case 'annoncer': {
      if (d.phase !== 'encheres') return ko('Les enchères sont terminées');
      if (!estObj(v) || typeof v.contrat !== 'number' || !Number.isInteger(v.contrat) || v.contrat < 0 || v.contrat > 4) return ko('Enchère invalide');
      if (v.contrat !== 0 && v.contrat <= d.contrat) return ko(`Il faut annoncer plus haut que ${NOM_CONTRAT[d.contrat]}`);
      return { ok: true };
    }
    case 'appeler': {
      if (d.phase !== 'appel') return ko('Pas maintenant');
      return estObj(v) && COULEURS.includes(v.roi as Couleur) ? { ok: true } : ko('Choisis une couleur de roi');
    }
    case 'ecarter': {
      if (d.phase !== 'ecart') return ko('Pas d’écart à faire');
      const k = d.chien.length;
      if (!estObj(v) || !Array.isArray(v.cartes) || v.cartes.length !== k) return ko(`Écarte exactement ${k} cartes`);
      const cartes = v.cartes as string[];
      if (new Set(cartes).size !== k || !cartes.every((x) => typeof x === 'string' && j.main.includes(x))) return ko('Cartes invalides');
      if (cartes.some((x) => estRoi(x) || estBout(x))) return ko('On n’écarte ni roi ni bout');
      const p = ecartPossible(j.main, k);
      const atouts = cartes.filter(estAtout);
      if (atouts.length && !p.atoutsPermis.length) return ko('Tu peux écarter assez de cartes sans atout : pas d’atout à l’écart');
      if (p.obligatoires.length && !p.obligatoires.every((x) => cartes.includes(x))) return ko('Écarte d’abord toutes tes cartes de couleur (hors rois), puis des atouts');
      return { ok: true };
    }
    case 'poignee': {
      if (d.phase !== 'jeu') return ko('Pas maintenant');
      if (d.aJoue.includes(joueurId)) return ko('Une poignée s’annonce avant de jouer sa première carte');
      if (d.poignees.some((p) => p.joueur === joueurId)) return ko('Déjà annoncée');
      const atouts = j.main.filter((x) => estAtout(x));
      return atouts.length >= SEUILS_POIGNEE[d.joueurs.length][0] ? { ok: true } : ko(`Il faut au moins ${SEUILS_POIGNEE[d.joueurs.length][0]} atouts pour une poignée`);
    }
    case 'jouer': {
      if (d.phase !== 'jeu') return ko('Les cartes ne se jouent pas maintenant');
      if (!estObj(v) || typeof v.carte !== 'string' || !j.main.includes(v.carte)) return ko('Cette carte n’est pas dans ta main');
      return jouables(j.main, d.pli).includes(v.carte) ? { ok: true } : ko(couleurPli(d) === 't' ? 'Tu dois jouer atout (et monter si tu peux)' : 'Tu dois fournir la couleur, sinon couper');
    }
  }
  return ko('Ordre inconnu');
}
const couleurPli = (d: EtatT) => d.pli.couleur;

// ------------------------------------------------------------------ Phases

function demarrerChien(c: Ctx) {
  const d = c.d;
  const p = joueurDe(d, d.preneur!)!;
  if (d.contrat <= 2) {
    d.chienVisible = true;
    p.main = [...p.main, ...d.chien].sort(comparerAffichage);
    d.phase = 'ecart';
    d.courant = d.joueurs.indexOf(p);
    note(c, `${p.pseudo} prend le chien : ${d.chien.map(libelleCarte).join(', ')}.`, true);
  } else {
    d.ecart = [...d.chien];
    d.ecartPour = d.contrat === 3 ? 'preneur' : 'defense';
    d.phase = 'jeu';
    d.courant = d.premier;
    note(c, d.contrat === 3 ? 'Le chien reste caché et comptera pour le preneur.' : 'Le chien reste caché et comptera pour la défense.');
  }
}

function finEncheres(c: Ctx) {
  const d = c.d;
  if (d.contrat === 0) {
    note(c, 'Tout le monde passe : on redistribue.', true);
    nouvelleDonne(c);
    return;
  }
  const best = d.encheres.find((e) => e.contrat === d.contrat)!;
  d.preneur = best.joueur;
  const p = joueurDe(d, best.joueur)!;
  note(c, `${p.pseudo} prend : ${NOM_CONTRAT[d.contrat]}.`, true);
  if (d.joueurs.length === 5) { d.phase = 'appel'; d.courant = d.joueurs.indexOf(p); } else demarrerChien(c);
}

export function finDonne(c: Ctx) {
  const d = c.d;
  const n = d.joueurs.length;
  const preneur = d.preneur!;
  const camp = new Set<JoueurId>([preneur, ...(d.partenaire ? [d.partenaire] : [])]);
  const cartesCamp = [...camp].flatMap((id) => d.piles[id]);
  const cartesDef = d.joueurs.filter((j) => !camp.has(j.id)).flatMap((j) => d.piles[j.id]);
  let ptsPreneur = total(cartesCamp) + (d.ecartPour === 'preneur' ? total(d.ecart) : 0);
  let ptsDef = total(cartesDef) + (d.ecartPour === 'defense' ? total(d.ecart) : 0);
  // L'Excuse reste à son propriétaire, qui donne en échange une carte d'un demi-point au camp qui gagne le pli.
  for (const e of d.excuses) {
    const proCamp = camp.has(e.joueur);
    if (proCamp !== camp.has(e.gagnantPli)) { if (proCamp) { ptsPreneur -= 1; ptsDef += 1; } else { ptsDef -= 1; ptsPreneur += 1; } }
  }
  const bouts = cartesCamp.concat(d.ecartPour === 'preneur' ? d.ecart : []).filter(estBout).length;
  const requis = BOUTS_REQUIS[bouts];
  const reussi = ptsPreneur >= requis;
  const ecartDemi = Math.abs(ptsPreneur - requis);
  const diff = Math.ceil(ecartDemi / 2);
  let petitAuBout: BilanDonne['petitAuBout'] = null;
  let petit = 0;
  if (d.petit && d.numeroPli > d.nbPlis && camp.has(d.petit.joueur) === camp.has(d.petit.gagnantPli)) {
    petitAuBout = camp.has(d.petit.joueur) ? 'preneur' : 'defense';
    const campGagnant = reussi ? 'preneur' : 'defense';
    petit = petitAuBout === campGagnant ? 10 : -10;
  }
  const poign = d.poignees.reduce((s, p) => s + BONUS_POIGNEE[p.niveau], 0);
  const chelem = [...camp].reduce((s, id) => s + d.victoires[id], 0) === d.nbPlis;
  const mult = MULT_CONTRAT[d.contrat];
  const gain = (25 + diff + petit) * mult + poign + (chelem ? 200 : 0);
  const s = reussi ? gain : -gain;
  // Répartition : 3 joueurs (×2), 4 joueurs (×3), 5 joueurs (×2 + partenaire ×1, ou ×4 seul).
  const parts: Record<JoueurId, number> = {};
  for (const j of d.joueurs) parts[j.id] = camp.has(j.id) ? 0 : -s;
  if (n === 5 && d.partenaire) { parts[preneur] = 2 * s; parts[d.partenaire] = s; }
  else parts[preneur] = (n - 1) * s;
  const lignes = d.joueurs.map((j) => { j.scoreDonne = parts[j.id]; j.total += parts[j.id]; return { id: j.id, pseudo: j.pseudo, scoreDonne: parts[j.id], total: j.total }; });
  const nomP = joueurDe(d, preneur)!.pseudo;
  const detail = `${nomP} (${NOM_CONTRAT[d.contrat]}) ${reussi ? 'réussit' : 'chute'} de ${diff} point${diff > 1 ? 's' : ''} avec ${bouts} bout${bouts > 1 ? 's' : ''} : ${(ptsPreneur / 2).toString().replace('.', ',')} sur ${requis / 2}.${petitAuBout ? ` Petit au bout pour ${petitAuBout === 'preneur' ? 'le preneur' : 'la défense'}.` : ''}${chelem ? ' Chelem !' : ''}`;
  d.bilan = { contrat: d.contrat, preneur, partenaire: d.partenaire, reussi, points: ptsPreneur, requis, bouts, ecartPoints: total(d.ecart), lignes, petitAuBout, chelem, poignees: [...d.poignees], detail };
  note(c, detail, true);
  if (d.config.adulte) {
    const pire = [...d.joueurs].sort((a, b) => (a.scoreDonne ?? 0) - (b.scoreDonne ?? 0))[0];
    attribuerGage(c, pire.id);
    note(c, `Gage pour ${pire.pseudo}.`, true);
  }
  if (d.donne >= d.config.donnes) {
    const maxi = Math.max(...d.joueurs.map((j) => j.total));
    const vainqueurs = d.joueurs.filter((j) => j.total === maxi).map((j) => j.id);
    const noms = d.joueurs.filter((j) => vainqueurs.includes(j.id)).map((j) => j.pseudo).join(' et ');
    d.fin = { vainqueurs, titre: `${noms} ${vainqueurs.length > 1 ? 'gagnent' : 'gagne'}`, resume: `Après ${d.config.donnes} donne${d.config.donnes > 1 ? 's' : ''}, meilleur total : ${maxi}.`, scores: [...lignes].sort((a, b) => b.total - a.total) };
    note(c, d.fin.titre + '.', true);
    c.ev.push({ type: 'fin', visibilite: { type: 'public' }, donnees: { titre: d.fin.titre } });
  }
  d.phase = 'entre';
}

function resoudrePli(c: Ctx) {
  const d = c.d;
  const gagnant = gagnantDuPli(d.pli);
  const cartes = d.pli.cartes;
  for (const x of cartes) {
    if (estExcuse(x.carte)) { d.piles[x.joueur].push(x.carte); const e = d.excuses.find((y) => y.joueur === x.joueur && y.gagnantPli === ''); if (e) e.gagnantPli = gagnant; }
    else d.piles[gagnant].push(x.carte);
  }
  d.victoires[gagnant]++;
  const dernier = d.numeroPli === d.nbPlis;
  const petit = cartes.find((x) => x.carte === 't1');
  if (dernier && petit) d.petit = { joueur: petit.joueur, gagnantPli: gagnant };
  d.dernierPli = { cartes: [...cartes], gagnant };
  note(c, `${joueurDe(d, gagnant)!.pseudo} remporte le pli ${d.numeroPli}.`);
  d.pli = { cartes: [], couleur: null };
  d.numeroPli++;
  d.courant = d.joueurs.findIndex((j) => j.id === gagnant);
  if (d.numeroPli > d.nbPlis) finDonne(c);
}

// ------------------------------------------------------------------ Application

export function appliquerT(c: Ctx, j: JoueurT, action: ActionJoueur): void {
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
    case 'annoncer': {
      const k = v.contrat as number;
      d.encheres.push({ joueur: j.id, contrat: k });
      if (k > 0) d.contrat = k;
      note(c, `${j.pseudo} : ${NOM_CONTRAT[k].toLowerCase()}.`, k > 0);
      if (d.encheres.length === d.joueurs.length) finEncheres(c);
      else d.courant = (d.courant + 1) % d.joueurs.length;
      return;
    }
    case 'appeler': {
      const roi = v.roi as Couleur;
      d.roiAppele = roi;
      const porteur = d.joueurs.find((x) => x.main.includes(`${roi}R`));
      d.partenaire = porteur && porteur.id !== j.id ? porteur.id : null;
      d.partenaireConnu = false;
      note(c, `${j.pseudo} appelle le roi de ${NOM_COULEUR[roi]}.`, true);
      demarrerChien(c);
      return;
    }
    case 'ecarter': {
      const cartes = v.cartes as string[];
      j.main = j.main.filter((x) => !cartes.includes(x));
      d.ecart = cartes; d.ecartPour = 'preneur';
      d.ecartAtouts = cartes.filter(estAtout);
      note(c, d.ecartAtouts.length ? `${j.pseudo} écarte ${cartes.length} cartes dont les atouts ${d.ecartAtouts.map((x) => forceAtout(x)).join(', ')}.` : `${j.pseudo} écarte ${cartes.length} cartes.`);
      d.phase = 'jeu';
      d.courant = d.premier;
      return;
    }
    case 'poignee': {
      const atouts = j.main.filter(estAtout);
      const [s1, s2, s3] = SEUILS_POIGNEE[d.joueurs.length];
      const niveau: PoigneeT['niveau'] = atouts.length >= s3 ? 'triple' : atouts.length >= s2 ? 'double' : 'simple';
      d.poignees.push({ joueur: j.id, atouts, niveau });
      void s1;
      note(c, `${j.pseudo} annonce une poignée ${niveau} (${atouts.length} atouts).`, true);
      return;
    }
    case 'jouer': {
      const carte = v.carte as string;
      j.main = j.main.filter((x) => x !== carte);
      d.pli.cartes.push({ joueur: j.id, carte });
      d.aJoue.push(j.id);
      if (d.pli.couleur === null && !estExcuse(carte)) d.pli.couleur = estAtout(carte) ? 't' : (couleurDe(carte) as Couleur);
      if (estExcuse(carte)) { d.excuses.push({ joueur: j.id, gagnantPli: '' }); note(c, `${j.pseudo} joue l’Excuse.`); }
      if (d.roiAppele && carte === `${d.roiAppele}R` && !d.partenaireConnu) {
        d.partenaireConnu = true;
        note(c, d.partenaire ? `Le roi appelé est joué : ${j.pseudo} est le partenaire du preneur.` : `Le roi appelé est joué : le preneur est seul.`, true);
      }
      if (d.pli.cartes.length === d.joueurs.length) resoudrePli(c);
      else d.courant = (d.courant + 1) % d.joueurs.length;
      return;
    }
  }
}

/** Carte jouée à la place d'un joueur qui a dépassé son temps : la moins chère parmi les cartes légales (l'Excuse en dernier recours). */
export function carteParDefaut(main: string[], pli: EtatT['pli']): string {
  const l = jouables(main, pli);
  const sansX = l.filter((x) => !estExcuse(x));
  const pool = sansX.length ? sansX : l;
  return [...pool].sort((a, b) => pointsCarte(a) - pointsCarte(b) || (estAtout(a) ? forceAtout(a) : 0) - (estAtout(b) ? forceAtout(b) : 0))[0];
}

/** Écart automatique (temps dépassé, ou IA) : les cartes les moins chères, sans roi ni bout, atouts en dernier recours. */
export function ecartParDefaut(main: string[], k: number): string[] {
  const p = ecartPossible(main, k);
  const tri = (l: string[]) => [...l].sort((a, b) => pointsCarte(a) - pointsCarte(b) || ordreRang(a) - ordreRang(b));
  if (!p.atoutsPermis.length) return tri(p.libres).slice(0, k);
  return [...p.obligatoires, ...[...p.atoutsPermis].sort((a, b) => forceAtout(a) - forceAtout(b))].slice(0, k);
}

/** Échéance : nouvelle donne après la pause, ou temps dépassé (coup automatique). */
export function avancerT(c: Ctx): void {
  const d = c.d;
  d.narr = null;
  if (d.fin) return;
  if (d.phase === 'entre') { d.donne++; nouvelleDonne(c); return; }
  const j = courant(d);
  note(c, `${j.pseudo} a pris trop de temps.`);
  let a: ActionJoueur;
  switch (d.phase) {
    case 'encheres': a = { id: 'annoncer', valeur: { contrat: 0 } }; break;
    case 'appel': a = { id: 'appeler', valeur: { roi: COULEURS.find((s) => !j.main.includes(`${s}R`)) ?? 's' } }; break;
    case 'ecart': a = { id: 'ecarter', valeur: { cartes: ecartParDefaut(j.main, d.chien.length) } }; break;
    default: a = { id: 'jouer', valeur: { carte: carteParDefaut(j.main, d.pli) } };
  }
  appliquerT(c, j, a);
}
