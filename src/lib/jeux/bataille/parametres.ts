/**
 * PARAMÈTRES D'ÉQUILIBRAGE — le seul endroit où l'on règle les chiffres du jeu.
 * Tout est « provisoire » (voir docs/bataille-navale/REGLES.md) : à ajuster avec les parties de bots (npm test, simulation).
 * Unités : distances en cases de la carte, durées en secondes de TEMPS DE JEU (jamais l'horloge murale).
 */

export type Classe = 'cuirasse' | 'fregate' | 'eclaireur' | 'soutien' | 'porte_avions' | 'destroyer' | 'amphibie' | 'sous_marin';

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
  // Navires optionnels (composition de flotte). Chiffres PROVISOIRES, à équilibrer par des parties de bots ; leurs pouvoirs spéciaux ne sont pas encore codés.
  porte_avions: { nom: 'Porte-avions', un: 'un porte-avions', pv: 210, allure: 1.1, torpilles: 4, degats: 40, points: 4, rayon: 3.0, role: 'Base aérienne mobile' },
  destroyer: { nom: 'Destroyer', un: 'un destroyer', pv: 150, allure: 1.9, torpilles: 5, degats: 28, points: 2, rayon: 2.2, role: 'Escorte lourde polyvalente' },
  amphibie: { nom: 'Navire amphibie', un: 'un navire amphibie', pv: 160, allure: 1.3, torpilles: 3, degats: 20, points: 3, rayon: 2.4, role: 'Assaut amphibie' },
  sous_marin: { nom: 'Sous-marin', un: 'un sous-marin', pv: 80, allure: 1.6, torpilles: 6, degats: 35, points: 3, rayon: 1.4, role: 'Furtif et mortel' },
};

/** Flotte standard de chaque joueur (4 navires). */
export const FLOTTE: Classe[] = ['cuirasse', 'fregate', 'eclaireur', 'soutien'];

/** Navires principaux : exactement un par joueur. */
export const PRINCIPAUX = ['cuirasse', 'porte_avions'] as const;
/** Navires légers : de 0 à `MAX_PAR_TYPE` de chaque. */
export const LEGERS = ['destroyer', 'fregate', 'amphibie', 'sous_marin', 'eclaireur', 'soutien'] as const;
export const MAX_NAVIRES_PAR_JOUEUR = 8;
export const MAX_PAR_TYPE = 3;

/** Les champs de composition de `config.ts` (tous optionnels : les valeurs absentes donnent la flotte standard). */
export interface CompositionConfig {
  flottePrincipale?: (typeof PRINCIPAUX)[number];
  nbDestroyers?: number;
  nbFregates?: number;
  nbAmphibies?: number;
  nbSousMarins?: number;
  nbEclaireurs?: number;
  nbSoutiens?: number;
}

/**
 * Liste des navires de CHAQUE joueur : 1 navire principal puis les légers dans l'ordre de `LEGERS`.
 * Sans réglage : `FLOTTE` (cuirassé, frégate, éclaireur, soutien). Plafonnée à `MAX_NAVIRES_PAR_JOUEUR` (les derniers légers sont retirés).
 */
export function flotteDe(c: CompositionConfig = {}): Classe[] {
  const nb: Record<(typeof LEGERS)[number], number> = {
    destroyer: c.nbDestroyers ?? 0, fregate: c.nbFregates ?? 1, amphibie: c.nbAmphibies ?? 0,
    sous_marin: c.nbSousMarins ?? 0, eclaireur: c.nbEclaireurs ?? 1, soutien: c.nbSoutiens ?? 1,
  };
  const liste: Classe[] = [c.flottePrincipale ?? 'cuirasse'];
  for (const k of LEGERS) {
    const n = Math.max(0, Math.min(MAX_PAR_TYPE, Math.floor(nb[k])));
    for (let i = 0; i < n; i++) liste.push(k);
  }
  return liste.slice(0, MAX_NAVIRES_PAR_JOUEUR);
}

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
