import { z } from 'zod';

export const configSchema = z.object({
  /** Partie à points : la partie s'arrête quand un camp atteint ce total (règle courante : 11). */
  objectif: z.number().int().min(5).max(31).default(11),
  /** Temps pour jouer (s). À expiration, le coup le plus prudent est joué automatiquement. */
  tempsTour: z.number().int().min(10).max(120).default(30),
  /** À 4 joueurs : deux équipes de deux (1er et 3e contre 2e et 4e autour de la table). */
  equipes: z.boolean().default(true),
  /** Mode adulte (couple, gages) : option cachée dans le menu, voir cartes/adulte.ts. */
  adulte: z.boolean().default(false),
  /** Gages tirés du jeu de couple : intensité maximale (★) et codes éligibles (remplis par le serveur au démarrage, pas par le menu). */
  gagesIntensiteMax: z.number().int().min(1).max(5).default(3),
  gagesCouple: z.array(z.string()).optional(),
});
export type Config = z.infer<typeof configSchema>;
