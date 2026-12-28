/**
 * BANQUE DE QUESTIONS : thèmes + questions d'une édition. Les données vivent dans data/*.ts (générées depuis le classeur Excel).
 * Une question porte la bonne réponse et trois mauvaises, chacune avec sa ligne d'explication ; l'ordre des choix est mélangé à chaque tirage.
 */
import { LIBELLE_TRANCHE, TRANCHES, type Tranche } from './config';
import { BANQUE_CLASSIQUE } from './data/classique';
import { BANQUE_BASKET } from './data/basket';
import { BANQUE_ECO_PLANETE } from './data/eco-planete';
import { BANQUE_NOEL } from './data/noel';
import { BANQUE_NATATION } from './data/natation';
import { BANQUE_COLLEGE } from './data/college';

export interface ThemeTr { id: string; nom: string; emoji?: string; couleur?: string; image?: string }
export interface QuestionTr {
  id: string;
  theme: string;
  /** Première tranche = principale ; les suivantes sont des passerelles. */
  ages: Tranche[];
  difficulte: 1 | 2 | 3;
  /** Classe scolaire (éditions Collège et Lycée), affichée en badge à la place de la tranche d'âge. */
  niveau?: string;
  question: string;
  bonne: string;
  faux: [string, string, string];
  /** Une ligne par mauvaise réponse (même ordre que `faux`). */
  explFaux: [string, string, string];
  /** Explication courte, faite pour être lue à voix haute (1 à 3 phrases). */
  orale: string;
  /** Anecdote détaillée (facultative à l'affichage). */
  detail: string;
  /** Image affichée à la révélation (jamais avec la question, elle donnerait la réponse). */
  image?: string;
}
export interface Banque { edition: { id: string; nom: string }; themes: ThemeTr[]; questions: QuestionTr[] }

let active: Banque = BANQUE_CLASSIQUE;
export const banqueActive = (): Banque => active;
/** Pour les tests (ou une autre édition) : remplace la banque courante. */
export const utiliserBanque = (b: Banque): void => { active = b; };
export const banqueParDefaut = (): Banque => BANQUE_CLASSIQUE;

/** Une ligne par édition disponible. Pour en activer une : importer sa banque et l'ajouter ici. */
export const BANQUES: Record<string, Banque> = { classique: BANQUE_CLASSIQUE, basket: BANQUE_BASKET, 'eco-planete': BANQUE_ECO_PLANETE, noel: BANQUE_NOEL, natation: BANQUE_NATATION, college: BANQUE_COLLEGE };
/** Une édition n'est jouable que si sa banque contient au moins une question. */
export const editionJouable = (code: string): boolean => !!BANQUES[code]?.questions.length;

const CLASSES_SCOLAIRES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème', '5ème', '4ème', '3ème', 'Seconde', 'Première', 'Terminale'];
/** Nombre de questions d'un thème, par classe (Incollables) ou par tranche d'âge principale : chaque question compte une fois. */
export function repartitionTheme(code: string, nomTheme: string): { total: number; detail: { libelle: string; n: number }[] } | undefined {
  const b = BANQUES[code];
  const theme = b?.themes.find((t) => t.nom === nomTheme);
  if (!b || !theme) return undefined;
  const questions = b.questions.filter((q) => q.theme === theme.id);
  const n = new Map<string, number>();
  for (const q of questions) {
    const cle = q.niveau ?? LIBELLE_TRANCHE[q.ages[0]].split(' · ')[0];
    n.set(cle, (n.get(cle) ?? 0) + 1);
  }
  const ordre = [...CLASSES_SCOLAIRES, ...TRANCHES.map((t) => LIBELLE_TRANCHE[t].split(' · ')[0])];
  return { total: questions.length, detail: [...n].map(([libelle, nb]) => ({ libelle, n: nb })).sort((x, y) => ordre.indexOf(x.libelle) - ordre.indexOf(y.libelle)) };
}
/** Banque de l'édition choisie ; la classique (ou celle imposée par les tests) sinon. */
export const banqueDe = (edition?: string): Banque => (edition && edition !== 'classique' && BANQUES[edition]) || active;

/** Thèmes qui possèdent au moins une question. */
export const themesJouables = (b: Banque = active): ThemeTr[] => b.themes.filter((t) => b.questions.some((q) => q.theme === t.id));

/** Liste des anomalies d'une banque (vide = saine). Sert aux tests et à l'import. */
export function validerBanque(b: Banque): string[] {
  const err: string[] = [];
  const ids = new Set<string>();
  const themes = new Set(b.themes.map((t) => t.id));
  for (const q of b.questions) {
    const p = q.id;
    if (ids.has(q.id)) err.push(`${p} : identifiant en double`);
    ids.add(q.id);
    if (!themes.has(q.theme)) err.push(`${p} : thème inconnu (${q.theme})`);
    if (!q.ages.length || !q.ages.every((a) => (TRANCHES as readonly string[]).includes(a))) err.push(`${p} : tranches d’âge invalides`);
    if (![1, 2, 3].includes(q.difficulte)) err.push(`${p} : difficulté invalide`);
    const choix = [q.bonne, ...q.faux];
    if (choix.some((c) => !c.trim())) err.push(`${p} : choix vide`);
    if (new Set(choix).size !== 4) err.push(`${p} : choix en double`);
    if (q.explFaux.some((e) => !e.trim())) err.push(`${p} : explication de mauvaise réponse manquante`);
    if (!q.orale.trim()) err.push(`${p} : explication orale manquante`);
    if (q.question.length > 160) err.push(`${p} : question trop longue pour être lue à voix haute`);
  }
  return err;
}
