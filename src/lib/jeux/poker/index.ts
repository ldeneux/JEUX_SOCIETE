/**
 * MODULE « POKER » (code technique : poker) — Texas Hold'em sans limite, sous-jeu de « La Tour des As ».
 * Tournoi : blinds qui montent, tapis, pots annexes, abattage. Mode adulte caché (commun aux jeux de cartes) avec deux variantes :
 *  - « gage » : à sec, on tire une carte gage ; l'accomplir rend des jetons ;
 *  - « strip » : à sec, on vend un vêtement contre des jetons.
 * Dans les deux cas, le gagnant choisit le gage final (récompense).
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { OPTION_ADULTE, OPTION_GAGES_INTENSITE } from '../cartes/adulte';
import { FAMILLE_TOUR_DES_AS } from '../cartes/famille';
import { configSchema, type Config } from './config';
import type { EtatP } from './etat';
import { iaP } from './ia';
import { appliquerP, attenteP, avancerP, creerEtatP, joueurDe, validerP, type Ctx } from './regles';
import { vueConsoleP, vueJoueurP } from './vues';

export { configSchema };
export type { Config, EtatP };

const manifeste: Manifeste = {
  code: 'poker',
  nom: 'Poker Texas Hold’em',
  description: 'Blinds, relances, tapis et abattage : le dernier avec des jetons remporte la partie.',
  visuel: '/cartes/fond.webp',
  famille: FAMILLE_TOUR_DES_AS,
  joueurs: { min: 2, max: 8 },
  dureeMinutes: 45,
  modes: [{ code: 'texas', nom: 'Texas Hold’em', description: 'Tournoi sans limite : on joue jusqu’au dernier joueur en jeu.' }],
  options: [
    { code: 'jetons', type: 'nombre', libelle: 'Jetons de départ', defaut: 1000, min: 200, max: 10000 },
    { code: 'petiteBlind', type: 'nombre', libelle: 'Petite blind de départ', defaut: 10, min: 1, max: 500 },
    { code: 'mainsParPalier', type: 'nombre', libelle: 'Les blinds doublent toutes les N mains (0 = jamais)', defaut: 8, min: 0, max: 30 },
    { code: 'tempsTour', type: 'nombre', libelle: 'Temps pour jouer (secondes)', defaut: 30, min: 10, max: 120, preselections: [{ valeur: 15, libelle: 'Rapide · 15 s' }, { valeur: 30, libelle: 'Normal · 30 s' }, { valeur: 60, libelle: 'Tranquille · 60 s' }] },
    { code: 'mainsMax', type: 'nombre', libelle: 'Nombre de mains maximum (0 = jusqu’au dernier)', defaut: 0, min: 0, max: 100 },
    { code: 'aide', type: 'booleen', libelle: 'Aide : statistiques de ma main et liste des combinaisons', defaut: true },
    OPTION_ADULTE,
    { code: 'adulteMode', type: 'choix', libelle: 'Variante adulte', defaut: 'gage', choix: [{ valeur: 'gage', libelle: 'Gage : une carte gage pour regagner des jetons' }, { valeur: 'strip', libelle: 'Strip poker : vendre ses vêtements pour des jetons' }], reserveAdulte: true },
    { code: 'vetements', type: 'nombre', libelle: 'Strip : vêtements par joueur', defaut: 5, min: 2, max: 8, reserveAdulte: true },
    OPTION_GAGES_INTENSITE,
  ],
};

const executer = (etat: EtatP, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatP> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatP): Resultat | null {
  if (!d.fin) return null;
  return { vainqueurs: d.fin.vainqueurs, titre: d.fin.titre, resume: d.fin.resume, stats: { mains: d.numeroMain, classement: d.fin.classement } };
}

export const poker: JeuModule<EtatP, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatP, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatP(joueurs, mode, config, rng),
  attente: attenteP,
  valider: validerP,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerP(c, joueurDe(c.d, joueurId)!, action)),
  avancer: (etat, rng) => executer(etat, rng, avancerP),
  vueConsole: vueConsoleP,
  vueJoueur: vueJoueurP,
  resultat,
  ia: iaP,
  pauseIASecondes: 2,
  prochaineIA: (d) => d.iaPretA,
  planifierIA: (d, quand) => ({ ...d, iaPretA: quand }),
};
