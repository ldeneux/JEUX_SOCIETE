/** ESQUISSE : dessiner et deviner. Modes classique, relais, équipe. Fonctions pures (voir contract.ts). */
import { z } from 'zod';
import { MOTS } from './mots';
import type { ActionJoueur, JeuModule, Joueur, JoueurId, Rng, Transition, Validation } from '../contract';

export const configSchema = z.object({
  dureeManche: z.coerce.number().min(30).max(180).default(80),
  indiceRestant: z.coerce.number().min(0).max(90).default(25),
  dureeEquipe: z.coerce.number().min(2).max(10).default(5),
});
export type Config = z.infer<typeof configSchema>;

export interface Trait { c: string; e: number; p: number[]; t?: 'remplir' | 'plein' }
export interface Prop { n: number; id: JoueurId; pseudo: string; texte: string }
interface Atelier { equipe: number; artistes: JoueurId[]; r: number; choix: [string, number][]; mot: string | null; base: number; traits: Trait[]; contrib: Record<JoueurId, number>; dernier: string; refaits: Trait[]; props: Prop[]; changes: number; n: number }
interface Etat { mode: string; cfg: Config; joueurs: Joueur[]; equipes: Record<JoueurId, number>; scores: Record<JoueurId, number>; scoresEq: number[]; manche: number; phase: 'jeu' | 'bilan' | 'fin'; ateliers: Atelier[]; trouves: JoueurId[]; bilan: string; rang: number[] }

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const tirage = (rng: Rng): [string, number][] => [50, 100, 150].map((b) => [rng.tirer(MOTS[b]), b]);
const atelier = (equipe: number, artistes: JoueurId[], rng: Rng): Atelier => ({ equipe, artistes, r: 0, choix: tirage(rng), mot: null, base: 0, traits: [], contrib: {}, dernier: '', refaits: [], props: [], changes: 0, n: 0 });
const artiste = (a: Atelier) => a.artistes[a.r % a.artistes.length];

function lancerManche(e: Etat, rng: Rng) {
  const ids = e.joueurs.map((j) => j.id);
  const n = ids.length;
  e.phase = 'jeu';
  e.trouves = [];
  if (e.mode === 'equipe') e.ateliers = [0, 1].map((q) => atelier(q, [ids.filter((i) => e.equipes[i] === q)[0]], rng));
  else if (e.mode === 'relais') e.ateliers = [atelier(0, Array.from({ length: Math.ceil(n / 2) }, (_, k) => ids[(e.manche + k) % n]), rng)];
  else e.ateliers = [atelier(0, [ids[e.manche % n]], rng)];
}

/** Fin d'une manche (classique et relais). */
function cloreManche(e: Etat) {
  const a = e.ateliers[0];
  if (e.mode === 'classique') {
    const N = e.joueurs.length - 1, k = e.trouves.length;
    let s = k ? Math.min(a.base, Math.round(a.base * (0.5 + (0.5 * k) / N))) : 0;
    if (k / N >= 0.5) s = Math.min(a.base, Math.max(s, ...e.rang));
    e.scores[artiste(a)] += s;
  }
  e.phase = 'bilan';
  e.bilan = `Le mot était « ${a.mot?.split('|')[0] ?? a.choix[0][0].split('|')[0]} »`;
}

function trouver(e: Etat, a: Atelier, id: JoueurId, rng: Rng) {
  if (e.mode === 'equipe') {
    e.scoresEq[a.equipe] += a.base;
    e.scores[id] += a.base;
    const membres = e.joueurs.map((j) => j.id).filter((i) => e.equipes[i] === a.equipe);
    const suivant = membres[(membres.indexOf(artiste(a)) + 1) % membres.length];
    Object.assign(a, atelier(a.equipe, [suivant], rng));
    return false;
  }
  e.trouves.push(id);
  if (e.mode === 'relais') {
    const N = a.artistes.length, r = a.r + 1;
    let pot = Math.max(0, a.base - ((r - 1) * a.base) / Math.max(1, N - 1));
    if (r === N) pot += 0.2 * a.base;
    const total = Object.values(a.contrib).reduce((x, y) => x + y, 0);
    for (const [j, v] of Object.entries(a.contrib)) e.scores[j] += Math.floor((pot * v) / total);
    e.scores[id] += a.base;
    return true;
  }
  const N = e.joueurs.length - 1;
  const pts = Math.min(a.base, Math.round(a.base * (0.85 - (0.3 * (e.trouves.length - 1)) / Math.max(1, N - 1))));
  e.scores[id] += pts;
  e.rang.push(pts);
  return e.trouves.length >= N;
}

const chercheur = (e: Etat, id: JoueurId) => e.ateliers.find((a) => (e.mode !== 'equipe' || a.equipe === e.equipes[id]) && !a.artistes.includes(id));
const atelierDe = (e: Etat, id: JoueurId) => e.ateliers.find((a) => artiste(a) === id);
const t = (etat: Etat, conserverEcheance = false): Transition<Etat> => ({ etat, evenements: [], conserverEcheance });

