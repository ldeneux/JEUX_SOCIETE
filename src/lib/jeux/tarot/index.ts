/**
 * MODULE « TAROT » (code technique : tarot) — Tarot français à 3, 4 ou 5 joueurs, conforme au contrat JeuModule. Usage familial.
 * Enchères, chien et écart, appel du roi (5 joueurs), poignées, petit au bout, chelem non annoncé. Option adulte cachée (gages) commune aux jeux de cartes.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, type Config } from './config';
import type { EtatT } from './etat';
import { iaT } from './ia';
import { appliquerT, attenteT, avancerT, creerEtatT, joueurDe, validerT, type Ctx } from './regles';
import { vueConsoleT, vueJoueurT } from './vues';

export { configSchema };
export type { Config, EtatT };

const manifeste: Manifeste = {
  code: 'tarot',
  nom: 'Tarot français',
  famille: FAMILLE_TOUR_DES_AS,
  description: 'Le Tarot français : enchères, chien, écart, appel du roi à cinq… un preneur contre la défense, à vous de faire vos bouts.',
  visuel: '/cartes/fond.webp',
  joueurs: { min: 3, max: 5 },
  dureeMinutes: 45,
  modes: [{ code: 'standard', nom: 'Tarot français', description: 'À 3 et 4 joueurs, le preneur joue seul ; à 5, il appelle un roi et gagne un partenaire secret.' }],
  options: [
    { code: 'donnes', type: 'nombre', libelle: 'Nombre de donnes', defaut: 5, min: 1, max: 15, preselections: [{ valeur: 3, libelle: 'Court · 3 donnes' }, { valeur: 5, libelle: 'Normal · 5 donnes' }, { valeur: 8, libelle: 'Long · 8 donnes' }] },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour jouer (secondes)', defaut: 60, min: 15, max: 180 },
    OPTION_ADULTE,
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatT, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatT> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatT): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { donnes: d.config.donnes, scores: d.fin.scores } };
}

export const tarot: JeuModule<EtatT, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatT, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatT(joueurs, mode, config, rng),
  attente: attenteT,
  valider: validerT,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerT(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerT),
  vueConsole: vueConsoleT,
  vueJoueur: vueJoueurT,
  resultat,
  ia: iaT,
  pauseIASecondes: 1,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
