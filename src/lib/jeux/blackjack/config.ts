import { z } from 'zod';

export const configSchema = z.object({
  /** Jetons virtuels de départ (jamais d'argent réel). */
  jetons: z.number().int().min(100).max(10000).default(1000),
  /** Nombre de mains jouées (mode « partie »). */
  mains: z.number().int().min(1).max(50).default(10),
  miseMin: z.number().int().min(5).max(500).default(10),
  tempsMise: z.number().int().min(10).max(120).default(25),
  tempsTour: z.number().int().min(10).max(120).default(30),
  /** Mode adulte (couple, gages) : option cachée dans le menu, voir cartes/adulte.ts. */
  adulte: z.boolean().default(false),
  gagesIntensiteMax: z.number().int().min(1).max(5).default(3),
  gagesCouple: z.array(z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
