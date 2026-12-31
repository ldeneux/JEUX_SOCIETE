/**
 * MODULE « TRIVIAL POURSUIT » (code technique : trivial) — quiz de culture générale, sous-jeu de « La Tour des As ». Usage familial.
 * Chacun répond à son tour sur son téléphone ; la console lit la question à voix haute et affiche la révélation (zéro bonus / zéro malus).
 * Les questions viennent de la banque (./data) : un thème aujourd'hui, davantage au fil des lots.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, TRANCHES, LIBELLE_TRANCHE, type Config } from './config';
import type { EtatTr } from './etat';
import { editionJouable, repartitionTheme } from './banque';
import { EDITIONS_TR, categoriesDe } from './editions';
import { iaTr } from './ia';
import { appliquerTr, attenteTr, avancerTr, creerEtatTr, joueurDe, validerTr, type Ctx } from './regles';
import { vueConsoleTr, vueJoueurTr } from './vues';

export { configSchema };
export type { Config, EtatTr };

const manifeste: Manifeste = {
  code: 'trivial',
  nom: 'Trivial Poursuit',
  famille: FAMILLE_TOUR_DES_AS,
  description: 'Le quiz de la route : une question lue à voix haute, quatre choix, des thèmes pour tous les âges. Zéro malus, que du plaisir de savoir.',
  visuel: '/cartes/fond.webp',
  joueurs: { min: 1, max: 8 },
  dureeMinutes: 25,
  modes: [
    { code: 'adapte', nom: 'Adapté à chaque joueur', description: 'Chacun choisit sa tranche d’âge sur son téléphone et reçoit des questions à sa portée.' },
    { code: 'commun', nom: 'Table commune', description: 'Mêmes tranches d’âge pour tout le monde (réglables dans les options).' },
    { code: 'solo', nom: 'Solo', description: 'Pour le plaisir : seul, à la conquête de vos parts, sans adversaire.' },
  ],
  options: [
    { code: 'edition', type: 'choix', libelle: 'Édition', defaut: 'classique', choix: EDITIONS_TR.map((e) => ({ valeur: e.code, libelle: e.nom, image: `/jeux/editions/${e.code}.webp`, desactive: !editionJouable(e.code), categories: categoriesDe(e.code).map((c) => ({ ...c, ...repartitionTheme(e.code, c.nom) })) })) },
    { code: 'editionParJoueur', type: 'booleen', libelle: 'Chacun choisit son édition au démarrage', defaut: false },
    { code: 'objectif', type: 'nombre', libelle: 'Bonnes réponses pour valider un thème', defaut: 5, min: 1, max: 15, preselections: [{ valeur: 3, libelle: 'Court · 3' }, { valeur: 5, libelle: 'Classique · 5' }, { valeur: 8, libelle: 'Long · 8' }] },
    { code: 'parts', type: 'nombre', libelle: 'Thèmes à valider pour gagner', defaut: 6, min: 1, max: 6 },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour répondre (secondes)', defaut: 30, min: 10, max: 120 },
    { code: 'tempsRevelation', type: 'nombre', libelle: 'Temps de lecture de la réponse (secondes)', defaut: 12, min: 5, max: 60 },
    ...TRANCHES.map((t) => ({ code: `age${t}`, type: 'booleen' as const, libelle: `Table commune : ${LIBELLE_TRANCHE[t]}`, defaut: true })),
  ],
};

const executer = (etat: EtatTr, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatTr> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatTr): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mode: d.mode, tours: d.tour, scores: d.fin.scores } };
}

export const trivial: JeuModule<EtatTr, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatTr, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatTr(joueurs, mode, config, rng),
  attente: attenteTr,
  valider: validerTr,
  appliquer: (etat, joueurId: JoueurId, action, rng) => ({
    ...executer(etat, rng, (c) => appliquerTr(c, joueurDe(c.d, joueurId)!, action)),
    conserverEcheance: action.id === 'tranches',
  }),
  avancer: (etat, rng) => executer(etat, rng, avancerTr),
  vueConsole: vueConsoleTr,
  vueJoueur: vueJoueurTr,
  resultat,
  ia: iaTr,
  pauseIASecondes: 1,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
