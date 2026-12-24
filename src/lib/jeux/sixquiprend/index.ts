/**
 * MODULE « 6 QUI PREND ! » (code technique : sixquiprend) — jeu de cartes à choix simultanés, sous-jeu de « La Tour des As ». Usage familial.
 * Chacun choisit une carte en secret sur son téléphone ; la console révèle et pose les cartes par ordre croissant sur 4 rangées.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, type Config } from './config';
import type { EtatSix } from './etat';
import { iaSix } from './ia';
import { appliquerSix, attenteSix, avancerSix, creerEtatSix, joueurDe, validerSix, type Ctx } from './regles';
import { vueConsoleSix, vueJoueurSix } from './vues';

export { configSchema };
export type { Config, EtatSix };

const manifeste: Manifeste = {
  code: 'sixquiprend',
  nom: '6 qui prend !',
  famille: FAMILLE_TOUR_DES_AS,
  description: 'Choisissez votre carte en secret, posez-la sur les rangées… et évitez de ramasser la sixième : chaque tête de bœuf compte.',
  visuel: '/cartes/fond.webp',
  joueurs: { min: 2, max: 10 },
  dureeMinutes: 20,
  modes: [
    { code: 'partie', nom: 'Partie complète', description: 'Les manches s’enchaînent jusqu’à ce qu’un joueur atteigne l’objectif : le moins de têtes de bœuf gagne.' },
    { code: 'manche', nom: 'Une manche', description: 'Dix tours, le moins de têtes de bœuf l’emporte.' },
  ],
  options: [
    { code: 'objectif', type: 'nombre', libelle: 'Objectif de la partie (têtes de bœuf)', defaut: 66, min: 20, max: 200, preselections: [{ valeur: 33, libelle: 'Courte · 33' }, { valeur: 66, libelle: 'Officielle · 66' }, { valeur: 100, libelle: 'Longue · 100' }] },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour choisir (secondes)', defaut: 30, min: 10, max: 120 },
    OPTION_ADULTE,
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatSix, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatSix> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatSix): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mode: d.mode, manches: d.manche, scores: d.fin.scores } };
}

export const sixquiprend: JeuModule<EtatSix, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatSix, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatSix(joueurs, mode, config, rng),
  attente: attenteSix,
  valider: validerSix,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerSix(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerSix),
  vueConsole: vueConsoleSix,
  vueJoueur: vueJoueurSix,
  resultat,
  ia: iaSix,
  // Choix simultanés et secrets : aucune pause entre les IA (toutes choisissent d'un coup, personne ne le voit).
  pauseIASecondes: 0,
};
