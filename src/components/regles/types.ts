/**
 * Module « Règle du jeu » : types des diaporamas.
 * Un jeu = un Diaporama (données pures, sérialisables) découpé en chapitres, eux-mêmes découpés en diapositives.
 * Ajouter un jeu : créer decks/<jeu>.ts qui exporte un `Diaporama`, puis l'ajouter dans decks/index.ts.
 */

export interface Puce { icone?: string; titre?: string; texte: string }

export interface ItemGalerie {
  nom: string;
  /** Petite ligne sous le nom (rôle, époque, catégorie…). */
  sous?: string;
  /** Description courte (pouvoir, effet…). */
  texte?: string;
  /** Chemin de l'image (public/…). Facultatif : sans image, une pastille d'initiale est affichée. */
  image?: string;
  /** Petit badge en coin (ex. « 3 j », « ★★★★☆ »). */
  badge?: string;
}

export interface PointCarte { id: string; nom: string; x: number; y: number; type: 'principal' | 'secondaire' | 'special' }

interface Base { id: string; titre: string; /** Courte phrase sous le titre. */ chapeau?: string; }

export interface DiapoCouverture extends Base { type: 'couverture'; image?: string; accroche: string; puces?: string[] }
export interface DiapoTexte extends Base { type: 'texte'; paragraphes?: string[]; points?: Puce[]; citation?: string; image?: string; imageCote?: 'gauche' | 'droite'; imageAlt?: string }
export interface DiapoEtapes extends Base { type: 'etapes'; etapes: { titre: string; texte: string; badge?: string }[] }
export interface DiapoGrille extends Base { type: 'grille'; items: Puce[]; colonnes?: 2 | 3 | 4 }
export interface DiapoGalerie extends Base {
  type: 'galerie'; items: ItemGalerie[]; colonnes?: 3 | 4 | 5 | 6;
  /** 'carte' : les images sont des cartes entières (portrait 2:3) affichées telles quelles ; le nom est alors déjà sur l'image. */
  forme?: 'carte';
  /** Pied de diapo (légende). */ legende?: string;
}
export interface DiapoTableau extends Base { type: 'tableau'; colonnes: string[]; lignes: string[][]; legende?: string }
export interface DiapoChiffres extends Base { type: 'chiffres'; chiffres: { valeur: string; label: string }[]; paragraphes?: string[] }
export interface DiapoCarte extends Base {
  type: 'carte';
  image: string; largeur: number; hauteur: number;
  points: PointCarte[]; liens: [string, string, number][];
  legende?: string;
}
export interface DiapoFinal extends Base { type: 'final'; image?: string; texte: string }

export type Diapo = DiapoCouverture | DiapoTexte | DiapoEtapes | DiapoGrille | DiapoGalerie | DiapoTableau | DiapoChiffres | DiapoCarte | DiapoFinal;

export interface Chapitre { id: string; titre: string; icone?: string; diapos: Diapo[] }

export interface Diaporama {
  /** Identifiant du jeu (ex. 'cluedo'). */
  jeu: string;
  titre: string;
  sousTitre?: string;
  /** Couleur d'accent du jeu (CSS). Défaut : var(--or). */
  accent?: string;
  /** Image de fond (fondu sombre appliqué automatiquement). */
  fond?: string;
  /** Appel à l'action de la dernière diapo et de la barre d'en-tête. */
  cta?: { label: string; href: string };
  chapitres: Chapitre[];
}
