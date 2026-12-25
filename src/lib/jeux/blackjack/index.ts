/**
 * MODULE « BLACKJACK » (code technique : blackjack) — chaque joueur contre le croupier (la console), jetons virtuels. Usage familial.
 * Même base que le Skyjo : mains, récapitulatif entre les mains, option « adulte » cachée (gage pour le plus gros perdant de chaque main).
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, type Config } from './config';
import type { EtatB } from './etat';
import { iaB } from './ia';
import { appliquerB, attenteB, avancerB, creerEtatB, joueurDe, validerB, type Ctx } from './regles';
import { vueConsoleB, vueJoueurB } from './vues';

export { configSchema };
export type { Config, EtatB };

const manifeste: Manifeste = {
  code: 'blackjack',
  nom: 'Blackjack',
  famille: FAMILLE_TOUR_DES_AS,
  description: 'Approchez 21 sans le dépasser et battez le croupier. Jetons virtuels, jamais d’argent réel.',
  visuel: '/cartes/fond.webp',
  joueurs: { min: 1, max: 7 },
  dureeMinutes: 20,
  modes: [
    { code: 'partie', nom: 'Partie', description: 'Un nombre de mains choisi dans les options (10 par défaut) : le plus de jetons gagne.' },
    { code: 'rapide', nom: 'Partie rapide', description: 'Cinq mains seulement.' },
  ],
  options: [
    { code: 'jetons', type: 'nombre', libelle: 'Jetons de départ', defaut: 1000, min: 100, max: 10000 },
    { code: 'mains', type: 'nombre', libelle: 'Nombre de mains (mode Partie)', defaut: 10, min: 1, max: 50 },
    { code: 'miseMin', type: 'nombre', libelle: 'Mise minimale', defaut: 10, min: 5, max: 500 },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour jouer (secondes)', defaut: 30, min: 10, max: 120 },
    OPTION_ADULTE,
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatB, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatB> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatB): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mode: d.mode, mains: d.main, scores: d.fin.scores } };
}

export const blackjack: JeuModule<EtatB, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatB, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatB(joueurs, mode, config, rng),
  attente: attenteB,
  valider: validerB,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerB(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerB),
  vueConsole: vueConsoleB,
  vueJoueur: vueJoueurB,
  resultat,
  ia: iaB,
  pauseIASecondes: 2,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
