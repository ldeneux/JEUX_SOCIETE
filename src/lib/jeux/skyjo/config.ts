import { z } from 'zod';

export const configSchema = z.object({
  /** La partie s'arrête quand un joueur atteint ce total (règle officielle : 100). */
  objectif: z.number().int().min(30).max(300).default(100),
  /** Temps pour jouer (s). À expiration, le joueur joue automatiquement le coup le plus prudent. */
  tempsTour: z.number().int().min(15).max(180).default(60),
  /** Mode adulte (couple, gages) : option cachée dans le menu, voir cartes/adulte.ts. */
  adulte: z.boolean().default(false),
  /** Gages tirés du jeu de couple : intensité maximale (★) et codes éligibles (remplis par le serveur au démarrage, pas par le menu). */
  gagesIntensiteMax: z.number().int().min(1).max(5).default(3),
  gagesCouple: z.array(z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
