/**
 * MODULE « FLIP 7 » (code technique : flip7) — jeu de cartes « pioche ou arrête-toi », sous-jeu de « La Tour des As ». Usage familial.
 * Tout est public (les cartes sont posées face visible devant chacun) : la console montre toute la table, le téléphone sert à jouer.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, type Config } from './config';
import type { EtatF7 } from './etat';
import { iaF7 } from './ia';
import { appliquerF7, attenteF7, avancerF7, creerEtatF7, joueurDe, validerF7, type Ctx } from './regles';
import { vueConsoleF7, vueJoueurF7 } from './vues';

export { configSchema };
export type { Config, EtatF7 };

const manifeste: Manifeste = {
  code: 'flip7',
  nom: 'Flip 7',
  famille: FAMILLE_TOUR_DES_AS,
  description: 'Piochez… ou arrêtez-vous : un doublon et tout est perdu, sept nombres différents et c’est le jackpot !',
  visuel: '/cartes/fond.webp',
  joueurs: { min: 2, max: 8 },
  dureeMinutes: 25,
  modes: [
    { code: 'partie', nom: 'Partie complète', description: 'Les manches s’enchaînent jusqu’à ce qu’un joueur atteigne l’objectif : le plus haut total gagne.' },
    { code: 'manche', nom: 'Une manche', description: 'Le meilleur score d’une seule manche l’emporte.' },
  ],
  options: [
    { code: 'objectif', type: 'nombre', libelle: 'Objectif de la partie (points)', defaut: 200, min: 50, max: 500, preselections: [{ valeur: 100, libelle: 'Courte · 100' }, { valeur: 200, libelle: 'Officielle · 200' }, { valeur: 300, libelle: 'Longue · 300' }] },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour jouer (secondes)', defaut: 30, min: 10, max: 120 },
    OPTION_ADULTE,
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatF7, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatF7> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatF7): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mode: d.mode, manches: d.manche, scores: d.fin.scores } };
}

export const flip7: JeuModule<EtatF7, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatF7, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatF7(joueurs, mode, config, rng),
  attente: attenteF7,
  valider: validerF7,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerF7(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerF7),
  vueConsole: vueConsoleF7,
  vueJoueur: vueJoueurF7,
  resultat,
  ia: iaF7,
  pauseIASecondes: 1,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
