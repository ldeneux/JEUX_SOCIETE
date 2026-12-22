/**
 * MODULE « SCOPA » (code technique : scopa) — jeu italien de 40 cartes, sous-jeu de « La Tour des As ». Usage familial.
 * Chacun voit la table et ses 3 cartes sur son téléphone ; la console voit la table, jamais une main.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, type Config } from './config';
import type { EtatSc } from './etat';
import { iaSc } from './ia';
import { appliquerSc, attenteSc, avancerSc, creerEtatSc, joueurDe, validerSc, type Ctx } from './regles';
import { vueConsoleSc, vueJoueurSc } from './vues';

export { configSchema };
export type { Config, EtatSc };

const manifeste: Manifeste = {
  code: 'scopa',
  nom: 'Scopa',
  famille: FAMILLE_TOUR_DES_AS,
  description: 'Le grand classique italien : prenez les cartes de la table, balayez-la pour faire une scopa et raflez le settebello.',
  visuel: '/cartes/fond.webp',
  joueurs: { min: 2, max: 4 },
  dureeMinutes: 20,
  modes: [
    { code: 'partie', nom: 'Partie complète', description: 'Les manches s’enchaînent jusqu’à ce qu’un camp atteigne l’objectif.' },
    { code: 'manche', nom: 'Une manche', description: 'Le meilleur score d’une seule manche l’emporte.' },
  ],
  options: [
    { code: 'objectif', type: 'nombre', libelle: 'Objectif de la partie (points)', defaut: 11, min: 5, max: 31, preselections: [{ valeur: 7, libelle: 'Courte · 7' }, { valeur: 11, libelle: 'Classique · 11' }, { valeur: 21, libelle: 'Longue · 21' }] },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour jouer (secondes)', defaut: 30, min: 10, max: 120 },
    { code: 'equipes', type: 'booleen', libelle: 'À 4 joueurs : deux équipes de deux', defaut: true },
    OPTION_ADULTE,
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatSc, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatSc> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatSc): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mode: d.mode, manches: d.manche, scores: d.fin.scores } };
}

export const scopa: JeuModule<EtatSc, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatSc, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatSc(joueurs, mode, config, rng),
  attente: attenteSc,
  valider: validerSc,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerSc(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerSc),
  vueConsole: vueConsoleSc,
  vueJoueur: vueJoueurSc,
  resultat,
  ia: iaSc,
  pauseIASecondes: 1,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
