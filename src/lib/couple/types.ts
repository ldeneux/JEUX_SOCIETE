export const CATEGORIES = ['Plaisir féminin', 'Plaisir masculin', 'Plaisir à deux'] as const;
export type Categorie = (typeof CATEGORIES)[number];

/** Une ligne de jeux.couple_cartes. */
export interface CarteCouple {
  code: string;
  categorie: Categorie;
  titre: string;
  duree: string;
  joueurs: number;
  consentement: string;
  lieu: string;
  accessoires: string;
  tag_limite: string;
  definition: string;
  installation: string;
  defi: string;
  conseils: string;
  intensite: number;
  image: string | null;
}

export const COLONNES_CARTE =
  'code,categorie,titre,duree,joueurs,consentement,lieu,accessoires,tag_limite,definition,installation,defi,conseils,intensite,image';

/** Photo de la carte : public/cartes/cartes/<CODE>.webp (ou la colonne `image` si renseignée). */
export const imageCarte = (c: Pick<CarteCouple, 'code' | 'image'>) => c.image || `/cartes/cartes/${c.code}.webp`;