export const esquisse: JeuModule<Etat, Config> = {
  manifeste: {
    code: 'esquisse', nom: 'Esquisse', description: 'Un trait, une idée : dessinez, faites deviner.', visuel: '/jeux/esquisse.webp',
    joueurs: { min: 1, max: 12 }, dureeMinutes: 15,
    modes: [
      { code: 'solo', nom: 'Solo', description: 'Pour le plaisir : 5 mots à dessiner contre le chrono, sans adversaire.' },
      { code: 'classique', nom: 'Classique', description: 'Un dessinateur, tous les autres devinent.' },
      { code: 'relais', nom: 'Relais', description: 'Un dessin à plusieurs mains, le pot diminue à chaque relais (3 joueurs minimum).' },
      { code: 'equipe', nom: 'Équipe', description: 'Bleus contre Verts, deux mots en même temps (4 joueurs minimum).' },
    ],
    options: [
      { code: 'dureeManche', type: 'nombre', libelle: 'Durée d’une manche (s) : classique et relais', defaut: 80, min: 30, max: 180 },
      { code: 'indiceRestant', type: 'nombre', libelle: 'Indice révélé quand il reste (s)', defaut: 25, min: 0, max: 90 },
      { code: 'dureeEquipe', type: 'nombre', libelle: 'Session par équipes (min)', defaut: 5, min: 2, max: 10 },
    ],
  },
  configSchema,
  setup({ joueurs, mode, config, rng }) {
    // Pas assez de joueurs pour le mode choisi : on joue en classique.
    const m = joueurs.length < 2 ? 'solo' : mode === 'solo' || (mode === 'relais' && joueurs.length < 3) || (mode === 'equipe' && joueurs.length < 4) ? 'classique' : mode;
    const e: Etat = { mode: m, cfg: config, joueurs, equipes: Object.fromEntries(joueurs.map((j, i) => [j.id, i % 2])), scores: Object.fromEntries(joueurs.map((j) => [j.id, 0])), scoresEq: [0, 0], manche: 0, phase: 'jeu', ateliers: [], trouves: [], bilan: '', rang: [] };
    lancerManche(e, rng);
    return t(e);
  },
  attente(e) {
    if (e.phase === 'fin') return { attendus: [], dureeSecondes: null };
    const a = e.ateliers[0];
    const duree = e.phase === 'bilan' ? 8 : e.mode === 'equipe' ? e.cfg.dureeEquipe * 60 : !a.mot ? 45 : e.mode === 'relais' ? Math.ceil(e.cfg.dureeManche / a.artistes.length) : e.cfg.dureeManche;
    return { attendus: e.joueurs.map((j) => j.id), dureeSecondes: duree };
  },
  valider(e, id, { id: act, valeur }): Validation {
    const non = { ok: false as const, raison: 'Pas maintenant' };
    if (e.phase !== 'jeu') return non;
    const a = atelierDe(e, id);
    if (act === 'choisir') return a && !a.mot && [0, 1, 2].includes(valeur as number) ? { ok: true } : non;
    if (act === 'fini') return e.mode === 'solo' && a?.mot ? { ok: true } : non;
    if (act === 'changer') return a && !a.mot && a.changes < 3 ? { ok: true } : non;
    if (act === 'passer' || act === 'effacer') return a?.mot ? { ok: true } : non;
    if (act === 'annuler') return a?.traits.length ? { ok: true } : non;
    if (act === 'retablir') return a?.refaits.length ? { ok: true } : non;
    if (act === 'accepter' || act === 'refuser') return a?.props.some((x) => x.n === valeur && !e.trouves.includes(x.id)) ? { ok: true } : non;
    if (act === 'trait') {
      const v = valeur as Trait;
      return a?.mot && a.traits.length < 150 && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(v?.c) && v.e > 0 && v.e <= 40 && [undefined, 'remplir', 'plein'].includes(v.t) && Array.isArray(v.p) && v.p.length <= 240 && v.p.every((x) => Number.isInteger(x) && x >= 0 && x <= 1000) ? { ok: true } : non;
    }
    return act === 'proposer' && typeof valeur === 'string' && valeur.length <= 40 && chercheur(e, id)?.mot && !e.trouves.includes(id) ? { ok: true } : non;
  },
  appliquer(etat, id, { id: act, valeur }: ActionJoueur, rng) {
    const e = structuredClone(etat);
    const a = atelierDe(e, id);
    const garder = e.mode === 'equipe';
    if (act === 'fini') { e.scores[id] += a!.base; cloreManche(e); return t(e); }
    if (act === 'choisir') {
      [a!.mot, a!.base] = a!.choix[valeur as number];
      e.rang = [];
      return t(e, garder);
    }
    if (act === 'passer') Object.assign(a!, atelier(a!.equipe, a!.artistes, rng), { r: a!.r });
    else if (act === 'effacer') { a!.traits = []; a!.refaits = []; }
    else if (act === 'annuler') a!.refaits.push(a!.traits.pop()!);
    else if (act === 'retablir') a!.traits.push(a!.refaits.pop()!);
    else if (act === 'changer') { a!.choix = tirage(rng); a!.changes++; return t(e, true); }
    else if (act === 'accepter' || act === 'refuser') {
      const x = a!.props.find((y) => y.n === valeur)!;
      a!.props = a!.props.filter((y) => y !== x);
      if (act === 'accepter' && trouver(e, a!, x.id, rng)) { cloreManche(e); return t(e); }
    }
    else if (act === 'trait') {
      const v = valeur as Trait;
      a!.traits.push({ c: v.c, e: v.e, p: v.p, t: v.t });
      a!.refaits = [];
      a!.contrib[id] = (a!.contrib[id] ?? 0) + v.p.length;
    } else {
      const c = chercheur(e, id)!;
      if (norm(valeur as string) !== norm(c.mot!.split('|')[0])) {
        const pseudo = e.joueurs.find((j) => j.id === id)!.pseudo;
        c.dernier = `${pseudo} : ${valeur}`;
        c.props = [...c.props, { n: ++c.n, id, pseudo, texte: valeur as string }].slice(-6);
      }
      else if (trouver(e, c, id, rng)) { cloreManche(e); return t(e); }
    }
    // « Passer » en classique ou relais : retour au choix, donc nouveau minuteur.
    return t(e, act !== 'passer' || garder);
  },
  avancer(etat, rng) {
    const e = structuredClone(etat);
    const a = e.ateliers[0];
    if (e.mode === 'equipe') e.phase = 'fin';
    else if (e.phase === 'bilan') {
      e.manche++;
      if (e.manche >= (e.mode === 'solo' ? 5 : e.joueurs.length)) e.phase = 'fin';
      else lancerManche(e, rng);
    } else if (!a.mot) { [a.mot, a.base] = a.choix[0]; e.rang = []; }
    else if (e.mode === 'relais' && a.r + 1 < a.artistes.length) a.r++;
    else cloreManche(e);
    return t(e);
  },
  vueConsole(e) {
    return {
      ecran: e.phase, titre: e.phase === 'fin' ? 'Partie terminée' : e.phase === 'bilan' ? e.bilan : 'Esquisse',
      joueurs: e.joueurs.map((j) => ({ id: j.id, pseudo: j.pseudo, place: j.place, vivant: true, badges: [] })),
      donnees: {
        mode: e.mode, scores: e.scores, scoresEq: e.scoresEq, equipes: e.equipes, indiceRestant: e.cfg.indiceRestant,
        ateliers: e.ateliers.map((a) => ({ equipe: a.equipe, artiste: artiste(a), traits: a.traits, dernier: a.dernier, pret: !!a.mot, indice: a.mot ? `${a.mot.split('|')[1]}, ${a.mot.split('|')[0].length} caractères` : '' })),
      },
    };
  },
  vueJoueur(e, id) {
    const d = atelierDe(e, id);
    const a = d ?? chercheur(e, id) ?? e.ateliers[0];
    const pub = esquisse.vueConsole(e).donnees as { ateliers: unknown[] };
    return {
      ecran: e.phase, titre: e.phase === 'bilan' ? e.bilan : `${e.scores[id]} points`, secrets: [], actions: [],
      donnees: { ...pub, atelier: pub.ateliers[e.ateliers.indexOf(a)], dessine: !!d, trouve: e.trouves.includes(id), mot: d?.mot?.split('|')[0], choix: d && !d.mot ? d.choix.map(([m, b]) => ({ mot: m.split('|')[0], theme: m.split('|')[1], definition: m.split('|')[2], base: b })) : null, definition: d?.mot?.split('|')[2], changes: d?.changes, props: d?.props.filter((x) => !e.trouves.includes(x.id)), annulable: !!d?.traits.length, retablissable: !!d?.refaits.length, ateliers: undefined },
    };
  },
  resultat(e) {
    if (e.phase !== 'fin') return null;
    const max = Math.max(...Object.values(e.scores));
    const eq = e.scoresEq[0] >= e.scoresEq[1] ? 0 : 1;
    const vainqueurs = e.joueurs.map((j) => j.id).filter((i) => (e.mode === 'equipe' ? e.equipes[i] === eq : e.scores[i] === max));
    return { vainqueurs, titre: 'Partie terminée', resume: e.mode === 'solo' ? `Ton score : ${max} points` : e.mode === 'equipe' ? `Bleus ${e.scoresEq[0]}, Verts ${e.scoresEq[1]}` : `Meilleur score : ${max} points`, stats: e.scores };
  },
};
