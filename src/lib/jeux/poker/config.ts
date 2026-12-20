import { z } from 'zod';

export const configSchema = z.object({
  /** Jetons de départ de chaque joueur. */
  jetons: z.number().int().min(200).max(10000).default(1000),
  /** Petite blind de départ (la grosse blind = le double). */
  petiteBlind: z.number().int().min(1).max(500).default(10),
  /** Les blinds doublent toutes les N mains (0 = blinds fixes). */
  mainsParPalier: z.number().int().min(0).max(30).default(8),
  /** Temps pour agir (s). À expiration : on checke si possible, sinon on se couche. */
  tempsTour: z.number().int().min(10).max(120).default(30),
  /** Nombre de mains maximum (0 = jusqu'au dernier joueur ; en variante « gage », 20 si 0). Le plus de jetons gagne. */
  mainsMax: z.number().int().min(0).max(100).default(0),
  /** Aide au joueur : chances de victoire de sa main et liste des combinaisons (écran téléphone). */
  aide: z.boolean().default(true),
  /** Mode adulte (commun aux jeux de cartes, option cachée) : voir cartes/adulte.ts. */
  adulte: z.boolean().default(false),
  /** Variante adulte : « gage » (une carte gage fait regagner des jetons) ou « strip » (on vend ses vêtements pour des jetons). */
  adulteMode: z.enum(['gage', 'strip']).default('gage'),
  /** Strip : nombre de vêtements de chaque joueur (2 à 8). */
  vetements: z.number().int().min(2).max(8).default(5),
  /** Strip : jetons reçus par vêtement vendu (0 = la moitié des jetons de départ). */
  jetonsVetement: z.number().int().min(0).max(10000).default(0),
  /** Gage : jetons reçus quand le gage est accompli (0 = le cinquième des jetons de départ). */
  jetonsGage: z.number().int().min(0).max(10000).default(0),
  gagesIntensiteMax: z.number().int().min(1).max(5).default(3),
  gagesCouple: z.array(z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
