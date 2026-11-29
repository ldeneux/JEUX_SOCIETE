/**
 * MODULE « ELDORIA : LES ROYAUMES BRISÉS » (code technique : eldoria) — conforme au contrat JeuModule.
 * Jeu de cartes de conquête, d'exploration et d'objectifs secrets, 2 à 5 joueurs, chacun sur son écran.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { configSchema, type Config } from './config';
import { iaEL } from './ia';
import { J, type Ctx, type EtatEL } from './etat';
import { appliquerEL, attenteEL, avancerEL, creerEtat, validerEL } from './regles';
import { vueConsoleEL, vueJoueurEL } from './vues';

export { configSchema };
export type { Config, EtatEL };

const manifeste: Manifeste = {
  code: 'eldoria',
  nom: 'ELDORIA : LES ROYAUMES BRISÉS',
  description: 'Douze cristaux, cinq royaumes, des objectifs secrets et une ombre qui dévore le monde.',
  visuel: '/eldoria/fond.webp',
  joueurs: { min: 2, max: 5 },
  dureeMinutes: 60,
  modes: [{ code: 'classique', nom: 'Partie complète', description: '60 tours : exploration, conquête, intrigues, puis l’Assaut final contre Nihilrax.' }],
  options: [
    { code: 'dureeTourSecondes', type: 'nombre', libelle: 'Durée d’un tour (s)', defaut: 120, min: 30, max: 600 },
    { code: 'dureeReactionSecondes', type: 'nombre', libelle: 'Fenêtre de Réaction (s)', defaut: 20, min: 5, max: 60 },
    { code: 'reserveMax', type: 'nombre', libelle: 'Réserve maximale (la fiche dit 2 ; 3 rend jouables les Réactions à 3 ⚡)', defaut: 3, min: 2, max: 5 },
    { code: 'compensationStart', type: 'booleen', libelle: 'Compensation : 1 énergie de réserve aux joueurs 2 à 5', defaut: true },
  ],
};

const executer = (etat: EtatEL, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatEL> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatEL): Resultat | null {
  if (!d.vainqueur) return null;
  return {
    vainqueurs: d.vainqueur.vainqueurs, titre: d.vainqueur.titre, resume: d.vainqueur.detail,
    stats: { tours: d.tour - 1, scores: d.vainqueur.scores, nihilraxRepousse: d.assaut.repousse, factions: d.joueurs.map((j) => ({ id: j.id, faction: j.faction })) },
  };
}

export const eldoria: JeuModule<EtatEL, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatEL, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtat(joueurs, mode, config, rng),
  attente: attenteEL,
  valider: validerEL,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => appliquerEL(c, J(c.d, joueurId), action)),
  avancer: (etat, rng) => executer(etat, rng, avancerEL),
  vueConsole: vueConsoleEL,
  vueJoueur: vueJoueurEL,
  resultat,
  ia: iaEL,
};
