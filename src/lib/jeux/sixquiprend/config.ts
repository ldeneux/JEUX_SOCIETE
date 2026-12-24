import { z } from 'zod';

export const configSchema = z.object({
  /** Partie à points : elle s'arrête à la fin de la manche où un joueur atteint ce total de têtes de bœuf (66 = règle officielle). Le plus petit total gagne. */
  objectif: z.number().int().min(20).max(200).default(66),
  /** Temps pour choisir sa carte (s). À expiration, une carte prudente est jouée à la place des retardataires. */
  tempsTour: z.number().int().min(10).max(120).default(30),
  /** Mode adulte (couple, gages) : option cachée dans le menu, voir cartes/adulte.ts. */
  adulte: z.boolean().default(false),
  /** Gages tirés du jeu de couple : intensité maximale (★) et codes éligibles (remplis par le serveur au démarrage, pas par le menu). */
  gagesIntensiteMax: z.number().int().min(1).max(5).default(3),
  gagesCouple: z.array(z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
