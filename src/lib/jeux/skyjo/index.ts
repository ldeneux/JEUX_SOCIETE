/**
 * MODULE « SKYJO » (code technique : skyjo) — conforme au contrat JeuModule. Usage familial.
 * Chaque joueur voit toutes les grilles (les cartes face cachée restent cachées) ; la console montre la table.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, type Config } from './config';
import type { EtatS } from './etat';
import { iaS } from './ia';
import { appliquerS, attenteS, avancerS, creerEtatS, joueurDe, validerS, type Ctx } from './regles';
import { vueConsoleS, vueJoueurS } from './vues';

export { configSchema };
export type { Config, EtatS };

const manifeste: Manifeste = {
  code: 'skyjo',
  nom: 'Skyjo',
  famille: FAMILLE_TOUR_DES_AS,
  description: 'Retournez vos cartes, remplacez les grosses par des petites, alignez trois cartes identiques… et gardez le plus petit total.',
  visuel: '/cartes/fond.webp',
  joueurs: { min: 2, max: 8 },
  dureeMinutes: 25,
  modes: [
    { code: 'partie', nom: 'Partie complète', description: 'Les manches s’enchaînent jusqu’à ce qu’un joueur atteigne l’objectif : le plus petit total gagne.' },
    { code: 'manche', nom: 'Une manche', description: 'Le plus petit score d’une seule manche l’emporte.' },
  ],
  options: [
    { code: 'objectif', type: 'nombre', libelle: 'Objectif de la partie (points)', defaut: 100, min: 30, max: 300, preselections: [{ valeur: 50, libelle: 'Courte · 50' }, { valeur: 100, libelle: 'Officielle · 100' }, { valeur: 150, libelle: 'Longue · 150' }] },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour jouer (secondes)', defaut: 60, min: 15, max: 180 },
    OPTION_ADULTE,
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatS, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatS> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatS): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mode: d.mode, manches: d.manche, scores: d.fin.scores } };
}

export const skyjo: JeuModule<EtatS, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatS, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatS(joueurs, mode, config, rng),
  attente: attenteS,
  valider: validerS,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerS(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerS),
  vueConsole: vueConsoleS,
  vueJoueur: vueJoueurS,
  resultat,
  ia: iaS,
  pauseIASecondes: 2,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
