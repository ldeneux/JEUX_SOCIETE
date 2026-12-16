/**
 * MODULE « BATAILLE NAVALE : À LA CONQUÊTE DES ARCHIPELS » (code technique : bataille) — conforme au contrat JeuModule.
 * Semi-temps réel : chaque ordre verrouille le navire (10 s pour bouger, 30 s pour tirer) ; le serveur simule le temps de jeu
 * par pas de `pasSecondes` à chaque échéance (la console déclenche le tick), les téléphones animent entre deux diffusions.
 * Règles : docs/bataille-navale/REGLES.md — chiffres d'équilibrage : parametres.ts.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { configSchema, type Config } from './config';
import type { Ctx, EtatBN } from './etat';
import { iaBN } from './ia';
import { CARTES } from './carte';
import { appliquerBN, attenteBN, avancerBN, creerEtat, joueurDe, validerBN } from './regles';
import { vueConsoleBN, vueJoueurBN } from './vues';

export { configSchema };
export type { Config, EtatBN };

const manifeste: Manifeste = {
  code: 'bataille',
  nom: 'BATAILLE NAVALE : À la conquête des archipels',
  description: 'La guerre pour les routes maritimes commence. Chaque île compte, chaque tir décide : traquez, esquivez, coulez.',
  visuel: '/bataille/fond.webp',
  joueurs: { min: 2, max: 6 },
  dureeMinutes: 15,
  modes: [
    { code: 'classique', nom: 'Équipe classique', description: 'Équipes de 2 ou 3, connues dès le départ. La console complète avec des IA.' },
    { code: 'individuel', nom: 'Individuel', description: 'Chacun pour soi : tous les navires des autres sont des cibles.' },
    { code: 'decouverte', nom: 'Découverte', description: 'Des équipes secrètes tirées au hasard : qui est avec vous ? Gare aux tirs alliés.' },
  ],
  options: [
    { code: 'carte', type: 'choix', libelle: 'Lieu de la bataille', defaut: 'mediterranee', choix: Object.values(CARTES).map((c) => ({ valeur: c.id, libelle: c.nom })) },
    { code: 'dureeMinutes', type: 'nombre', libelle: 'Durée de la partie (min)', defaut: 15, min: 3, max: 30, preselections: [{ valeur: 10, libelle: 'Courte · 10 min' }, { valeur: 15, libelle: 'Standard · 15 min' }, { valeur: 25, libelle: 'Longue · 25 min' }] },
    { code: 'tailleEquipe', type: 'nombre', libelle: 'Taille des équipes (classique, découverte)', defaut: 2, min: 2, max: 3, preselections: [{ valeur: 2, libelle: 'Par 2' }, { valeur: 3, libelle: 'Par 3' }] },
    { code: 'pasSecondes', type: 'nombre', libelle: 'Pas de simulation (s) : plus petit = plus fluide, plus de trafic', defaut: 3, min: 1, max: 10 },
    { code: 'ligneDeVue', type: 'booleen', libelle: 'Les côtes coupent la vue de proximité', defaut: true },
    { code: 'narrationVocale', type: 'booleen', libelle: 'Narration vocale', defaut: true },
    { code: 'flottePrincipale', type: 'choix', libelle: 'Navire principal (1 par joueur)', defaut: 'cuirasse', choix: [{ valeur: 'cuirasse', libelle: 'Cuirassé · lent et dévastateur' }, { valeur: 'porte_avions', libelle: 'Porte-avions · base aérienne' }] },
    { code: 'nbFregates', type: 'nombre', libelle: 'Frégates (0 à 3)', defaut: 1, min: 0, max: 3 },
    { code: 'nbEclaireurs', type: 'nombre', libelle: 'Éclaireurs (0 à 3)', defaut: 1, min: 0, max: 3 },
    { code: 'nbSoutiens', type: 'nombre', libelle: 'Soutiens (0 à 3)', defaut: 1, min: 0, max: 3 },
    { code: 'nbDestroyers', type: 'nombre', libelle: 'Destroyers (0 à 3)', defaut: 0, min: 0, max: 3 },
    { code: 'nbAmphibies', type: 'nombre', libelle: 'Navires amphibies (0 à 3)', defaut: 0, min: 0, max: 3 },
    { code: 'nbSousMarins', type: 'nombre', libelle: 'Sous-marins (0 à 3)', defaut: 0, min: 0, max: 3 },
  ],
};

const executer = (etat: EtatBN, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatBN> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatBN): Resultat | null {
  if (!d.vainqueur) return null;
  return {
    vainqueurs: d.vainqueur.vainqueurs,
    titre: d.vainqueur.titre,
    resume: d.vainqueur.histoire,
    stats: {
      mode: d.mode, carte: d.config.carte, duree: d.t, scores: d.vainqueur.scores,
      joueurs: d.joueurs.map((j) => ({ id: j.id, score: j.score, equipe: j.equipe, ia: j.ia })),
    },
  };
}

export const bataille: JeuModule<EtatBN, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatBN, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtat(joueurs, mode, config, rng),
  attente: attenteBN,
  valider: validerBN,
  appliquer: (etat, joueurId: JoueurId, action, rng) =>
    executer(etat, rng, (c) => { c.d.narr = null; appliquerBN(c, joueurDe(c.d, joueurId)!, action); }),
  avancer: (etat, rng) => executer(etat, rng, avancerBN),
  vueConsole: vueConsoleBN,
  vueJoueur: vueJoueurBN,
  resultat,
  ia: iaBN,
};
