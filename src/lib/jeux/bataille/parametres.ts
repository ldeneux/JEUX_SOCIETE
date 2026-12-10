/**
 * PARAMÈTRES D'ÉQUILIBRAGE — le seul endroit où l'on règle les chiffres du jeu.
 * Tout est « provisoire » (voir docs/bataille-navale/REGLES.md) : à ajuster avec les parties de bots (npm test, simulation).
 * Unités : distances en cases de la carte, durées en secondes de TEMPS DE JEU (jamais l'horloge murale).
 */

export type Classe = 'cuirasse' | 'fregate' | 'eclaireur' | 'soutien';

export interface ClasseDef {
  nom: string;
  /** Article + nom pour le journal : « un cuirassé ». */
  un: string;
  pv: number;
  /** Allure maximale (cases/s). Un ordre de déplacement dure 10 s : portée = allure × 10. */
  allure: number;
  torpilles: number;
  degats: number;
  /** Points marqués par celui qui coule ce navire. */
  points: number;
  /** Rayon de touche (cases). */
  rayon: number;
  role: string;
}

export const CLASSES: Record<Classe, ClasseDef> = {
  cuirasse: { nom: 'Cuirassé', un: 'un cuirassé', pv: 185, allure: 1.2, torpilles: 3, degats: 45, points: 3, rayon: 2.6, role: 'Lent et dévastateur' },
  fregate: { nom: 'Frégate', un: 'une frégate', pv: 120, allure: 1.7, torpilles: 5, degats: 30, points: 2, rayon: 2.0, role: 'Polyvalente' },
  eclaireur: { nom: 'Éclaireur', un: 'un éclaireur', pv: 65, allure: 2.4, torpilles: 8, degats: 14, points: 1, rayon: 1.5, role: 'Rapide et fragile' },
  soutien: { nom: 'Soutien', un: 'un navire de soutien', pv: 100, allure: 1.5, torpilles: 4, degats: 12, points: 2, rayon: 1.8, role: 'Sonar et ravitaillement' },
};

/** Flotte standard de chaque joueur (4 navires). */
export const FLOTTE: Classe[] = ['cuirasse', 'fregate', 'eclaireur', 'soutien'];

export const PARAMS = {
  /** Pas de simulation interne (s) : assez fin pour qu'une torpille ne traverse pas un navire. */
  sousPas: 0.1,
  verrouDeplacement: 10,
  verrouTir: 30,
  /** Un navire qui bouge ou tire est visible de tous pendant cette durée. */
  exposition: 10,
  /** Un navire touché reste visible quelques secondes. */
  expositionTouche: 3,
  obligationBouger: 60,
  penaliteInactivite: 1,
  torpille: { vitesse: 7, portee: 32, erreurParCase: 0.007 },
  reparation: { partParSeconde: 0.01 },
  ravitaillement: { distance: 4, duree: 5, maxParNavire: 2, partDuStock: 0.5 },
  sonar: { rayon: 20, recharge: 30, duree: 8 },
  vueProximite: 6,
  reconnaissance: { distance: 8, duree: 5 },
} as const;

/** Couleurs des joueurs (lisibles sur fond de mer, distinctes pour les daltoniens : orange, rose, jaune, blanc, bleu clair, vert clair). */
export const COULEURS = ['#E69F00', '#CC79A7', '#F0E442', '#FFFFFF', '#8FD3FF', '#B6FF8A'] as const;
