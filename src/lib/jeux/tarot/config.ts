import { z } from 'zod';

export const configSchema = z.object({
  /** Nombre de donnes de la partie. */
  donnes: z.number().int().min(1).max(15).default(5),
  /** Temps pour jouer (s). À expiration, un coup légal prudent est joué à la place du joueur. */
  tempsTour: z.number().int().min(15).max(180).default(60),
  /** Mode adulte (couple, gages) : option cachée dans le menu, voir cartes/adulte.ts. */
  adulte: z.boolean().default(false),
  /** Gages tirés du jeu de couple : intensité maximale (★) et codes éligibles (remplis par le serveur au démarrage, pas par le menu). */
  gagesIntensiteMax: z.number().int().min(1).max(5).default(3),
  gagesCouple: z.array(z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
