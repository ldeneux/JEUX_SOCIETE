/**
 * Données géographiques de la carte Méditerranée pour la vue 3D (noms de villes et de mers, chaînes de montagnes).
 * Coordonnées en lon/lat : converties en cases avec la bbox de la carte (voir `versCase`). Pur : aucune dépendance à three.
 */
import type { Carte } from '@/lib/jeux/bataille/carte';

export interface BBox { lon0: number; lon1: number; lat0: number; lat1: number }

/** [nom, lon, lat, grande ville ?] */
export const VILLES: [string, number, number, boolean][] = [["Marseille",5.37,43.3,true],["Gênes",8.93,44.41,true],["Naples",14.27,40.85,true],["Palerme",13.36,38.12,true],["Tarente",17.24,40.47,false],["Cagliari",9.12,39.22,false],["Ajaccio",8.74,41.92,false],["Palma",2.65,39.57,false],["Tunis",10.18,36.81,true],["Alger",3.06,36.75,true],["Athènes / Pirée",23.64,37.94,true],["Héraklion",25.14,35.34,false],["Rhodes",28.22,36.44,false],["Izmir",27.14,38.42,true],["Antalya",30.71,36.9,false],["Limassol",33.04,34.68,false],["Beyrouth",35.5,33.89,true],["Haïfa",34.99,32.79,false],["Alexandrie",29.92,31.2,true]];

/** [nom, lon, lat] */
export const MERS: [string, number, number][] = [["Golfe du Lion",4.5,42.7],["Mer Ligure",8.7,43.6],["Mer des Baléares",2.3,40],["Mer Tyrrhénienne",12.4,39.7],["Bassin algérien",5.5,38.4],["Détroit de Sicile",12,37.3],["Mer Ionienne",18.3,37.3],["Mer Adriatique",14.6,43.3],["Mer Égée",25.2,38.2],["Mer de Crète",25.4,35.9],["Mer de Libye",24.5,33.2],["Bassin levantin",31.8,34.2]];

/** Chaînes de montagnes : points [lon, lat], hauteur ajoutée (unités du champ de relief), demi-largeur en degrés. */
export const CHAINES: { pts: [number, number][]; amp: number; hw: number }[] = [{"pts":[[9.8,44.4],[11.2,44],[12.3,43.3],[13.5,42.4],[14.3,41.6],[15.4,40.5],[16.2,39.3],[16.1,38.4]],"amp":2.6,"hw":0.28},{"pts":[[6.5,44.5],[7.5,44.3],[8.3,44.2]],"amp":2.8,"hw":0.3},{"pts":[[-1.8,43],[0,42.7],[1.5,42.6],[3,42.4]],"amp":3,"hw":0.3},{"pts":[[-2,37],[-1,38]],"amp":1.8,"hw":0.35},{"pts":[[8.9,42.6],[9.2,42],[9.2,41.7]],"amp":2.8,"hw":0.18},{"pts":[[9.3,40.8],[9.3,39.9]],"amp":1.6,"hw":0.2},{"pts":[[14,37.9],[14.8,38]],"amp":1.4,"hw":0.2},{"pts":[[15,37.75]],"amp":3.2,"hw":0.15},{"pts":[[2.4,39.7],[3,39.9]],"amp":1.4,"hw":0.1},{"pts":[[-1.5,35.1],[1.5,36.2],[3.5,36.5],[5.5,36.6],[7.5,36.3],[9,36],[10.5,35.7]],"amp":2.4,"hw":0.35},{"pts":[[0,34],[3,34.7],[6,35]],"amp":1.8,"hw":0.4},{"pts":[[8.5,35.3],[9.8,36],[10.6,36.6]],"amp":1.8,"hw":0.25},{"pts":[[26.5,37],[30,36.9],[32,36.5],[34.5,37],[36,37.3]],"amp":3,"hw":0.35},{"pts":[[32.9,34.95]],"amp":2.2,"hw":0.25},{"pts":[[33,35.3],[34,35.5]],"amp":1.2,"hw":0.1},{"pts":[[23.9,35.3],[25,35.2],[26,35.1]],"amp":2.4,"hw":0.15},{"pts":[[22.3,37.2],[22.4,36.5]],"amp":2,"hw":0.15},{"pts":[[21,39],[21.5,38.5],[22.2,38.5]],"amp":2.2,"hw":0.2},{"pts":[[35.9,34.6],[35.7,33.8],[35.4,33.2]],"amp":2.6,"hw":0.15},{"pts":[[36.4,34],[36,33.3]],"amp":2,"hw":0.15},{"pts":[[35.3,32.9],[35.2,31.8]],"amp":1.2,"hw":0.2},{"pts":[[21,32.7],[22.5,32.7],[23.5,32.4]],"amp":1.4,"hw":0.2},{"pts":[[27.5,38],[28.5,37.6],[29.5,37]],"amp":1.8,"hw":0.3},{"pts":[[6.5,44.5],[7.5,45.2],[9,46],[11,46.3]],"amp":3,"hw":0.5},{"pts":[[13.5,45.5],[15.5,44.2],[17.5,43.3],[19.5,42],[20.5,41]],"amp":2.2,"hw":0.4},{"pts":[[-2,40.5],[0,41],[1,41.4]],"amp":1.6,"hw":0.4},{"pts":[[22,41.5],[24,41.8],[26,41.6]],"amp":2,"hw":0.35}];

export const BBOX_MEDITERRANEE: BBox = { lon0: -6, lon1: 36, lat0: 30, lat1: 46 };

/** lon/lat -> coordonnées en cases (x vers l'est, y vers le sud : origine en haut à gauche, comme la grille). */
export function versCase(b: BBox, carte: Pick<Carte, 'cols' | 'rows'>, lon: number, lat: number): { x: number; y: number } {
  return { x: ((lon - b.lon0) / (b.lon1 - b.lon0)) * carte.cols, y: ((b.lat1 - lat) / (b.lat1 - b.lat0)) * carte.rows };
}
