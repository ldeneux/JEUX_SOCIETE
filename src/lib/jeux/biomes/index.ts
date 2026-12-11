/**
 * MODULE « ELDORIA : L'ÉVEIL DES BIOMES » (code technique : eldoria : il remplace l'ancien scénario de guerre dans la plateforme) — conforme au contrat JeuModule.
 * Chaque joueur agit depuis son téléphone (main de cartes, conquêtes, aménagements, marché de la Route de la Soie) ;
 * la console est un écran central ; un MAÎTRE DU JEU automatique enchaîne les phases, les saisons et les dérèglements.
 */
import type { JeuModule, JoueurId, Manifeste, Resultat, SetupCtx, Transition } from '../contract';
import { configSchema, type Config } from './config';
import type { Ctx, EtatB } from './etat';
import { iaB } from './ia';
import { appliquerB, attenteB, avancerB, creerEtatB, joueurDe, scoreAnnee, validerB } from './regles';
import { vueConsoleB, vueJoueurB } from './vues';

export { configSchema };
export type { Config, EtatB };

const manifeste: Manifeste = {
  code: 'eldoria',
  nom: 'ELDORIA : L’ÉVEIL DES BIOMES',
  description: 'La planète est vide, les peuples s’éveillent. Conquérez des territoires, aménagez sans épuiser la nature, échangez sur la Route de la Soie.',
  visuel: '/eldoria/fond.webp',
  joueurs: { min: 2, max: 5 },
  dureeMinutes: 40,
  modes: [{ code: 'standard', nom: 'L’Éveil des Biomes', description: 'Un tour = récolte, marché, expansion, fin de tour. Le maître du jeu fait avancer les saisons et déclenche les dérèglements.' }],
  options: [
    { code: 'rythme', type: 'choix', libelle: 'Rythme des tours', defaut: 'normal', choix: [{ valeur: 'rapide', libelle: 'Rapide · ≈ 2 min par tour' }, { valeur: 'normal', libelle: 'Normal · ≈ 3 min 30' }, { valeur: 'pose', libelle: 'Posé · ≈ 5 min' }] },
    { code: 'toursMax', type: 'nombre', libelle: 'Tours avant la fin de l’année', defaut: 12, min: 4, max: 24 },
    { code: 'narrationVocale', type: 'booleen', libelle: 'Narration vocale', defaut: true },
  ],
};

const executer = (etat: EtatB, rng: Ctx['rng'], f: (c: Ctx) => void): Transition<EtatB> => {
  const c: Ctx = { d: structuredClone(etat), ev: [], rng };
  f(c);
  return { etat: c.d, evenements: c.ev };
};

function resultat(d: EtatB): Resultat | null {
  if (!d.fin) return null;
  const f = d.fin;
  return {
    vainqueurs: f.gagnants,
    titre: f.type === 'victoire' ? 'Victoire d’Eldoria' : f.type === 'catastrophe' ? 'Catastrophe écologique' : 'Fin de l’année',
    resume: f.type === 'victoire' ? f.raison : f.type === 'catastrophe' ? 'L’Équilibre est tombé à zéro.' : 'Plus de terres et plus de renouvelable : le meilleur gardien l’emporte.',
    stats: { type: f.type, tours: d.tour, equilibre: d.equilibre, joueurs: d.joueurs.map((j) => ({ id: j.id, peuple: j.peuple, score: scoreAnnee(d, j.id) })) },
  };
}

export const biomes: JeuModule<EtatB, Config> = {
  manifeste,
  configSchema: configSchema as unknown as JeuModule<EtatB, Config>['configSchema'],
  setup: ({ joueurs, mode, config, rng }: SetupCtx<Config>) => creerEtatB(joueurs, mode, config, rng),
  attente: attenteB,
  valider: validerB,
  appliquer: (etat, joueurId: JoueurId, action, rng) => executer(etat, rng, (c) => { c.d.narr = null; appliquerB(c, joueurDe(c.d, joueurId)!, action); }),
  avancer: (etat, rng) => executer(etat, rng, avancerB),
  vueConsole: vueConsoleB,
  vueJoueur: vueJoueurB,
  resultat,
  ia: iaB,
};
