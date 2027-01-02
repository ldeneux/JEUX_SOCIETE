import type { Tranche } from './jeux/trivial/config';

/**
 * Objectif de questions PAR THÈME d'une édition (multiple de 100), identique pour tous ses thèmes.
 * Avec 6 thèmes : 200 → 1 200 questions, 300 → 1 800, 400 → 2 400, 500 → 3 000. Choisi selon la richesse du sujet.
 */
const FIXES: Record<string, number> = {
  // 3 000 : les éditions les plus larges
  classique: 500, 'culture-generale': 500, college: 500, lycee: 500,
  // 2 400
  familiale: 400, junior: 400, primaire: 400, 'cinema-series': 400, musique: 400, histoire: 400, 'sciences-nature': 400, 'sport-jo': 400,
  // 1 800
  gastronomie: 300, voyages: 300, regions: 300, 'disney-pixar': 300, 'harry-potter': 300, 'sciences-et-vie': 300, astronomie: 300,
  'grands-esprits': 300, 'faune-sauvage': 300, 'mythes-legendes': 300, basket: 300, 'eco-planete': 300,
  // 1 200 : les éditions de niche
  noel: 200, halloween: 200, 'rhone-alpes': 200, 'age-or-jeu': 200, natation: 200,
};
/** La Gold Edition réunit les autres : pas d'objectif propre. */
export const SANS_OBJECTIF = ['gold'];

/** Une édition absente de la liste vise au moins 200 par thème (1 200 questions pour 6 thèmes). */
export const objectifTheme = (edition: string, totaux: number[]): number =>
  FIXES[edition] ?? Math.max(200, Math.ceil(Math.max(0, ...totaux) / 100) * 100);
/** Pourcentage atteint, plafonné à 100 (arrondi vers le bas : 100 % = objectif vraiment atteint). */
export const avancement = (n: number, objectif: number): number => Math.min(100, Math.floor((n * 100) / objectif));

/** Répartition par âge à respecter pour 100 questions d'un thème, lors de l'écriture des lots. */
export function repartitionAges(edition: string): Record<Tranche, number> {
  const [ENF, PREADO, ADO, JEUNAD, ADU, SEN] =
    edition === 'junior' ? [40, 40, 20, 0, 0, 0]
    : edition === 'primaire' ? [70, 30, 0, 0, 0, 0]
    : edition === 'college' ? [0, 70, 30, 0, 0, 0]
    : edition === 'lycee' ? [0, 0, 100, 0, 0, 0]
    : ['familiale', 'disney-pixar', 'harry-potter', 'noel', 'halloween'].includes(edition) ? [20, 20, 15, 15, 15, 15]
    : [15, 15, 15, 15, 25, 15];
  return { ENF, PREADO, ADO, JEUNAD, ADU, SEN };
}
