/**
 * MODULE « UNO » (code technique : uno) — conforme au contrat JeuModule. Usage familial.
 * Règles officielles par défaut ; options : cumul des +2/+4, annonce de UNO obligatoire, manche unique ou parties à points,
 * mode adulte caché (gages) commun à tous les jeux de cartes.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { configSchema, type Config } from './config';
import type { EtatU } from './etat';
import { iaU } from './ia';
import { appliquerU, attenteU, avancerU, creerEtatU, joueurDe, validerU, type Ctx } from './regles';
import { vueConsoleU, vueJoueurU } from './vues';

export { configSchema };
export type { Config, EtatU };

const manifeste: Manifeste = {
  code: 'uno',
  nom: 'UNO',
  description: 'Le classique à défausser : couleur, chiffre ou symbole, jusqu’à ce qu’il ne vous reste plus qu’une carte… et que vous l’annonciez !',
  famille: FAMILLE_TOUR_DES_AS,
  visuel: '/cartes/fond.webp',
  joueurs: { min: 2, max: 8 },
  dureeMinutes: 20,
  modes: [
    { code: 'manche', nom: 'Une manche', description: 'Le premier qui n’a plus de cartes gagne.' },
    { code: 'points', nom: 'Parties à points', description: 'Les manches s’enchaînent ; les points des cartes restantes s’additionnent jusqu’à l’objectif.' },
  ],
  options: [
    { code: 'cumul', type: 'booleen', libelle: 'Cumul des +2 et +4 (on peut répondre par une autre carte +)', defaut: false },
    { code: 'contreUno', type: 'booleen', libelle: 'Annoncer UNO obligatoirement (sinon on pioche 2 cartes)', defaut: true },
    { code: 'main', type: 'nombre', libelle: 'Cartes distribuées', defaut: 7, min: 5, max: 10 },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour jouer (secondes)', defaut: 45, min: 10, max: 180, preselections: [{ valeur: 20, libelle: 'Rapide · 20 s' }, { valeur: 45, libelle: 'Normal · 45 s' }, { valeur: 90, libelle: 'Tranquille · 90 s' }] },
    { code: 'objectif', type: 'nombre', libelle: 'Objectif en mode points', defaut: 500, min: 100, max: 1000 },
    OPTION_ADULTE,
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatU, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatU> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatU): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mode: d.mode, manches: d.manche, scores: d.fin.scores } };
}

export const uno: JeuModule<EtatU, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatU, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatU(joueurs, mode, config, rng),
  attente: attenteU,
  valider: validerU,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerU(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerU),
  vueConsole: vueConsoleU,
  vueJoueur: vueJoueurU,
  resultat,
  ia: iaU,
  pauseIASecondes: 2,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
