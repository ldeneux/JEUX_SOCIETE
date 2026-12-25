/**
 * MODULE « LES 5 ROIS » (code technique : cinqrois) — rami à 5 couleurs, conforme au contrat JeuModule. Usage familial.
 * Même base que le Skyjo : manches, récapitulatif entre les manches, option « adulte » cachée (gages pour le perdant de chaque manche).
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, type Config } from './config';
import type { EtatC } from './etat';
import { iaC } from './ia';
import { appliquerC, attenteC, avancerC, creerEtatC, joueurDe, validerC, type Ctx } from './regles';
import { vueConsoleC, vueJoueurC } from './vues';

export { configSchema };
export type { Config, EtatC };

const manifeste: Manifeste = {
  code: 'cinqrois',
  nom: 'Les 5 Rois',
  famille: FAMILLE_TOUR_DES_AS,
  description: 'Un rami à cinq couleurs en onze manches : rangez toute votre main en brelans et en suites, le plus petit total gagne.',
  visuel: '/cartes/fond.webp',
  joueurs: { min: 2, max: 7 },
  dureeMinutes: 30,
  modes: [
    { code: 'partie', nom: 'Partie complète', description: 'Onze manches : de 3 cartes (les 3 sont jokers) à 13 cartes (les rois sont jokers). Le plus petit total gagne.' },
    { code: 'courte', nom: 'Partie courte', description: 'Les six premières manches (de 3 à 8 cartes).' },
  ],
  options: [
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour jouer (secondes)', defaut: 60, min: 15, max: 180 },
    OPTION_ADULTE,
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatC, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatC> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatC): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mode: d.mode, manches: d.manche, scores: d.fin.scores.map((s) => ({ id: s.id, pseudo: s.pseudo, total: s.total })) } };
}

export const cinqrois: JeuModule<EtatC, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatC, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatC(joueurs, mode, config, rng),
  attente: attenteC,
  valider: validerC,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerC(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerC),
  vueConsole: vueConsoleC,
  vueJoueur: vueJoueurC,
  resultat,
  ia: iaC,
  pauseIASecondes: 2,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
